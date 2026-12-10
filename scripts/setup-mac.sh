#!/usr/bin/env bash
# Malhar Live — one-time setup on a Mac.
# Safe to run more than once: it only fixes what is missing.
set -uo pipefail

REPO="malharsings-ops/malhar-live"
DIR="$HOME/malhar-live"

bold() { printf "\033[1m%s\033[0m\n" "$1"; }
ok()   { printf "  \033[32m✓\033[0m %s\n" "$1"; }
warn() { printf "  \033[33m!\033[0m %s\n" "$1"; }
bad()  { printf "  \033[31m✗\033[0m %s\n" "$1"; }
step() { printf "\n\033[1m%s\033[0m\n" "$1"; }

bold "Malhar Live — setup"
echo "This checks everything you need and fixes what is missing."

# ---------- 1. Command line tools ----------
step "1. Developer tools"
if ! xcode-select -p >/dev/null 2>&1; then
  warn "Apple's command line tools are missing. A window will open — click Install,"
  warn "wait for it to finish, then run this script again."
  xcode-select --install 2>/dev/null
  exit 1
fi
ok "command line tools"

# ---------- 2. Homebrew ----------
step "2. Homebrew"
if ! command -v brew >/dev/null 2>&1; then
  warn "Homebrew is missing. Installing it (it will ask for your Mac password)."
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)" || {
    bad "Homebrew install failed. Install it yourself from https://brew.sh then re-run."; exit 1; }
  for p in /opt/homebrew/bin/brew /usr/local/bin/brew; do [ -x "$p" ] && eval "$($p shellenv)"; done
fi
ok "homebrew $(brew --version | head -1 | awk '{print $2}')"

# ---------- 3. Node ----------
step "3. Node.js"
need_node=1
if command -v node >/dev/null 2>&1; then
  major=$(node -v | sed 's/v\([0-9]*\).*/\1/')
  [ "$major" -ge 18 ] && need_node=0 || warn "node $(node -v) is too old, need 18+"
fi
if [ "$need_node" -eq 1 ]; then
  echo "  installing node…"
  brew install node || { bad "node install failed"; exit 1; }
fi
ok "node $(node -v)"

# ---------- 4. GitHub CLI ----------
step "4. GitHub CLI"
command -v gh >/dev/null 2>&1 || { echo "  installing gh…"; brew install gh || { bad "gh install failed"; exit 1; }; }
ok "gh $(gh --version | head -1 | awk '{print $3}')"

# ---------- 5. Sign in to GitHub ----------
step "5. GitHub sign-in"
if gh auth status >/dev/null 2>&1; then
  ok "signed in as $(gh api user -q .login 2>/dev/null || echo 'unknown')"
else
  warn "Not signed in. A browser will open."
  echo "  Choose:  GitHub.com  →  HTTPS  →  Yes (authenticate Git)  →  Login with a web browser"
  echo "  Copy the one-time code it shows, paste it in the browser, approve."
  echo
  gh auth login || { bad "Sign-in did not complete. Run: gh auth login"; exit 1; }
  ok "signed in as $(gh api user -q .login 2>/dev/null || echo 'unknown')"
fi

# make git itself use that sign-in — this is the bit that fixes 'cannot push'
gh auth setup-git >/dev/null 2>&1 && ok "git is now using your GitHub sign-in"

# ---------- 6. Can you actually push? ----------
step "6. Access to the repository"
perm=$(gh repo view "$REPO" --json viewerPermission -q .viewerPermission 2>/dev/null || echo "NONE")
case "$perm" in
  ADMIN|MAINTAIN|WRITE)
    ok "you have $perm access — you can push" ;;
  READ)
    bad "You can read $REPO but NOT push."
    echo "     Ask the repo owner to add you: the repo on github.com →"
    echo "     Settings → Collaborators and teams → Add people → your username → Write"
    echo "     Then run this script again." ; exit 1 ;;
  *)
    bad "Cannot see $REPO at all."
    echo "     Either the name is wrong, or your account has not been given access."
    echo "     Ask the owner to invite you, then run this script again." ; exit 1 ;;
esac

# ---------- 7. Get the code ----------
step "7. The project"
if [ -d "$DIR/.git" ]; then
  ok "already at $DIR"
  git -C "$DIR" pull --ff-only >/dev/null 2>&1 && ok "updated to the latest" || warn "could not fast-forward — you may have local changes"
else
  git clone "https://github.com/$REPO.git" "$DIR" >/dev/null 2>&1 || { bad "clone failed"; exit 1; }
  ok "downloaded to $DIR"
fi

step "8. Dependencies"
( cd "$DIR" && npm install --silent ) && ok "installed" || { bad "npm install failed"; exit 1; }

# ---------- Done ----------
printf "\n\033[1;32mAll set.\033[0m\n\n"
echo "To see the site on your own machine:"
echo "    cd $DIR && npm run dev        → then open http://localhost:3000"
echo
echo "To put changes live:"
echo "    cd $DIR && ./scripts/publish.sh \"what you changed\""
echo
echo "To work with Claude:"
echo "    cd $DIR && claude"
