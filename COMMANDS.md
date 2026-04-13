# ⌨️ Commands Reference

Quick reference for all terminal commands used with this portfolio project.

## 🚀 Getting Started

### Initial Setup
```bash
# Navigate to project
cd your-portfolio

# Install dependencies (first time only)
pnpm install

# Start development server
pnpm dev

# Open in browser
# Visit http://localhost:3000
```

## 🔧 Development Commands

### Development Server
```bash
# Start dev server with hot reload
pnpm dev

# Stop server
# Press Ctrl+C in terminal
```

### Build Commands
```bash
# Build for production
pnpm build

# Start production build
pnpm start

# Check for build errors
pnpm build
```

### Code Quality
```bash
# Run linter
pnpm lint

# Fix linting errors (if available)
pnpm lint --fix
```

### Type Checking
```bash
# Check TypeScript errors
tsc --noEmit

# Watch TypeScript errors
tsc --noEmit --watch
```

## 📦 Dependency Management

### Add Dependencies
```bash
# Add new package
pnpm add <package-name>

# Add dev dependency
pnpm add -D <package-name>

# Add specific version
pnpm add <package-name>@version

# Examples
pnpm add axios
pnpm add -D prettier
pnpm add next@latest
```

### Update Dependencies
```bash
# Update single package
pnpm update <package-name>

# Update all packages
pnpm update

# Check outdated packages
pnpm outdated
```

### Remove Dependencies
```bash
# Remove package
pnpm remove <package-name>

# Remove dev dependency
pnpm remove -D <package-name>

# Examples
pnpm remove unused-package
pnpm remove -D old-dev-tool
```

### Check Dependencies
```bash
# List all dependencies
pnpm list

# List depth 2 (shows sub-dependencies)
pnpm list --depth 2

# Check for vulnerabilities
pnpm audit

# Autofix vulnerabilities
pnpm audit --fix
```

## 🗑️ Cleanup Commands

### Clear Cache
```bash
# Remove build cache
rm -rf .next

# Remove node_modules
rm -rf node_modules

# Remove lock file
rm -rf pnpm-lock.yaml

# Clear all cache
rm -rf .next node_modules pnpm-lock.yaml
```

### Fresh Install
```bash
# Complete fresh start
rm -rf .next node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Fix Port Issues
```bash
# macOS/Linux - Find process on port 3000
lsof -i :3000

# macOS/Linux - Kill process
lsof -ti:3000 | xargs kill -9

# Windows - Find process
netstat -ano | findstr :3000

# Windows - Kill process
taskkill /PID <PID> /F

# Use different port
pnpm dev -- -p 3001
```

## 🌐 Git Commands (if using GitHub)

### Initial Setup
```bash
# Initialize git (if not already done)
git init

# Add GitHub remote
git remote add origin https://github.com/username/repo.git

# Set branch name
git branch -M main
```

### Common Git Commands
```bash
# Check status
git status

# Add files
git add .

# Add specific file
git add filename.tsx

# Commit changes
git commit -m "Your message here"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# Create new branch
git checkout -b feature/your-feature

# Switch branches
git checkout main

# Delete branch
git branch -d branch-name
```

### Useful Patterns
```bash
# Commit and push
git add . && git commit -m "Update portfolio" && git push

# Check what changed
git diff

# See commit history
git log --oneline

# Undo last commit (keep changes)
git reset --soft HEAD~1
```

## 🚀 Deployment Commands

### For Vercel (Recommended)
```bash
# No special commands needed!
# Push to GitHub → Vercel auto-deploys
git push origin main

# Check deployment status
# Visit vercel.com → Your project
```

### For Netlify
```bash
# Install Netlify CLI (optional)
npm install -g netlify-cli

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

### For General Node.js Hosting
```bash
# Build for production
pnpm build

# Start production server
pnpm start

# Or run directly
node .next/standalone/server.js
```

## 🐛 Debugging Commands

### Development Tools
```bash
# Open DevTools in browser
# Press F12 or Right-click → Inspect

# Check console errors
# Press F12 → Console tab

# Check performance
# Press F12 → Performance tab

# Check responsive design
# Press F12 → Click device toggle (or Ctrl+Shift+M)

# Debug animation performance
# F12 → More tools → Rendering → Paint flashing
```

### Terminal Debugging
```bash
# Run with debug output
DEBUG=* pnpm dev

# Check environment variables
echo $VARIABLE_NAME

# List files
ls
ls -la
ls -la src/

# Find files
find . -name "*.tsx"

# Search in files
grep -r "search-term" src/
```

## 📊 Information Commands

### Project Info
```bash
# Check Node.js version
node --version

# Check npm/pnpm version
pnpm --version

# Check project structure
tree (if installed)
ls -la

# Check git status
git status

# See all branches
git branch -a
```

