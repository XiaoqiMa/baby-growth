#!/usr/bin/env python3
"""Manage only this service's user-owned Nginx instance."""
import argparse
import json
import shutil
import subprocess
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def owned_pid():
    try:
        pid = int((ROOT / "run/nginx.pid").read_text().strip())
        cmd = Path("/proc/{}/cmdline".format(pid)).read_bytes()
        if pid > 1 and b"nginx" in cmd and (str(ROOT) + "/").encode() in cmd:
            return pid
    except (OSError, ValueError):
        pass
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["validate", "start", "reload", "stop", "status"])
    parser.add_argument("--nginx", default=shutil.which("nginx") or "/usr/sbin/nginx")
    parser.add_argument("--wait", action="store_true")
    args = parser.parse_args()
    pid = owned_pid()
    if args.action == "status":
        print(json.dumps({"service_root": str(ROOT), "pid": pid, "running": bool(pid)}))
        return 0 if pid else 1
    for folder in ["logs", "run", "run/client_temp", "run/proxy_temp",
                   "run/fastcgi_temp", "run/uwsgi_temp", "run/scgi_temp"]:
        (ROOT / folder).mkdir(parents=True, exist_ok=True)
    command = [args.nginx, "-e", str(ROOT / "logs/error.log"), "-p", str(ROOT) + "/",
               "-c", str(ROOT / "nginx.conf")]

    def checked(extra=()):
        result = subprocess.run(command + list(extra), capture_output=True, text=True, timeout=10)
        if result.returncode:
            raise RuntimeError((result.stderr or result.stdout).strip())
        return result

    if args.action in ("validate", "start", "reload"):
        checked(["-t"])
    if args.action == "validate":
        print("Nginx configuration is valid")
        return 0
    if args.action == "start":
        if pid:
            print(json.dumps({"already_running": True, "pid": pid}))
            return 0
        deadline = time.monotonic() + (30 if args.wait else 0)
        while True:
            try:
                checked()
                break
            except RuntimeError:
                if time.monotonic() >= deadline:
                    raise
                time.sleep(2)
        print(json.dumps({"started": True, "pid": owned_pid()}))
        return 0
    if not pid:
        raise RuntimeError("This service's Nginx instance is not running")
    checked(["-s", "reload" if args.action == "reload" else "quit"])
    print(json.dumps({"action": args.action, "pid": pid}))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, RuntimeError, subprocess.SubprocessError) as exc:
        raise SystemExit(str(exc))
