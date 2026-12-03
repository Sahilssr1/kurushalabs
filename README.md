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

## Before going live — content to verify

The repository was empty and the previous site could not be reached when this redesign was
built, so **all company-specific content lives in `src/content/` and must be checked**:

| File | What to check |
| --- | --- |
| `src/content/site.js` | Public email (`hello@kurusalabs.in` is a placeholder), phone, location, social profile URLs (hidden while `null`), founding year |
| `src/content/products.js` | The six entries are product **lines** from the brief, not named products. Add real products with the same shape. |
| `src/content/company.js` → `projects` | **Placeholders.** Shown with a "Case study in preparation" badge. Replace with real case studies (set `placeholder: false`) or empty the array to hide the section. |
| `src/content/company.js` → `technologies` | Keep only technologies the team actively delivers with. |
| `src/content/services.js` | Service names, descriptions and deliverables. |

The site does not contain any testimonials, client logos, statistics or awards. Add them only
with real data.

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

Any static host works. `vercel.json` and `public/_redirects` (Netlify) route all paths to
`index.html` for client-side routing. On Apache/Nginx, add an equivalent fallback rule.
