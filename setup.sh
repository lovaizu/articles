#!/bin/bash
# What a worktree of this repository needs before anyone can work in it.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
trap 'echo "setup.sh: $step failed, for the cause printed above. Fix that cause, then run ./setup.sh again." >&2' ERR

# Asked before this script adds to PATH, which the caller's shell doesn't see.
caller_has_mise=true
command -v mise >/dev/null || caller_has_mise=false

# The installer of mise puts it here, which isn't on every PATH.
PATH="$PATH:$HOME/.local/bin"
if ! command -v mise >/dev/null; then
  step="installing mise from https://mise.run"
  curl -fsSL https://mise.run | sh
fi

step="installing the tools that mise pins"
# A newer mise would otherwise rewrite mise.lock in each worktree.
mise install --locked

step="installing the npm packages of package-lock.json"
mise exec node -- npm ls >/dev/null 2>&1 || mise exec node -- npm ci

step="installing the git hooks"
# lefthook keeps its clone of lovaizu/repofiles, which lefthook.yml names,
# at this path.
checks_install="$(git rev-parse --git-path info/lefthook-remotes/repofiles-main/install.sh)"
if [ ! -e "$(git rev-parse --git-path hooks/pre-commit)" ] || [ ! -e "$checks_install" ]; then
  mise exec lefthook -- lefthook install
fi

# Without this, the first commit waits while the checks download their tools.
step="installing the tools of the prose checks"
"$checks_install"

if ! "$caller_has_mise"; then
  # The settings of a shell are the person's own, so they add the line.
  echo
  echo "setup.sh: mise isn't on PATH. Run this line in this shell, and add it to your shell's settings:"
  echo 'export PATH="$HOME/.local/share/mise/shims:$HOME/.local/bin:$PATH"'
fi
