/**
 * Kurusha Labs — global site content.
 *
 * EDIT ME: this file is the single source of truth for company details.
 * The original repository was empty and the live site could not be reached
 * while this redesign was built, so every value marked `VERIFY` must be
 * checked against the real company records before going live.
 *
 * Any social link left as `null` is hidden automatically.
 */

export const company = {
  name: 'Kurusha Labs',
  shortName: 'Kurusha',
  domain: 'https://www.kurusalabs.in',
  tagline: "Engineering Digital Products. Building What's Next.",
  description:
    'Kurusha Labs is a product engineering and technology company that designs, develops and scales digital products, custom software and intelligent technology solutions.',
  founded: null, // VERIFY: e.g. 2024 — hidden when null
}

export const contact = {
  email: 'hello@kurusalabs.in', // VERIFY: confirm the public enquiry address
  phone: null, // VERIFY: e.g. '+91 00000 00000' — hidden when null
  location: 'India', // VERIFY: city / full address
  // Optional: a form endpoint (Formspree, Getform, your own API) that accepts
  // a JSON POST. Set VITE_CONTACT_ENDPOINT in .env. Without it the contact
  // form falls back to opening the visitor's email client.
  formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || null,
}

// VERIFY: paste the real profile URLs. `null` entries are not rendered.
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
