/**
 * Kurusa Labs — global site content.
 *
 * Single source of truth for company details. Contact details below were
 * taken from the live site at kurusalabs.in. Social links are `null`
 * because the live site lists none — any left as `null` are hidden.
 */

export const company = {
  name: 'Kurusa Labs',
  domain: 'https://www.kurusalabs.in',
  domains: ['kurusalabs.in', 'kurusalabs.com'],
  tagline: "Engineering Digital Products. Building What's Next.",
  description:
    'Kurusa Labs is a product engineering and technology company that designs, develops and scales digital products, custom software and intelligent technology solutions.',
  founded: 2026,
}

export const contact = {
  email: 'contact@kurusalabs.in',
  emailAlt: 'contact@kurusalabs.com',
  phone: null, // not published on the live site — hidden when null
  location: 'Patna, Bihar, India',
  responseTime: 'Within 24 hours (Mon–Sat, IST)',
  // Optional: a form endpoint (Formspree, Getform, your own API) that accepts
  // a JSON POST. Set VITE_CONTACT_ENDPOINT. Without it the contact form
  // falls back to opening the visitor's email client.
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || null,
}

// Add real profile URLs to show them in the header menu, footer and contact page.
export const socials = [
  { label: 'LinkedIn', href: null },
  { label: 'GitHub', href: null },
  { label: 'X', href: null },
  { label: 'Instagram', href: null },
]

export const navigation = [
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Approach', to: '/about#approach' },
  { label: 'Company', to: '/about' },
]

/**
 * Home page copy. In headline arrays, `{ script: '...' }` marks words set in the
 * signature script face; plain strings are set in the condensed display caps.
 */
export const hero = {
  // The giant worn-print word, with the script line written across it.
  giant: 'Engineering',
  script: 'digital products',
  // Small corner and edge labels, as on a printed poster.
  corners: ['Kurusa Labs', 'Product engineering'],
  edges: ['Build', 'Ship', 'Scale'],
  lead: 'We design, develop and scale intelligent digital products and technology solutions.',
  // The small card in the hero's corner, pointing at the newest live product.
  latest: { label: 'Latest launch', project: 'airesumecv' },
}

/**
 * "About" slab: two rows of giant words with a product screen set between
 * them (`{ image: slug }`), then three principles underneath.
 */
export const about = {
  rows: [
    ['We', { image: 'influencer-league' }, 'Design'],
    ['And', { image: 'mangadrifter' }, 'Engineer'],
  ],
  label: 'Products we run ourselves',
}

/** Mission slab: the vertical word, the copy column and a product screen. */
export const mission = {
  word: 'Mission',
  paragraphs: [
    'Kurusa Labs is a product engineering and technology company that designs, develops and scales digital products, custom software and intelligent technology solutions.',
    'Designing products, engineering them to last, shipping it all in-house — and building what’s next for the businesses we work with.',
    'Every product we ship is one we would run ourselves. Three of them are live today.',
  ],
  image: 'airesumecv',
}

export const statement = [
  { script: 'Designing' }, 'products,', 'engineering them to', { script: 'last,' },
  'shipping it all in-house. Building', { script: 'what’s next' }, 'for the businesses we work with.',
]

/** The two doors near the end of the page: a script word over a giant word. */
export const split = [
  { top: 'Our', bottom: 'Products', text: 'Platforms we design, build and operate ourselves.', to: '/products', image: 'mangadrifter' },
  { top: 'Our', bottom: 'Services', text: 'Engineering for the businesses we partner with.', to: '/services', image: 'influencer-league' },
]

/** The closing call to action, in the footer slab of every page. */
/** The phone/tablet menu. */
export const menu = {
  products: 'Live products',
}

export const cta = {
  title: ['Have an idea?', { script: 'Let’s engineer it.' }],
  giant: 'Let’s talk',
  script: 'Have an idea?',
  action: 'Start a project',
}
