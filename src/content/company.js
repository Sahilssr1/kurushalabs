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
 * Technologies. Google Cloud, Vertex AI, Vision API and Redis are documented on
 * kurusalabs.in; the rest come from the redesign brief — keep only what you deliver with.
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
  { name: 'Redis', group: 'Data' },
  { name: 'Google Cloud', group: 'Cloud' },
  { name: 'AWS', group: 'Cloud' },
  { name: 'Firebase', group: 'Cloud' },
  { name: 'Docker', group: 'Cloud' },
  { name: 'Vertex AI', group: 'AI' },
  { name: 'Vision API', group: 'AI' },
  { name: 'OpenAI', group: 'AI' },
  { name: 'LangChain', group: 'AI' },
]

/**
 * Labels on the hero's 3D stack, one row per layer from the top: interface,
 * logic, data, infrastructure. Each name must also be in `technologies`.
 */
export const heroStack = [
  ['React', 'Next.js', 'Flutter'],
  ['Node.js', 'Python', 'Vertex AI'],
  ['PostgreSQL', 'Redis'],
  ['Google Cloud', 'AWS', 'Docker'],
]

/**
 * Live products — Kurusa Labs' own platforms, as described on kurusalabs.in.
 * Their recordings and screenshots are keyed by `slug` in content/media.js.
 * Marketing statistics from the old site are deliberately left out.
 */
export const projects = [
  {
    slug: 'influencer-league',
    title: 'Influencer League',
    url: 'https://www.influencerleague.in/',
    domain: 'influencerleague.in',
    sector: 'Flagship SaaS · Creator Economy',
    status: 'Live in production',
    summary:
      'The operating system for the creator economy — a SaaS marketplace connecting creators, talent managers and brands through automated workflows and secure transaction rails.',
    problem:
      'Creator marketing suffers from fake-follower fraud, manual contract back-and-forth and payment default risk.',
    solution:
      'A full-stack SaaS marketplace that combines creator audience audits, automated milestone escrow and verified campaign ROI attribution.',
    capabilities: ['Audience verification & fake-follower audits', 'Milestone-based escrow contracts', 'Real-time campaign attribution'],
    stack: ['Next.js', 'Node.js', 'Cloud SQL', 'Vertex AI', 'Vision API'],
  },
  {
    slug: 'mangadrifter',
    title: 'MangaDrifter',
    url: 'https://mangadrifter.com/',
    domain: 'mangadrifter.com',
    sector: 'Digital Media · Webtoon Platform',
    status: 'Live in production',
    summary:
      'A high-performance webtoon and digital manga reading platform built for fast, uninterrupted reading.',
    problem:
      'Readers face slow loading, intrusive ads and broken chapter navigation across fragmented reading sites.',
    solution:
      'Progressive image streaming, instant chapter pre-caching and cloud-synchronised reading history.',
    capabilities: ['Progressive image streaming', 'Chapter pre-caching', 'Synced reading history'],
    stack: ['Next.js', 'Edge CDN', 'Cloud Storage', 'PWA'],
  },
  {
    slug: 'airesumecv',
    title: 'AiResumeCV',
    url: 'https://airesumcv.online/',
    domain: 'airesumcv.online',
    sector: 'Document AI · SaaS',
    status: 'Live platform',
    summary:
      'An AI resume builder that structures, scores and renders ATS-ready resumes with live preview and instant PDF export.',
    problem:
      'Applicants struggle to produce standardised, ATS-optimised resumes; recruiters waste hours parsing unstructured PDFs.',
    solution:
      'An LLM-driven document engine that structures and scores content, then deterministically renders print-ready PDFs.',
    capabilities: ['LLM content structuring', 'ATS scoring', 'Deterministic PDF rendering'],
    stack: ['Generative AI', 'Next.js', 'Cloud Storage', 'Serverless PDF'],
  },
]
