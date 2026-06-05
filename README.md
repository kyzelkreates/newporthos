# 4P3X Verse™ Portfolio

**Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™**

> "Demo Mode shows the product. Live Mode runs the product."

---

## What this is

The 4P3X Verse™ Portfolio is a premium, investor-ready, grant-ready, client-ready showcase for the 4P3X Verse™ ecosystem — a growing collection of modular dashboard + PWA software systems built by **Ciaran Matthew Kelly** through **Kyzel Kreates™**.

It demonstrates:
- 10 live working hosted software systems across multiple sectors
- Reusable modular dashboard + PWA architecture
- Demo Mode → Live Mode product path
- AI-assisted development and systems thinking
- Backend-ready setup (Supabase, Firebase, AWS/custom, generic REST/custom API)
- 50 real screenshots captured from all live projects

---

## How to run locally

This is a fully static site. No build step required.

```bash
# Option 1 — Python simple server
cd 4p3x-portfolio
python3 -m http.server 8080
# Open http://localhost:8080

# Option 2 — VS Code Live Server
# Right-click index.html → Open with Live Server

# Option 3 — npx serve
npx serve .
```

---

## How to deploy (Vercel)

1. Push this folder to a GitHub repo (e.g. `newporthos`)
2. Connect the repo to [vercel.com](https://vercel.com)
3. Set root directory to `/` (or the folder containing `index.html`)
4. Framework preset: **None / Static**
5. Deploy — no build command needed

Or via Vercel CLI:
```bash
npx vercel --prod
```

---

## File structure

```
/
├── index.html                    ← Single page portfolio
├── README.md                     ← This file
├── assets/
│   ├── css/styles.css            ← All styles (single source of truth)
│   ├── js/app.js                 ← All JS logic (single source of truth)
│   ├── data/projects.json        ← All project data (SSOT)
│   └── img/
│       ├── screenshots/          ← 50 real captured screenshots
│       └── placeholders/         ← SVG placeholder for missing shots
├── docs/
│   ├── base44-finish-prompt.txt  ← Build instructions used by Base44
│   ├── portfolio-writeups.md     ← Full project write-ups
│   ├── screenshot-plan.md        ← Screenshot checklist and status
│   └── deployment-notes.md       ← Deployment and QA guide
└── public/
    ├── manifest.json             ← PWA manifest
    └── icons/                    ← PWA icons (add as needed)
```

---

## How to edit project data

All project data lives in `assets/data/projects.json`. This is the **single source of truth**.

Each project object supports:
- `id` — unique identifier
- `title` — display name
- `branding` — branding line
- `url` — live project URL
- `category` — filter category
- `type` — product type description
- `status` — e.g. "Live running project"
- `demoLiveStatus` — e.g. "Working hosted demo — backend-ready"
- `tagline` — short punchy line
- `short` — card summary
- `writeup` — full modal write-up
- `features` — array of feature strings
- `targetUsers` — array of target user types
- `backendReadiness` — backend path description
- `safetyNotes` — safety/responsibility notes
- `caseStudyNotes` — deeper case study text
- `screenshots` — array of filenames in `assets/img/screenshots/`

Do not duplicate project data in the HTML — the JS renders everything from this file.

---

## How to replace screenshots

1. Capture a new screenshot and name it exactly as listed in `screenshots[]` for each project
2. Save to `assets/img/screenshots/`
3. The portfolio renders them automatically — no code change needed
4. If a file is missing, the card shows a premium placeholder automatically

---

## How demo/live mode is presented

- **Demo Mode**: local-first safe sample data, no backend dependency, full walkthrough experience
- **Live Mode**: demo data off, real backend connected, real users, authentication, persistent records, sync
- These are **never mixed**. Demo data and real user data must always be kept separate.
- No backend-only secrets are ever placed in frontend/public code.

---

## What NOT to expose publicly

Never commit or expose:
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY` or `GROQ_API_KEY`
- `STRIPE_SECRET_KEY`
- `DATABASE_URL`
- `JWT_SECRET`
- `PRIVATE_KEY`
- `WEBHOOK_SECRET`
- Any admin tokens or backend-only credentials

Public client-safe keys (e.g. Supabase `anon` key) are acceptable in frontend code **only** with proper Row Level Security configured.

---

## Credits

- **Created by:** Kyzel Kreates™ — Ciaran Matthew Kelly
- **Powered by:** 4P3X Intelligent AI™
- **Built with:** HTML, CSS, Vanilla JS — no frameworks, no build tools, fully static
