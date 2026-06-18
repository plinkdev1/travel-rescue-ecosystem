#!/usr/bin/env bash
# =====================================================================
#  Push this ENTIRE folder, fresh and complete, to your git remote.
#  (A zip can't contain git history, so this sets it up in one shot.)
#
#  USAGE (from inside this folder):
#    ./PUSH-TO-GIT.sh <remote-url> [branch]
#  e.g.
#    ./PUSH-TO-GIT.sh https://github.com/plinkdev1/<your-rebound-repo>.git main
# =====================================================================
set -euo pipefail
cd "$(dirname "$0")"

REMOTE="${1:?Pass your git remote URL, e.g. https://github.com/plinkdev1/<your-rebound-repo>.git}"
BRANCH="${2:-main}"

[ -d .git ] || git init -q

# Local commit identity so commit can't fail on a fresh machine.
git config user.email >/dev/null 2>&1 || { git config user.email "dev@rebound.local"; git config user.name "Travel Rescue Dev"; }

git add -A
git commit -m "Travel Rescue ecosystem bundle - full snapshot" || true
git branch -M "$BRANCH"

if git remote | grep -qx origin; then git remote set-url origin "$REMOTE"; else git remote add origin "$REMOTE"; fi

git push -u origin "$BRANCH" --force
echo "Done. Pushed the full bundle to $REMOTE ($BRANCH)"
