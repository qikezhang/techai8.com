"""TECHAI8 media preparation for authorized, staged originals."""

import hashlib
import json
import math
import os
import re
import shutil
import stat
import subprocess
import sys
import time
from pathlib import Path

CONTRACT = "video-analysis-bundle/v1"
RESERVE = 20 * 1024**3
PREPARATION_FILES = {"manifest.json", "telemetry.json", "telemetry_summary.json",
                     "video_analysis_brief.json", "source_provenance.json", "source_cleanup.json",
                     "SHA256SUMS", "BUNDLE_READY.tmp"}
VIDEO_EXTENSIONS = {".jpg", ".png", ".mp4"}
SAFE_NAME = re.compile(r"^[A-Za-z0-9_.-]+$")
STABLE_REPORTS = {
    "manifest.json", "telemetry_summary.json", "video_analysis_brief.json",
    "video_passport.json", "antigravity_report.json", "codex_qa.json",
    "source_provenance.json", "source_cleanup.json", "analysis_input.json", "SHA256SUMS", "BUNDLE_READY", "cleanup_receipt.json",
}


class MediaRejected(Exception):
    pass


def sha256(path):
    verify_file(path)
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def verify_file(path):
    info = path.lstat()
    if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
        raise RuntimeError("UNSAFE_FILE")
    return info


def verify_dir(path):
    if path.resolve() != path or not path.is_dir() or stat.S_IMODE(path.stat().st_mode) & 0o077:
        raise RuntimeError("UNSAFE_JOB_DIRECTORY")


def write_json(path, value):
    temporary = path.with_name(path.name + ".tmp")
    if temporary.exists() or temporary.is_symlink():
        verify_file(temporary)
        temporary.unlink()
    with temporary.open("x", encoding="utf-8") as output:
        json.dump(value, output, ensure_ascii=False, indent=2, allow_nan=False)
        output.write("\n")
        output.flush()
        os.fsync(output.fileno())
    os.replace(temporary, path)


def command(program, args, timeout=1800):
    try:
        return subprocess.run(
            [program, *args], check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            text=True, timeout=timeout,
        )
    except subprocess.CalledProcessError:
        raise MediaRejected("MEDIA_TOOL_FAILED") from None


def ffmpeg(args, timeout=1800):
    return command("ffmpeg", ["-nostdin", "-hide_banner", "-nostats", "-y", "-threads", "2", *args], timeout)


def probe(path):
    verify_file(path)
    raw = json.loads(command("ffprobe", ["-v", "error", "-show_format", "-show_streams", "-of", "json", str(path)], 60).stdout)
    video = next((s for s in raw["streams"] if s["codec_type"] == "video" and not s.get("disposition", {}).get("attached_pic")), None)
    audio = next((s for s in raw["streams"] if s["codec_type"] == "audio"), None)
    duration = float(raw["format"].get("duration", 0))
    if not video or not math.isfinite(duration) or duration <= 0:
        raise MediaRejected("VIDEO_STREAM_INVALID")
    info = {
        "duration": round(duration, 3), "width": video["width"], "height": video["height"],
        "codec": video["codec_name"], "frame_rate": video["avg_frame_rate"],
        "bitrate": int(raw["format"].get("bit_rate") or 0), "audio": None,
    }
    if audio:
        info["audio"] = {"codec": audio["codec_name"], "sample_rate": int(audio["sample_rate"]), "channels": audio["channels"]}
    return info


def filter_events(log, key):
    return [float(value) for value in re.findall(rf"\b{key}:\s*(-?\d+(?:\.\d+)?)", log)]


def paired_events(log, name, duration):
    starts = filter_events(log, name + "_start")
    ends = filter_events(log, name + "_end")
    ranges = []
    for index, start in enumerate(starts):
        end = min(ends[index], duration) if index < len(ends) else duration
        if 0 <= start < end:
            ranges.append([round(start, 3), round(end, 3)])
    return ranges


