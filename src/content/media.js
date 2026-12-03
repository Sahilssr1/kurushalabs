/**
 * Product media captured from the live products: screen recordings, posters,
 * desktop screens and mobile screens. Files live in src/assets and are
 * fingerprinted by Vite, so they can be cached forever.
 */
import il720 from '../assets/media/il-720.mp4'
import il360 from '../assets/media/il-360.mp4'
import md720 from '../assets/media/md-720.mp4'
import md360 from '../assets/media/md-360.mp4'
import reel720 from '../assets/media/reel-720.mp4'
import reel360 from '../assets/media/reel-360.mp4'
import { projects } from './company'

const files = import.meta.glob('../assets/{gallery,media,products}/*.{avif,webp}', {
  eager: true,
  import: 'default',
})

/** Build a responsive AVIF + WebP source set for `dir/name-<width>.<ext>`. */
function picture(dir, name, widths, w, h) {
  const url = (ext, width) => files[`../assets/${dir}/${name}-${width}.${ext}`]
  const set = (ext) => widths.map((width) => `${url(ext, width)} ${width}w`).join(', ')
  return { avif: set('avif'), webp: set('webp'), src: url('webp', widths[0]), w, h }
}

const project = (slug) => projects.find((p) => p.slug === slug)

/** Looping product walkthroughs, recorded from the live sites. */
export const clips = {
  'influencer-league': { sm: il360, lg: il720, poster: picture('media', 'il-poster', [640, 1280], 1280, 720) },
  mangadrifter: { sm: md360, lg: md720, poster: picture('media', 'md-poster', [640, 1280], 1280, 720) },
}

/**
 * The home page showreel: one cut through all three products. Chapter times
 * match the edit (0.7 s crossfades); `seek` lands just after each crossfade.
 */
export const reel = {
  sm: reel360,
  lg: reel720,
  poster: clips['influencer-league'].poster,
  duration: 17.6,
  chapters: [
    { slug: 'influencer-league', start: 0, seek: 0 },
    { slug: 'mangadrifter', start: 6.55, seek: 6.9 },
    { slug: 'airesumecv', start: 12.95, seek: 13.3 },
  ].map((c) => ({ ...c, title: project(c.slug)?.title, domain: project(c.slug)?.domain })),
}

/** Mobile screens (captured at iPhone 13 size). */
export const phones = {
  'influencer-league': picture('products', 'il-mobile', [390, 780], 390, 844),
  mangadrifter: picture('products', 'md-mobile', [390, 780], 390, 844),
}

/** Desktop screens from inside the products, for the gallery band. */
const screen = (key, slug, page) => ({
  key,
  page,
  product: project(slug)?.title,
  domain: project(slug)?.domain,
  img: picture('gallery', key, [480, 960], 960, 540),
})

export const screens = [
  [
    screen('il-hero', 'influencer-league', 'Home'),
    screen('md-series', 'mangadrifter', 'Series page'),
    screen('ar-hero', 'airesumecv', 'Resume builder'),
    screen('il-roster', 'influencer-league', 'Creator roster'),
    screen('md-calendar', 'mangadrifter', 'Release calendar'),
  ],
  [
    screen('md-hero', 'mangadrifter', 'Spotlight'),
    screen('il-creators', 'influencer-league', 'Creator search'),
    screen('md-explore', 'mangadrifter', 'Catalog explorer'),
    screen('md-gems', 'mangadrifter', 'Editorial collection'),
    screen('md-trending', 'mangadrifter', 'Trending & latest'),
  ],
]
