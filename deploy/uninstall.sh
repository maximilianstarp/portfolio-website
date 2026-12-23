#!/usr/bin/env bash
# Entfernt die Portfolio-Website vom Server – UNWIDERRUFLICH.
#
#   ./deploy/uninstall.sh              Probelauf: zeigt nur an, was gelöscht würde
#   ./deploy/uninstall.sh --wirklich   löscht tatsächlich (mit Bestätigung)
#
# Entfernt: Cronjob (deploy/update.sh), nginx-Konfiguration (mit Test + Reload),
# Zertifikat, Container, Image, Projektordner. Nicht: DNS bei Strato, GitHub-Repo
# (Hinweis am Ende).
#
# Umgebungsvariablen (optional): DOMAIN, APP_DIR, NGINX_CONF, CERTBOT_DIR, NGINX_CONTAINER

set -euo pipefail

main() {
  local domain="${DOMAIN:-max-starp.de}"
  local app_dir
  app_dir="$(cd "${APP_DIR:-$(dirname "$0")/..}" && pwd)"
  local nginx_conf="${NGINX_CONF:-/opt/infrastructure/nginx/conf.d/portfolio.conf}"
  local certbot_dir="${CERTBOT_DIR:-/opt/infrastructure/certbot}"
  local nginx_container="${NGINX_CONTAINER:-infrastructure-nginx}"
  local project="portfolio"
  local really=false
  [ "${1:-}" = "--wirklich" ] && really=true

  [ -f "$app_dir/docker-compose.yml" ] && grep -q "^name: $project$" "$app_dir/docker-compose.yml" \
    || die "$app_dir sieht nicht nach diesem Projekt aus – Abbruch."
  [ "$(printf %s "$app_dir" | tr -cd / | wc -c)" -ge 3 ] || die "Unsicherer Pfad $app_dir – Abbruch."

  echo "Folgendes wird entfernt:"
  echo "  Cronjob:    $(crontab -l 2>/dev/null | cron_match "$app_dir" | wc -l) Eintrag/Einträge für $app_dir"
  echo "  nginx:      $nginx_conf $( [ -f "$nginx_conf" ] && echo "(vorhanden)" || echo "(fehlt)")"
  echo "  Zertifikat: $domain $( [ -d "$certbot_dir/conf/live/$domain" ] && echo "(vorhanden)" || echo "(fehlt)")"
  echo "  Container:  $(docker ps -a --filter "label=com.docker.compose.project=$project" --format '{{.Names}}' | tr '\n' ' ')"
  echo "  Image:      portfolio-app"
  echo "  Ordner:     $app_dir"

  if ! $really; then
    echo; echo "Probelauf – nichts gelöscht. Zum Löschen: $0 --wirklich"; notes "$domain"; exit 0
  fi

  read -r -p "Zum Bestätigen die Domain eintippen ($domain): " answer
  [ "$answer" = "$domain" ] || die "Eingabe stimmt nicht – nichts gelöscht."

  log "1/5 Cronjob entfernen"
  if crontab -l >/dev/null 2>&1; then
    crontab -l | cron_match "$app_dir" -v \
      | grep -v -F "# Portfolio: prod alle" | crontab - || true
  fi

  log "2/5 nginx-Konfiguration entfernen"
  if [ -f "$nginx_conf" ]; then
    mv "$nginx_conf" "$nginx_conf.removed"
    if docker exec "$nginx_container" nginx -t >/dev/null 2>&1; then
      docker exec "$nginx_container" nginx -s reload
      rm -f "$nginx_conf.removed"
    else
      mv "$nginx_conf.removed" "$nginx_conf"
      die "nginx -t schlägt ohne die Datei fehl – zurückgelegt, bitte prüfen."
    fi
  fi

  log "3/5 Zertifikat löschen"
  if [ -d "$certbot_dir/conf/live/$domain" ]; then
    docker run --rm -v "$certbot_dir/conf:/etc/letsencrypt" -v "$certbot_dir/www:/var/www/certbot" \
      certbot/certbot delete --cert-name "$domain" --non-interactive
  fi

  log "4/5 Container und Image entfernen"
  ( cd "$app_dir" && docker compose down --remove-orphans --rmi local ) || true
  docker images -q portfolio-app | xargs -r docker rmi -f

  log "5/5 Ordner löschen"
  cd /
  rm -rf -- "$app_dir"
  log "Fertig."
  notes "$domain"
}

notes() {
  echo
  echo "HINWEIS – danach von Hand:"
  echo "  • DNS-Einträge für $1 bei Strato löschen oder umbiegen"
  echo "  • bei Bedarf das GitHub-Repository löschen"
}
# Cron-Zeilen, die das Update-Skript dieses Ordners aufrufen (mit -v: alle anderen)
cron_match() {
  awk -v d="$1" -v inv="${2:-}" '{ m = index($0, d) && index($0, "deploy/update.sh"); if ((inv == "-v") != m) print }'
}
log() { echo "[$(date '+%H:%M:%S')] $*"; }
die() { echo "Fehler: $*" >&2; exit 1; }

main "$@"
