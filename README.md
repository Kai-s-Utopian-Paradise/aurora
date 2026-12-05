# Project Aurora — underwear for moods

A mood-driven underwear that listens. Aurora translates how you feel into curated underwear suggestions and small self-care rituals — quiet, tactile, and a little dangerous.

## Why Aurora
Underwear hold memory. Aurora turns ambient inputs (weather, calendar, mood, listening history) into underwear and rituals that help you show up intentionally.

## Features
- Mood → Underwear mapping with weight for comfort / boldness
- Daily ritual suggestions (music, scent, micro-ritual)
- Saved looks, tags, and adaptive recommendations
- Lightweight client (React/Next) with a small, composable design system

## Tech stack
- Frontend: React + Next.js, Tailwind CSS
- Data: local-first, optional sync, simple JSON store
- Design: Figma (design tokens & motion)
- Deploy: Vercel (preview + production)

## Pages
- `/` — landing page
- `/routine` — Daily Ritual: underwear color, lucky number, mood and energy meters, affirmation, challenge and lucky direction for any date, with text/HTML export
- `/ai` — Aurora AI mood assistant

## Getting started
Requires Node.js 20+.

```bash
git clone https://github.com/Kai-s-Utopian-Paradise/aurora
cd aurora
npm install
npm run dev
```
Open http://localhost:3000

## Scripts
- `npm run dev` — local dev server
- `npm run lint` — ESLint (next/core-web-vitals)
- `npx tsc --noEmit` — type-check
- `npm run build` / `npm start` — production build and serve

CI runs lint, type-check and build on every push and PR to `main`.

Creator profile notes that used to live in this README are in [PROFILE.md](PROFILE.md).

## Project roadmap (short)
- MVP: mood tagging, underwear builder, save/recall
- v0.2: ritual audio snippets + timer
- v1: social sharing + curated collections

## Contributing
Want to play? Open an issue, sketch a flow, or submit a PR. I love small, focused contributions — mood boards, micro-interactions, or a single accessible component.

## License
MIT — feel free to remix and riff.

Made with ritual and intention. — Kai King
