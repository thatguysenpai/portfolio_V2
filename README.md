# Abdulsalam Umar — Portfolio

Personal portfolio website built with **Next.js 16 + TypeScript + Tailwind CSS**.

## Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + custom CSS variables
- **Fonts**: DM Serif Display, JetBrains Mono, Outfit (Google Fonts)
- **Deploy**: Vercel (zero-config)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve production build
```

## Project Structure

```
app/
  components/
    Nav.tsx         # Fixed navigation with scroll effect
    Footer.tsx      # Site footer
  sections/
    Hero.tsx        # Landing hero with typewriter effect
    About.tsx       # About + education
    Projects.tsx    # Project cards (expandable)
    Skills.tsx      # Skills grid + terminal block
    Experience.tsx  # Timeline + experience cards
    Contact.tsx     # Contact links
  globals.css       # Design tokens, animations, base styles
  layout.tsx        # Root layout + metadata
  page.tsx          # Main page composition
lib/
  data.ts           # All portfolio content (edit this to update info)
```

## Customization

All content lives in `lib/data.ts`. Update:
- `personal` — name, title, links, bio
- `projects` — project details, tech stacks, highlights
- `skills` — skill categories and items
- `experience` — work/project history
- `education` — degree details

## Deploy to Vercel

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Zero config needed — Vercel auto-detects Next.js

Or via CLI:
```bash
npm i -g vercel
vercel
```
