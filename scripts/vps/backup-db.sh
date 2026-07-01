#!/bin/bash
# Daily PostgreSQL backup
# Cron: 0 2 * * * /var/www/aone-admin-platform/scripts/vps/backup-db.sh
set -e

BACKUP_DIR="/var/www/aone-admin-platform/backups"
mkdir -p "$BACKUP_DIR"
STAMP=$(date +%Y%m%d_%H%M%S)
FILE="$BACKUP_DIR/aone_admin_$STAMP.sql.gz"

pg_dump -U aone aone_admin | gzip > "$FILE"
echo "Backup saved: $FILE"

# Purani 14 din se zyada backups hatao
find "$BACKUP_DIR" -name "aone_admin_*.sql.gz" -mtime +14 -delete
