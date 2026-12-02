#!/usr/bin/env python3
"""Append a real development note and optionally commit/push it."""
from __future__ import annotations

import argparse
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def run_git(*args: str, check: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["git", *args], cwd=ROOT, text=True, encoding="utf-8",
        errors="replace", capture_output=True, check=check,
    )


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Add a dated development note, then commit and push it."
    )
    parser.add_argument("--message", help="Optional descriptive commit message")
    parser.add_argument("--no-push", action="store_true", help="Save the note without committing or pushing")
    parser.add_argument("note", nargs="+", help="A real thing you learned, changed, or investigated")
    args = parser.parse_args()
    note = " ".join(args.note).replace("\\n", "\n").strip()
    if not note:
        parser.error("기록 내용이 비어 있습니다.")

    day = date.today().isoformat()
    path = ROOT / "devlog" / f"{day}.md"
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("a", encoding="utf-8", newline="\n") as file:
        if path.stat().st_size:
            file.write("\n")
        file.write(f"- {note.replace(chr(10), chr(10) + '  ')}\n")
    print(f"기록 저장: {path.relative_to(ROOT)}")

    if args.no_push:
        print("저장만 했습니다. 검토 후 직접 커밋하고 푸시하세요.")
        return 0

    status = run_git("status", "--porcelain", "--", "devlog")
    if not status.stdout.strip():
        print("커밋할 기록 변경이 없습니다.")
        return 0

    staged = run_git("add", "--", str(path.relative_to(ROOT)))
    if staged.returncode:
        print(staged.stderr, file=sys.stderr)
        return staged.returncode

    commit_message = args.message or f"docs: record development log for {day}"
    commit = run_git("commit", "-m", commit_message, check=False)
    if commit.returncode:
        print(commit.stdout, end="")
        print(commit.stderr, end="", file=sys.stderr)
        return commit.returncode
    print(commit.stdout, end="")

    push = run_git("push", "-u", "origin", "HEAD", check=False)
    if push.returncode:
        print(push.stderr, end="", file=sys.stderr)
        print("커밋은 로컬에 저장됐습니다. 인증과 remote를 확인한 뒤 `git push`를 실행하세요.", file=sys.stderr)
        return push.returncode
    print(push.stderr, end="")
    print("GitHub에 푸시했습니다.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

