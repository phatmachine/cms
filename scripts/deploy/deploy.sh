#!/usr/bin/env bash
# Deploy rethinkthemachine.com from GitHub main to the VPS.
#
# Runs ON THE VPS, as root. The full historical workflow, now one command:
#   pull (ff-only) -> backup DB + media -> rebuild -> up -> health check
#
# Usage: deploy.sh [--no-backup] [label]
#   --no-backup   skip the backup step (dev hotfixes only)
#   label         name the backup files (default "predeploy")
set -euo pipefail

APP_DIR="/docker/rethinkthemachine"
BRANCH="main"
URL="https://rethinkthemachine.com/"
NO_BACKUP=0
LABEL="predeploy"

while [ $# -gt 0 ]; do
  case "$1" in
    --no-backup) NO_BACKUP=1 ;;
    *) LABEL="$1" ;;
  esac
  shift
done

cd "$APP_DIR"

echo "==> Pulling latest from origin/${BRANCH}"
git pull -q --ff-only origin "$BRANCH"
REV="$(git rev-parse --short HEAD)"
echo "==> Now at ${REV}"

if [ "$NO_BACKUP" -eq 0 ]; then
  echo "==> Backing up database and media (${LABEL})"
  bash scripts/deploy/backup.sh "$LABEL"
else
  echo "!! Skipping backup (--no-backup)"
fi

echo "==> Building image"
docker compose -f docker-compose.prod.yml build

echo "==> Starting containers"
docker compose -f docker-compose.prod.yml up -d

echo "==> Waiting for ${URL}"
for _ in $(seq 1 30); do
  if curl -sf -o /dev/null "$URL"; then
    echo "==> Deployed ${REV}: site is up"
    exit 0
  fi
  sleep 2
done

echo "!! Site did not respond within 60s. Check with:" >&2
echo "!!   docker compose -f docker-compose.prod.yml logs payload" >&2
exit 1
