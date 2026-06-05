# 4P3X Verse™ Portfolio — Deployment Notes

**Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™**

---

## Deployment: Static / Vercel

This portfolio is 100% static. No build step, no Node.js server, no framework required.

### Option 1 — Vercel (recommended)

1. Push the `4p3x-portfolio/` folder contents to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Root directory: `/` (the folder containing `index.html`)
4. Framework preset: **Other / None**
5. Build command: *(leave empty)*
6. Output directory: *(leave empty or `.`)*
7. Click Deploy

**Or via Vercel CLI:**
```bash
cd 4p3x-portfolio
npx vercel --prod
```

### Option 2 — GitHub Pages

1. Push to GitHub repo
2. Go to repo Settings → Pages
3. Source: Deploy from branch → `main` → `/ (root)`
4. Site will be live at `https://yourusername.github.io/reponame/`

### Option 3 — Netlify

1. Drag and drop the `4p3x-portfolio/` folder into [netlify.com/drop](https://app.netlify.com/drop)
2. Or connect via GitHub for continuous deployment

---

## Asset path checks

Before deploying, verify:

- `assets/css/styles.css` — linked correctly in `<head>`
- `assets/js/app.js` — linked at bottom of `<body>`
- `assets/data/projects.json` — fetched via `fetch('assets/data/projects.json')`
- `assets/img/screenshots/*.png` — 50 files present
- `public/manifest.json` — linked in `<head>`
- All paths are **relative** (no leading `/`) so they work in subdirectory deploys

---

## QA Checklist

### Before deploying, verify:

- [ ] `index.html` opens without blank screen
- [ ] No console errors in browser DevTools
- [ ] All 10 project cards render with real screenshots
- [ ] Live project buttons open correct URLs in new tab
- [ ] Case study modal opens and shows write-up, screenshots, features
- [ ] Filter buttons work (All, category filters)
- [ ] Search input filters projects correctly
- [ ] Screenshot plan section shows thumbnails
- [ ] Mobile layout works (test at 390px width)
- [ ] Desktop layout works (test at 1440px)
- [ ] Hero section branding appears: "Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™"
- [ ] Founder story section appears and is respectful/professional
- [ ] Neurodivergent section is framed positively
- [ ] Demo/live mode section appears
- [ ] Backend-ready section appears
- [ ] Many-more-products/variants section appears
- [ ] Safety/responsibility section appears
- [ ] Investor/grant readiness section appears
- [ ] Footer appears with correct branding
- [ ] README and docs are up to date
- [ ] No secrets are present in any file
- [ ] No fake completion claims

---

## Security / Secrets Warning

**NEVER commit or deploy with:**
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY` or `GROQ_API_KEY`
- `STRIPE_SECRET_KEY`
- `DATABASE_URL`
- `JWT_SECRET`
- `PRIVATE_KEY`
- `WEBHOOK_SECRET`
- Any admin tokens or backend-only credentials

This portfolio is **entirely frontend/static**. No backend credentials are needed or should ever be present.

---

## Known Limitations

- Some live project URLs may load slowly or be rate-limited — this is expected for Vercel hobby deployments
- Screenshot images are static captures — they do not update automatically when live projects change
- The AI agent section is static FAQ mode — no live AI backend is connected
- PWA icons in `public/icons/` need to be added manually for full PWA installability

---

## Re-capturing screenshots

If any live projects update significantly, re-run the capture script:

```bash
cd /app
python3 capture_screenshots.py
```

Then re-deploy the portfolio with the updated `assets/img/screenshots/` folder.
