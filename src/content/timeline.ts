import { HACKATHON_WINS, formatHackathonDate } from './hackathons';

export type TimelineKind =
  | 'edu'          // formal education
  | 'award'        // hackathon placements, certifications, recognition
  | 'internship'   // internship roles
  | 'job'          // employment
  | 'client'       // commissioned work delivered to an org
  | 'venture'      // founding / core-team startup roles
  | 'programme';   // programmes, bootcamps, cohort-based work

export type TimelineEntry = {
  date: string;
  dateISO: string;
  title: string;
  org: string;
  kind: TimelineKind;
};

export const TIMELINE: TimelineEntry[] = [
  { date: 'Oct 2022 to Nov 2026', dateISO: '2022-10',    title: 'Graduated: Bachelor of Software Engineering (Information Systems)',                 org: 'UKM FTSM',                    kind: 'edu' },
  { date: 'Jun to Aug 2025',   dateISO: '2025-06',    title: 'Software Engineering intern on the Summer Program',                     org: 'RHB Bank',                    kind: 'internship' },
  { date: 'Sept 2025',         dateISO: '2025-09',    title: 'Apple App Development with Swift Associate',                            org: 'Apple',                       kind: 'award' },
  { date: 'Mar to Aug 2026',   dateISO: '2026-03',    title: 'Industrial training on the MyDID and mBK integration POC',              org: 'RHB Bank, Group Digital',     kind: 'internship' },
  { date: 'Apr to May 2026',   dateISO: '2026-04',    title: 'seKODlah TecHive Bootcamp and the C.A.R.I. hackathon build',            org: 'CIMB and TecHive',            kind: 'programme' },
  { date: 'Jun 2026 to now',   dateISO: '2026-06-09', title: 'Core team member',                                                       org: 'VERiQ',                       kind: 'venture' },
  { date: 'Jun 2026 to now',   dateISO: '2026-06-10', title: 'Web Developer on the iPad loan system',                                 org: 'UKM Faculty of Science and Technology', kind: 'client' },
  { date: 'Jun 2026 to now',   dateISO: '2026-06-11', title: 'Mobile Developer, AR directions and sign translation',                 org: 'UKM Kolej Ibu Zain',          kind: 'client' },
  { date: 'Oct 2026 to now',   dateISO: '2026-10',    title: 'AI and Content Management Trainee',                                     org: 'GoViral Digital',             kind: 'job' },
  { date: 'Nov 2026 to now',   dateISO: '2026-11',    title: 'Research Assistant, UKM Go',                                            org: 'Universiti Kebangsaan Malaysia', kind: 'job' },
  ...HACKATHON_WINS.map((h): TimelineEntry => ({
    date: formatHackathonDate(h.date),
    dateISO: h.date ?? '',
    title: `${h.result} at ${h.event}${h.project ? ` for ${h.project}` : ''}`,
    org: 'Hackathon',
    kind: 'award',
  })),
];
