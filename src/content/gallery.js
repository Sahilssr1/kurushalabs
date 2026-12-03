/**
 * Desktop screens from inside the products, for the Products page gallery band.
 * Kept apart from media.js so these URLs load only with that page.
 */
import { project, responsive } from './media'

const files = import.meta.glob('../assets/gallery/*.{avif,webp}', { eager: true, import: 'default' })

const screen = (key, slug, page) => ({
  key,
  page,
  product: project(slug)?.title,
  img: responsive(files, `../assets/gallery/${key}`, [480, 960], 960, 540),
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
