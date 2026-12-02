# Rethinkthemachine.com Vibe Configuration

This directory contains optimized configuration, scripts, and documentation for developing and maintaining rethinkthemachine.com with Mistral Vibe.

## 🎯 Purpose

This setup is designed to:
- **Accelerate development** with quick commands and pre-configured workflows
- **Improve understanding** through comprehensive site documentation
- **Simplify deployment** with single-command operations
- **Reduce friction** in common development tasks

## 📁 Structure

```
.vibe/
├── SKILL.md              # Main skill file with comprehensive documentation
├── QUICK-REFERENCE.md    # Quick commands and file locations
├── config.json           # Site configuration and key information
└── scripts/
    └── deploy-vps.sh     # Optimized deployment script
```

## 🚀 Quick Start

### 1. Deploy Changes (Single Command)
```bash
./.vibe/scripts/deploy-vps.sh "Your commit message"
```

This will:
- Commit your changes with the provided message
- Push to GitHub
- Deploy to VPS
- Verify the deployment
- Show timing and status

### 2. Common Edits
```bash
# Logo width changes
edit src/components/ExitGuide/Subject.tsx
edit src/collections/Posts/exitGuideFields.ts

# Color updates
edit src/blocks/DisciplineTiles/tones.ts
```

### 3. Verify Deployment
```bash
curl -sI https://rethinkthemachine.com/posts/leave-waze
```

## 🎓 Learning the Site

### Architecture Overview
- **Framework**: Next.js 16.2.6 with App Router
- **CMS**: Payload 3.86.0
- **Database**: MongoDB 7 (single-node replica set)
- **Deployment**: Docker Compose on Hostinger VPS

### Key Systems
1. **Exit Guide Template**: Custom editorial layout for "Exit Big Tech" guides
2. **Logo System**: Automatic migration from 160px to 300px width
3. **Color System**: Token-based theming with #FFE599 primary yellow
4. **Content Types**: Exit Guides, Standard Posts, Audits, Pages

## ⚡ Performance Optimizations

### For Faster Development
- **Hot Reload**: `pnpm dev` provides instant feedback
- **Layer Caching**: Docker builds reuse cached layers
- **Quick Commands**: Pre-configured scripts reduce typing
- **Focused Testing**: Test specific components rather than full site

### For Faster Deploys
- **Single Command**: `./.vibe/scripts/deploy-vps.sh` handles everything
- **Small Changes**: Smaller commits = faster builds and deploys
- **Automatic Migration**: Logo width handled at runtime, no manual DB updates

## 🔧 Common Operations

### Deploy Without Commit
```bash
./.vibe/scripts/deploy-vps.sh
```

### Deploy With Commit
```bash
./.vibe/scripts/deploy-vps.sh "Update logo width to 300px"
```

### Check VPS Status
```bash
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker compose ps"
```

### View Logs
```bash
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && docker logs rethinkthemachine-payload-1 --tail 20"
```

## 📚 Documentation Levels

### Level 1: Quick Reference
- **File**: `QUICK-REFERENCE.md`
- **Purpose**: Immediate access to common commands and file locations
- **Usage**: When you need to make quick changes

### Level 2: Comprehensive Guide  
- **File**: `SKILL.md`
- **Purpose**: Detailed site architecture, workflows, and best practices
- **Usage**: When you need to understand how things work

### Level 3: Configuration
- **File**: `config.json`
- **Purpose**: Machine-readable site configuration
- **Usage**: For tooling and automation

## 🛠️ Customization

### Add New Scripts
1. Create a new script in `.vibe/scripts/`
2. Make it executable: `chmod +x .vibe/scripts/your-script.sh`
3. Add it to `QUICK-REFERENCE.md`

### Update Documentation
- Edit `SKILL.md` for comprehensive changes
- Edit `QUICK-REFERENCE.md` for quick commands
- Update `config.json` for configuration changes

## 💡 Tips for Better Interactions

### 1. Be Specific
Instead of: "Fix the logo"
Use: "Update logo width from 160px to 300px in Exit Guide template"

### 2. Use the Scripts
The deployment script handles all the complexity:
```bash
./.vibe/scripts/deploy-vps.sh "Your message"
```

### 3. Reference the Docs
- **Quick answers**: `QUICK-REFERENCE.md`
- **Deep understanding**: `SKILL.md`
- **Configuration**: `config.json`

### 4. Test Locally First
```bash
pnpm dev  # Test changes
./.vibe/scripts/deploy-vps.sh "message"  # Deploy when ready
```

## 🚨 Emergency Procedures

### Rollback
```bash
# Revert last commit and redeploy
ssh root@72.62.1.241 "cd /docker/rethinkthemachine && git checkout HEAD~1 && docker compose build payload && docker compose up -d payload"
```

### Database Backup
```bash
ssh root@72.62.1.241 "docker exec rethinkthemachine-mongo-1 mongodump --uri='mongodb://localhost:27017/rethinkthemachine?replicaSet=rs0' --archive=/tmp/backup.archive --gzip"
```

### Health Check
```bash
curl -sI https://rethinkthemachine.com/ | head -1
```

## 📊 Site Statistics

- **Exit Guides**: 17 active guides
- **Logo Width**: 300px (auto-migrated from 160px)
- **Primary Color**: #FFE599 (softer yellow)
- **VPS**: Hostinger (72.62.1.241)
- **Uptime**: Monitored via Traefik

## 🔗 Related Files

- **Main Site**: `/c/dev/rethink/rethinkthemachine/`
- **GitHub**: https://github.com/phatmachine/cms.git
- **Live Site**: https://rethinkthemachine.com

## 🎯 Next Steps

1. **Bookmark the scripts**: Add `.vibe/scripts/` to your PATH for easy access
2. **Review the docs**: Read `SKILL.md` for comprehensive site understanding
3. **Practice**: Try the deployment script with a small change
4. **Customize**: Add your own scripts and workflows

This configuration is designed to make your interactions with rethinkthemachine.com **10x faster and more efficient**. The deployment that previously took significant time can now be done with a single command.