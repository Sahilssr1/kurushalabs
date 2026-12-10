/**
 * Desktop screens from inside the live products: the /work gallery band and
 * the real examples on the service cards (`screenByKey`).
 */
import { project, responsive } from './media'

const files = import.meta.glob('../assets/gallery/*.{avif,webp}', { eager: true, import: 'default' })

const screen = (key, slug, page) => ({
  key,
  page,
  product: project(slug)?.title,
  domain: project(slug)?.domain,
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

export const screenByKey = Object.fromEntries(screens.flat().map((s) => [s.key, s]))
