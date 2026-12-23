#!/usr/bin/env bash
# Hält die Branches „dev“ und „prod“ synchron (lokal ausführen, nicht auf dem Server).
#
#   ./deploy/sync-branches.sh            dev → prod veröffentlichen (mit Rückfrage)
#   ./deploy/sync-branches.sh --dry-run  nur anzeigen, was passieren würde
#   ./deploy/sync-branches.sh --yes      ohne Rückfrage (z. B. für Skripte)
#   ./deploy/sync-branches.sh --no-checks  Typecheck/Build überspringen
#
# Ablauf:
#   1. Arbeitsverzeichnis muss sauber sein, dev und prod werden von GitHub geholt
#   2. Hotfixes, die direkt auf prod liegen, werden zuerst in dev übernommen
#   3. astro check + Build auf dev
#   4. prod wird per Fast-Forward auf dev gesetzt (nie Force-Push)
#   5. beide Branches werden nach GitHub gepusht → der Server holt prod automatisch
#
# Ohne eingerichtetes GitHub-Remote („origin“) arbeitet das Skript nur lokal.

set -euo pipefail

DEV=dev
PROD=prod
DRY=false
YES=false
CHECKS=true
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY=true ;;
    --yes|-y) YES=true ;;
    --no-checks) CHECKS=false ;;
    -h|--help) sed -n '2,17p' "$0"; exit 0 ;;
    *) echo "Unbekannte Option: $arg"; exit 2 ;;
  esac
done

cd "$(git rev-parse --show-toplevel)"

say() { printf '\033[1m→ %s\033[0m\n' "$*"; }
die() { printf '\033[31mFehler: %s\033[0m\n' "$*"; exit 1; }
run() { if $DRY; then echo "  (dry-run) $*"; else "$@"; fi; }

[ -z "$(git status --porcelain)" ] || die "Es gibt nicht committete Änderungen. Bitte erst committen oder stashen."
START_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
trap 'git checkout --quiet "$START_BRANCH" 2>/dev/null || true' EXIT

HAS_REMOTE=false
if git remote get-url origin >/dev/null 2>&1; then
  HAS_REMOTE=true
  say "Hole aktuellen Stand von GitHub"
  git fetch --quiet origin
fi

# Fehlende lokale Branches (z. B. nach frischem Clone) von GitHub anlegen
for b in "$DEV" "$PROD"; do
  if ! git show-ref --verify --quiet "refs/heads/$b"; then
    if $HAS_REMOTE && git show-ref --verify --quiet "refs/remotes/origin/$b"; then
      say "Lege lokalen Branch $b von origin/$b an"
      git branch --quiet --track "$b" "origin/$b"
    else
      die "Branch '$b' fehlt (lokal und auf GitHub)."
    fi
  fi
done

if $HAS_REMOTE; then
  for b in "$DEV" "$PROD"; do
    if git show-ref --verify --quiet "refs/remotes/origin/$b"; then
      if ! git merge-base --is-ancestor "origin/$b" "$b"; then
        if git merge-base --is-ancestor "$b" "origin/$b"; then
          say "Aktualisiere lokales $b von origin/$b"
          if [ "$(git rev-parse --abbrev-ref HEAD)" = "$b" ]; then
            run git merge --ff-only --quiet "origin/$b"
          else
            run git fetch --quiet . "origin/$b:$b"
          fi
        else
          die "Lokales '$b' und 'origin/$b' sind auseinandergelaufen. Bitte manuell zusammenführen."
        fi
      fi
    fi
  done
else
  say "Kein GitHub-Remote 'origin' eingerichtet – synchronisiere nur lokal."
fi

# --- 2. Hotfixes von prod nach dev übernehmen --------------------------------
HOTFIXES="$(git log --oneline "$DEV..$PROD")"
if [ -n "$HOTFIXES" ]; then
  say "Auf $PROD liegen Commits, die in $DEV fehlen (Hotfixes) – übernehme sie zuerst nach $DEV:"
  echo "$HOTFIXES" | sed 's/^/    /'
  if ! $DRY; then
    git checkout --quiet "$DEV"
    if ! git merge --no-edit --quiet "$PROD"; then
      git merge --abort || true
      die "Konflikt beim Übernehmen von $PROD nach $DEV. Bitte manuell lösen: git checkout $DEV && git merge $PROD"
    fi
  fi
fi

# --- 3. Was wird veröffentlicht? ----------------------------------------------
RELEASE="$(git log --oneline "$PROD..$DEV")"
if [ -z "$RELEASE" ] && ! $DRY; then
  say "$PROD ist bereits auf dem Stand von $DEV – nichts zu veröffentlichen."
  if $HAS_REMOTE; then git push --quiet origin "$DEV" "$PROD"; fi
  exit 0
fi
say "Diese Commits gehen von $DEV nach $PROD:"
echo "${RELEASE:-    (keine)}" | sed 's/^/    /'

# --- 4. Prüfungen ---------------------------------------------------------------
if $CHECKS; then
  say "Prüfe $DEV (astro check + Build)"
  if ! $DRY; then
    git checkout --quiet "$DEV"
    (cd web && ASTRO_TELEMETRY_DISABLED=1 npx --no-install astro check) || die "Typecheck fehlgeschlagen – nichts veröffentlicht."
    (cd web && ASTRO_TELEMETRY_DISABLED=1 npm run --silent build >/dev/null) || die "Build fehlgeschlagen – nichts veröffentlicht."
  fi
fi

if ! $YES && ! $DRY; then
  read -r -p "Jetzt nach $PROD veröffentlichen? (j/N) " ok
  [ "$ok" = "j" ] || [ "$ok" = "J" ] || { echo "Abgebrochen."; exit 1; }
fi

# --- 5. prod vorspulen und pushen ---------------------------------------------
say "Setze $PROD auf $DEV (Fast-Forward)"
if ! $DRY; then
  [ "$(git rev-parse --abbrev-ref HEAD)" = "$PROD" ] && git checkout --quiet "$DEV"
  git fetch --quiet . "$DEV:$PROD" || die "$PROD lässt sich nicht vorspulen."
fi

if $HAS_REMOTE; then
  say "Pushe $DEV und $PROD nach GitHub"
  run git push --quiet origin "$DEV" "$PROD"
  say "Fertig. Der Server übernimmt $PROD beim nächsten Update-Lauf (≤ 5 Minuten)."
else
  say "Fertig (nur lokal). Nach dem Einrichten von GitHub: git push origin $DEV $PROD"
fi
