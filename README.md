# Aram Clinic — Consult Center Design

A design prototype for **آرام (Ārām)**, a Persian-language (RTL) mental-health / counseling clinic. It has two faces:

- **Public marketing site** (`/`) — hero, services, consultant profiles, trust features, a "how it works" timeline, client reviews, FAQ, and a contact section.
- **Clinic admin dashboard** (`/dashboard`) — a frontend-only mock back office: today's schedule, calendar, patient and consultant profiles, session details, follow-ups, reports with charts, and settings.

There is no backend — all data is static mock data in `src/lib/data/`. This is a design/prototype project, not a production application.

**Live demo:** https://soroush83faraz.github.io/consult-center-design/

## Stack

- [Next.js 15](https://nextjs.org) (App Router, static export)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion for animations
- Vazirmatn / Markazi Text fonts, Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deployed to GitHub Pages from the `gh-pages` branch: `next build` with `output: "export"` produces a static site in `out/`, with `NEXT_PUBLIC_BASE_PATH` set to `/consult-center-design` at build time.
