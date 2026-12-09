# Mahima Mohokar — Portfolio

🔗 **Live site:** https://mahima-mohokar.github.io

# Mahima Mohokar — Portfolio

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide icons.
Dark theme with a lavender accent; fonts: Syne, Plus Jakarta Sans, JetBrains Mono (self-hosted).

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
```

Deploy the `dist/` folder to Vercel, Netlify or Cloudflare Pages, then point mahimamohokar.com at it.

## Edit content

| What | Where |
| --- | --- |
| All text: projects, about, skills, journey | `src/data/content.ts` |
| Hero text | `src/sections/Hero.tsx` |
| App screenshots (loaded automatically, name order) | `src/assets/shots/<app>/` |
| Profile photo | `src/assets/me/mahima.webp` |
| Resume PDF (Download Resume buttons) | `public/resume/Mahima-Mohokar-Resume.pdf` |
| Colours and font | `tailwind.config.js`, `src/index.css` |

## Components

Sections (`src/sections/`): `Hero`, `About`, `Projects`, `Skills`, `Journey`, `Contact`.
Components: `Navbar`, `Footer`, `Cursor` (desktop only), `Button`, `SectionHeading`. Helpers: `lib/ui.tsx`.

Animations are short fades and slides, and they turn off for visitors who ask for reduced motion.
