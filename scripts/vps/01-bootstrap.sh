#!/bin/bash
# VPS bootstrap — Node 20, PostgreSQL, Nginx, PM2, firewall
# Usage: bash scripts/vps/01-bootstrap.sh
set -e

echo "=== A One Admin Platform — VPS Bootstrap ==="

apt update && apt upgrade -y

ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs git

apt install -y postgresql postgresql-contrib
npm install -g pm2
apt install -y nginx certbot python3-certbot-nginx

useradd -m -s /bin/bash aoneapp 2>/dev/null || true

echo "=== PostgreSQL database banao (password badlo!) ==="
sudo -u postgres psql <<'EOSQL'
CREATE USER aone WITH PASSWORD 'CHANGE_THIS_STRONG_PASSWORD';
CREATE DATABASE aone_admin OWNER aone;
GRANT ALL PRIVILEGES ON DATABASE aone_admin TO aone;
EOSQL

mkdir -p /var/log/aone
echo "=== Done ==="
node -v
psql --version
nginx -v
