/**
 * Product lines Kurusha Labs builds.
 *
 * These are the product *categories* from the company brief — not named,
 * shipped products. No real product details were available, so nothing here
 * claims a live product, customers or metrics.
 *
 * To feature a real product, add an object with the same shape and set
 * `name` to the product's name, `category` to its product line and `href`
 * to its own page or website. `visual` picks one of the illustrations in
 * src/components/visuals/ProductVisual.jsx.
 */

export const products = [
  {
    slug: 'saas-platforms',
    name: 'SaaS Platforms',
    category: 'Cloud Software',
    description:
      'Multi-tenant platforms with subscription billing, role-based access and dashboards — engineered to grow from first customer to thousands.',
    capabilities: ['Multi-tenancy', 'Billing & plans', 'Admin consoles', 'Usage analytics'],
    visual: 'saas',
  },
  {
    slug: 'ai-products',
    name: 'AI-Powered Products',
    category: 'Intelligence',
    description:
      'Products with intelligence built into the core: assistants, document understanding, search and prediction that work on real business data.',
    capabilities: ['LLM integration', 'RAG pipelines', 'Classification', 'Agents & copilots'],
    visual: 'ai',
  },
  {
    slug: 'web-applications',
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