### Network Debugging
```bash
# Check if localhost:3000 is accessible
curl http://localhost:3000

# Ping google (test internet)
ping google.com

# Check DNS
nslookup example.com

# Check active ports
netstat -tuln | grep LISTEN
```

## 🔐 Security Commands

### Audit
```bash
# Check for vulnerabilities
pnpm audit

# Fix vulnerabilities automatically
pnpm audit --fix

# Check specific package
npm audit --omit=dev
```

### Check Dependencies
```bash
# List all dependencies
pnpm list

# Check outdated
pnpm outdated

# Check for unused dependencies
pnpm audit (look for "dependencies" section)
```

## 📝 Code Commands

### Formatting
```bash
# If Prettier installed:
pnpm prettier --write "**/*.tsx"
pnpm prettier --write "**/*.css"

# Format specific file
prettier --write app/page.tsx
```

### Type Checking
```bash
# TypeScript check
tsc --noEmit

# TypeScript watch
tsc --noEmit --watch

# Type check a specific file
tsc components/Navbar.tsx --noEmit
```

## 📚 Documentation Commands

### Generate Docs (if configured)
```bash
# Generate TypeDoc
typedoc

# Generate documentation
pnpm docs

# Check if docs folder exists
ls -la docs/
```

## 🎯 Common Workflows

### Complete Workflow: Development
```bash
# 1. Start fresh
rm -rf node_modules .next
pnpm install

# 2. Start development
pnpm dev

# 3. Make changes and test

# 4. Check for issues
pnpm lint
tsc --noEmit

# 5. Commit changes
git add .
git commit -m "Add new feature"

# 6. Push to GitHub
git push origin main

# 7. Wait for auto-deploy on Vercel
```

### Complete Workflow: Adding a Package
```bash
# 1. Add package
pnpm add package-name

# 2. Test in dev
pnpm dev

# 3. Check it works

# 4. Commit
git add package.json pnpm-lock.yaml
git commit -m "Add package-name"

# 5. Push
git push origin main
```

### Complete Workflow: Bug Fix
```bash
# 1. Create feature branch
git checkout -b fix/bug-name

# 2. Make changes and test
pnpm dev

# 3. Commit changes
git add .
git commit -m "Fix: description of fix"

# 4. Push branch
git push origin fix/bug-name

# 5. Create Pull Request on GitHub
```

### Complete Workflow: Deployment
```bash
# 1. Final check
pnpm build
pnpm lint
tsc --noEmit

# 2. Update version if needed
# Edit package.json version

# 3. Commit
git add .
git commit -m "v1.0.0 - Ready for production"

# 4. Push (triggers Vercel deploy)
git push origin main

# 5. Verify on Vercel
# Visit vercel.com dashboard

# 6. Test live site
# Visit your-domain.com
```

## ⚡ Quick Command References

### Most Used
```bash
pnpm dev              # Start coding
pnpm build           # Check for errors
pnpm lint            # Check code quality
git status           # Check changes
git push             # Deploy to Vercel
```

### Most Useful
```bash
pnpm install         # Fresh install
rm -rf .next         # Clear cache
lsof -i :3000        # Find port 3000
git log --oneline    # See history
```

### Emergency
```bash
# Something broken?
rm -rf .next node_modules
pnpm install
pnpm dev

# Port in use?
lsof -ti:3000 | xargs kill -9

# Git problems?
git status
git log --oneline
```

## 🎓 Command Explanations

### pnpm vs npm
```bash
pnpm install    # Faster, more reliable
npm install     # Standard Node.js package manager

# pnpm is what this project uses!
```

### Understanding Command Parts
```bash
pnpm add package-name
# pnpm    = package manager
# add     = action (add to project)
# package = specific command
# -name   = package to add

rm -rf .next
# rm      = remove command
# -rf     = flags (recursive, force)
# .next   = what to remove
```

## 📖 Help Commands

### Get Help
```bash
# pnpm help
pnpm help

# Help for specific command
pnpm help install
pnpm help add

# Check version
pnpm --version
node --version

# Git help
git help
git help commit
```

## 🚨 Troubleshooting Commands

### Check Everything Works
```bash
# 1. Check Node/pnpm installed
node --version
pnpm --version

# 2. Install dependencies
pnpm install

# 3. Run build
pnpm build

# 4. Start dev server
pnpm dev

# 5. Check for errors
# Open browser DevTools (F12)
# Look at Console tab
```

### If Still Broken
```bash
# 1. Clear everything
rm -rf .next node_modules pnpm-lock.yaml

# 2. Reinstall
pnpm install

# 3. Try again
pnpm dev

# 4. Check error messages carefully
# They usually tell you what's wrong
```

---

## 📌 Remember

- **pnpm** is the package manager for this project
- **git** is for version control
- **npm/pnpm commands** manage dependencies
- **pnpm dev** is your friend while developing
- **pnpm build** checks for errors
- **git push** triggers Vercel deployment

---

**Happy coding! 🚀**
