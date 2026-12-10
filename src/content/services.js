/**
 * Services offered. The home page cards, the /services page, the contact
 * form topics and the footer all read this list.
 *
 * Copy is written for non-technical readers: `short` is the one-line promise
 * on the home card, `summary` says what it is in plain words, `benefits` say
 * what it does for the business, `deliverables` list what the client gets,
 * `idealFor` says who it suits. `example` is a real screen from one of our own
 * live products that shows this kind of work: `{ screen: key }` for a desktop
 * screen in content/gallery.js, or `{ phones: [slug, …] }` for the mobile
 * screens in content/media.js.
 */

export const services = [
  {
    slug: 'website-development',
    title: 'Website Development',
    short: 'Fast, professional websites that turn visitors into enquiries.',
    summary:
      'A website that explains what you do in seconds, loads fast on every phone and makes it easy for customers to contact or buy from you.',
    benefits: [
      'Look established and trustworthy from the first visit',
      'Turn visitors into calls, enquiries and sales',
      'Easy to update yourself, built to be found on Google',
    ],
    deliverables: ['Company & landing pages', 'E-commerce', 'CMS you can edit', 'SEO setup', 'Hosting & launch'],
    idealFor: 'New brands, growing businesses and companies whose current site feels dated.',
    example: { screen: 'md-hero' },
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    short: 'iOS and Android apps your customers will keep on their home screen.',
    summary:
      'Apps for iPhone and Android, built from one shared codebase so you launch on both stores without paying for two separate builds.',
    benefits: [
      'Reach customers where they spend their time — on their phone',
      'Bookings, orders, loyalty and notifications in their pocket',
      'One codebase for both platforms keeps cost and upkeep down',
    ],
    deliverables: ['iOS & Android apps', 'Push notifications', 'Payments & logins', 'App Store & Play Store release'],
    idealFor: 'Startups launching an app idea and businesses adding a customer app.',
    example: { phones: ['mangadrifter', 'influencer-league'] },
  },
  {
    slug: 'web-applications',
    title: 'Web Applications',
    short: 'Portals, dashboards and SaaS platforms that run in the browser.',
    summary:
      'Software your team and customers use in the browser — customer portals, booking systems, dashboards and subscription platforms.',
    benefits: [
      'Give customers self-service instead of phone calls and emails',
      'See your business in one live dashboard',
      'Works on any device with nothing to install',
    ],
    deliverables: ['Customer portals', 'Admin dashboards', 'SaaS platforms', 'User roles & billing'],
    idealFor: 'Founders building a SaaS product and businesses replacing spreadsheets.',
    example: { screen: 'il-creators' },
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    short: 'Clear, beautiful interfaces people understand on first use.',
    summary:
      'We research how your customers think, then design screens and journeys that feel obvious — and a design system your product can grow with.',
    benefits: [
      'Fewer drop-offs, more sign-ups and purchases',
      'A consistent, premium look across every screen',
      'Clickable prototypes to test ideas before building them',
    ],
    deliverables: ['User research', 'Wireframes & prototypes', 'Visual design', 'Design systems'],
    idealFor: 'Products that need a redesign and new ideas that need shaping first.',
    example: { screen: 'md-series' },
  },
  {
    slug: 'custom-software',
    title: 'Custom Software',
    short: 'Software built around how your business actually works.',
    summary:
      'When off-the-shelf tools don’t fit, we build software around your process — from internal tools to complete systems that connect your departments.',
    benefits: [
      'Stop bending your business around tools that don’t fit',
      'Automate repetitive work and cut manual errors',
      'Connect the systems you already use into one flow',
    ],
    deliverables: ['Internal tools', 'ERP & CRM systems', 'Workflow automation', 'Integrations & APIs'],
    idealFor: 'Established businesses with processes that have outgrown spreadsheets.',
    example: { screen: 'il-roster' },
  },
  {
    slug: 'ai-solutions',
    title: 'AI Solutions',
    short: 'Practical AI that saves time and answers customers faster.',
    summary:
      'AI built into the tools you use: assistants that answer questions, systems that read documents, and automations that handle routine decisions.',
    benefits: [
      'Answer customer questions around the clock',
      'Process documents, emails and data in seconds',
      'Scoped to a clear business result, not a gimmick',
    ],
    deliverables: ['AI chat assistants', 'Document processing', 'AI-powered features', 'Workflow agents'],
    idealFor: 'Teams buried in repetitive questions, paperwork or data entry.',
    example: { screen: 'ar-hero' },
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    short: 'Get found, get noticed and turn attention into customers.',
    summary:
      'Search, social and paid campaigns planned around your goals, with clear reporting on what brings in enquiries — so what we build gets seen.',
    benefits: [
      'Show up when customers search for what you offer',
      'A consistent brand voice across social channels',
      'Regular reports that show what is working',
    ],
    deliverables: ['SEO', 'Social media', 'Paid ads', 'Content & campaigns', 'Analytics & reporting'],
    idealFor: 'Businesses launching something new or ready to grow their reach.',
    example: { screen: 'il-hero' },
  },
  {
    slug: 'cloud-support',
    title: 'Cloud & Ongoing Support',
    short: 'Hosting, security and care after launch, so nothing breaks.',
    summary:
      'We host, monitor, back up and improve what we build — so your website, app or software stays fast, secure and up to date.',
    benefits: [
      'Fast, secure hosting that scales with your traffic',
      'Updates, backups and monitoring handled for you',
      'A team on hand for fixes and new features',
    ],
    deliverables: ['Cloud hosting', 'Security & backups', 'Monitoring', 'Maintenance & updates'],
    idealFor: 'Anyone who wants their product looked after once it is live.',
    example: { screen: 'md-trending' },
  },
]

/** Copy for the home page services section. */
export const servicesIntro = {
  label: 'What we do',
  title: ['Everything your business needs', { script: 'online.' }],
  lead: 'From your first website to custom software and AI — we design it, build it and help it grow. Choose one service or bring us the whole project.',
}

/** Copy for the /services page. */
export const servicesPage = {
  label: 'Services',
  title: 'Digital services',
  accent: 'that move you forward.',
  lead: 'Websites, apps, software, AI and marketing — planned around your goals, explained in plain language and delivered by one accountable team.',
}
