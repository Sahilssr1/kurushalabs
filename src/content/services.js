/** Services offered. Edit freely — the Services section and page read this. */

export const services = [
  {
    slug: 'software-engineering',
    title: 'Software Engineering',
    summary: 'Robust, well-tested software built on maintainable architecture.',
    detail:
      'From domain modelling to production hardening, we engineer systems that stay readable, testable and easy to extend long after launch.',
    deliverables: ['System architecture', 'Backend services', 'Code reviews & testing'],
  },
  {
    slug: 'web-development',
    title: 'Web & Application Development',
    summary: 'High-performance web platforms and applications.',
    detail:
      'Marketing sites, portals and complex web apps built with modern frameworks, strong accessibility and measurable performance.',
    deliverables: ['Web apps & portals', 'Design systems', 'Performance tuning'],
  },
  {
    slug: 'mobile-development',
    title: 'Mobile App Development',
    summary: 'Cross-platform and native mobile experiences.',
    detail:
      'iOS and Android apps with Flutter or React Native, sharing logic without compromising the native feel users expect.',
    deliverables: ['iOS & Android apps', 'Offline sync', 'App store releases'],
  },
  {
    slug: 'ai-ml',
    title: 'AI & Machine Learning',
    summary: 'Practical intelligence inside real products.',
    detail:
      'LLM features, retrieval pipelines, classification and forecasting — scoped to measurable outcomes, not demos.',
    deliverables: ['LLM & RAG features', 'Model integration', 'Data pipelines'],
  },
  {
    slug: 'ui-ux',
    title: 'UI/UX & Product Design',
    summary: 'Interfaces people understand on first use.',
    detail:
      'Research, flows, prototypes and production-ready design systems that engineering can ship without guesswork.',
    deliverables: ['User research', 'Prototyping', 'Design systems'],
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud Infrastructure & DevOps',
    summary: 'Infrastructure that deploys itself and scales on demand.',
    detail:
      'Cloud architecture, CI/CD, observability and cost control — so releases are routine and outages are rare.',
    deliverables: ['Cloud architecture', 'CI/CD pipelines', 'Monitoring'],
  },
  {
    slug: 'api-integration',
    title: 'API & System Integration',
    summary: 'Connected systems with clean, documented APIs.',
    detail:
      'REST and GraphQL APIs, third-party integrations and data synchronisation between the tools your business runs on.',
    deliverables: ['API design', 'Third-party integrations', 'Data sync'],
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    summary: 'Repetitive work, handled by software.',
    detail:
      'Process mapping and automation that removes manual steps, reduces errors and gives teams their time back.',
    deliverables: ['Process mapping', 'Workflow automation', 'Digital transformation'],
  },
]


/** Copy for the /services page. */
export const servicesPage = {
  label: 'Services',
  title: 'Engineering services',
  accent: 'for ambitious teams.',
  lead: 'Strategy, design, engineering and operations under one roof. Engage us for a single discipline or the complete product lifecycle.',
  statement: [
    'One team for', { script: 'strategy,' }, 'design,', 'engineering and', { script: 'operations' },
    '— from the first workshop to the thousandth release.',
  ],
}
