"""Role-scoped TECHAI8 VPS worker for one job at a time."""

import argparse
import contextlib
import datetime
import fcntl
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import urllib.error
import urllib.parse
import urllib.request
import uuid
from pathlib import Path

import media

ROLE_TOKENS = {
    "media": "CREATOR_MEDIA_WORKER_TOKEN",
    "analysis": "CREATOR_ANALYSIS_WORKER_TOKEN",
    "qa": "CREATOR_QA_WORKER_TOKEN",
}
PROJECT_URL = re.compile(r"^https://([a-z0-9-]+)\.supabase\.co$")
DURATION = re.compile(r"P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?")
LEASE_FILE = "worker-lease.json"


class WorkerError(RuntimeError):
    pass


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


opener = urllib.request.build_opener(NoRedirect())


class Gateway:
    def __init__(self, role):
        self.role = role
        self.url = os.environ.get("CREATOR_STUDIO_SUPABASE_URL", "")
        self.token = os.environ.get(ROLE_TOKENS[role], "")
        if not PROJECT_URL.fullmatch(self.url) or not re.fullmatch(r"[A-Za-z0-9_-]{43,128}", self.token):
            raise WorkerError("WORKER_CONFIGURATION_INVALID")

    def call(self, action, **data):
        request = urllib.request.Request(
            self.url + "/functions/v1/creator-studio-worker",
            data=json.dumps({"action": action, **data}, allow_nan=False).encode(),
            headers={
                "Content-Type": "application/json", "Authorization": "Bearer " + self.token,
                "X-Worldview-Worker-Role": self.role,
            },
        )
        try:
            with opener.open(request, timeout=15) as response:
                return json.load(response)
        except urllib.error.HTTPError as error:
            try:
                code = json.loads(error.read(16384)).get("code", "")
            except (ValueError, TypeError, AttributeError):
                code = ""
            if not re.fullmatch(r"[A-Z][A-Z0-9_]{1,59}", code):
                code = "WORKER_GATEWAY_ERROR"
            raise WorkerError(code) from None
        except (OSError, ValueError):
            raise WorkerError("WORKER_GATEWAY_UNAVAILABLE") from None

    def fetch_original(self, lease, job):
        source = self.call("source-url", **lease)
        signed_url = urllib.parse.urlparse(source["signedUrl"])
        project = PROJECT_URL.fullmatch(self.url)[1]
        if (signed_url.scheme != "https" or signed_url.netloc not in
                {project + ".supabase.co", project + ".storage.supabase.co"}
                or not signed_url.path.startswith("/storage/v1/object/sign/worldview-source/")):
            raise WorkerError("SOURCE_LOCATION_INVALID")
        size = source["bytes"]
        if not isinstance(size, int) or not 1 <= size <= 10 * 1024**3:
            raise WorkerError("SOURCE_SIZE_INVALID")
        reserve = max(media.RESERVE, lease["diskReserveBytes"])
        if shutil.disk_usage(job).free - 2 * size < reserve:
            raise WorkerError("DISK_RESERVE")
        partial = job / "source.partial"
        total = 0
        try:
            with opener.open(source["signedUrl"], timeout=30) as response, partial.open("xb") as output:
                while stream := response.read(2 * 1024**2):
                    total += len(stream)
                    if total > size or shutil.disk_usage(job).free - len(stream) < reserve:
                        raise WorkerError("SOURCE_TRANSFER_LIMIT")
                    output.write(stream)
                output.flush()
                os.fsync(output.fileno())
        except OSError:
            raise WorkerError("SOURCE_TRANSFER_FAILED") from None
        if total != size:
            raise WorkerError("SOURCE_TRANSFER_INCOMPLETE")
        partial.rename(job / "source.original")


def job_path(root, value):
    if str(uuid.UUID(value)) != value:
        raise WorkerError("INVALID_JOB_ID")
    return root / value


