'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  HACKATHONS,
  HACKATHON_WINS,
  formatHackathonDate,
  type Hackathon,
} from '@/content/hackathons';
import { Section } from '../Section';
import { cn } from '@/lib/cn';

const FILTERS: { label: string; match: (h: Hackathon) => boolean }[] = [
  { label: 'All', match: () => true },
  { label: 'Wins', match: (h) => h.tier !== 'built' },
  { label: 'Fintech', match: (h) => h.tags.includes('Fintech') },
  { label: 'AI', match: (h) => h.tags.includes('AI') },
  { label: '2026', match: (h) => !!h.date?.startsWith('2026') },
  { label: '2025', match: (h) => !!h.date?.startsWith('2025') },
];

const STATS = [
  { value: HACKATHONS.length, label: 'Hackathons and challenges' },
  { value: HACKATHONS.filter((h) => h.tier === 'podium').length, label: 'Second places' },
  { value: HACKATHONS.filter((h) => h.tier === 'award').length, label: 'Special award' },
];

const newestFirst = (a: Hackathon, b: Hackathon) => (b.date ?? '').localeCompare(a.date ?? '');

export function Hackathons() {
  const [active, setActive] = useState('All');
  const filter = FILTERS.find((f) => f.label === active) ?? FILTERS[0];
  const wins = HACKATHON_WINS.filter(filter.match);
  const others = HACKATHONS.filter((h) => h.tier === 'built' && filter.match(h)).sort(newestFirst);

  return (
    <Section id="hackathons" kicker="Hackathons" title="Where I build under pressure">
      <dl className="grid grid-cols-3 gap-3 mb-8">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end rounded-card border border-border bg-card p-4 md:p-5">
            <dt className="mt-1 text-xs md:text-sm text-muted">{s.label}</dt>
            <dd className="text-3xl md:text-5xl font-semibold tracking-tight text-fg">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter hackathons">
        {FILTERS.map((f) => (
          <button
            key={f.label}
            type="button"
            aria-pressed={f.label === active}
            onClick={() => setActive(f.label)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-sm font-medium transition',
              f.label === active ? 'border-fg bg-fg text-bg' : 'border-border hover:bg-card',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {wins.length > 0 && <List items={wins} />}

      {others.length > 0 && (
        <>
          <p className="mt-8 mb-3 text-xs uppercase tracking-widest text-muted font-semibold">Also built</p>
          <List items={others} />
        </>
      )}
    </Section>
  );
}

function List({ items }: { items: Hackathon[] }) {
  return (
    <ul className="divide-y divide-border rounded-card border border-border bg-card overflow-hidden">
      {items.map((h) => (
        <li key={h.slug}>
          {h.detail || h.href ? (
            <details className="group">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-4 transition hover:bg-fg/[0.03]">
                <Row hackathon={h} expandable />
              </summary>
              <div className="px-5 pb-5">
                {h.detail && <p className="text-sm text-muted leading-relaxed max-w-2xl">{h.detail}</p>}
                {h.href && (
                  <Link href={h.href} className="mt-2 inline-block text-sm font-medium text-blue-700 dark:text-blue-400">
                    Read case study →
                  </Link>
                )}
              </div>
            </details>
          ) : (
            <div className="px-5 py-4">
              <Row hackathon={h} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function Row({ hackathon: h, expandable = false }: { hackathon: Hackathon; expandable?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-fg leading-snug">{h.project ?? h.event}</p>
        <p className="mt-1 text-sm text-muted">
          {[h.project && h.event, formatHackathonDate(h.date)].filter(Boolean).join(' · ')}
        </p>
      </div>
      <span
        className={cn(
          'shrink-0 max-w-[40%] rounded-full border px-2.5 py-0.5 text-xs font-medium text-right',
          h.tier === 'built'
            ? 'border-border text-muted'
            : 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
        )}
      >
        {h.result}
      </span>
      <span aria-hidden="true" className={cn('w-3 text-muted transition group-open:rotate-90', !expandable && 'invisible')}>
        ›
      </span>
    </div>
  );
}
