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
  the vector in `ui/Logo.jsx` (also `public/logo.svg`): its body is `currentColor`, its slash is `--brand`.
- The theme is a bold grunge poster style with three colours only: Violet `#8c52ff` (`--brand`, fills with
  black text `--on-brand` on top), Black (`--ink`) and Cream `#fffae5` (`--cream`). No orange anywhere. Light
  theme: cream canvas (`--bg`, violet-tinted `--bg-2`/`--bg-3`), black text, `--accent` `#6a2ee8` (violet
  deepened for small text on cream). Dark theme (`:root[data-theme='dark']` in `global.css`): black canvas,
  cream text, `--accent` is `--brand-lift` `#9d6bff` (violet lifted for small text on black, also used on `.section--ink`). Cream on violet is for large display type only. Don't introduce
  other hues; use tokens, never fixed colours, so both themes work. The favicons, `icon-*.png` and
  `og-image.png` in `public/` are violet with the black K and a cream slash.
- Themes: `<html data-theme="light|dark">` is set before first paint by `public/theme-init.js` (the system
  setting, or the visitor's choice from `ui/ThemeToggle.jsx`, stored as `kl-theme`); `lib/theme.js` owns
  changes (`useTheme`, `setTheme`). The canvas colours are repeated in `lib/theme.js` and
  `public/theme-init.js` for the `theme-color` meta.
- Design language (modelled on a grunge digital-marketing slide deck): display headings are Anton, uppercase,
  set by one `:root :is(...)` rule in `global.css` (add `.display` to use it elsewhere), with `.script` accent
  words in Mrs Saint Delafield written across them (a `:where(...) .script` rule, so component rules can
  place and size it). Headline copy with script words is an array of strings and `{ script }` objects
  rendered by `ui/Mixed.jsx`. Helpers: `.grunge` (worn-print mask, `public/grunge.png`) for giant words,
  `.grain` (paper grain overlay, `public/grain.png`), `.section--ink` (black slab with cream tokens in both
  themes; `.section--keep` keeps it pure black in dark) and `.section--brand` (violet slab with black
  tokens, display headings cream, checker marks cream). `ui/Scribble.jsx` draws the hand-drawn violet `circle`/`swoosh`;
  `ui/Checker.jsx` is the stepped-squares corner mark. `.mono` shows images and videos in black and white (colour on
  hover): product screens stand in for the template's photos — don't use stock photos. Buttons are
  small-caps pills (`primary`, `ghost`, `brand`).
- Home is: Hero (violet cover: corner/edge labels, giant grunge word + script from `hero`, black K
  silhouette, "Latest launch" card), Manifesto (black slab: giant words with inline product shots, three
  principles), Showcase (one slide per product in three layouts — label row, picture row, name row — with nothing
  laid over the picture; products with a clip in `clips` play it whole at 16:9 and in colour through
  `AutoVideo`, the rest show their screenshot with a slight parallax), Statement (word-by-word scroll reveal),
  Mission (violet word panel / black copy / photo), Lines (circled heading, rolling 01/06 counter, a
  capabilities band that slides with the scroll, giant rows; on desktop a sticky notched frame shows the row
  crossing the middle of the screen — the live product's recording/screen or its `ProductVisual`, played via
  `.pv-play`; phones get the picture inline), Split
  (`split`: two photo halves with giant word + script). The footer is the closing "thank you" slide on every
  page: a violet slab with a giant grunge `cta.giant`, `cta.script` across it and K silhouettes.
- Every page opens on a violet slab (Hero or `PageHeader`), so the header uses black-on-violet tokens
  while `is-top` (and `is-open`); on violet the logo's slash turns cream (`--logo-slash`). Below 1000px the
  menu button is a three-line burger; the menu is a violet slide (giant links, the live products from
  `projects`, the enquiry button, contact and the K). The hero's K sits in the bottom grid row, not floating,
  so the headline and card never run into it. `PageHeader` takes `tall` for landing-style pages, not where a form follows. /products:
  live products in notched frames, the screen gallery, product-line details, then `Split` with only the
  services half. /services: big service rows, a `Statement` with `servicesPage.statement`, Approach, then
  `Split` with the products half. Page copy is `productsPage` / `servicesPage` in `content/`.
  `.section-head--center` and `.notched` are global helpers. Don't name a class `.split` — that belongs to
  `SplitText` (the Split section uses `.duo`).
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
- **Framer Motion** does reveals (`ui/Reveal.jsx`: `SplitText` reveals display text word by word — letter by
  letter for a single word — tied to the scroll position via `useScroll`, so it follows Lenis' glide;
  `.script` text is written on the same way; `animateOnMount` eases headlines already on screen at load;
  `Mixed` uses it; `Reveal` fades blocks up), parallax via `useScroll`,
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
reduced-motion/Save-Data users, and always renders a pause/play button (WCAG 2.2.2). The site uses the normal system
cursor (no custom cursor or cursor bubble). Images render through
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
violet-tinted cream (`--bg-2`); use `rgba(var(--brand-rgb), a)` / `rgba(var(--text-rgb), a)` rather
than hard-coded colour values. When two `.section`s on the same
background are adjacent, a rule in `global.css` drops the second one's top padding, so don't add
per-pair spacing overrides.
