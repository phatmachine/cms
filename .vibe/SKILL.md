---
name: rethinkthemachine-site
description: Comprehensive skill for rethinkthemachine.com development, deployment, and maintenance. Optimized for speed, efficiency, and deep site understanding.
---

# Rethinkthemachine.com Development Skill

This skill provides optimized workflows, quick commands, and deep context for developing and maintaining rethinkthemachine.com (Payload CMS + Next.js).

## Quick Start Commands

### Local Development
```bash
# Start local dev server
pnpm dev

# Start with production-like build
pnpm dev:prod

# Build for production
pnpm build

# Start production server
pnpm start
```

### Git Operations (Optimized)
```bash
# Quick sync with main (most common operation)
git pull origin main

# Fast deploy to VPS (single command)
./.vibe/scripts/deploy-vps.sh

# Check what's changed since last deploy
git log --oneline origin/main..HEAD
```

## Site Architecture

### Core Stack
- **Framework**: Next.js 16.2.6 with App Router
- **CMS**: Payload 3.86.0 
- **Database**: MongoDB 7 (single-node replica set)
- **Styling**: Tailwind CSS 4.1.18
- **Deployment**: Docker Compose on Hostinger VPS

### Key Directories
- `src/app/` - Next.js pages and routes
- `src/components/` - React components
- `src/collections/` - Payload CMS collections
- `src/blocks/` - Payload CMS blocks
- `scripts/` - Migration and import scripts
- `public/` - Static assets

### Exit Guide System (Primary Content Type)
- **Template**: Custom editorial template for "Exit Big Tech" guides
- **Fields**: Structured in `src/collections/Posts/exitGuideFields.ts`
- **Rendering**: `src/components/ExitGuide/` directory
- **Logo Handling**: Automatic 160px → 300px migration via runtime logic

## VPS Deployment (Optimized)

### Single-Command Deploy
```bash
# From project root - deploys current branch to live site
./.vibe/scripts/deploy-vps.sh
```

### Manual Deployment Steps (when needed)
```bash
# 1. Check VPS status and pull latest
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && git status && git pull origin main"

# 2. Rebuild and redeploy (combined for speed)
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker compose build payload && docker compose up -d payload"

# 3. Restart to clear cache
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker compose restart payload"
```

### VPS Information
- **IP**: 72.62.1.241
- **Host**: srv1612559.hstgr.cloud
- **Project Path**: /docker/rethinkthemachine/
- **Docker Project**: rethinkthemachine
- **Services**: payload (port 3000), mongo (port 27017)
- **Traefik**: Separate project handles HTTPS routing

## Common Operations (Fast Track)

### Update Logo Width (Example)
```bash
# 1. Edit the component
edit src/components/ExitGuide/Subject.tsx

# 2. Update field defaults  
edit src/collections/Posts/exitGuideFields.ts

# 3. Deploy
./.vibe/scripts/deploy-vps.sh
```

### Add New Exit Guide
```bash
# 1. Create via Payload Admin: /admin
# 2. Or via script (if bulk import needed)
./.vibe/scripts/import-exit-guide.sh
```

### Color Tile Updates
```bash
# Edit color definitions
edit src/blocks/DisciplineTiles/tones.ts

# Deploy changes
./.vibe/scripts/deploy-vps.sh
```

## Performance Optimizations

### Fast File Navigation
```bash
# Quick access to key files
alias exit-guide="cd src/components/ExitGuide"
alias collections="cd src/collections"
alias blocks="cd src/blocks"
```

### Common Edits (Pre-configured)
```bash
# Logo width changes
edit src/components/ExitGuide/Subject.tsx
edit src/collections/Posts/exitGuideFields.ts

# Color updates  
edit src/blocks/DisciplineTiles/tones.ts
edit src/app/(frontend)/tokens.css

# Layout changes
edit src/app/(frontend)/layout.tsx
```

## Troubleshooting Quick Reference

### Deployment Issues
```bash
# Check container status
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker compose ps"

# View logs
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker logs rethinkthemachine-payload-1 --tail 50"

# Check MongoDB health
ssh root@72.62.1.241 "docker exec rethinkthemachine-mongo-1 mongosh --quiet --eval 'print(rs.status().members[0].stateStr)'"
```

### Cache Issues
```bash
# Clear Next.js cache
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker compose restart payload"

# Check for static prerender issues
curl -sI https://rethinkthemachine.com/ | grep -iE "cache-control|x-nextjs"
```

## Site-Specific Knowledge

### Exit Guide Logo System
- **Default Width**: 300px (updated from 160px)
- **Legacy Handling**: Runtime logic treats 160px as default → renders at 300px
- **Component**: `Subject.tsx` handles the rendering
- **Field**: `exitGuide.subject.logoWidth` in MongoDB
- **Migration**: Automatic via code, no manual DB updates needed

### Color System
- **Primary Yellow**: #FFE599 (softer yellow for readability)
- **Tiles**: DisciplineTiles use tone-based color system
- **Tokens**: Defined in `tokens.css`

