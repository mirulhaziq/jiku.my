import { HACKATHON_WINS } from './hackathons';

export type Award = { year: string; title: string };

export const AWARDS: Award[] = [
  ...HACKATHON_WINS.map((h) => ({ year: (h.date ?? '').slice(0, 4), title: `${h.result}, ${h.event}` })),
  { year: '2025', title: 'Best Facilitator Choice Award, ASEAN Youth Volunteer Program 2025' },
];
