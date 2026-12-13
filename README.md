# FBLA Prep Pro — Personal Competition Preparation Platform

A personal, offline-capable FBLA study and competition simulation web application covering:

- **Introduction to Information Technology** — 420 original questions (6 topics)
- **Investments & Securities** — 420 original questions (8 topics, including 85 programmatically verified financial calculation problems with step-by-step solutions)
- **Introduction to Business Concepts** — 420 original questions (9 topics)
- **Cybersecurity** — 420 original questions (7 topics)

**Total Verified Bank:** 1,680 original FBLA-style multiple-choice questions (15% Easy, 25% Medium, 35% Hard, 25% Very Hard per event). *Questions are original practice material created for personal study and are not official FBLA exam items.*

## Features

- **Practice Modes:** Single-Event, Topic-Specific, Combined 4-Event (Equal / Random / Custom %), Quick 15, Hard & Very Hard Only, Missed Questions, Bookmarked Questions, Daily 20-Question Hard Challenge, and Adaptive Weak-Area Engine.
- **Competition Exam Simulation:** 50 / 75 / 100 / custom questions, customizable countdown timer (default 50 min), flagging, skipping, question navigator grid, final review modal, and strict post-submission grading/explanations.
- **Reference & Formula Center:** Searchable cheat sheets with formulas and worked examples for Investments, IT, Business Concepts, and Cybersecurity.
- **Analytics & Persistence:** Real statistics (Recharts visualizations, streaks, study time, 30-topic mastery matrix, session history) with multi-user accounts and JSON export/import backup.
- **Offline PWA Support:** Built with `vite-plugin-pwa` for offline study after first load.

## Local Development

```bash
npm install
npm run dev
```

## Free Deployment (GitHub Pages or Vercel)

### Option 1: Vercel (Fastest — 1 Minute, 100% Free)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your repo.
3. Keep the defaults (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`) and click **Deploy**.

### Option 2: GitHub Pages (100% Free)
1. Push this repository to GitHub.
2. Run `npm run build` and deploy the `dist/` folder (already configured with `base: './'` in `vite.config.ts`) via GitHub Actions or `gh-pages`.
