/**
 * Kurusha Labs — global site content.
 *
 * Single source of truth for company details. Contact details below were
 * taken from the live site at kurusalabs.in. Social links are `null`
 * because the live site lists none — any left as `null` are hidden.
 */

export const company = {
  name: 'Kurusha Labs',
  shortName: 'Kurusha',
  domain: 'https://www.kurusalabs.in',
  domains: ['kurusalabs.in', 'kurusalabs.com'],
  tagline: "Engineering Digital Products. Building What's Next.",
  description:
    'Kurusha Labs is a product engineering and technology company that designs, develops and scales digital products, custom software and intelligent technology solutions.',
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
