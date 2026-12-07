/**
 * Product lines Kurusa Labs builds.
 *
 * These are the product *lines* from the company brief. Where Kurusa Labs
 * already runs a live product in a line, `live` names it (see `projects` in
 * company.js for the full product details) and `project` is that product's
 * slug, which puts its real screenshot in the section.
 *
 * To feature a real product, add an object with the same shape and set
 * `name` to the product's name, `category` to its product line and `href`
 * to its own page or website. `visual` picks one of the illustrations in
 * src/components/visuals/ProductVisual.jsx.
 */

export const products = [
  {
    slug: 'saas-platforms',
    live: 'Influencer League',
    project: 'influencer-league',
    name: 'SaaS Platforms',
    category: 'Cloud Software',
    description:
      'Multi-tenant platforms with subscription billing, role-based access and dashboards — engineered to grow from first customer to thousands.',
    capabilities: ['Multi-tenancy', 'Billing & plans', 'Admin consoles', 'Usage analytics'],
    visual: 'saas',
  },
  {
    slug: 'ai-products',
    live: 'AiResumeCV',
    project: 'airesumecv',
    name: 'AI-Powered Products',
    category: 'Intelligence',
    description:
      'Products with intelligence built into the core: assistants, document understanding, search and prediction that work on real business data.',
    capabilities: ['LLM integration', 'RAG pipelines', 'Classification', 'Agents & copilots'],
    visual: 'ai',
  },
  {
    slug: 'web-applications',
    live: 'MangaDrifter',
    project: 'mangadrifter',
    name: 'Web Applications',
    category: 'Web',
    description:
      'Fast, accessible web applications with real-time interfaces, clean architecture and performance budgets set from the first sprint.',
    capabilities: ['React & Next.js', 'Realtime data', 'Progressive web apps', 'SEO-ready'],
    visual: 'web',
  },
  {
    slug: 'mobile-applications',
    name: 'Mobile Applications',
    category: 'Mobile',
    description:
      'Native-quality iOS and Android apps from a shared codebase, with offline support, push notifications and store-ready releases.',
    capabilities: ['iOS & Android', 'Offline-first', 'Push & deep links', 'Store releases'],
    visual: 'mobile',
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    category: 'Operations',
    description:
      'Workflow engines that remove repetitive work — approvals, document flows, notifications and integrations running on their own.',
    capabilities: ['Workflow engines', 'Integrations', 'Scheduled jobs', 'Audit trails'],
    visual: 'automation',
  },
  {
    slug: 'custom-software',
    name: 'Custom Software Products',
    category: 'Bespoke',
    description:
      'Purpose-built software for the processes off-the-shelf tools cannot handle — designed around how your team actually works.',
    capabilities: ['Domain modelling', 'Internal tools', 'Legacy modernisation', 'Secure by design'],
    visual: 'custom',
  },
]

/** Copy for the /products page. */
export const productsPage = {
  label: 'Products',
  title: 'Products we design,',
  accent: 'build and operate.',
  lead: 'Kurusa Labs builds products across six product lines. Each is engineered as a long-lived platform — designed for real users, run on scalable infrastructure and improved continuously.',
  liveTitle: ['Live products,', { script: 'built in-house.' }],
  liveLead: 'Platforms we designed, engineered and operate ourselves — the same product discipline we bring to every client engagement.',
  galleryLabel: 'Inside the products',
  galleryTitle: ['Screens from', { script: 'production.' }],
  galleryLead: 'Real interfaces from Influencer League, MangaDrifter and AiResumeCV — captured from the live products, not mock-ups.',
  linesTitle: ['Product', { script: 'lines' }],
  linesLead: 'The six product lines we design and engineer — for our own portfolio and for clients.',
}
