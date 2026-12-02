# Rethinkthemachine.com Quick Reference

## 🚀 Deploy (Single Command)
```bash
./.vibe/scripts/deploy-vps.sh "Your commit message"
```

## 📁 Common Files

### Exit Guide System
- **Template**: `src/components/ExitGuide/`
- **Logo Logic**: `src/components/ExitGuide/Subject.tsx:25`
- **Fields**: `src/collections/Posts/exitGuideFields.ts`

### Design System  
- **Colors**: `src/blocks/DisciplineTiles/tones.ts`
- **Tokens**: `src/app/(frontend)/tokens.css`
- **Global Styles**: `src/app/(frontend)/globals.css`

## ⚡ Quick Edits

```bash
# Logo width changes
edit src/components/ExitGuide/Subject.tsx
edit src/collections/Posts/exitGuideFields.ts

# Color updates
edit src/blocks/DisciplineTiles/tones.ts

# Layout changes  
edit src/app/(frontend)/layout.tsx
```

## 🐳 VPS Commands

```bash
# Check status
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker compose ps"

# View logs
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker logs rethinkthemachine-payload-1 --tail 20"

# Restart services
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker compose restart payload"
```

## 🔍 Verify Deployment

```bash
# Check if site is up
curl -sI https://rethinkthemachine.com/ | head -1

# Check specific page
curl -sI https://rethinkthemachine.com/posts/leave-waze

# Performance test
curl -s -o /dev/null -w "HTTP %{http_code} - %{time_total}s\n" https://rethinkthemachine.com/
```

## 📊 Site Stats
- **Exit Guides**: 17 active
- **Logo Width**: 300px (auto-migrated from 160px)
- **Primary Yellow**: #FFE599
- **VPS**: Hostinger (72.62.1.241)

## 🛠️ Development

```bash
# Local dev
pnpm dev

# Production build
pnpm build

# Start server
pnpm start
```

## 💡 Key Features
- **Automatic Logo Migration**: 160px → 300px handled at runtime
- **Responsive Design**: Mobile-first approach
- **Exit Guide Template**: Custom editorial layout
- **Color System**: Token-based theming

## 🚨 Emergency

```bash
# Rollback to previous commit
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && git checkout HEAD~1 && docker compose build payload && docker compose up -d payload"

# Database backup
ssh root@72.62.1.241 "docker exec rethinkthemachine-mongo-1 mongodump --uri='mongodb://localhost:27017/rethinkthemachine?replicaSet=rs0' --archive=/tmp/backup.archive --gzip"
```

## 📖 Full Documentation
- **Complete Guide**: `.vibe/SKILL.md`
- **Deployment Script**: `.vibe/scripts/deploy-vps.sh`
- **Troubleshooting**: Check `.vibe/scripts/` for additional guides