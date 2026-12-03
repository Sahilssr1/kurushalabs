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

const files = import.meta.glob('../assets/{media,products}/*.{avif,webp}', {
  eager: true,
  import: 'default',
})

/**
 * Build a responsive AVIF + WebP source set from a glob map whose keys look
 * like `<base>-<width>.<ext>`.
 */
export function responsive(map, base, widths, w, h) {
  const url = (ext, width) => map[`${base}-${width}.${ext}`]
  const set = (ext) => widths.map((width) => `${url(ext, width)} ${width}w`).join(', ')
  return { avif: set('avif'), webp: set('webp'), src: url('webp', widths[0]), w, h }
}
const picture = (dir, name, widths, w, h) => responsive(files, `../assets/${dir}/${name}`, widths, w, h)

export const project = (slug) => projects.find((p) => p.slug === slug)

/** Looping product walkthroughs, recorded from the live sites. */
export const clips = {
  'influencer-league': { sm: il360, lg: il720, poster: picture('media', 'il-poster', [640, 1280], 1280, 720) },
  mangadrifter: { sm: md360, lg: md720, poster: picture('media', 'md-poster', [640, 1280], 1280, 720) },
}

/** Length of the crossfade between products in the showreel edit, in seconds. */
const XFADE = 0.7

/**
 * The home page showreel: one cut through all three products. `start` is where
 * each product's crossfade begins in the edit; a chapter button seeks to the
 * middle of that crossfade.
 */
export const reel = {
  sm: reel360,
  lg: reel720,
  poster: clips['influencer-league'].poster,
  chapters: [
    { slug: 'influencer-league', start: 0 },
    { slug: 'mangadrifter', start: 6.55 },
    { slug: 'airesumecv', start: 12.95 },
  ].map((c) => {
    const p = project(c.slug)
    return { ...c, seek: c.start && c.start + XFADE / 2, title: p?.title, domain: p?.domain }
  }),
}

/** Desktop screenshots of each product's home page (fallback when there is no clip). */
export const shots = {
  'influencer-league': picture('products', 'influencer-league', [800, 1600], 1600, 786),
  mangadrifter: picture('products', 'mangadrifter', [800, 1600], 1600, 757),
  airesumecv: picture('products', 'airesumecv', [800, 1600], 1600, 749),
}

/** Mobile screens (the top of each product's home page at iPhone 13 width). */
export const phones = {
  'influencer-league': picture('products', 'il-mobile', [390, 780], 390, 664),
  mangadrifter: picture('products', 'md-mobile', [390, 780], 390, 664),
}