def scan(path, spec, timeout):
    video_filters = "blackdetect=d=2:pix_th=0.10,freezedetect=n=0.001:d=2"
    args = ["-v", "info", "-xerror", "-i", str(path), "-map", "0:V:0", "-vf", video_filters]
    if spec["audio"]:
        args += ["-map", "0:a:0", "-af", "silencedetect=n=-45dB:d=2,ebur128=peak=true:framelog=verbose,astats"]
    log = ffmpeg([*args, "-f", "null", "-"], timeout).stderr
    duration = spec["duration"]
    levels = {}
    for key, pattern in {
        "integrated_lufs": r"\bI:\s*(-?[\d.]+) LUFS",
        "true_peak_dbfs": r"Peak:\s*(-?[\d.]+) dBFS",
        "rms_dbfs": r"RMS level dB:\s*(-?[\d.]+)",
    }.items():
        matches = re.findall(pattern, log)
        levels[key] = float(matches[-1]) if matches else None
    black = [[float(a), float(b)] for a, b in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", log)]
    return {
        "coverage": "continuous_decode", "duration_seconds": duration,
        "black_intervals": black, "freeze_candidates": paired_events(log, "freeze", duration),
        "silence_intervals": paired_events(log, "silence", duration), **levels,
    }


def visual_samples(path, duration_s, timeout):
    # The frame-level decode above is continuous. These metrics use one downscaled frame per second.
    args = ["-v", "error", "-i", str(path), "-map", "0:V:0", "-an", "-vf",
            "fps=1,scale=160:-2,signalstats,metadata=print:file=-", "-f", "null", "-"]
    log = ffmpeg(args, timeout).stdout
    samples = []
    for line in log.splitlines():
        if line.startswith("frame:"):
            match = re.search(r"pts_time:([\d.]+)", line)
            if match:
                samples.append({"second": float(match[1])})
        elif line.startswith("lavfi.signalstats.") and samples:
            name, value = line.removeprefix("lavfi.signalstats.").split("=", 1)
            if name in {"YAVG", "UAVG", "VAVG", "SATAVG", "YDIF"}:
                samples[-1][name] = float(value)
    if len(samples) < max(1, math.floor(duration_s) - 1):
        raise MediaRejected("VISUAL_TELEMETRY_INCOMPLETE")
    return samples


def vad(path, spec):
    if not spec["audio"]:
        return {"status": "not_assessed", "reason": "No audio stream", "speech_candidates": []}
    import webrtcvad

    detector = webrtcvad.Vad(2)
    args = ["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(path),
            "-map", "0:a:0", "-ar", "16000", "-ac", "1", "-f", "s16le", "pipe:1"]
    ranges = []
    with subprocess.Popen(args, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL) as process:
        start = None
        frame_number = 0
        while frame := process.stdout.read(960):
            if len(frame) < 960:
                break
            timestamp = round(frame_number * .03, 2)
            if detector.is_speech(frame, 16000):
                if start is None:
                    start = timestamp
            elif start is not None:
                ranges.append([start, timestamp])
                start = None
            frame_number += 1
        if process.wait(timeout=30):
            raise MediaRejected("AUDIO_VAD_FAILED")
    end = round(frame_number * .03, 2)
    if start is not None:
        ranges.append([start, end])
    return {"status": "measured", "method": "WebRTC VAD mode 2, 30 ms frames",
            "analyzed_seconds": end, "speech_candidates": ranges}


def native_analysis(path, output):
    from tools.analysis.video_analyzer import VideoAnalyzer

    result = VideoAnalyzer().execute({"source": str(path), "analysis_depth": "standard",
                                     "max_keyframes": 16, "output_dir": str(output)})
    if not result.success:
        raise RuntimeError("OPENMONTAGE_ANALYZER_FAILED")
    brief = output / "video_analysis_brief.json"
    verify_file(brief)
    return json.loads(brief.read_text(encoding="utf-8"))


def clip_ranges(duration, scene_boundaries):
    count = min(16, max(12, math.ceil(duration / 1800)))
    bucket = duration / count
    size = min(10, bucket * .75)
    clips = []
    for index in range(count):
        low, high = bucket * index, bucket * (index + 1)
        center = (low + high) / 2
        points = [value for value in scene_boundaries if low + size / 2 <= value <= high - size / 2]
        if points:
            center = min(points, key=lambda value: abs(value - center))
        clips.append((round(center - size / 2, 3), round(center + size / 2, 3)))
    return clips


def prepare(job, job_id, source_id, expected_seconds, disk_reserve=RESERVE):
    verify_dir(job)
    if job.name != job_id or not re.fullmatch(r"[0-9a-f-]{36}", job_id):
        raise RuntimeError("JOB_DIRECTORY_MISMATCH")
    source = job / "source.original"
    spec = probe(source)
    duration = spec["duration"]
    if not 12 <= duration <= 43200 or abs(duration - expected_seconds) > max(2, min(10, .001 * expected_seconds)):
        raise MediaRejected("SOURCE_DURATION_MISMATCH")
    if not spec["audio"]:
        raise MediaRejected("AUDIO_TRACK_REQUIRED")
    if shutil.disk_usage(job).free - verify_file(source).st_size < max(RESERVE, disk_reserve):
        raise RuntimeError("DISK_RESERVE")
    sample_start = max(0, (duration - 120) / 2)
    sample_duration = min(120, duration)
    sample = job / "quality-sample.mkv"
    full = job / "working-720p.mp4"
    native = job / "native"
    for directory in (job / "clips", job / "frames", native):
        directory.mkdir(mode=0o700)

    sample_limit = shutil.disk_usage(job).free - max(RESERVE, disk_reserve) - 1024**2
    ffmpeg(["-v", "error", "-xerror", "-ss", f"{sample_start:.3f}", "-i", str(source),
            "-t", f"{sample_duration:.3f}", "-map", "0:V:0", "-map", "0:a:0", "-c:v", "ffv1",
            "-c:a", "flac", "-fs", str(sample_limit), str(sample)], 3600)
    sampled = probe(sample)
    quality = scan(sample, sampled, 1800)
    if abs(sampled["duration"] - sample_duration) > .25:
        raise MediaRejected("QUALITY_SAMPLE_DURATION_MISMATCH")
    if sampled["height"] != spec["height"] or sampled["width"] != spec["width"] or not sampled["audio"]:
        raise MediaRejected("QUALITY_SAMPLE_STREAM_MISMATCH")
    if sum(b - a for a, b in quality["black_intervals"]) > .5 * sampled["duration"]:
        raise MediaRejected("QUALITY_SAMPLE_BLACK")
    sample_deleted = remove_files([sample])
    if sample.exists():
        raise RuntimeError("SAMPLE_CLEANUP_PENDING")

    working_limit = shutil.disk_usage(job).free - max(RESERVE, disk_reserve) - 1024**2
    ffmpeg(["-v", "error", "-xerror", "-i", str(source), "-map", "0:V:0", "-map", "0:a:0",
            "-vf", "scale=trunc(iw*min(1\\,720/ih)/2)*2:trunc(min(ih\\,720)/2)*2",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
            "-fs", str(working_limit), str(full)], 8 * 3600)
    working = probe(full)
    if working["height"] > min(720, spec["height"]) or working["width"] > spec["width"] or not working["audio"]:
        raise MediaRejected("WORKING_STREAM_INVALID")
    if abs(working["duration"] - duration) > .5:
        raise MediaRejected("WORKING_DURATION_MISMATCH")
    whole = scan(full, working, 4 * 3600)
    visual = visual_samples(full, working["duration"], 4 * 3600)
    speech = vad(full, working)
    brief = native_analysis(full, native)
    scenes = brief.get("structure_analysis", {}).get("scenes", [])
    boundaries = [
        value for scene in scenes for value in [scene.get("start_seconds", scene.get("start_time"))]
        if isinstance(value, (float, int)) and math.isfinite(value) and 0 < value < duration
    ]
    clips = []
    for index, (start, end) in enumerate(clip_ranges(duration, boundaries), 1):
        filename = f"clip-{index:02d}"
        clip = job / "clips" / (filename + ".mp4")
        frame = job / "frames" / (filename + ".jpg")
        ffmpeg(["-v", "error", "-ss", str(start), "-i", str(full), "-t", str(end - start),
                "-map", "0:V:0", "-map", "0:a:0", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(clip)], 600)
        clip_spec = probe(clip)
        if not clip_spec["audio"] or abs(clip_spec["duration"] - (end - start)) > .25:
            raise MediaRejected("CLIP_STREAM_INVALID")
        ffmpeg(["-v", "error", "-ss", str((start + end) / 2), "-i", str(full), "-map", "0:V:0",
                "-frames:v", "1", "-q:v", "2", str(frame)], 60)
        verify_file(frame)
        clips.append({"id": filename, "clip": f"clips/{clip.name}", "frame": f"frames/{frame.name}",
                      "start_seconds": start, "end_seconds": end})
    source_digest = sha256(source)
    brief["source"].pop("local_path", None)
    write_json(job / "video_analysis_brief.json", brief)
    write_json(job / "source_provenance.json", {
        "source_video_id": source_id, "origin": "creator_uploaded_original",
        "source_sha256": source_digest, "source_bytes": source.stat().st_size,
        "association": "creator_attestation_and_duration_check",
    })
    telemetry = {
        "continuous": whole, "vad": speech, "visual_sampling": {"interval_seconds": 1, "frames": visual},
        "scene_detection": {"tool": "OpenMontage video_analyzer", "scenes": scenes},
    }
    write_json(job / "telemetry.json", telemetry)
    write_json(job / "telemetry_summary.json", {
        "continuous": whole, "scene_count": len(scenes), "vad_method": speech.get("method"),
        "vad_signal_seconds": sum(end - start for start, end in speech["speech_candidates"]),
        "visual_sample_count": len(visual),
    })
    manifest = {
        "contract": CONTRACT, "job_id": job_id, "duration_seconds": duration, "clips": clips,
        "selection": "timeline-stratified with scene-boundary preference",
        "source": spec, "quality_sample": {"result": "QUALITY_PASSED", "requested_offset_seconds": round(sample_start, 3),
                                           "spec": sampled, "scan": quality, "cleanup": sample_deleted},
        "working_copy": {"max_resolution": "720p", "spec": working},
    }
    write_json(job / "manifest.json", manifest)
    members = [job / name for name in ("manifest.json", "telemetry.json", "telemetry_summary.json",
                                        "video_analysis_brief.json", "source_provenance.json")]
    members.extend(job / clip[key] for clip in clips for key in ("clip", "frame"))
    with (job / "SHA256SUMS").open("x", encoding="utf-8") as output:
        for path in sorted(members):
            output.write(f"{sha256(path)}  {path.relative_to(job).as_posix()}\n")
    validate_bundle(job, require_ready=False)
    with (job / "BUNDLE_READY.tmp").open("x", encoding="utf-8") as output:
        output.write(sha256(job / "SHA256SUMS") + "\n")
    os.replace(job / "BUNDLE_READY.tmp", job / "BUNDLE_READY")
    return manifest


def validate_bundle(job, require_ready=True):
    verify_dir(job)
    checksum = job / "SHA256SUMS"
    manifest_file = job / "manifest.json"
    verify_file(checksum)
    verify_file(manifest_file)
    digest = sha256(checksum)
    if require_ready:
        verify_file(job / "BUNDLE_READY")
        if (job / "BUNDLE_READY").read_text().strip() != digest:
            raise RuntimeError("BUNDLE_MARKER_INVALID")
    manifest = json.loads(manifest_file.read_text())
    if manifest.get("contract") != CONTRACT or manifest.get("job_id") != job.name:
        raise RuntimeError("BUNDLE_CONTRACT_INVALID")
    duration = manifest["duration_seconds"]
    clips = manifest["clips"]
    if not 12 <= len(clips) <= 16 or duration <= 0:
        raise RuntimeError("BUNDLE_COVERAGE_INVALID")
    expected = {"manifest.json", "telemetry.json", "telemetry_summary.json", "video_analysis_brief.json", "source_provenance.json"}
    previous = 0
    for index, item in enumerate(clips):
        start, end = item["start_seconds"], item["end_seconds"]
        if not previous <= start < end <= duration or not duration * index / len(clips) - .001 <= start:
            raise RuntimeError("BUNDLE_TIMECODE_INVALID")
        if end > duration * (index + 1) / len(clips) + .001:
            raise RuntimeError("BUNDLE_TIMECODE_INVALID")
        previous = end
        for key, folder, suffix in (("clip", "clips", ".mp4"), ("frame", "frames", ".jpg")):
            name = f"{folder}/clip-{index + 1:02d}{suffix}"
            if item[key] != name:
                raise RuntimeError("BUNDLE_PATH_INVALID")
            expected.add(name)
        verify_dir(job / "clips")
        verify_dir(job / "frames")
        stream = probe(job / item["clip"])
        if not stream["audio"] or abs(stream["duration"] - (end - start)) > .25:
            raise RuntimeError("BUNDLE_CLIP_INVALID")
    recorded = {}
    size = 0
    for line in checksum.read_text().splitlines():
        value, name = line.split("  ", 1)
        if name not in expected or name in recorded or value != sha256(job / name):
            raise RuntimeError("BUNDLE_HASH_INVALID")
        recorded[name] = value
        size += (job / name).stat().st_size
    if set(recorded) != expected:
        raise RuntimeError("BUNDLE_HASH_INCOMPLETE")
    return manifest, digest, size


def remove_files(paths):
    files = [(path, verify_file(path).st_size) for path in paths]
    deleted_bytes = sum(size for _, size in files)
    for path, _ in files:
        path.unlink()
        if path.exists() or path.is_symlink():
            raise RuntimeError("MEDIA_CLEANUP_INCOMPLETE")
    return {"deleted_file_count": len(files), "deleted_bytes": deleted_bytes}


def confined_files(job, folder):
    directory = job / folder
    if not directory.exists() and not directory.is_symlink():
        return []
    verify_dir(directory)
    files = []
    for path in directory.iterdir():
        if not SAFE_NAME.fullmatch(path.name):
            raise RuntimeError("UNSAFE_MEDIA_PATH")
        if folder == "native" and path.name == "keyframes":
            files.extend(confined_files(job, "native/keyframes"))
        else:
            verify_file(path)
            files.append(path)
    return files


def remove_source(job):
    verify_dir(job)
    paths = []
    for name in ("source.original", "source.partial", "working-720p.mp4", "quality-sample.mkv"):
        path = job / name
        if path.exists() or path.is_symlink():
            paths.append(path)
    paths.extend(confined_files(job, "native"))
    before = shutil.disk_usage(job).free
    result = remove_files(paths)
    for name in ("native/keyframes", "native"):
        directory = job / name
        if directory.exists():
            directory.rmdir()
    return {**result, "disk_free_before": before, "disk_free_after": shutil.disk_usage(job).free}



def discard_preparation(job):
    """Clean only known preparation artifacts before safely starting again."""
    verify_dir(job)
    if (job / "BUNDLE_READY").exists() or (job / "BUNDLE_READY").is_symlink():
        raise RuntimeError("BUNDLE_PRESENT")
    remove_source(job)
    paths = []
    for folder in ("clips", "frames"):
        for path in confined_files(job, folder):
            if path.suffix not in VIDEO_EXTENSIONS:
                raise RuntimeError("UNEXPECTED_BUNDLE_FILE")
            paths.append(path)
    for path in job.iterdir():
        if path.name in ("clips", "frames"):
            continue
        if path.name not in PREPARATION_FILES and path.name.removesuffix(".tmp") not in PREPARATION_FILES:
            raise RuntimeError("UNEXPECTED_JOB_FILE")
        paths.append(path)
    remove_files(paths)
    for folder in ("clips", "frames"):
        target = job / folder
        if target.exists():
            target.rmdir()

def cleanup(job):
    verify_dir(job)
    previous = job / "cleanup_receipt.json"
    if previous.exists():
        verify_file(previous)
        receipt = json.loads(previous.read_text())
        if receipt.get("cleanup_status") == "COMPLETE":
            return receipt
    before = shutil.disk_usage(job).free
    removed = {"deleted_file_count": 0, "deleted_bytes": 0}
    errors = []
    retained = []
    try:
        paths = []
        for folder in ("clips", "frames"):
            for path in confined_files(job, folder):
                if path.suffix not in VIDEO_EXTENSIONS:
                    raise RuntimeError("UNEXPECTED_BUNDLE_FILE")
                paths.append(path)
        for path in job.iterdir():
            if path.name in ("clips", "frames", "cleanup_receipt.json"):
                continue
            if path.name in STABLE_REPORTS:
                retained.append(verify_file(path).st_size)
            elif path.name == "telemetry.json":
                paths.append(path)
            else:
                raise RuntimeError("UNEXPECTED_JOB_FILE")
        for path in paths:
            try:
                counts = remove_files([path])
                for key, value in counts.items():
                    removed[key] += value
            except (OSError, RuntimeError):
                errors.append("MEDIA_DELETE_FAILED")
        for folder in ("clips", "frames"):
            directory = job / folder
            if directory.exists():
                if any(directory.iterdir()):
                    errors.append("MEDIA_REMAINS")
                else:
                    directory.rmdir()
    except (OSError, RuntimeError):
        errors.append("CLEANUP_PATH_OR_IO_ERROR")
    if previous.exists():
        for key in removed:
            removed[key] += receipt.get(key, 0)
        before = receipt.get("disk_free_before", before)
    receipt = {
        "job_id": job.name, "cleanup_timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        **removed, "retained_file_count": len(retained), "retained_bytes": sum(retained),
        "disk_free_before": before, "disk_free_after": shutil.disk_usage(job).free,
        "cleanup_errors": errors, "cleanup_status": "CLEANUP_PENDING" if errors else "COMPLETE",
    }
    write_json(previous, receipt)
    return receipt
