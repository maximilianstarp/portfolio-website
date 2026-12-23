#!/usr/bin/env bash
# Entfernt die Portfolio-Website vom Server – UNWIDERRUFLICH.
#
#   ./deploy/uninstall.sh              Probelauf: zeigt nur an, was gelöscht würde
#   ./deploy/uninstall.sh --wirklich   löscht tatsächlich (mit Bestätigung)
#
# Entfernt: nginx-Konfiguration (mit Test + Reload), Zertifikat, Container, Image,
# Projektordner. Nicht: Eintrag in /opt/infrastructure/deploy/auto-deploy.sh,
# DNS bei Strato, GitHub-Repo (Hinweis am Ende).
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

  log "1/4 nginx-Konfiguration entfernen"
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

  log "2/4 Zertifikat löschen"
  if [ -d "$certbot_dir/conf/live/$domain" ]; then
    docker run --rm -v "$certbot_dir/conf:/etc/letsencrypt" -v "$certbot_dir/www:/var/www/certbot" \
      certbot/certbot delete --cert-name "$domain" --non-interactive
  fi

  log "3/4 Container und Image entfernen"
  ( cd "$app_dir" && docker compose down --remove-orphans --rmi local ) || true
  docker images -q portfolio-app | xargs -r docker rmi -f

  log "4/4 Ordner löschen"
  cd /
  rm -rf -- "$app_dir"
  log "Fertig."
  notes "$domain"
}

notes() {
  echo
  echo "HINWEIS – danach von Hand:"
  echo "  • Pfad aus PROJECTS=(...) in /opt/infrastructure/deploy/auto-deploy.sh entfernen"
  echo "  • DNS-Einträge für $1 bei Strato löschen oder umbiegen"
  echo "  • bei Bedarf das GitHub-Repository löschen"
}
log() { echo "[$(date '+%H:%M:%S')] $*"; }
die() { echo "Fehler: $*" >&2; exit 1; }

main "$@"
