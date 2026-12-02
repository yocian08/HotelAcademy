#!/bin/sh
# Daily backup of the HotelHub data on your own server. Add to crontab:  0 3 * * * /root/hotelhub/deploy/backup.sh
# Keeps 30 days. Copy the folder off the server regularly (or use Hetzner's backup option).
set -e
DEST=/root/hotelhub-backups
mkdir -p "$DEST"
docker run --rm -v deploy_hotelhub-data:/data:ro -v "$DEST":/backup alpine tar czf "/backup/hotelhub-$(date +%F).tar.gz" -C /data .
find "$DEST" -name 'hotelhub-*.tar.gz' -mtime +30 -delete
