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
 * Home page copy. In headline arrays, `{ serif: '...' }` marks words set in the
 * serif accent face; plain strings are set in the bold sans.
 */
export const hero = {
  eyebrow: 'Product engineering company',
  title: ['Engineering', { serif: 'digital' }, 'products'],
  lead: 'We design, develop and scale intelligent digital products and technology solutions.',
  // The small card in the hero's corner, pointing at the newest live product.
  latest: { label: 'Latest launch', project: 'airesumecv' },
}

/** Words that scroll behind the card in the band under the hero. */
export const ticker = ['SaaS platforms', 'Web apps', 'Mobile', 'AI products', 'Automation', 'Cloud']

export const statement = [
  { serif: 'Designing' }, 'products,', 'engineering them to', { serif: 'last,' },
  'shipping it all in-house. Building', { serif: 'what’s next' }, 'for the businesses we work with.',
]

/** A short line set in the serif beside the collage, signed with the K mark. */
export const collageNotes = [
  'It doesn’t matter how big the idea is, it’s how well it’s built.',
  'Every product we ship is one we would run ourselves — and we do.',
]

/** The two doors under the collage, like "on track / off track". */
export const split = [
  { top: 'Our', bottom: 'Products', text: 'Platforms we design, build and operate ourselves.', to: '/products' },
  { top: 'Our', bottom: 'Services', text: 'Engineering for the businesses we partner with.', to: '/services' },
]

/** The closing call to action, in the footer card of every page. */
export const cta = {
  title: ['Have an idea?', { serif: 'Let’s engineer it.' }],
  action: 'Start a project',
}
