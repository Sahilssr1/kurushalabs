/**
 * Kurusa Labs — global site content.
 *
 * Single source of truth for company details and page copy. Contact details
 * were taken from the live site at kurusalabs.in. Social links are `null`
 * because the live site lists none — any left as `null` are hidden.
 *
 * Honesty rule: only real facts go here. Testimonials, client logos and
 * numbers appear on the site only when they are real (see `testimonials`).
 */

import { services } from './services'
import { projects } from './company'

export const company = {
  name: 'Kurusa Labs',
  domain: 'https://www.kurusalabs.in',
  domains: ['kurusalabs.in', 'kurusalabs.com'],
  tagline: 'Websites, Apps, Software & AI That Grow Your Business',
  description:
    'Kurusa Labs is a digital product studio in Patna, India. We design, build and market websites, mobile apps, web applications, custom software and AI solutions for startups and established businesses.',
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
  { label: 'Instagram', href: null },
  { label: 'X', href: null },
  { label: 'GitHub', href: null },
]

export const navigation = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Process', to: '/about#process' },
  { label: 'About', to: '/about' },
]

/**
 * Home page copy. In headline arrays, `{ script: '...' }` marks words set in the
 * signature script face; plain strings are set in the condensed display caps.
 */
export const hero = {
  eyebrow: 'Digital product studio · Patna, India',
  title: ['Websites, apps & software that', { script: 'grow' }, 'your business'],
  lead: 'We design, build and market websites, mobile apps, web applications, custom software and AI solutions — one accountable team from the first idea to launch and beyond.',
  primary: { label: 'Start a project', to: '/contact' },
  secondary: { label: 'See our work', to: '/work' },
  // Real products shown on the hero's 3D stage (slugs from `projects`).
  stage: ['mangadrifter', 'airesumecv', 'influencer-league'],
  badges: ['UI/UX', 'Web apps', 'AI'],
}

/** "Who we work with": the two audiences the studio serves. */
export const audiences = {
  label: 'Who we work with',
  title: ['Made for founders', { script: 'and' }, 'established businesses'],
  lead: 'Whether you are launching your first product or modernising a company that has run for years, you get the same team, the same care and the same standards.',
  items: [
    {
      kicker: 'Founders & young entrepreneurs',
      title: 'Starting something new?',
      text: 'Turn an idea into a product people want to use — designed to impress, built to grow.',
      points: [
        'Launch a polished website, app or MVP',
        'Brand-ready design that stands out',
        'Architecture that grows with your users',
      ],
      cta: { label: 'Launch your idea', topic: 'New product' },
    },
    {
      kicker: 'Owners, directors & decision-makers',
      title: 'Growing an established business?',
      text: 'Bring your business online properly — clear plans, reliable delivery and people who stay after launch.',
      points: [
        'Modernise your website, systems and customer apps',
        'Replace manual work with software and automation',
        'Plain-language updates and long-term support',
      ],
      cta: { label: 'Modernise your business', topic: 'Custom Software' },
    },
  ],
}

/**
 * Facts for the "at a glance" band. Each one is true and checkable: the live
 * products are in `projects`, the services in `services`, the reply time and
 * founding year in `contact` and `company`.
 */
export const facts = {
  label: 'Kurusa Labs at a glance',
  title: ['We build our own products,', { script: 'so we build yours' }, 'like owners'],
  lead: 'Influencer League, MangaDrifter and AiResumeCV are platforms we designed, engineered and still run. Every client project gets that same ownership.',
  items: [
    { value: projects.length, suffix: '', label: 'Live products we built and run in-house' },
    { value: services.length, suffix: '', label: 'Services under one roof, one accountable team' },
    { value: 24, suffix: 'h', label: 'Reply time on every enquiry, Monday to Saturday' },
    { value: 2026, suffix: '', label: 'Founded in Patna, India', plain: true },
  ],
}

/**
 * Client testimonials. The section is hidden while `items` is empty — add
 * only real quotes from real clients, with their permission:
 * { quote: '…', name: 'Full name', role: 'Role', company: 'Company' }
 */
export const testimonials = {
  label: 'Client words',
  title: ['What working with us', { script: 'feels like' }],
  items: [],
}

/** Questions business owners ask before they hire a studio. */
export const faq = {
  label: 'FAQ',
  title: ['Questions,', { script: 'answered.' }],
  lead: 'Still unsure? Write to us — we reply within 24 hours, Monday to Saturday.',
  items: [
    {
      q: 'How much does a project cost?',
      a: 'It depends on what you need. After a short conversation about your goals, we send a written proposal with the scope, timeline and cost, so you know exactly what you are paying for before any work starts.',
    },
    {
      q: 'How long will it take?',
      a: 'Timelines depend on scope. Your proposal includes a timeline with clear milestones, and you see progress at every step instead of waiting until the end.',
    },
    {
      q: 'I’m not technical. Can you still help?',
      a: 'Yes. We explain options in plain language, recommend what fits your budget and goals, and take care of the technical work — from design to hosting.',
    },
    {
      q: 'Do you work with startups or established businesses?',
      a: 'Both. We help founders launch new products and help established businesses modernise their websites and systems, automate manual work and reach more customers.',
    },
    {
      q: 'What happens after launch?',
      a: 'We stay on. We can host, maintain and monitor your product, keep it secure and up to date, and add features as your business grows.',
    },
    {
      q: 'Can you also market what you build?',
      a: 'Yes. Our digital marketing service covers search optimisation, social media, content and paid campaigns, with regular reports on what brings in enquiries.',
    },
  ],
}

/** The phone/tablet menu. */
export const menu = {
  products: 'Our live products',
}

/** The closing call to action, in the footer of every page. */
export const cta = {
  eyebrow: 'Have a project in mind?',
  giant: 'Let’s talk',
  script: 'about your idea',
  lead: 'Tell us what you want to build or improve. We reply within 24 hours with clear next steps — no jargon, no obligation.',
  action: 'Start a project',
}
