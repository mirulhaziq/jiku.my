export type ProjectCategory =
  | 'client'      // real client work delivered to an org
  | 'programme'   // ongoing programme / commercialisation venture
  | 'hackathon'   // hackathon build
  | 'fyp'         // final year project
  | 'venture';    // startup / founding-team product

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  impact: string;
  // Optional split of `impact` for display-type rendering on flagship cards.
  // Headline shows at ~text-3xl/4xl, context follows below in muted body copy.
  impactHeadline?: string;
  impactContext?: string;
  techStack: string[];
  role: string;
  mockup: 'both' | 'laptop' | 'phone';
  category: ProjectCategory;
  categoryLabel: string;   // display text for the category chip, e.g. "Hackathon · 2nd place"
  image?: string;
  imageAlt?: string;
  /** Optional org mark shown beside the category chip. */
  orgLogo?: string;
};

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    slug: 'oncotrace',
    title: 'OncoTrace',
    oneLiner: 'An AI system that spots early cancer signals from blood biomarkers.',
    impact: 'Reached 86.3% F1 across 238 patients. Two patents filed.',
    impactHeadline: '86.3% F1',
    impactContext: 'Across 238 patients. Two patents filed.',
    techStack: ['Python', 'Machine Learning', 'ICP-MS'],
    role: 'Lead Commercialiser on the InnoX UKM programme.',
    mockup: 'laptop',
    category: 'programme',
    categoryLabel: 'InnoX@UKM · INOVASI@UKM',
    orgLogo: '/logos/inovasi.png',
  },
  {
    slug: 'bac',
    title: 'BAC (Business Analyst Co-Pilot)',
    oneLiner: 'A multi-agent compliance assistant that drafts business requirements documents.',
    impact: 'Second place at Agents@RHB Hackathon 2026. Cut a mid-sized project workflow from around 53 days to around 30.',
    impactHeadline: '23 days saved',
    impactContext: 'On a mid-sized project workflow. Second place at Agents@RHB Hackathon 2026.',
    techStack: ['Microsoft Copilot Studio', 'Claude', 'BNM regulations knowledge base'],
    role: 'Co-built with Azim Rudy.',
    mockup: 'laptop',
    category: 'hackathon',
    categoryLabel: 'Hackathon · 2nd place',
  },
  {
    slug: 'rhb-go',
    title: 'RHB GO',
    oneLiner: 'A student fintech web app with a map of nearby merchant deals, a discount portal, and an AI chatbot.',
    impact: 'Second place at RHB MySiswa Brand Challenge 2026. Shaped by a primary survey of 160 students.',
    impactHeadline: '2nd place',
    impactContext: 'RHB MySiswa Brand Challenge 2026. Shaped by a survey of 160 students.',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'PostGIS', 'Mapbox GL JS', 'OpenAI API'],
    image: '/projects/rhb-go-map.png',
    imageAlt: 'RHB GO deals map showing merchants near UPSI Tanjung Malim',
    role: 'I owned all the tech and development. Azim handled the RHB and merchant data. Qiqi handled marketing.',
    mockup: 'both',
    category: 'hackathon',
    categoryLabel: 'Hackathon · 2nd place',
  },
  {
    slug: 'cari',
    title: 'C.A.R.I.',
    oneLiner: 'An agentic AI career co-pilot that diagnoses CVs against job descriptions and auto-tailors resumes.',
    impact: 'Built in 40 hours at seKODlah TecHive Hackathon 2026 with Team 3A+.',
    impactHeadline: '40 hours',
    impactContext: 'End-to-end build at seKODlah TecHive Hackathon 2026 with Team 3A+.',
    techStack: ['Express.js', 'TypeScript', 'Supabase', 'OpenAI API'],
    role: 'I built the backend. Follow-up emails are drafted by AI and sent only after the user approves.',
    mockup: 'laptop',
    category: 'hackathon',
    categoryLabel: 'Hackathon',
  },
  {
    slug: 'cakapnbayar',
    title: 'CAKAPnBAYAR',
    oneLiner: 'A voice ordering app for restaurants that transcribes Malay and English in the same sentence.',
    impact: 'Understands orders that mix both languages in one sentence. Also the base of my final year project.',
    impactHeadline: 'Malay + English',
    impactContext: 'Understands orders that mix both in one sentence. Also the base of my final year project.',
    techStack: ['Next.js', 'Whisper ASR', 'Groq', 'Claude API'],
    role: 'I built the app. It is also the base of my final year project.',
    mockup: 'phone',
    category: 'hackathon',
    categoryLabel: 'Final year project · Hackathon',
  },
];

// FST iPad Loan and KIZ Mobile moved to `src/content/work.ts` — they are
// client engagements and live in the Work section, not More Projects.
export const MORE_PROJECTS: Project[] = [
  {
    slug: 'fyp-b40-finance',
    title: 'Voice Finance App for B40 Entrepreneurs',
    oneLiner: 'My final year project. A voice-based sales tracker that pulls structured data from spoken input.',
    impact: 'LLM extraction accuracy passed 90% in testing. Targeting 100 users.',
    techStack: ['Next.js', 'React', 'Large Language Models', 'Prisma', 'PostgreSQL'],
    role: 'Sole developer. Timeline runs September 2025 to February 2026.',
    mockup: 'laptop',
    category: 'fyp',
    categoryLabel: 'Final year project',
  },
  {
    slug: 'deriv-trading-coach',
    title: 'Deriv AI Trading Coach',
    oneLiner: 'A Chrome extension that gives traders real-time coaching prompts from an LLM.',
    impact: 'Placed in the top 50 of all submissions at Deriv AI Hackathon 2026.',
    techStack: ['Chrome Extension', 'FastAPI', 'Claude API'],
    role: 'Team hackathon build. I worked on the AI backend and the learning system.',
    mockup: 'laptop',
    category: 'hackathon',
    categoryLabel: 'Hackathon',
  },
  {
    slug: 'guidr',
    title: 'Guidr',
    oneLiner: 'A scam-investigation app in the VERiQ product suite, built to help Malaysians verify suspicious contacts and transactions.',
    impact: 'Being prepared for the Google Play Store.',
    impactHeadline: 'Play Store bound',
    impactContext: 'Founding-stage VERiQ product, in active build.',
    techStack: ['Flutter', 'Next.js', 'Firebase', 'Gemini'],
    role: 'Part of the VERiQ core team. My teammates wrote the code.',
    mockup: 'phone',
    category: 'venture',
    categoryLabel: 'Venture · VERiQ product',
  },
  // No file in content/case-studies on purpose: the page shows the "In development" placeholder.
  {
    slug: 'ukm-go',
    title: 'UKM Go',
    oneLiner: 'In development. A campus map to help people find places around UKM.',
    impact: 'In development. More than 300 campus places collected so far.',
    techStack: ['Next.js', 'TypeScript', 'Leaflet'],
    role: 'Research Assistant.',
    mockup: 'laptop',
    category: 'venture',
    categoryLabel: 'Research · In development',
  },
];
