import fs from 'fs';
import path from 'path';

const DIR = path.join(process.cwd(), 'content/case-studies');

/** Markdown body for a project, or undefined while it is still being written. */
export function getCaseStudy(slug: string): string | undefined {
  const file = path.join(DIR, `${slug}.md`);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() : undefined;
}
