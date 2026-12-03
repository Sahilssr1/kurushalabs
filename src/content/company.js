/** Process, principles, technology stack and featured work. */

export const process = [
  { step: 'Discover', text: 'Understand business needs, users and constraints before a single line of code.' },
  { step: 'Strategize', text: 'Define the product roadmap, architecture and the smallest release worth shipping.' },
  { step: 'Design', text: 'Create intuitive user experiences and a design system engineering can build on.' },
  { step: 'Develop', text: 'Engineer reliable solutions in short, reviewable iterations with automated tests.' },
  { step: 'Launch', text: 'Deploy with CI/CD, monitor real usage and optimise what matters.' },
  { step: 'Scale', text: 'Continuously improve features, performance and infrastructure as you grow.' },
]

export const principles = [
  { title: 'Product-first mindset', text: 'We think in outcomes and users, not tickets. Every feature has to earn its place.' },
  { title: 'Modern technology stack', text: 'Proven, well-supported tools chosen for the problem — never for the trend.' },
  { title: 'Scalable architecture', text: 'Systems designed to carry tomorrow’s load without a rewrite.' },
  { title: 'User-focused engineering', text: 'Performance, accessibility and clarity treated as engineering requirements.' },
  { title: 'Reliable development', text: 'Code reviews, automated testing and transparent progress, every sprint.' },
  { title: 'Long-term partnerships', text: 'We stay after launch — maintaining, improving and scaling what we build.' },
]

/**
 * Technologies. VERIFY: keep only the ones the team actively delivers with.
 * `group` drives the grouping on the Technology section.
 */
export const technologies = [
  { name: 'React', group: 'Frontend' },
  { name: 'Next.js', group: 'Frontend' },
  { name: 'TypeScript', group: 'Frontend' },
  { name: 'Flutter', group: 'Mobile' },
  { name: 'React Native', group: 'Mobile' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'Python', group: 'Backend' },
  { name: '.NET', group: 'Backend' },
  { name: 'PostgreSQL', group: 'Data' },
  { name: 'MySQL', group: 'Data' },
  { name: 'Firebase', group: 'Cloud' },
  { name: 'AWS', group: 'Cloud' },
  { name: 'Docker', group: 'Cloud' },
  { name: 'OpenAI', group: 'AI' },
  { name: 'LangChain', group: 'AI' },
  { name: 'PyTorch', group: 'AI' },
]

/**
 * Featured work.
 *
 * PLACEHOLDERS: no real projects were available when this was built. These
 * entries describe the *type* of engagement and are clearly marked
 * "Case study in preparation" on the site. Replace each with a real project
 * (and set `placeholder: false`) or delete them — the section hides itself
 * when the array is empty.
 */
export const projects = [
  {
    slug: 'saas-platform',
    title: 'Multi-tenant SaaS platform',
    sector: 'B2B Software',
    summary:
      'Template for a SaaS case study: tenant isolation, subscription billing, an admin console and analytics dashboards.',
    scope: ['Product design', 'Platform engineering', 'Cloud & DevOps'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    visual: 'saas',
    placeholder: true,
  },
  {
    slug: 'ai-workflow',
    title: 'AI document workflow',
    sector: 'Operations',
    summary:
      'Template for an AI case study: documents classified, extracted and routed automatically, with human review where it counts.',
    scope: ['AI & ML', 'Automation', 'API integration'],
    stack: ['Python', 'OpenAI', 'PostgreSQL', 'Docker'],
    visual: 'ai',
    placeholder: true,
  },
  {
    slug: 'mobile-app',
    title: 'Cross-platform field app',
    sector: 'Mobile',
    summary:
      'Template for a mobile case study: an offline-first app for teams in the field, syncing with a central web dashboard.',
    scope: ['UI/UX', 'Mobile development', 'Backend'],
    stack: ['Flutter', 'Firebase', 'Node.js'],
    visual: 'mobile',
    placeholder: true,
  },
]