def lease_args(claim):
    return {"jobId": claim["jobId"], "leaseToken": claim["leaseToken"]}


@contextlib.contextmanager
def keep_lease(api, claim):
    stop = threading.Event()
    failed = threading.Event()

    def renew():
        while not stop.wait(45):
            try:
                api.call("renew", **lease_args(claim))
            except WorkerError:
                failed.set()
                return

    thread = threading.Thread(target=renew, daemon=True)
    thread.start()
    try:
        yield failed
    finally:
        stop.set()
        thread.join(timeout=20)


def artifact(path):
    return {"sha256": media.sha256(path), "bytes": path.stat().st_size}


def log(event, job_id=None):
    print(json.dumps({"event": event, "jobId": job_id}), flush=True)


def prepare_job(root):
    api = Gateway("media")
    api.call("heartbeat", state="WORKER_READY")
    api.call("prune-expired-uploads")
    claim = api.call("claim", freeBytes=shutil.disk_usage(root).free)
    if not claim:
        log("NO_MEDIA_JOB")
        return
    job = job_path(root, claim["jobId"])
    lease = lease_args(claim)
    job.mkdir(mode=0o700, exist_ok=True)
    media.verify_dir(job)
    log("MEDIA_PREPARING", job.name)
    expected = DURATION.fullmatch(claim["durationIso"])
    seconds = sum(unit * int(number or 0) for number, unit in zip(expected.groups(), (86400, 3600, 60, 1))) if expected else 0
    with keep_lease(api, claim) as lost:
        try:
            if not (job / "BUNDLE_READY").exists():
                if any(job.iterdir()):
                    media.discard_preparation(job)
                if claim["attempt"] > 3:
                    api.call("delete-source", **lease)
                    api.call("media-result", **lease, state="MEDIA_FAILED", reason="RETRY_LIMIT")
                    log("MEDIA_FAILED", job.name)
                    return
                api.fetch_original({**lease, "diskReserveBytes": claim["diskReserveBytes"]}, job)
                media.prepare(job, job.name, claim["sourceVideoId"], seconds, claim["diskReserveBytes"])
            _, bundle_hash, bundle_bytes = media.validate_bundle(job)
            if lost.is_set():
                raise WorkerError("LEASE_RENEWAL_FAILED")
            receipt_path = job / "source_cleanup.json"
            if receipt_path.exists():
                cleanup = read_object(receipt_path)
            else:
                cleanup = {**media.remove_source(job), "storage_source_deleted": False}
                media.write_json(receipt_path, cleanup)
            if not cleanup["storage_source_deleted"]:
                api.call("delete-source", **lease)
                cleanup["storage_source_deleted"] = True
                media.write_json(receipt_path, cleanup)
            api.call("media-result", **lease, state="BUNDLE_READY", sha256=bundle_hash, bytes=bundle_bytes,
                     metadata={"contract": media.CONTRACT, "sourceCleanup": "VERIFIED", "cleanup": cleanup})
            log("BUNDLE_READY", job.name)
        except (WorkerError, media.MediaRejected, OSError, RuntimeError) as error:
            code = str(error)
            if lost.is_set() or code in {"LEASE_INVALID", "LEASE_RENEWAL_FAILED"}:
                raise WorkerError("LEASE_RENEWAL_FAILED") from None
            if (job / "BUNDLE_READY").exists():
                # Reconcile the complete bundle and source deletion on a fresh lease.
                raise WorkerError("BUNDLE_HANDOFF_PENDING") from None
            if isinstance(error, media.MediaRejected) or code.startswith("VIDEO_"):
                media.discard_preparation(job)
                api.call("delete-source", **lease)
                api.call("media-result", **lease, state="QUALITY_REJECTED", reason=code)
                log(code, job.name)
            elif claim["attempt"] >= 3:
                media.discard_preparation(job)
                api.call("delete-source", **lease)
                api.call("media-result", **lease, state="MEDIA_FAILED", reason="RETRY_LIMIT")
                log("MEDIA_FAILED", job.name)
            else:
                api.call("media-result", **lease, state="MEDIA_QUEUED", reason="MEDIA_RETRY")
                log("MEDIA_RETRY", job.name)


