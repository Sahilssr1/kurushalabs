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

- All company-specific copy and data lives in `src/content/` (`site.js`, `products.js`, `services.js`,
  `company.js`, `media.js`). Components render from these; don't hard-code copy in components.
- The brand name is **Kurusa Labs**; the domains are kurusalabs.in / kurusalabs.com (no "h"). The logo is
  the vector in `ui/Logo.jsx` (also `public/logo.svg`): its navy is `currentColor`, its slash is violet.
- The theme uses two colours only: Ivory `#f4ece8` (`--bg`, tints `--bg-2`/`--bg-3`) and Violet `#ac7cfc`
  (`--violet`, fills with dark text on top), plus near-black text `#0c0820`. `--accent` (`#6c2bd9`) is the
  violet deepened for text, icons and thin lines on ivory. Don't introduce other hues.
- Themes: `<html data-theme="light|dark">` is set before first paint by `public/theme-init.js` (the system
  setting, or the visitor's choice from `ui/ThemeToggle.jsx`, stored as `kl-theme`); `lib/theme.js` owns
  changes (`useTheme`, `setTheme`). The `:root[data-theme='dark']` block in `global.css`
  swaps the roles (deep lavender-purple canvas `#251c3e`, ivory text, `--accent` becomes the violet
  itself); the dark canvas colour is repeated in `lib/theme.js` and `public/theme-init.js` for the
  `theme-color` meta. Text on violet fills uses `--on-violet` (dark in both themes). Use tokens, never
  fixed colours, so both themes work.
- Design language (modelled on a motorsport-driver portfolio): big headings are Geist at weight 700,
  uppercase and tightly tracked, with `.serif` accent words in Instrument Serif (upright, `--accent`),
  set by one `:root :is(...)` rule in `global.css` (add `.display` to use it elsewhere). Headline copy with
  serif words is an array of strings and `{ serif }` objects rendered by `ui/Mixed.jsx`. `.contours` adds
  the faint topographic background (`public/contours.svg` as a mask); `.section--ink` is the feature band:
  a `--lavender` ground (Violet mixed into Ivory) with the light-theme text tokens, in both themes. `.marquee` / `.marquee__group` (global) is the
  infinite band. Buttons are small-caps pills (`primary`, `ghost`, `violet`).
- Home is: hero (contours, faded K mark, bold + serif headline from `hero`, a violet cursor lens on fine
  pointers that duplicates the scene inside a clip-path circle, "Latest launch" card), Ticker (giant
  marquee of `ticker` behind a product clip), Statement (ink, word-by-word scroll reveal), Collage
  (scattered product captures with `collageNotes` quotes), Split (`split`: serif word over bold word),
  Lines (lavender grid of notched product-line cards). The footer is the closing call to action on every page:
  a lavender card with a notch tab on a ground fading to violet (copy in `cta` in `content/site.js`).
- Inner pages use the same language: `PageHeader` is a centred hero (contours, faded K, bold title + serif
  `accent`; pass `tall` for landing-style pages, not where a form follows). /products: live products in
  notched ink frames, the screen gallery on ink, product-line details, then `Split` with only the services
  half. /services: big service rows (serif index, bold title, violet hover wash), a `Statement` with
  `servicesPage.statement`, Approach, then `Split` with the products half. Page copy is `productsPage` /
  `servicesPage` in `content/`. `.section-head--center` and `.notched` are global helpers. Don't name a
  class `.split` — that belongs to `SplitText` (the Split section uses `.duo`).
- Never add testimonials, client logos, statistics, metrics or awards that aren't real. The three live
  products (Influencer League, MangaDrifter, AiResumeCV) are the only named products; social URLs are
  `null` until real ones exist (null entries are hidden).
- Product media (`src/assets/media`, `gallery`, `products/*-mobile-*`) is captured from the live sites.

## Architecture

React 19 + Vite 8 (rolldown) SPA with react-router. `App.jsx` wraps every route in `PageTransition`
inside `AnimatePresence`; Home is in the main bundle, all other pages are `React.lazy` chunks.
`vite.config.js` splits long-lived vendor chunks (`react`, `motion`, `scroll`).

### Animation — one system per element

- **Lenis** (`layout/SmoothScroll.jsx`) smooth-scrolls the native document and is driven by GSAP's
  ticker, calling `ScrollTrigger.update` on scroll. The instance is shared via `lenisContext.js`
  (`useLenis()`); it is `null` for reduced-motion users, so always handle the no-Lenis path.
- **GSAP ScrollTrigger** (`lib/gsap.js` registers the plugin) is used only for scrubbed/pinned work:
  the Intro word scrub and the pinned horizontal Approach timeline (desktop, `gsap.matchMedia`).
- **Framer Motion** does reveals (`ui/Reveal.jsx`: `SplitText`, `Reveal`), parallax via `useScroll`,
  page/menu transitions and the velocity gallery. `MotionConfig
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
that affect height, `ScrollTrigger.refresh()` is needed for pinned sections to stay aligned.

### Media

`media/AutoVideo.jsx` is the only way video is rendered: it attaches the source near the viewport, plays
only while ≥20% visible and the tab is visible, uses the 360p encode on phones, shows the poster to
reduced-motion/Save-Data users, and always renders a pause/play button (WCAG 2.2.2). Elements with
`data-cursor="Label"` get the desktop cursor bubble from `ui/CursorLabel.jsx`. Images render through
`media/Picture.jsx` (AVIF + WebP `srcset`s) from the sets that `responsive()` in `content/media.js` builds
via `import.meta.glob`. The /products gallery data lives in `content/gallery.js` so it stays out of the
main bundle.

### Sections and pages

Home composes the sections in `components/sections/` in order and the inner pages reuse them. Section
labels are plain text (no "01 —" numbering); only `Intro` and `Projects` take a `label` prop, for
page-specific wording. `ui/Seo.jsx` updates the meta tags already present in `index.html` (which holds the
crawler defaults and JSON-LD) instead of rendering new ones.

### Styling

Plain CSS, one file per component, imported by the component. Design tokens (colours, type scale,
spacing, easing) are CSS custom properties in `styles/global.css`. `.section--paper` switches to the
violet-tinted ivory (`--bg-2`); use `rgba(var(--violet-rgb), a)` / `rgba(var(--text-rgb), a)` rather
than hard-coded colour values. When two `.section`s on the same
background are adjacent, a rule in `global.css` drops the second one's top padding, so don't add
per-pair spacing overrides.
