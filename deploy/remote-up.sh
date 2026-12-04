#!/usr/bin/env bash
# Runs on the server (called by deploy.sh): first-time settings, then build and (re)start the site.
set -euo pipefail
cd "$(dirname "$0")"

if [[ ! -f .env ]]; then
  cp example.env .env
  PASS=$(openssl rand -hex 6)
  HASH=$(docker run --rm caddy:2-alpine caddy hash-password --plaintext "$PASS")
  sed -i "s|^DEMO_PASSWORD_HASH=.*|DEMO_PASSWORD_HASH='$HASH'|" .env
  echo
  echo "  Demo login:    lso"
  echo "  Demo password: $PASS"
  echo "  (Write it down — the server keeps only a hash. To change it, see deploy/README.md.)"
  echo
fi

docker compose up -d --build --remove-orphans
docker image prune -f >/dev/null
docker compose ps