def analysis_claim(root, version):
    api = Gateway("analysis")
    api.call("heartbeat", state="WORKER_READY", version=version)
    claim = api.call("claim")
    if not claim:
        log("NO_ANALYSIS_JOB")
        return
    job = job_path(root, claim["jobId"])
    _, bundle_sha, _ = media.validate_bundle(job)
    media.write_json(job / LEASE_FILE, {**lease_args(claim), "bundleSha256": bundle_sha})
    log("BUNDLE_VERIFIED", job.name)


def analysis_start(job, model, version, cost):
    lease = read_object(job / LEASE_FILE)
    manifest, digest, _ = media.validate_bundle(job)
    source = read_object(job / "analysis_input.json")
    if (source.get("job_id") != job.name or source.get("bundle_sha256") != digest or
            source.get("input_mode") != "video_attachment" or source.get("attachment_recognized") is not True or
            set(source.get("clip_ids", [])) != {clip["id"] for clip in manifest["clips"]}):
        raise WorkerError("ANALYSIS_ATTACHMENT_EVIDENCE_REQUIRED")
    Gateway("analysis").call("start-analysis", **lease, model=model, modelVersion=version, maxCostMicros=cost)
    log("ANALYSIS_AUTHORIZED", job.name)


def analysis_result(job, state):
    lease = read_object(job / LEASE_FILE)
    api = Gateway("analysis")
    payload = {}
    if state == "QA_PENDING":
        report = job / "antigravity_report.json"
        result = read_object(report)
        if result.get("job_id") != job.name or result.get("bundle_sha256") != lease["bundleSha256"]:
            raise WorkerError("ANALYSIS_REPORT_MISMATCH")
        payload = {**artifact(report), "usage": result.get("usage")}
    api.call("analysis-result", **lease, state=state, **payload)
    media.remove_files([job / LEASE_FILE])
    log(state, job.name)


def read_object(path):
    media.verify_file(path)
    result = json.loads(path.read_text())
    if not isinstance(result, dict):
        raise WorkerError("ARTIFACT_INVALID")
    return result


def analysis_confirm_start(job):
    lease = read_object(job / LEASE_FILE)
    source = read_object(job / "analysis_input.json")
    if (source.get("job_id") != job.name or source.get("bundle_sha256") != lease["bundleSha256"]
            or source.get("model_turn_observed") is not True):
        raise WorkerError("MODEL_START_EVIDENCE_REQUIRED")
    started = datetime.datetime.fromisoformat(source["submitted_at"])
    now = datetime.datetime.now(datetime.timezone.utc)
    if started.tzinfo is None or abs((now - started).total_seconds()) > 600:
        raise WorkerError("MODEL_START_EVIDENCE_INVALID")
    Gateway("analysis").call("confirm-analysis-start", **lease)
    log("MODEL_TURN_OBSERVED", job.name)


