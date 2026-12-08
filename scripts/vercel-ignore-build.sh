#!/usr/bin/env bash
# Vercel's "Ignored Build Step" for a website (each app's vercel.json runs it from the app's folder, its Root Directory).
# Exit 0 skips the build, exit 1 builds. A website builds only when its own app, the shared packages or the workspace
# files changed since its last successful deployment (decided 2026-12-08: a push used to build all nine websites at
# once, and their reads timed out the shared database). When that deployment can't be compared, it builds.
set -u

APP_DIR="$(pwd)"
ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || { echo "No git history: building."; exit 1; }
APP_PATH="${APP_DIR#"$ROOT"/}"
PREVIOUS="${VERCEL_GIT_PREVIOUS_SHA:-}"

if [ -z "$PREVIOUS" ]; then
  echo "No earlier deployment to compare with: building."
  exit 1
fi

# Vercel clones only the latest commits; fetch the last deployed one when it isn't there.
if ! git -C "$ROOT" cat-file -e "${PREVIOUS}^{commit}" 2>/dev/null; then
  git -C "$ROOT" fetch --quiet --depth=1 origin "$PREVIOUS" 2>/dev/null || { echo "Last deployment $PREVIOUS not found: building."; exit 1; }
fi

if git -C "$ROOT" diff --quiet "$PREVIOUS" HEAD -- "$APP_PATH" packages package.json pnpm-lock.yaml pnpm-workspace.yaml; then
  echo "Nothing for $APP_PATH changed since $PREVIOUS: skipping the build."
  exit 0
fi

echo "$APP_PATH or shared code changed since $PREVIOUS: building."
exit 1
