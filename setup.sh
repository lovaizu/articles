#!/bin/bash
# What a worktree of this repository needs before anyone can work in it.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
trap 'echo "setup.sh: $step failed, for the cause printed above. Fix that cause, then run ./setup.sh again." >&2' ERR

# The installer of mise puts it here, which isn't on every PATH.
PATH="$PATH:$HOME/.local/bin"
if ! command -v mise >/dev/null; then
  step="installing mise from https://mise.run"
  curl -fsSL https://mise.run | sh
fi

step="installing the tools that mise pins"
mise install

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