### Content Types
- **Exit Guides**: Primary content type (17 active guides)
- **Standard Posts**: Regular blog posts
- **Audits**: Sovereignty audit scorecards
- **Pages**: Static pages

## Development Workflow

### 1. Local Changes
```bash
# Make your changes
# Test locally: pnpm dev
# Commit: git add . && git commit -m "description"
```

### 2. Deploy to Live
```bash
# Push to GitHub
git push origin main

# Deploy to VPS (automatic or manual)
./.vibe/scripts/deploy-vps.sh
```

### 3. Verify
```bash
# Check the specific page
curl -sI https://rethinkthemachine.com/posts/your-page

# Or open in browser
```

## Emergency Procedures

### Rollback
```bash
# Revert to previous commit
git revert HEAD

# Force deploy previous version
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && git checkout HEAD~1 && docker compose build payload && docker compose up -d payload"
```

### Database Backup
```bash
# Create backup
ssh root@72.62.1.241 "docker exec rethinkthemachine-mongo-1 mongodump --uri='mongodb://localhost:27017/rethinkthemachine?replicaSet=rs0' --archive=/tmp/backup.archive --gzip"

# Copy to local
scp root@72.62.1.241:/tmp/backup.archive .
```

## Monitoring

### Health Check
```bash
# Check if site is up
curl -sI https://rethinkthemachine.com/ | head -1

# Check MongoDB
ssh root@72.62.1.241 "docker exec rethinkthemachine-mongo-1 mongosh --quiet --eval 'db.runCommand({ping: 1})'"
```

### Performance Check
```bash
# Quick load test
curl -s -o /dev/null -w "HTTP %{http_code} - %{time_total}s\n" https://rethinkthemachine.com/
```

## Best Practices

### For Fast Iterations
1. **Local Testing First**: Always test changes locally before deploying
2. **Small Commits**: Keep changes focused and small
3. **Deploy Frequently**: Small, frequent deploys are safer than large ones
4. **Verify Immediately**: Check the deployed changes right after deployment

### For Logo/Design Changes
1. **Check All Exit Guides**: Test with multiple guides, not just one
2. **Responsive Testing**: Verify on mobile, tablet, and desktop
3. **Browser Compatibility**: Test in Chrome, Firefox, Safari

### For Content Changes
1. **Backup First**: Always backup database before bulk operations
2. **Test Imports**: Test import scripts locally before running on production
3. **Verify Counts**: Check document counts before and after changes

## Common File Locations

| Purpose | File Path |
|---------|-----------|
| Exit Guide Template | `src/components/ExitGuide/` |
| Logo Width Logic | `src/components/ExitGuide/Subject.tsx:25` |
| Color Definitions | `src/blocks/DisciplineTiles/tones.ts` |
| Post Collections | `src/collections/Posts/` |
| Global Styles | `src/app/(frontend)/globals.css` |
| CSS Tokens | `src/app/(frontend)/tokens.css` |
| Payload Config | `src/payload.config.ts` |
| Docker Config | `Dockerfile`, `docker-compose.yml` |
| Migration Scripts | `scripts/` |

## Quick Edit Commands

```bash
# Edit logo width handling
edit src/components/ExitGuide/Subject.tsx

# Edit exit guide fields  
edit src/collections/Posts/exitGuideFields.ts

# Edit color tiles
edit src/blocks/DisciplineTiles/tones.ts

# Edit global styles
edit src/app/(frontend)/globals.css

# Edit tokens
edit src/app/(frontend)/tokens.css
```

## VPS Management

### Docker Commands
```bash
# View running containers
ssh root@72.62.1.241 "docker ps"

# View all containers
ssh root@72.62.1.241 "docker ps -a"

# View images
ssh root@72.62.1.241 "docker images"

# Clean up unused images
ssh root@72.62.1.241 "docker image prune -f"
```

### System Monitoring
```bash
# Check disk space
ssh root@72.62.1.241 "df -h"

# Check memory usage
ssh root@72.62.1.241 "free -h"

# Check CPU usage
ssh root@72.62.1.241 "top -bn1 | head -20"
```

## Site Performance Tips

### For Faster Deploys
1. **Layer Caching**: Docker builds reuse cached layers - only changed files trigger rebuilds
2. **Minimal Changes**: Smaller changes = faster builds
3. **Avoid Full Rebuilds**: Use `docker compose up -d --build payload` instead of full rebuilds

### For Faster Development
1. **Use Local MongoDB**: For local dev, use the docker-compose mongo service
2. **Hot Reload**: `pnpm dev` provides instant feedback
3. **Focused Testing**: Test specific components rather than full site

## Contact & Support

### Site Information
- **Domain**: rethinkthemachine.com
- **Admin Email**: mark@thecode.co.nz
- **GitHub**: https://github.com/phatmachine/cms.git
- **VPS Provider**: Hostinger
- **Primary Developer**: phatmachine

### Quick Help
```bash
# Show this help
cat .vibe/SKILL.md

# Show deployment guide
cat .vibe/scripts/deploy-guide.md

# Show troubleshooting
cat .vibe/scripts/troubleshooting.md
```