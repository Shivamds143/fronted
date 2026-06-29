# NexusAI — Futuristic AI Admin Dashboard

A premium, Awwwards-style AI admin dashboard landing page built with React, Tailwind CSS v4, Framer Motion, GSAP-ready structure, Lenis smooth scroll, React Icons, and Recharts. Theme: dark luxury glassmorphism with neon blue/purple accents, stock-market dashboard aesthetic.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (CSS-first theme tokens in `src/index.css`)
- **Framer Motion** — page-load sequence, scroll reveals, hover/tap micro-interactions
- **Lenis** — smooth inertial scrolling (`src/hooks/useLenis.js`)
- **React Icons** — all iconography
- **Recharts** — revenue area chart + allocation donut chart
- **GSAP** — installed and ready to extend (e.g. for the cursor glow / particle layers if you want timeline-based sequencing)

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> /dist
npm run preview   # preview the production build
```

## Project Structure

```
src/
  components/
    dashboard/         # GlassCard, charts, KPI cards, AI chat, orders, team, calendar...
    Hero.jsx            # full-screen video hero with glass panel
    Navbar.jsx          # glass nav, mobile menu
    DashboardPreview.jsx
    Features.jsx
    Pricing.jsx
    Testimonials.jsx
    FAQ.jsx
    CTA.jsx
    Footer.jsx
    Loader.jsx          # premium progress-bar page loader
    CursorGlow.jsx       # cursor-following glow (desktop only)
    MagneticButton.jsx   # magnetic hover buttons
    SplitText.jsx        # word-by-word reveal animation
    CountUp.jsx          # animated KPI numbers
    Particles.jsx        # floating ambient particles
    StockTicker.jsx       # signature scrolling ticker strip
  data/content.js        # all copy + mock data lives here — edit freely
  hooks/useLenis.js
  lib/utils.js            # `cn()` class merge helper
public/
  video/hero-dashboard.mp4   # your uploaded hero background video
```

## Customizing

- **Colors / fonts**: edit the `@theme` block at the top of `src/index.css`.
- **Copy & mock data**: everything in `src/data/content.js` — KPIs, chart data, testimonials, FAQ, pricing, nav links.
- **Hero video**: replace `public/video/hero-dashboard.mp4` with your own file (keep the same filename or update the `src` in `Hero.jsx`).

## Notes

- Respects `prefers-reduced-motion` (Lenis and CSS animations are disabled/shortened).
- Fully responsive from mobile → ultrawide.
- No placeholder code — every section renders real, production-style content out of the box.
