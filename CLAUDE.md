# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev       # Vite dev server
npm run build     # production build → dist/
npm run preview   # serve dist/ on :4173 (use this for visual/perf checks — dev mode is unminified)
npm run lint      # oxlint (config: .oxlintrc.json)
```

There is no unit-test runner. Verification is done by building, running `npm run preview`, and driving
the site with Playwright (Chromium is preinstalled in cloud sessions): check every route at desktop
(1440×900) and phone (390×844) widths for page errors, horizontal overflow and screenshots, and re-check
with `reducedMotion: 'reduce'`.

`VITE_CONTACT_ENDPOINT` (see `.env.example`) makes the contact form POST JSON; without it the form opens
a `mailto:` draft.

Deploys go to Vercel (`vercel.json`: Vite preset, SPA rewrite to `index.html`, immutable caching for
`/assets/*`). The custom domain www.kurusalabs.in is the canonical URL used in meta tags and the sitemap.

## Content rules

- All company-specific copy and data lives in `src/content/` (`site.js`, `services.js`, `products.js`,
  `company.js`, `media.js`, `gallery.js`). Components render from these; don't hard-code copy in components
  (small UI labels such as "Learn more" are the exception).
- The brand name is **Kurusa Labs**; the domains are kurusalabs.in / kurusalabs.com (no "h"). The logo is
  the vector in `ui/Logo.jsx` (also `public/logo.svg`): its body is `currentColor`, its slash is `--brand`.
- Audience: young founders who want a modern, creative site *and* 35–50-year-old owners and directors who
  want clarity and trust. Copy is plain language and benefit-first (what it does for the business), never
  jargon-first. Navigation leads with Services.
- Honesty: never add testimonials, client logos, statistics, metrics or awards that aren't real. The three
  live products (Influencer League, MangaDrifter, AiResumeCV) are the only named products and the only
  "work" shown. `testimonials.items` in `site.js` is empty, so the section is hidden until real quotes exist.
  The `facts` band only shows numbers derived from content or true facts (founding year, reply time).
  Social URLs are `null` until real ones exist (null entries are hidden). No stock photos and no drawn
  stand-in illustrations: imagery is real product screens and recordings, in colour.
- Colours: three only — Violet `#8c52ff` (`--brand`, black text `--on-brand` on top), Black (`--ink`) and Cream
  `#fffae5` (`--cream`). No orange or other hues. Light theme: cream canvas (`--bg`, violet-tinted
  `--bg-2`/`--bg-3`, `--surface` for cards), black text, `--accent` `#6a2ee8` for small violet text on cream.
  Dark theme (`:root[data-theme='dark']` in `global.css`): black canvas, cream text, `--accent` is
  `--brand-lift` `#9d6bff` (also used on `.section--ink`). Cream on violet is for large display type only.
  Use tokens, never fixed colours, so both themes work. The favicons, `icon-*.png` and `og-image.png` in
  `public/` are violet with the black K and a cream slash.
- Themes: `<html data-theme="light|dark">` is set before first paint by `public/theme-init.js` (the system
  setting, or the visitor's choice from `ui/ThemeToggle.jsx`, stored as `kl-theme`); `lib/theme.js` owns
  changes (`useTheme`, `setTheme`). The canvas colours are repeated in `lib/theme.js` and
  `public/theme-init.js` for the `theme-color` meta.
- Design system (`styles/global.css`): a premium studio look — Anton display headings (uppercase, set by one
  `:root :is(.h1, .h2, .page-header__title, .footer__giant, .display)` rule) with a sparing `.script` accent
  (Mrs Saint Delafield) on one word or phrase; body text and `.h3` in Geist. Headline copy with script words
  is an array of strings and `{ script }` objects rendered by `ui/Mixed.jsx`; keep punctuation inside a
  string part (a lone "—" part breaks onto its own line). Section rhythm alternates slabs: `.section--brand`
  (violet, black text, cream display headings), `.section--ink` (black with cream tokens in both themes;
  `.section--keep` keeps it pure black in dark; `.section--glow` adds violet light), `.section--paper`
  (`--bg-2`) and plain cream. Helpers: `.card`, `.eyebrow` (pill label with a violet dot), `.lead`, `.ticks`
  (check list), `.tag`, `.grain` (paper grain on violet slabs), `.marquee`. `.grunge` (worn-print mask) is
  only for the footer's giant word. Buttons (`ui/Button.jsx`) are sentence-case pills with a round arrow icon
  (`primary`, `ghost`, `brand`; `.btn--small`). Every section opens with `ui/SectionHead.jsx` (eyebrow, h2,
  lead or actions); `ui/Tilt.jsx` gives cards a slight pointer tilt (mouse only).
- Home (`pages/Home.jsx`): Hero (violet, no eyebrow: the plain promise headline with a script word, lead,
  two CTAs, a 3D stack of real product screens + phone with tag badges, then a black band scrolling the
  service names). The whole hero fits the first screen at every size, from 320px phones and phones
  held sideways up to 2560px desktops — test phones at their *browser* height (toolbars take 100–200px,
  e.g. iPhone 13 Safari is 390×664), not the full screen. Type is sized by `svh` as well as `vw`; on
  phones the headline runs three lines and both buttons share a row. The screen stack is a size
  container (`cqw`/`cqh`) that fills the leftover space; `--rig` (its width) also scales the badges and
  browser chrome, and it hides when under 96px tall. Keep it that way when changing hero copy. Services (bento cards, each with a real product screen from `services[].example`), Audiences
  (black: founders vs established businesses), Work (the live products as stacked case-study cards),
  Facts (violet), Process (six steps; `id="process"`), WhyUs (principles), Testimonials (hidden while
  empty), TechStack (black), Faq (accordion). The footer is on every page: a violet "Let's talk" CTA slab
  (giant grunge `cta.giant`, script across it, K marks) above a black link footer.
- Inner pages open on `layout/PageHeader.jsx` (violet slab, eyebrow, title + script accent, lead, optional
  `.jump` chips; `tall` for landing-style pages, not where a form follows). /services: one detail block per
  service (real screen, summary, benefits, deliverables, ideal for, CTA), Process, Faq. /work: case
  studies (`Projects`), the screen gallery (`ScreenGallery`), product lines (`products`). /about: story,
  Facts, WhyUs, Process (`/about#process` is the nav's "Process"), TechStack. /contact: details, "what
  happens next" and the form; `?topic=` preselects the topic. `/products` redirects to `/work` (client side
  and in `vercel.json`), keeping the hash. Page copy is `servicesPage`, `workPage`, `aboutPage`,
  `contactPage` in `content/`.
- Header: transparent black-on-violet while `is-top` (every page opens on violet; the logo's slash turns
  cream via `--logo-slash`), a floating glass pill once scrolled. Nav links to a `#section` never show as
  the active page (`NavItem`). Below 1000px the burger opens a violet full-screen menu.
- Product media (`src/assets/media`, `gallery`, `products/*-mobile-*`) is captured from the live sites.

## Architecture

React 19 + Vite 8 (rolldown) SPA with react-router. `App.jsx` wraps every route in `PageTransition`
inside `AnimatePresence`; Home is in the main bundle, all other pages are `React.lazy` chunks.
`vite.config.js` splits long-lived vendor chunks (`react`, `motion`, `scroll`).

### Animation — one system per element

- **Lenis** (`layout/SmoothScroll.jsx`) smooth-scrolls the native document and is driven by GSAP's
  ticker, calling `ScrollTrigger.update` on scroll. The instance is shared via `lenisContext.js`
  (`useLenis()`); it is `null` for reduced-motion users, so always handle the no-Lenis path.
- **GSAP ScrollTrigger** (`lib/gsap.js` registers the plugin) is used only in `Process`: it lights each step
  as it crosses the middle of the screen and scrubs the line joining them (phones/tablets).
- **Framer Motion** does reveals (`ui/Reveal.jsx`: `SplitText` reveals display text word by word — letter by
  letter for a single word — tied to the scroll position via `useScroll`, so it follows Lenis' glide;
  `.script` text is written on the same way; `animateOnMount` eases headlines already on screen at load;
  `Mixed` uses it; `Reveal` fades blocks up), parallax via `useScroll` (hero stage, case studies), the
  stacked Work cards, the hero's pointer tilt, page/menu transitions and the velocity gallery. `MotionConfig
  reducedMotion="user"` is set globally, but hand-rolled loops (rAF, `useAnimationFrame`, video
  autoplay) must check `usePrefersReducedMotion()` themselves, and CSS marquees stop under a
  `prefers-reduced-motion` media query.
- Shared easing is `EASE` in `lib/motion.js`. Media-query, page-visibility (`usePageVisible`) and
  hover-motion (`useHoverMotion`) hooks are in `hooks/useMedia.js`; use framer-motion's `useInView`
  rather than hand-written IntersectionObservers.

### Routing, scrolling and hash links

`PageTransition` resets scroll on route change and resolves `#hash` targets by retrying until the lazy
route has rendered, then calls `lenis.resize()` and `ScrollTrigger.refresh()`. Anchor offsets come only
from CSS `scroll-margin-top` (Lenis honours it) — don't add a second offset in JS. After layout changes
that affect height, `ScrollTrigger.refresh()` is needed for scroll-triggered sections to stay aligned.

### Media

`media/AutoVideo.jsx` is the only way video is rendered: it attaches the source near the viewport, plays
only while ≥20% visible and the tab is visible, uses the 360p encode on phones, shows the poster to
reduced-motion/Save-Data users, and always renders a pause/play button (WCAG 2.2.2). The site uses the normal system
cursor (no custom cursor or cursor bubble). Images render through
`media/Picture.jsx` (AVIF + WebP `srcset`s) from the sets that `responsive()` in `content/media.js` builds
via `import.meta.glob`. `visuals/ProductShot.jsx` frames a product's recording or screenshot as a browser
window (`image`/`alt` show another real screen); `visuals/ServiceExample.jsx` shows a service's `example`
— a screen from `content/gallery.js` (`screenByKey`) or phone screens from `phones` — captioned with the
product it comes from.

### Sections and pages

Home composes the sections in `components/sections/` in order and the inner pages reuse them (`Process`
takes an `id`). Section labels are plain text in an `.eyebrow`, from the content files. `ui/Seo.jsx` updates the meta tags already present in `index.html` (which holds the
crawler defaults and JSON-LD) instead of rendering new ones.

### Styling

Plain CSS, one file per component, imported by the component. Design tokens (colours, type scale,
spacing, easing) are CSS custom properties in `styles/global.css`. `.section--paper` switches to the
violet-tinted cream (`--bg-2`); use `rgba(var(--brand-rgb), a)` / `rgba(var(--text-rgb), a)` rather
than hard-coded colour values. Inner-page styles live in `pages/pages.css`. When two `.section`s on the same
background are adjacent, a rule in `global.css` drops the second one's top padding, so don't add
per-pair spacing overrides.
