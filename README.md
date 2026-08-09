# ResumeMint

**Craft your career. Mint your resume.**

Professional resume builder — React 19 + Vite 6.

## Quick start

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Optimized output (gzip):
- `index.html` ~0.5 KB
- CSS ~3.2 KB
- App JS ~73 KB
- Icons ~5.5 KB
- React vendor chunk

## Deploy to Vercel

### Option A — CLI (recommended)

```bash
npx vercel login
npx vercel          # preview
npx vercel --prod   # production
```

### Option B — GitHub

1. Push this repo to GitHub
2. Import project at [vercel.com/new](https://vercel.com/new)
3. Framework: **Vite** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`

### Option C — Drag & drop

Upload the `dist/` folder at [vercel.com/new](https://vercel.com/new) (static).

`vercel.json` is included with SPA rewrites and long-cache headers for assets.

## Project structure

```
src/
  App.jsx                 # Main application
  App.css / index.css     # Design system
  utils/data.js           # Data model + sample resume
  hooks/useLocalStorage.js
  templates/templates.jsx # 10 resume templates
vercel.json               # SPA + cache headers
vite.config.js            # manualChunks + minify
```
