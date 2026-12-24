#!/usr/bin/env bash
# Deploys the websites to Vercel production ONE AT A TIME (decided 2026-12-24), so the small Supabase database never
# builds several websites at once and a bad change stops at the first website. Vercel's deploy-on-push is off for them
# (`git.deploymentEnabled: false` in each apps/<site>/vercel.json); this script is how they go live.
#
#   pnpm deploy:sites                     every website changed since its last deploy, in deploy/sites.json's order
#   pnpm deploy:sites langtang web        only these, in this order, changed or not
#   pnpm deploy:sites --dry-run           show what would be deployed, deploy nothing
#   options: --yes (don't ask before each website)  --force (deploy unchanged websites too)
#
# Each website: `vercel deploy --prod` from the repo root (Vercel builds it with the project's own Root Directory and
# env vars, as a push did), wait for the build, check the live address as a browser and as PageSpeed, mark the commit
# with the tag deployed/<id>, then wait DEPLOY_COOLDOWN seconds (default 60) before the next one. Any failure stops.
# Needs the Vercel CLI logged in (`vercel login`) or VERCEL_TOKEN; VERCEL_SCOPE picks the team if it isn't the default.
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
SITES_FILE="deploy/sites.json"
VERCEL="${VERCEL_CLI:-vercel}"
COOLDOWN="${DEPLOY_COOLDOWN:-60}"
# What a website's build depends on: its own folder and the shared code (the paths the old ignore step compared).
SHARED_PATHS=(packages package.json pnpm-lock.yaml pnpm-workspace.yaml)
BROWSER_UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36"
PAGESPEED_UA="Mozilla/5.0 (Linux; Android 11) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Mobile Safari/537.36 Chrome-Lighthouse"

DRY_RUN=false; ASSUME_YES=false; FORCE=false; CHOSEN=()
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=true ;;
    --yes) ASSUME_YES=true ;;
    --force) FORCE=true ;;
    -*) echo "Unknown option: $arg" >&2; exit 2 ;;
    *) CHOSEN+=("$arg") ;;
  esac
done

# One line per website: "id dir project url", in the file's order.
site_lines() { node -e 'for (const s of require(process.argv[1]).sites) console.log([s.id, s.dir, s.project, s.url].join(" "))' "$ROOT/$SITES_FILE"; }
site_line() { site_lines | awk -v id="$1" '$1 == id'; }

vercel_args() {
  local args=()
  [ -n "${VERCEL_TOKEN:-}" ] && args+=(--token "$VERCEL_TOKEN")
  [ -n "${VERCEL_SCOPE:-}" ] && args+=(--scope "$VERCEL_SCOPE")
  echo "${args[@]+"${args[@]}"}"
}

has_changed() { # id dir
  local tag="deployed/$1"
  git rev-parse -q --verify "refs/tags/$tag" >/dev/null || return 0
  ! git diff --quiet "$tag" HEAD -- "$2" "${SHARED_PATHS[@]}"
}

check_url() { # url user-agent label
  local code time
  for try in 1 2 3; do
    read -r code time < <(curl -sS -o /dev/null -w "%{http_code} %{time_total}" --max-time 15 -A "$2" "$1" 2>/dev/null || echo "000 15")
    if [ "$code" = "200" ]; then echo "    ✓ $3: HTTP 200 in ${time}s"; return 0; fi
    echo "    … $3: HTTP $code after ${time}s (try $try of 3)"; sleep 10
  done
  return 1
}

# The websites to deploy, in order.
if [ ${#CHOSEN[@]} -gt 0 ]; then
  QUEUE=()
  for id in "${CHOSEN[@]}"; do
    [ -n "$(site_line "$id")" ] || { echo "No website \"$id\" in $SITES_FILE." >&2; exit 2; }
    QUEUE+=("$id")
  done
else
  QUEUE=()
  while read -r id dir _ _; do
    if $FORCE || has_changed "$id" "$dir"; then QUEUE+=("$id"); fi
  done < <(site_lines)
fi
[ ${#QUEUE[@]} -gt 0 ] || { echo "Nothing changed since each website's last deploy."; exit 0; }
echo "Deploy order: ${QUEUE[*]}"
$DRY_RUN && { echo "(dry run: nothing deployed)"; exit 0; }

# The CLI uploads the working folder, not the commit: only deploy what is committed and pushed.
[ -z "$(git status --porcelain)" ] || { echo "Commit or stash your changes first: the CLI would upload them." >&2; exit 1; }
git fetch -q origin
[ "$(git rev-parse HEAD)" = "$(git rev-parse '@{u}')" ] || { echo "Push this branch first, so the websites run code that is in git." >&2; exit 1; }
# shellcheck disable=SC2046
$VERCEL whoami $(vercel_args) >/dev/null || { echo "Log in with \`vercel login\` or set VERCEL_TOKEN." >&2; exit 1; }

COUNT=0
for id in "${QUEUE[@]}"; do
  read -r _ dir project url < <(site_line "$id")
  COUNT=$((COUNT + 1))
  if [ "$COUNT" -gt 1 ]; then
    echo "Waiting ${COOLDOWN}s so the database settles…"; sleep "$COOLDOWN"
    if ! $ASSUME_YES; then
      read -r -p "Deploy $id ($url) now? [y/N] " answer
      [[ "$answer" =~ ^[Yy]$ ]] || { echo "Stopped before $id."; exit 0; }
    fi
  fi
  echo "▶ [$COUNT/${#QUEUE[@]}] $id → Vercel project \"$project\""
  # shellcheck disable=SC2046
  $VERCEL project inspect "$project" $(vercel_args) >/dev/null 2>&1 \
    || { echo "  ✗ No Vercel project \"$project\": fix its name in $SITES_FILE." >&2; exit 1; }
  # shellcheck disable=SC2046
  if ! $VERCEL deploy --prod --yes --project "$project" $(vercel_args); then
    echo "  ✗ $id: the build failed. Its live website is unchanged. Stopping here." >&2; exit 1
  fi
  if ! check_url "$url" "$BROWSER_UA" "browser" || ! check_url "$url" "$PAGESPEED_UA" "PageSpeed"; then
    echo "  ✗ $id: deployed, but $url doesn't answer as it should. Stopping here." >&2; exit 1
  fi
  git tag -f "deployed/$id" HEAD >/dev/null
  git push -q -f origin "refs/tags/deployed/$id" || echo "  (couldn't push the tag deployed/$id; it is kept on this computer)"
  echo "  ✓ $id is live."
done
echo "Done: ${QUEUE[*]}"
