#!/usr/bin/env bash
# Publish the site from this Mac to the server.
#   First time:  ./deploy/deploy.sh root@SERVER_IP --setup
#   Updates:     ./deploy/deploy.sh root@SERVER_IP
set -euo pipefail
SERVER="${1:?Usage: ./deploy/deploy.sh user@server-ip [--setup]}"
cd "$(dirname "$0")/.."

if [[ "${2:-}" == "--setup" ]]; then
  echo "→ Setting up the server"
  ssh "$SERVER" 'bash -s' < deploy/setup-server.sh
fi

echo "→ Copying the site to $SERVER"
rsync -az --delete \
  --exclude .git --exclude node_modules --exclude .next --exclude .claude \
  --exclude .DS_Store --exclude '*.tsbuildinfo' --exclude deploy/.env \
  ./ "$SERVER:/opt/lso/app/"

echo "→ Building and starting (2–5 minutes)"
ssh "$SERVER" 'bash /opt/lso/app/deploy/remote-up.sh'
echo "✓ Done"
