// Single source of truth for hackathons and challenges. The Hackathons section,
// the Journey timeline and AWARDS all read from this list. Add new ones here only.

export type HackathonTier = 'podium' | 'award' | 'built';
export type HackathonTag = 'AI' | 'Fintech';

export type Hackathon = {
  slug: string;
  event: string;
  /** What was built, if known. */
  project?: string;
  /** `YYYY-MM`, or `YYYY` when the month is unknown. Omit if the year is unknown. */
  date?: string;
  result: string;
  tier: HackathonTier;
  tags: HackathonTag[];
  detail?: string;
  /** Case study page, when one exists. */
  href?: string;
};

export const HACKATHONS: Hackathon[] = [
  {
    slug: 'conf-muslim-2026',
    event: 'Conf Muslim ’26 Hackathon',
    project: 'AI prayer-posture app',
    date: '2026-12',
    result: '2nd place',
    tier: 'podium',
    tags: ['AI'],
    detail: 'Built in 3 hours. The camera detects prayer posture, with JAKIM prayer times and game elements, for children and new Muslims. I built the backend and frontend. Teammates handled the ML.',
  },
  {
    slug: 'etiqa-bootcamp-2026',
    event: 'Etiqa AI Talent Bootcamp 2026',
    project: 'Claim Guard',
    date: '2026-09',
    result: 'Special Award',
    tier: 'award',
    tags: ['AI', 'Fintech'],
    detail: 'Built in the Insurance and Risk Intelligence track with Etiqa Insurance & Takaful.',
  },
  {
    slug: 'agents-rhb-2026',
    event: 'Agents@RHB Hackathon 2026',
    project: 'BAC (Business Analyst Co-Pilot)',
    date: '2026-07',
    result: '2nd place',
    tier: 'podium',
    tags: ['AI', 'Fintech'],
    detail: 'A multi-agent compliance assistant on Copilot Studio and Claude. Cut a mid-sized project workflow from around 53 days to around 30.',
    href: '/projects/bac',
  },
  {
    slug: 'rhb-mysiswa-2026',
    event: 'RHB MySiswa Brand Challenge 2026',
    project: 'RHB GO',
    date: '2026-06',
    result: '2nd place',
    tier: 'podium',
    tags: ['AI', 'Fintech'],
    detail: 'A student fintech web app, shaped by a survey of 160 students. I owned the tech and development.',
    href: '/projects/rhb-go',
  },
  {
    slug: 'rhb-business-challenge-2025',
    event: 'RHB Business Challenge 2025',
    project: 'Gen AI for productivity, operations and documentation',
    date: '2025-08',
    result: '2nd place',
    tier: 'podium',
    tags: ['AI', 'Fintech'],
    detail: 'A bank-wide innovation challenge for interns across departments. I represented Group Digital Transformation.',
  },
  {
    slug: 'agents-everywhere-2026',
    event: 'Agents, Everywhere (AI Tinkerers KL)',
    project: 'Semak QR',
    date: '2026-09',
    result: 'Submitted',
    tier: 'built',
    tags: ['AI'],
    detail: 'Built with Team VeriQ.',
  },
  {
    slug: 'averis-monash-2026',
    event: 'Averis x Monash Hackathon 2026',
    date: '2026-09',
    result: 'Submitted',
    tier: 'built',
    tags: [],
  },
  {
    slug: 'devleague-2026',
    event: 'DevLeague 2026',
    date: '2026-08',
    result: 'Participant',
    tier: 'built',
    tags: [],
  },
  {
    slug: 'codex-kl-2026',
    event: 'Codex Community Hackathon Kuala Lumpur 2026',
    date: '2026',
    result: 'Top 150 selected participant',
    tier: 'built',
    tags: ['AI'],
  },
  {
    slug: 'cari-2026',
    event: 'seKODlah TecHive Hackathon 2026',
    project: 'C.A.R.I.',
    date: '2026-05',
    result: 'Built in 40 hours',
    tier: 'built',
    tags: ['AI'],
    detail: 'An agentic AI career co-pilot by Team 3A+. I built the backend. Follow-up emails are sent only after the user approves.',
    href: '/projects/cari',
  },
  {
    slug: 'deriv-2026',
    event: 'Deriv AI Hackathon 2026',
    project: 'AI Trading Coach',
    date: '2026-02',
    result: 'Top 50',
    tier: 'built',
    tags: ['AI', 'Fintech'],
    detail: 'A Chrome extension that gives traders real-time coaching prompts from an LLM.',
    href: '/projects/deriv-trading-coach',
  },
  {
    slug: 'cursor-anthropic',
    event: 'Cursor x Anthropic Hackathon',
    project: 'CAKAPnBAYAR',
    result: 'Built',
    tier: 'built',
    tags: ['AI'],
    detail: 'A voice ordering app that transcribes Malay and English in the same sentence.',
    href: '/projects/cakapnbayar',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

export function formatHackathonDate(date?: string): string {
  if (!date) return '';
  const [year, month] = date.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/** Podiums and special awards, newest first. */
export const HACKATHON_WINS = HACKATHONS.filter((h) => h.tier !== 'built').sort((a, b) =>
  (b.date ?? '').localeCompare(a.date ?? ''),
);
