#!/usr/bin/env bash
# One-time setup of a fresh Ubuntu 22.04 / 24.04 server (PS Cloud). Run as root.
# deploy.sh runs it for you with:  ./deploy/deploy.sh root@SERVER_IP --setup
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive

echo "→ System updates"
apt-get update -q
apt-get upgrade -yq
apt-get install -yq docker.io docker-compose-v2 rsync ufw fail2ban unattended-upgrades openssl
systemctl enable --now docker fail2ban

echo "→ Swap (the site build needs ~2 GB of memory)"
if ! swapon --show | grep -q .; then
  fallocate -l 2G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile >/dev/null
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "→ Firewall: only SSH, HTTP, HTTPS"
ufw allow OpenSSH >/dev/null
ufw allow 80/tcp >/dev/null
ufw allow 443/tcp >/dev/null
ufw allow 443/udp >/dev/null
ufw --force enable >/dev/null

mkdir -p /opt/lso/app
echo "✓ Server ready"
