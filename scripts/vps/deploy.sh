#!/bin/bash
# Production deploy — git pull, build, migrate, PM2 reload
set -e

APP_DIR="/var/www/aone-admin-platform"
cd "$APP_DIR"

echo "=== Pull latest ==="
git pull origin main

echo "=== Install & build ==="
npm ci
npm run build --workspace=@aone/shared
cd apps/api
npm ci
cp -n .env.example .env 2>/dev/null || true
npx prisma migrate deploy
npm run build
cd ../web
npm ci
npm run build
cd "$APP_DIR"

echo "=== PM2 reload ==="
pm2 reload ecosystem.config.js --env production

echo "=== Deploy complete ==="
