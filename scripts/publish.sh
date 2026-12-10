#!/usr/bin/env bash
# Put changes live. Checks everything first; stops before pushing if anything is broken.
# Usage:  ./scripts/publish.sh "what you changed"
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

ok()  { printf "  \033[32m✓\033[0m %s\n" "$1"; }
bad() { printf "  \033[31m✗\033[0m %s\n" "$1"; }
step(){ printf "\n\033[1m%s\033[0m\n" "$1"; }

MSG="${1:-}"
if [ -z "$MSG" ]; then
  bad "Say what you changed, in quotes."
  echo '     ./scripts/publish.sh "updated the phone number"'
  exit 1
fi

if [ -z "$(git status --porcelain)" ]; then
  echo "Nothing has changed — nothing to publish."; exit 0
fi

step "What you changed"
git status --short

step "1. Getting anyone else's changes first"
git pull --rebase --autostash || {
  bad "Pull failed. Someone else changed the same lines."
  echo "     Run: git status   and fix the conflicts, or ask for help before retrying."
  exit 1; }
ok "up to date"

step "2. Checking the code"
npx tsc --noEmit || { bad "TypeScript errors — not publishing. Fix them and try again."; exit 1; }
ok "types fine"

step "3. Building the site"
npx next build >/tmp/malhar-build.log 2>&1 || {
  bad "The build failed — not publishing, the live site is untouched."
  tail -25 /tmp/malhar-build.log
  exit 1; }
ok "build passed"

step "4. Publishing"
git add -A
git commit -q -m "$MSG" || { bad "Nothing to commit."; exit 1; }
git push || { bad "Push failed. Run ./scripts/setup-mac.sh to fix your GitHub sign-in."; exit 1; }
ok "pushed"

printf "\n\033[1;32mLive in about a minute\033[0m at https://malharlive.com\n"
echo "If it still looks old, open it in a private window — your browser is caching it."
