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
 * to its own page or website.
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
  },
  {
    slug: 'mobile-applications',
    name: 'Mobile Applications',
    category: 'Mobile',
    description:
      'Native-quality iOS and Android apps from a shared codebase, with offline support, push notifications and store-ready releases.',
    capabilities: ['iOS & Android', 'Offline-first', 'Push & deep links', 'Store releases'],
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    category: 'Operations',
    description:
      'Workflow engines that remove repetitive work — approvals, document flows, notifications and integrations running on their own.',
    capabilities: ['Workflow engines', 'Integrations', 'Scheduled jobs', 'Audit trails'],
  },
  {
    slug: 'custom-software',
    name: 'Custom Software Products',
    category: 'Bespoke',
    description:
      'Purpose-built software for the processes off-the-shelf tools cannot handle — designed around how your team actually works.',
    capabilities: ['Domain modelling', 'Internal tools', 'Legacy modernisation', 'Secure by design'],
  },
]

/** Copy for the /work page and the home page work section. */
export const workPage = {
  label: 'Our work',
  title: 'Products we built',
  accent: 'and still run.',
  lead: 'We design, engineer and operate our own platforms. They are live, used every day — and the best proof of what we can build for you.',
  homeLabel: 'Selected work',
  homeTitle: ['Real products,', { script: 'live today.' }],
  homeLead: 'We don’t just build for clients — we build and run our own platforms. Open them, use them, and judge the quality yourself.',
  caseLabel: 'Case studies',
  caseTitle: ['Three products,', { script: 'in detail.' }],
  caseLead: 'What each product does, the problem it solves and how we built it. Each one is live — visit it and try it yourself.',
  galleryLabel: 'Inside the products',
  galleryTitle: ['Screens from', { script: 'production.' }],
  galleryLead: 'Real interfaces from Influencer League, MangaDrifter and AiResumeCV — captured from the live products, not mock-ups.',
  linesLabel: 'What we can build for you',
  linesTitle: ['Your product,', { script: 'our playbook.' }],
  linesLead: 'The same experience, applied to your business. These are the kinds of products we design and build for clients.',
}
