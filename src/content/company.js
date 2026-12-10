/** Process, principles, technology stack and featured work. */

export const processIntro = {
  label: 'How we work',
  title: ['A clear process,', { script: 'no surprises.' }],
  lead: 'Six steps from the first conversation to a product that keeps improving. At every step you know what is happening, what comes next and what you get.',
}

export const process = [
  { step: 'Discover', text: 'We learn your business, your customers and your goals before anything is designed.', gets: 'A clear brief' },
  { step: 'Plan', text: 'We agree the scope, the timeline and the smallest first release worth launching.', gets: 'Written proposal' },
  { step: 'Design', text: 'You see and click through the screens before development starts.', gets: 'Clickable prototype' },
  { step: 'Build', text: 'We develop in short cycles and show you working progress along the way.', gets: 'Regular demos' },
  { step: 'Launch', text: 'We test, deploy and set up analytics so you can see how it performs.', gets: 'A live product' },
  { step: 'Grow', text: 'We support, market and improve it as your business grows.', gets: 'Ongoing support' },
]

export const principlesIntro = {
  label: 'Why Kurusa Labs',
  title: ['Built like a product company,', { script: 'because we are one.' }],
  lead: 'We run our own platforms, so we know what it takes to launch, support and grow software that real people rely on.',
}

export const principles = [
  { icon: 'target', title: 'Focused on results', text: 'We think in customers and outcomes, not tickets. Every feature has to earn its place.' },
  { icon: 'layers', title: 'Modern, proven technology', text: 'Well-supported tools chosen for your problem — never for the trend.' },
  { icon: 'growth', title: 'Built to scale', text: 'Systems designed to carry tomorrow’s customers without a rewrite.' },
  { icon: 'user', title: 'Designed for people', text: 'Fast, accessible and clear — treated as requirements, not extras.' },
  { icon: 'shield', title: 'Reliable delivery', text: 'Code reviews, testing and transparent progress you can follow.' },
  { icon: 'link', title: 'Long-term partners', text: 'We stay after launch — maintaining, improving and growing what we build.' },
]

/**
 * Technologies. Google Cloud, Vertex AI, Vision API and Redis are documented on
 * kurusalabs.in; the rest come from the redesign brief — keep only what you deliver with.
 * `group` drives the grouping on the Technology section.
 */
export const techIntro = {
  label: 'Technology',
  title: ['Modern tools,', { script: 'chosen with care.' }],
  lead: 'We use proven, well-supported technology so your product is fast, secure and easy to grow — and easy for any good team to maintain.',
}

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
 * Live products — Kurusa Labs' own platforms, as described on kurusalabs.in.
 * Their recordings and screenshots are keyed by `slug` in content/media.js.
 * Marketing statistics from the old site are deliberately left out.
 */
export const projects = [
  {
    slug: 'influencer-league',
    kind: 'SaaS platform', // short caption on the home page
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
    kind: 'Webtoon platform', // short caption on the home page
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
    kind: 'AI resume builder', // short caption on the home page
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

/** The /about page. */
export const aboutPage = {
  label: 'About us',
  title: 'A studio that builds',
  accent: 'its own products.',
  lead: 'Kurusa Labs is a digital product studio in Patna, India. We design, build and run products of our own — and bring the same team and standards to your business.',
  storyLabel: 'Who we are',
  storyTitle: ['Owners’ thinking,', { script: 'studio craft.' }],
  story: [
    'We started by building products of our own. Influencer League, MangaDrifter and AiResumeCV are live today and used every day — designed, engineered and operated by our team.',
    'Now we bring that experience to businesses: websites, mobile apps, web applications, custom software, AI and the marketing that brings people to them.',
    'Because we run products ourselves, we think like owners — about cost, speed, security and what happens a year after launch, not just on launch day.',
  ],
}

/** The /contact page. */
export const contactPage = {
  label: 'Contact',
  title: 'Tell us about',
  accent: 'your project.',
  lead: 'A few lines about what you want to build or improve is enough. We reply within 24 hours with clear next steps — no jargon, no obligation.',
  nextTitle: 'What happens next',
  next: [
    'We reply within 24 hours to understand your goals.',
    'A short call to scope the work — free, with no obligation.',
    'A written proposal with the scope, timeline and cost.',
  ],
}
