#!/usr/bin/env bash
# Backup the rethinkthemachine production database and media volume.
#
# Runs ON THE VPS, as root, from anywhere. Output goes to /root/backups with the
# same naming convention the manual backups already used:
#   rethinkthemachine-<UTC timestamp>-<label>.archive.gz   (mongodump archive)
#   rethinkthemachine-media-<UTC timestamp>-<label>.tar.gz (media volume)
#
# Usage: backup.sh [label]    (label defaults to "manual")
set -euo pipefail

BACKUP_DIR="/root/backups"
DB_NAME="rethinkthemachine"
MONGO_CONTAINER="rethinkthemachine-mongo-1"
MEDIA_VOLUME="rethinkthemachine_media-uploads"
STAMP="$(date -u +%Y%m%d-%H%M%S)"
LABEL="${1:-manual}"

mkdir -p "$BACKUP_DIR"

# 1. Database (same mongodump --archive --gzip format as the historical backups,
#    so any old restore procedure still works on these files)
DB_OUT="$BACKUP_DIR/rethinkthemachine-${STAMP}-${LABEL}.archive.gz"
docker exec "$MONGO_CONTAINER" mongodump --db="$DB_NAME" --archive --gzip > "$DB_OUT"

# 2. Media uploads (tar the volume via a throwaway alpine container)
MEDIA_OUT="$BACKUP_DIR/rethinkthemachine-media-${STAMP}-${LABEL}.tar.gz"
docker run --rm -v "${MEDIA_VOLUME}:/data:ro" -v "${BACKUP_DIR}:/backup" alpine:3 \
  tar czf "/backup/$(basename "$MEDIA_OUT")" -C /data .

echo "DB:    $DB_OUT ($(du -h "$DB_OUT" | cut -f1))"
echo "Media: $MEDIA_OUT ($(du -h "$MEDIA_OUT" | cut -f1))"
