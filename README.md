# Kurusha Labs — website

Marketing website for **Kurusha Labs**, a product engineering and technology company.
Built with React 19 and Vite, with Lenis smooth scrolling, Framer Motion, GSAP ScrollTrigger
and a React Three Fiber hero scene.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

## Content

All company-specific copy and data lives in `src/content/`, taken from the live site
(kurusalabs.in) and the brief:

| File | Contents |
| --- | --- |
| `src/content/site.js` | Company name, domains, contact emails, location, response time, navigation. Social profile URLs are `null` (none are published yet); add a URL and it appears in the footer and contact page. |
| `src/content/products.js` | The six product lines. `live` lists the in-house products under each line. |
| `src/content/company.js` → `projects` | The three live in-house products (Influencer League, MangaDrifter, AiResumeCV) with their real URLs and screenshots. |
| `src/content/company.js` → `technologies` | The technologies listed in the Tech Stack section. |
| `src/content/services.js` | Service names, descriptions and deliverables. |

The site contains no testimonials, client logos, statistics or awards. Add them only with real data.

### Brand

The logo, favicons and app icons are the existing Kurusha Labs assets from the live site
(`src/assets/brand/`, `public/`). The accent colour is the logo violet (`--accent: #9566ff`,
`#6a2ee8` on light sections), defined in `src/styles/global.css`. Product screenshots are in
`src/assets/products/` as AVIF + WebP at 800 and 1600 px.

### Contact form

Set `VITE_CONTACT_ENDPOINT` (see `.env.example`) to any endpoint that accepts a JSON `POST`
(Formspree, Getform, your own API). Without it the form validates input and then opens the
visitor's email client with the message pre-filled.

## Structure

```
src/
  content/            all editable copy and data
  components/
    hero/             Hero (layout, panels, parallax) + HeroScene (lazy-loaded R3F scene)
    sections/         homepage sections (Intro, Products, Services, Approach, WhyUs, TechStack, Projects, CTA)
    layout/           Header, Footer, SmoothScroll (Lenis), PageTransition, PageHeader
    visuals/          hand-built SVG product illustrations and service glyphs
    ui/               Button, SplitText/Reveal, Logo, Seo
  hooks/              media queries, card tilt
  lib/                GSAP registration, shared easing
  pages/              Home, Products, Services, About, Contact, NotFound (non-home routes are code-split)
public/               favicon, OG image, robots.txt, sitemap.xml, SPA fallback rules
```

### Animation responsibilities

Each element is animated by one system only:

- **Lenis** — smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
- **GSAP ScrollTrigger** — the scroll-scrubbed intro statement and the pinned horizontal Approach timeline.
- **Framer Motion** — text reveals, entrances, hover/tilt, scroll parallax, menu and page transitions.
- **React Three Fiber** — the hero "product stack" scene. It is lazy-loaded, pauses when off-screen,
  renders once for reduced-motion users, uses a lighter scene on mobile and disposes its GPU resources on unmount.

`prefers-reduced-motion` disables Lenis, the pinned timeline, marquees and looping animations.

## Deployment

Deployed on Vercel (Vite preset: `npm run build`, output `dist/`). `vercel.json` routes all paths
to `index.html` for client-side routing; `public/_redirects` does the same on Netlify. On
Apache/Nginx, add an equivalent fallback rule.