def qa_result(job, owner_repo):
    manifest, digest, _ = media.validate_bundle(job)
    qa = job / "codex_qa.json"
    review = read_object(qa)
    checks = {"absolute_timecode", "clip_offsets", "source_evidence", "coverage", "audio_visual_agreement",
              "scene_assignments", "inference_labels", "unassessed_items"}
    if (review.get("job_id") != job.name or review.get("bundle_sha256") != digest or
            review.get("report_sha256") != media.sha256(job / "antigravity_report.json") or
            type(review.get("passed")) is not bool):
        raise WorkerError("QA_EVIDENCE_REQUIRED")
    passed = review["passed"]
    if passed and not all(review.get("checks", {}).get(check) == "PASS" for check in checks):
        raise WorkerError("QA_EVIDENCE_REQUIRED")
    document = None
    if passed:
        path = job / "video_passport.json"
        document = read_object(path)
        if review.get("passport_sha256") != media.sha256(path):
            raise WorkerError("QA_PASSPORT_MISMATCH")
        subprocess.run(["node", str(owner_repo / "scripts/check-worldview-passport.cjs"), "--private-report", str(path)],
                       cwd=job, check=True)
        for entry in document["coverage"]["analyzed_ranges"]:
            start, end = entry["timecode"]["start_seconds"], entry["timecode"]["end_seconds"]
            if not any(clip["start_seconds"] <= start < end <= clip["end_seconds"] for clip in manifest["clips"]):
                raise WorkerError("QA_RANGE_OUTSIDE_INPUT")
    Gateway("qa").call("qa-result", jobId=job.name, passed=passed, document=document, **artifact(qa))
    log("QA_PASSED" if passed else "QA_REJECTED", job.name)
    if passed:
        complete_cleanup(job)


def complete_cleanup(job):
    receipt = media.cleanup(job)
    Gateway("qa").call("cleanup-result", jobId=job.name, receipt=receipt, **artifact(job / "cleanup_receipt.json"))
    log(receipt["cleanup_status"], job.name)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--scratch", default=os.environ.get("CREATOR_STUDIO_SCRATCH"), required=not os.environ.get("CREATOR_STUDIO_SCRATCH"))
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("prepare")
    commands.add_parser("cleanup-due")
    claim = commands.add_parser("analysis-claim")
    claim.add_argument("--version", required=True)
    for name in ("analysis-start", "analysis-confirm-start", "analysis-renew", "analysis-result", "qa-result", "cleanup"):
        command = commands.add_parser(name)
        command.add_argument("job_id")
        if name == "analysis-start":
            command.add_argument("--model", required=True)
            command.add_argument("--model-version", required=True)
            command.add_argument("--max-cost-micros", type=int, required=True)
        if name == "analysis-result":
            command.add_argument("--state", choices=["QA_PENDING", "ANALYSIS_FAILED", "EFFECT_UNKNOWN", "WAITING_FOR_QUOTA", "WAITING_FOR_CAPACITY"], required=True)
    args = parser.parse_args()
    root = Path(args.scratch).absolute()
    media.verify_dir(root)
    if args.command == "prepare":
        lock = os.open(root / ".queue1.lock", os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600)
        try:
            try:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                return
            prepare_job(root)
        finally:
            os.close(lock)
    elif args.command == "cleanup-due":
        for pending in Gateway("qa").call("cleanup-due"):
            job = job_path(root, pending)
            try:
                complete_cleanup(job)
            except (OSError, RuntimeError):
                log("CLEANUP_PENDING", pending)
    elif args.command == "analysis-claim":
        analysis_claim(root, args.version)
    else:
        job = job_path(root, args.job_id)
        media.verify_dir(job)
        if args.command == "analysis-start":
            analysis_start(job, args.model, args.model_version, args.max_cost_micros)
        elif args.command == "analysis-confirm-start":
            analysis_confirm_start(job)
        elif args.command == "analysis-renew":
            lease = read_object(job / LEASE_FILE)
            Gateway("analysis").call("renew", **lease)
        elif args.command == "analysis-result":
            analysis_result(job, args.state)
        elif args.command == "qa-result":
            qa_result(job, Path(__file__).resolve().parents[2])
        elif args.command == "cleanup":
            complete_cleanup(job)


if __name__ == "__main__":
    os.umask(0o077)
    try:
        main()
    except (WorkerError, ValueError, OSError, subprocess.CalledProcessError, RuntimeError) as error:
        code = str(error)
        log(code if re.fullmatch(r"[A-Z][A-Z0-9_]{1,59}", code) else "WORKER_FAILED")
        sys.exit(1)
