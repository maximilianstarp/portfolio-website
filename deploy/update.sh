#!/usr/bin/env bash
# Läuft auf dem Server: holt die neueste Version des Branches „prod“ von GitHub
# und spielt sie ein – aber nur, wenn es tatsächlich neue Commits gibt.
#
#   ./deploy/update.sh            normaler Lauf (per cron alle 3 Minuten)
#   ./deploy/update.sh --force    neu bauen/starten, auch ohne neue Commits
#
# Ablauf: fetch → fast-forward → Image bauen (Website bleibt online) →
# Container austauschen → Health-Check. Schlägt der Build fehl, läuft die alte
# Version weiter. Startet die neue Version nicht, wird automatisch auf den
# vorherigen Stand zurückgesetzt. Eine fehlgeschlagene Version wird erst bei
# einem neuen Commit (oder mit --force) erneut versucht.
# Statische Seite ohne Datenbank: kein Backup nötig.
#
# Einstellungen (optional, per Umgebungsvariable):
#   DEPLOY_BRANCH  (Standard: prod)

set -euo pipefail

# Das ganze Skript steckt in main(): bash liest es so vollständig ein, bevor
# `git merge` eine neue Version dieser Datei auf die Platte schreibt.
main() {
  cd "$(dirname "$0")/.."

  local branch="${DEPLOY_BRANCH:-prod}"
  local force=false
  [ "${1:-}" = "--force" ] && force=true

  # Nie zwei Läufe gleichzeitig (cron + manuell)
  exec 9>"/tmp/portfolio-update.lock"
  if ! flock -n 9; then
    log "Ein anderer Update-Lauf ist noch aktiv – übersprungen."
    exit 0
  fi

  [ -f .env ] || die ".env fehlt in $(pwd)"

  local current
  current="$(git rev-parse --abbrev-ref HEAD)"
  [ "$current" = "$branch" ] || die "Server steht auf Branch '$current', erwartet '$branch'."

  if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
    die "Lokale Änderungen im Server-Checkout – bitte prüfen (git status). Abbruch."
  fi

  git fetch --quiet origin "$branch"
  local old new
  old="$(git rev-parse HEAD)"
  new="$(git rev-parse "origin/$branch")"

  if [ "$old" = "$new" ] && ! $force; then
    exit 0 # nichts zu tun – bewusst ohne Ausgabe, damit das Log ruhig bleibt
  fi

  local failed_file=".update-failed"
  if [ -f "$failed_file" ] && [ "$(cat "$failed_file")" = "$new" ] && ! $force; then
    exit 0
  fi

  if ! git merge-base --is-ancestor "$old" "$new"; then
    die "origin/$branch ist kein Nachfolger des aktuellen Stands (Force-Push?). Bitte manuell prüfen."
  fi

  if [ "$old" != "$new" ]; then
    log "Neue Version ${old:0:7} → ${new:0:7}:"
    git log --oneline "$old..$new" | sed 's/^/    /'
  else
    log "Erzwungener Neuaufbau von ${old:0:7}."
  fi

  # bewusst global, damit der EXIT-Trap die Datei findet
  out="$(mktemp)"
  trap 'rm -f "$out"' EXIT

  git merge --ff-only --quiet "origin/$branch"

  # 1) Erst bauen – die laufende Website bleibt dabei unverändert online.
  log "Baue neue Version …"
  if ! docker compose build app >"$out" 2>&1; then
    log "✗ Build fehlgeschlagen – Website läuft unverändert mit ${old:0:7} weiter."
    show_output
    git reset --keep "$old"
    echo "$new" >"$failed_file"
    exit 1
  fi

  # 2) Container austauschen und prüfen
  log "Starte neue Version …"
  if docker compose up -d --remove-orphans app >"$out" 2>&1 && healthy; then
    log "✓ Version ${new:0:7} läuft."
    rm -f "$failed_file"
    docker image prune -f >/dev/null 2>&1 || true
    exit 0
  fi

  log "✗ Neue Version startet nicht – setze auf ${old:0:7} zurück."
  show_output
  log "Container-Log (letzte Zeilen):"
  docker compose logs --tail=20 app 2>&1 | sed 's/^/    /' || true
  echo "$new" >"$failed_file"
  git reset --keep "$old"
  if docker compose up -d --build app >"$out" 2>&1 && healthy; then
    log "Vorherige Version ${old:0:7} läuft wieder. ${new:0:7} wird erst nach einem neuen Commit erneut versucht."
  else
    log "!! Auch die vorherige Version startet nicht. Bitte sofort manuell prüfen:"
    show_output
  fi
  exit 1
}

show_output() {
  log "Ausgabe (letzte Zeilen):"
  grep -vE '^(Step [0-9]| ---> |Removing intermediate|Removed intermediate| ?Running in|npm notice)' "$out" \
    | tail -15 | sed 's/^/    /' || true
}

log() { echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*"; }
die() { log "Fehler: $*"; exit 1; }

# Wartet bis zu 60 s darauf, dass nginx im App-Container mit HTTP 200 antwortet
# (Prüfung im Container, kein Host-Port nötig).
healthy() {
  for _ in $(seq 1 30); do
    if docker compose exec -T app wget -q -O /dev/null http://127.0.0.1:8080/ 2>/dev/null; then
      return 0
    fi
    sleep 2
  done
  log "Health-Check im Container antwortet nicht mit 200."
  return 1
}

main "$@"
