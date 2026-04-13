# 🚀 Quick Start Guide

## Get Running in 30 Seconds

```bash
# Navigate to frontend
cd frontend

# Start development server
npm start
```

Open browser → `http://localhost:3000` ✅

## What's New

✅ **Files**: All `.js` → `.jsx` (31 files)
✅ **Styling**: Fully integrated Tailwind CSS
✅ **Components**: 7 major components refactored
✅ **Build**: Tested & verified working

## Built-in Demo Accounts

**Super Admin**
- Email: `admin@smartevents.com`
- Password: `Admin@123`

**College Admin**
- Email: `mitadmin@mit.edu`
- Password: `College@123`

**Student**
- Email: `rahul@student.mit.edu`
- Password: `Student@123`

## Key Files

| File | Purpose |
|------|---------|
| `tailwind.config.js` | Tailwind theme customization |
| `postcss.config.js` | CSS processing pipeline |
| `src/styles/global.css` | Global Tailwind setup |
| `src/App.jsx` | Main app component |

## Commands

```bash
# Development
npm start              # Start dev server

# Production
npm run build          # Create optimized build
npm run test           # Run tests

# Troubleshooting
npm install            # Reinstall dependencies
npm audit fix          # Fix vulnerabilities
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/        (UI components)
│   ├── pages/            (Page components)
│   ├── hooks/            (Custom hooks)
│   ├── context/          (React context)
│   ├── utils/            (Helpers & API)
│   ├── styles/
│   │   └── global.css    (Tailwind + base styles)
│   ├── App.jsx           (Main component)
│   └── index.jsx         (Entry point)
├── package.json          (Dependencies + scripts)
├── tailwind.config.js    (Tailwind customization)
└── postcss.config.js     (CSS processing)
```

## VS Code Extensions (Recommended)

1. **Tailwind CSS IntelliSense** - Class name autocomplete
2. **Prettier** - Code formatting
3. **ES7+ React/Redux/React-Native snippets** - Quick shortcuts

## Need Help?

### Styles not showing?
1. Clear cache: `Ctrl+Shift+Delete`
2. Restart: `npm start`

### Build issues?
1. Install deps: `npm install`
2. Clear cache: `rm -rf node_modules`
3. Reinstall: `npm install`

### Can't start server?
1. Check port 3000 is free
2. Clear npm cache: `npm cache clean --force`
3. Reinstall: `npm install`

## What Changed

**Before**: 13 CSS files + .js components
**Now**: Tailwind CSS + .jsx components (single file focus)

All original functionality preserved. Just better styling!

---

**Ready to code?** → `npm start` 🎉
