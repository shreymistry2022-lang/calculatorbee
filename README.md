# Calculatorbee — All-in-One Calculator Platform

A production-ready, SEO-first online calculator and utility platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**. Features a cohesive retro-modern calculator visual system (`#F5D32A` yellow, `#EB529B` pink, `#202020` charcoal, `#FFFFFF` white, `#F7F5EC` warm white) with subtle CSS square-grid backgrounds.

## What Is Included

- **30 fully working Phase 1 calculators** across 6 active categories (Math, Date & Time, Financial, Health & Fitness, Unit Conversions, Everyday)
- **Dedicated retro keypad Scientific Calculator** (`DEG`/`RAD`, trig, logs, powers, factorial, keyboard input, session history)
- **Dedicated dual-unit Converters** with swap button (Length, Weight, Temperature, Speed)
- **Full A–I Educational Guide on every calculator page** rendered in server HTML (formula card, variable table, worked example, real-world scenario, assumptions, limitations, FAQs, related calculators & guides, references, disclaimers)
- **Live "Show Calculation Steps" breakdown** generated dynamically from the user's actual inputs
- **19 original educational guides** under `/guides/`
- **10 SEO-friendly category hubs** under `/[category]/`
- **Modern HTML Sitemap** (`/sitemap/`) + automatic **XML Sitemap** (`/sitemap.xml`) + **`/robots.txt`**
- **Trust & Legal pages**: `/about/`, `/contact/`, `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/`, `/editorial-policy/`, `/how-we-calculate/`, `/corrections-policy/`
- **AdSense-ready reserved-space containers** (disabled by default via env flags)
- **Optional GA4, GTM, and Search Console verification** via `.env` variables
- **Formula verification test suite** (`npm run test:formulas`)

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — Start local development server
- `npm run typecheck` — Run TypeScript strict type checking
- `npm run test:formulas` — Verify all calculator formulas against independent expected values
- `npm run build` — Build production static/server bundle
- `npm run start` — Serve production build locally

## Brand, Domain, Analytics & AdSense Setup

Copy `.env.example` to `.env.local` (or add the variables in **Vercel → Project Settings → Environment Variables**):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_NAME` | Your brand name (default: `Calculatorbee`) |
| `NEXT_PUBLIC_SITE_URL` | Your production domain, e.g. `https://yourdomain.com` (no trailing slash) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Your real contact email |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GA4 ID (e.g. `G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_GTM_ID` | Optional GTM container ID (e.g. `GTM-XXXXXXX`) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional Google Search Console verification token |
| `NEXT_PUBLIC_ADS_ENABLED` | Set to `true` **only after AdSense approval** |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Your AdSense publisher ID (e.g. `ca-pub-XXXXXXXXXXXX`) |

## Deploying to Vercel

1. Create a new repository on GitHub.
2. Push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Calculatorbee calculator platform"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
4. Add your environment variables (`NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`).
5. Click **Deploy**.
6. Under **Settings → Domains**, connect your custom domain and update `NEXT_PUBLIC_SITE_URL`.

## Adding a New Calculator

1. Add the pure math logic + live `steps` in `lib/formulas.ts`.
2. Add the strongly typed `CalculatorDefinition` object in the appropriate file inside `lib/calculators/`.
3. The calculator automatically appears on:
   - Its dedicated URL (`/[category]/[slug]/`)
   - Its category page (`/[category]/`)
   - The HTML sitemap (`/sitemap/`)
   - The XML sitemap (`/sitemap.xml`)
   - Global search and `/calculators/`
4. Add a verification test case in `scripts/verify-formulas.ts` and run `npm run test:formulas`.
