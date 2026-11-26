#!/usr/bin/env python3
"""Sync committed source with SSH Git, then publish the exact revision."""
import argparse
import shlex
import subprocess
from pathlib import Path


def run(argv):
    return subprocess.check_output(argv, text=True).strip()


def remote(host, argv):
    return run(["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=15", host,
                " ".join(shlex.quote(str(value)) for value in argv)])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", required=True)
    parser.add_argument("--root", required=True)
    parser.add_argument("--bind", required=True)
    parser.add_argument("--port", type=int, required=True)
    args = parser.parse_args()
    repo = Path(__file__).resolve().parent.parent
    if run(["git", "-C", str(repo), "status", "--porcelain"]):
        raise SystemExit("先提交本地修改，再同步部署")
    revision = run(["git", "-C", str(repo), "rev-parse", "HEAD"])
    setup = (
        "import pathlib,subprocess,sys; r=pathlib.Path(sys.argv[1]); "
        "r.mkdir(parents=True,exist_ok=True,mode=0o700); p=r/'repo.git'; "
        "subprocess.check_call(['git','init','--bare',str(p)]) if not p.exists() else None"
    )
    remote(args.host, ["python3", "-c", setup, args.root])
    url = args.host + ":" + str(Path(args.root) / "repo.git")
    existing = subprocess.run(["git", "-C", str(repo), "remote", "get-url", "ag_machine2"],
                              capture_output=True, text=True)
    if existing.returncode:
        subprocess.check_call(["git", "-C", str(repo), "remote", "add", "ag_machine2", url])
    elif existing.stdout.strip() != url:
        raise SystemExit("已有 ag_machine2 remote 指向其他位置，未覆盖")
    subprocess.check_call(["git", "-C", str(repo), "-c", "submodule.recurse=false", "push",
                           "ag_machine2", "HEAD:refs/heads/main"])
    checkout = str(Path(args.root) / "checkout")
    checkout_script = (
        "import pathlib,subprocess,sys; r=pathlib.Path(sys.argv[1]); sha=sys.argv[2]; "
        "p=r/'checkout'; subprocess.check_call(['git','--git-dir',str(r/'repo.git'),"
        "'worktree','add','--detach',str(p),sha]) if not p.exists() else None; "
        "assert not subprocess.check_output(['git','-C',str(p),'status','--porcelain'],"
        "text=True),'远端源码有未提交修改'; "
        "subprocess.check_call(['git','-C',str(p),'checkout','--detach',sha])"
    )
    remote(args.host, ["python3", "-c", checkout_script, args.root, revision])
    print(remote(args.host, ["python3", str(Path(checkout) / "scripts/server_deploy.py"),
                             "--root", args.root, "--revision", revision,
                             "--bind", args.bind, "--port", args.port]))


if __name__ == "__main__":
    main()
