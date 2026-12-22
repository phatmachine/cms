# Rethink The Machine — deployment runbook

Production is rethinkthemachine.com: Payload 3 + Next.js + MongoDB, deployed on
the Hostinger VPS. This file is the authoritative deploy/backup process. Follow
it for every deployment of this site.

## Architecture

- **Local repo**: `C:\dev\rethink\rethinkthemachine` (this folder)
- **GitHub**: `github.com/phatmachine/cms` (origin, branch `main`)
- **VPS**: SSH alias `vps` (root@72.62.1.241, key auth). App checkout at
  `/docker/rethinkthemachine`, a plain clone of the GitHub repo.
- **Containers** (compose project `rethinkthemachine`, built on the VPS from
  source, never pulled from a registry):
  - `rethinkthemachine-payload-1` — the Next.js app, port 3000 internal only
  - `rethinkthemachine-mongo-1` — MongoDB 7, replica set `rs0`, database name
    `rethinkthemachine`, no public port (internal network only)
- **Reverse proxy**: Traefik (container `traefik-5sny-traefik-1` on the external
  `traefik-proxy` network) routes `rethinkthemachine.com` and
  `www.rethinkthemachine.com` with Let's Encrypt certificates.
- **Media uploads** persist in the `rethinkthemachine_media-uploads` Docker
  volume mounted at `/app/media` in the app container.
- **Compose files**: `docker-compose.yml` is local/dev (published ports
  3000/27017). `docker-compose.prod.yml` is production (Traefik labels, media
  volume, replica set, no public ports). Production always uses the prod file.
  When adding a service or changing one, update both.
- **Secrets** (`DATABASE_URI`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`,
  `CRON_SECRET`, `PREVIEW_SECRET`) live in `/docker/rethinkthemachine/.env` on
  the VPS only. Never commit them. Local dev needs none of them
  (`src/getDatabaseUri.ts` starts an in-memory MongoDB when `DATABASE_URI` is
  unset).
- Other projects run on the same VPS (neworleanshotel, tradesafe, chat-ui).
  Touch only `rethinkthemachine-*` containers and `/docker/rethinkthemachine`.

## Deploy workflow: commit → backup → deploy

1. **Local**: commit changes and push to `origin/main`.
2. **VPS**: `ssh vps`, then:
   ```bash
   cd /docker/rethinkthemachine
   bash scripts/deploy/deploy.sh
   ```
   The script does everything: `git pull --ff-only`, timestamped backup of the
   database and media volume, image rebuild, `docker compose -f
   docker-compose.prod.yml up -d`, and a health check against
   https://rethinkthemachine.com/ (exit 0 only when the site responds).
   - `deploy.sh --no-backup` skips the backup — for trivial fixes only.
   - `deploy.sh somelabel` names the backup files (default `predeploy`).
3. If the health check fails: `docker compose -f docker-compose.prod.yml logs
   payload`. The backup taken by the script is the rollback point.

## Rules

- Deploy only from `main`, only fast-forward. Never force-push, never leave the
  VPS checkout on another branch or dirty (`.env` is ignored by git and is the
  only file allowed to differ).
- Always let `deploy.sh` take its backup before rebuilding. Rebuilding or
  reseeding without a fresh backup is the one mistake that has cost data here
  before.
- Content imports (`scripts/import-exit-guides.ts`, `npm run import:audits`) run
  against the database they're pointed at. On the VPS, take a backup
   (`bash scripts/deploy/backup.sh preimport`) before any import or migration
   script.
- Nothing on the VPS runs on a schedule: backups exist only when a deploy or
   import creates them. Do not assume a recent backup exists.

## Backups

Location: `/root/backups` on the VPS.

- `rethinkthemachine-<date>-<label>.archive.gz` — `mongodump --archive --gzip`
  of the `rethinkthemachine` database
- `rethinkthemachine-media-<date>-<label>.tar.gz` — tar of the media volume

Restore the database with:
```bash
docker exec -i rethinkthemachine-mongo-1 mongorestore --archive --gzip --drop < <archive-file>
```
Restore media with:
```bash
docker run --rm -i -v rethinkthemachine_media-uploads:/data alpine:3 tar xzf - -C /data < <media-tar>
```

## Post-deploy verification

```bash
curl -sf https://rethinkthemachine.com/                       # site responds
curl -sf https://rethinkthemachine.com/sitemap.xml | head     # static sitemap (next-sitemap)
curl -sf https://rethinkthemachine.com/pages-sitemap.xml | head  # dynamic sitemap
ssh vps "cd /docker/rethinkthemachine && git rev-parse --short HEAD"  # matches local main
```

## Known issues (from the 2026-12 security scan, .sunfire run 20261221-082359)

Fixed 2026-12-21 (role field + access hardening, commit follows fc61a8f..7e90c9f):
- Seed data no longer creates a loggable demo admin (random password, `editor`
  role); `POST /next/seed` requires the `admin` role; the `users` collection
  restricts create/delete to admins, read/update to admins or the user's own
  record, and only admins can assign the `role` field; the preview route
  rejects protocol-relative `//host` redirect targets.

Still open:
- `docker-compose.yml` (dev) defaults `PAYLOAD_SECRET` to a known string —
  always set a real one in any non-local `.env`; the VPS `.env` does.
- Dev `docker-compose.yml` publishes unauthenticated Mongo on host port
  27017 — local development convenience only; production has no public port.

## Security audits

Audit records live in `docs/security-audits/`, one file per audit: findings,
severity, what was fixed and when, and what the next run should re-check. The
latest is `docs/security-audits/2026-12-21.md` (depth scan at `fc61a8f`; fixes
deployed at `65a40b2`). Read it before running a new scan, and add a new
record when one completes. Raw scan artifacts (report.md/.html/.sarif) stay
under `.sunfire/runs/`, which git ignores.

## User roles

The `users` collection has a `role` field (`admin` | `editor`, default
`editor`). Admin-only: viewing the admin panel, creating or deleting users,
assigning roles, running `POST /next/seed`. When deploying the commit that
introduced the role field, existing users must be migrated by hand first
(they have no role, so they would lose admin access):

```bash
ssh vps "docker exec rethinkthemachine-mongo-1 mongosh --quiet rethinkthemachine \
  --eval 'db.users.updateMany({ role: null }, { \$set: { role: \"admin\" } }); db.users.find({}, { email: 1, role: 1 }).forEach(printjson)'"
```

That migration was run once on 2026-12-21; it only needs re-running if a
deploy ever restores the database from a backup older than that date.
