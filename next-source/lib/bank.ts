// On-demand question bank: loads chapter shards for a subject and caches them.
'use client';
import { getChapterQuestions, getMeta, type Q, type Meta } from './data';

const chapterCache: Record<string, Q[]> = {};
const subjectCache: Record<string, Q[]> = {};

export async function loadChapter(n: string | number): Promise<Q[]> {
  const k = String(n);
  if (!chapterCache[k]) chapterCache[k] = (await getChapterQuestions(k)).map((q: any) => ({ ...q, qid: q.qid || q.id }));
  return chapterCache[k];
}
export async function loadSubject(meta: Meta, sub: string): Promise<Q[]> {
  if (!subjectCache[sub]) {
    const chs = Object.keys(meta.CHAPTERS).filter((n) => meta.CHAPTERS[n].sub === sub);
    const all: Q[] = [];
    for (const n of chs) all.push(...(await loadChapter(n)));
    subjectCache[sub] = all;
  }
  return subjectCache[sub];
}
export function subjectLoaded(sub: string): Q[] | null { return subjectCache[sub] || null; }
export async function loadAll(meta: Meta): Promise<Q[]> {
  const subs = Object.keys(meta.SUBJECTS);
  const all: Q[] = [];
  for (const s of subs) all.push(...(await loadSubject(meta, s)));
  return all;
}
export function allLoaded(): Q[] | null {
  const subs = Object.keys(subjectCache);
  if (!subs.length) return null;
  const all: Q[] = [];
  for (const s of subs) all.push(...subjectCache[s]);
  return all;
}

/* Source label shown next to every question, in every subject.
   Specific source (Bank 2026, Exam 2022, Ismailia Bank, ...) is read from the
   explanation when it names one. Otherwise the category from the flags:
   book-only -> الكتاب, unknown -> مصدر غير معروف, else بنك/امتحان
   (the bank's questions come from banks/exams/drills by collection rule).
   Only ~2% of questions carry a specific source name in the data, so most
   show the generic بنك/امتحان category — never invent a specific source. */
const SRC_PATS: RegExp[] = [
  /Exam\s*20\d\d(?:\s*,\s*20\d\d)?/i,
  /Bank\s*20\d\d/i,
  /(Ismailia|Mansoura|Zagazig|Alexandria|Port Said|Banha|Tanta|Imbaba|El-?Gazzar|Gazzar)\s*Bank/i,
  /بنك\s+[^\s,.;]{1,20}(?:\s+[^\s,.;]{1,20})?/,
  /امتحان\s+20\d\d/,
  /Exam sheet/i,
];
export function qSource(q: any): string {
  if (!q) return '';
  const e = String((q.e || '') + ' ' + (q.ea || ''));
  for (const p of SRC_PATS) {
    const m = e.match(p);
    if (m) return m[0].trim().slice(0, 32);
  }
  if (q.bk) return 'الكتاب';
  if (q.uq) return 'مصدر غير معروف';
  return 'بنك/امتحان';
}
