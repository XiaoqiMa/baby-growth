#!/usr/bin/env python3
"""Publish static previews under a private service root, with fixed SHA and rollback."""
import argparse
import fcntl
import hashlib
import io
import ipaddress
import json
import os
import re
import shlex
import shutil
import socket
import subprocess
import sys
import tarfile
import tempfile
import time
import urllib.request
from pathlib import Path


def switch(link, target):
    if link.exists() and not link.is_symlink():
        raise RuntimeError("拒绝覆盖实体目录：" + str(link))
    temporary = link.with_name(link.name + ".next")
    temporary.unlink(missing_ok=True)
    temporary.symlink_to(target)
    os.replace(str(temporary), str(link))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", required=True)
    parser.add_argument("--revision", required=True)
    parser.add_argument("--bind", required=True)
    parser.add_argument("--port", type=int, required=True)
    parser.add_argument("--rollback", action="store_true")
    args = parser.parse_args()
    ipaddress.ip_address(args.bind)
    root = Path(args.root).resolve()
    if any(c in str(root) for c in '"\n\r;') or not 1024 <= args.port <= 65535:
        raise SystemExit("部署参数无效")
    if not (root / "repo.git").is_dir():
        raise SystemExit("服务仓库不存在")
    os.umask(0o077)
    for folder in ["releases", "run", "logs", "data"]:
        (root / folder).mkdir(exist_ok=True, mode=0o700)
    lock = (root / "data/deploy.lock").open("a")
    fcntl.flock(lock, fcntl.LOCK_EX)
    current = root / "current"
    previous = current.resolve() if current.is_symlink() else None
    nginx = shutil.which("nginx") or "/usr/sbin/nginx"
    if args.rollback:
        if not (root / "previous").is_symlink():
            raise SystemExit("没有可回退的版本")
        release = (root / "previous").resolve()
        revision = (release / ".revision").read_text().strip()
    else:
        revision = subprocess.check_output(["git", "--git-dir", str(root / "repo.git"),
                                             "rev-parse", args.revision + "^{commit}"], text=True).strip()
        release = root / "releases" / revision
        if not release.exists():
            stage = Path(tempfile.mkdtemp(prefix="staging-", dir=root / "releases"))
            archive = subprocess.check_output(["git", "--git-dir", str(root / "repo.git"),
                                               "archive", revision, "previews"])
            site = stage / "site"
            site.mkdir()
            with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
                for member in tar.getmembers():
                    parts = Path(member.name).parts
                    if not parts or parts[0] != "previews" or ".." in parts or member.name.startswith("/"):
                        raise RuntimeError("制品路径无效")
                    dest = site.joinpath(*parts[1:])
                    if member.isdir():
                        dest.mkdir(parents=True, exist_ok=True)
                    elif member.isfile():
                        dest.parent.mkdir(parents=True, exist_ok=True)
                        dest.write_bytes(tar.extractfile(member).read())
                    else:
                        raise RuntimeError("制品包含非普通文件")
            for name in ["index.html", "journal.html", "content-review.html", "model.js", "monthly-guide.js",
                         "growth.js", "growth-lms.json", "tips.js", "style.css",
                         "assets/jiabao-logo.jpg", "assets/feeding-family.png", "assets/sleep-family.png",
                         "assets/development-family.png", "assets/tooth-care-family.png"]:
                if not (site / name).is_file():
                    raise RuntimeError("缺少页面资源：" + name)
            for script in ["model.js", "growth.js", "monthly-guide.js"]:
                subprocess.check_call(["node", "--check", str(site / script)])
            validation = (
                "const g=require(process.argv[1]); if(g.months.length!==84)throw Error('months');"
                "g.months.forEach((m,i)=>{if(m.age!==i)throw Error('month order');"
                "for(const k of ['vaccination','optional','feeding','development','teeth','sleep','care',"
                "'preparation','activity','concern'])if(!m[k])throw Error(k);"
                "for(const s of ['girl','boy'])for(const k of ['weight','height'])"
                "if(!Number.isFinite(m.growth[s][k]))throw Error('growth');});console.log(g.version)"
            )
            content_version = subprocess.check_output(["node", "-e", validation,
                                                       str(site / "monthly-guide.js")], text=True).strip()
            for html in site.glob("*.html"):
                for link in re.findall(r'(?:src|href)="([^"#]+)"', html.read_text()):
                    if "://" not in link and not (site / link.split("#")[0]).is_file():
                        raise RuntimeError("页面资源缺失：" + link)
            hashes = {str(p.relative_to(site)): hashlib.sha256(p.read_bytes()).hexdigest()
                      for p in site.rglob("*") if p.is_file()}
            (site / "health.json").write_text(json.dumps({"ok": True, "revision": revision,
                "content_version": content_version, "months": 84, "mode": "content-review"}))
            (stage / ".revision").write_text(revision)
            (stage / "manifest.json").write_text(json.dumps(hashes, indent=2))
            stage.rename(release)
    source = Path(__file__).resolve().parent
    shutil.copyfile(source / "manage_nginx.py", root / "manage.py")
    for folder in ["client_temp", "proxy_temp", "fastcgi_temp", "uwsgi_temp", "scgi_temp"]:
        (root / "run" / folder).mkdir(exist_ok=True)
    config = (source / "nginx.conf.template").read_text().replace("__SERVICE_ROOT__", str(root))
    config = config.replace("__WEB_ROOT__", str(root / "current/site"))
    config = config.replace("__BIND_ADDRESS__", args.bind).replace("__PORT__", str(args.port))
    candidate = root / "run/nginx-candidate.conf"
    candidate.write_text(config)
    subprocess.check_call([nginx, "-e", str(root / "logs/error.log"), "-t",
                           "-p", str(root) + "/", "-c", str(candidate)])
    if not previous:
        with socket.socket() as sock:
            sock.bind((args.bind, args.port))
    config_path = root / "nginx.conf"
    old_config = config_path.read_text() if config_path.exists() else None
    status = subprocess.run([sys.executable, str(root / "manage.py"), "status"], capture_output=True, text=True)
    running = status.returncode == 0
    try:
        switch(current, release)
        config_path.write_text(config)
        subprocess.check_call([sys.executable, str(root / "manage.py"), "reload" if running else "start"])
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        url = "http://{}:{}/".format(args.bind, args.port)
        deadline = time.monotonic() + 10
        while True:
            try:
                with opener.open(url + "health.json", timeout=3) as response:
                    info = json.load(response)
                if info["revision"] == revision and info["months"] == 84:
                    break
            except OSError:
                if time.monotonic() >= deadline:
                    raise
            if time.monotonic() >= deadline:
                raise RuntimeError("运行版本或内容范围不一致")
            time.sleep(0.25)
        with opener.open(url + "content-review.html", timeout=10) as response:
            if response.status != 200:
                raise RuntimeError("评审页不可读取")
    except Exception:
        if previous:
            switch(current, previous)
            if old_config:
                config_path.write_text(old_config)
            subprocess.run([sys.executable, str(root / "manage.py"), "reload" if running else "start"])
        else:
            subprocess.run([sys.executable, str(root / "manage.py"), "stop"], capture_output=True)
        raise
    if previous and previous != release:
        switch(root / "previous", previous)
    cron = subprocess.run(["crontab", "-l"], capture_output=True, text=True)
    if cron.returncode not in (0, 1):
        raise RuntimeError("无法读取用户crontab")
    marker = "# baby-growth-service"
    lines = [line for line in cron.stdout.splitlines() if marker not in line]
    start = " ".join(shlex.quote(x) for x in [sys.executable, str(root / "manage.py"), "start", "--wait"])
    lines.append("@reboot " + start + " >> " + shlex.quote(str(root / "logs/startup.log")) + " 2>&1 " + marker)
    subprocess.run(["crontab", "-"], input="\n".join(lines) + "\n", text=True, check=True)
    report = {"ok": True, "revision": revision, "service_root": str(root), "url": url,
              "review_url": url + "content-review.html", "autostart_configured": True,
              "deployed_at": time.time()}
    (root / "deployment.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report))


if __name__ == "__main__":
    main()
