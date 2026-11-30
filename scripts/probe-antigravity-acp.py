#!/usr/bin/env python3
"""Check Antigravity's ACP handshake without starting or authenticating a session."""

import argparse
import json
import os
from pathlib import Path
import select
import subprocess
import tempfile


def probe(binary, working_directory):
    request = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "initialize",
        "params": {
            "protocolVersion": 1,
            "clientCapabilities": {},
            "clientInfo": {"name": "worldview-capability-check", "version": "0.1"},
        },
    }
    command = [
        binary, "acp", "--stdio", "--disable-telemetry",
        "--include-default-customizations=false",
        "--gemini-dir", str(working_directory / "gemini"),
        "--app-data-dir", str(working_directory / "app-data"),
        "--cli_log_file", str(working_directory / "cli.log"),
        "--log-file", str(working_directory / "acp.log"),
    ]
    environment = {name: os.environ[name] for name in ("PATH", "LANG", "TMPDIR") if name in os.environ}
    with subprocess.Popen(
        command, cwd=working_directory, env=environment, text=True,
        stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
    ) as child:
        try:
            child.stdin.write(json.dumps(request) + "\n")
            child.stdin.flush()
            if not select.select([child.stdout], [], [], 12)[0]:
                raise RuntimeError("ACP initialize timed out")
            line = child.stdout.readline()
            if not line:
                raise RuntimeError("ACP exited before replying")
            response = json.loads(line)
            if response.get("id") != 1 or "result" not in response:
                raise RuntimeError("ACP did not accept the initialize request")
            result = response["result"]
            capabilities = result.get("agentCapabilities", {}).get("promptCapabilities", {})
            version = result.get("agentInfo", {}).get("version", "")
            return {
                "protocol_version": result["protocolVersion"],
                "cli_version": version if version.replace(".", "").isdigit() else None,
                "image_advertised": capabilities.get("image") is True,
                "audio_advertised": capabilities.get("audio") is True,
                "embedded_context_advertised": capabilities.get("embeddedContext") is True,
                "video_advertised": capabilities.get("video") is True,
                "model_turn_started": False,
            }
        finally:
            if child.poll() is None:
                child.terminate()
                try:
                    child.wait(timeout=3)
                except subprocess.TimeoutExpired:
                    child.kill()
                    child.wait()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("binary", type=Path, help="Path to the installed agy binary")
    args = parser.parse_args()
    work = Path(__file__).resolve().parents[1] / ".worldview-work"
    work.mkdir(mode=0o700, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="acp-", dir=work) as directory:
        print(json.dumps(probe(str(args.binary.resolve(strict=True)), Path(directory)), indent=2))
