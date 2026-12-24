// Study-session config + academic year helpers (port of cfg/RCFG/year logic).
'use client';
import { S, save, DB } from './store';
import { metaNow } from './data';
import type { Meta } from './data';

export const YEARS = [
  { k: 'y1', en: '1st Secondary', ar: 'الصف الأول الثانوي' },
  { k: 'y2', en: '2nd Secondary', ar: 'الصف الثاني الثانوي' },
  { k: 'y3', en: '3rd Secondary', ar: 'الصف الثالث الثانوي' },
  { k: 'y4', en: 'Institute – Year 1', ar: 'الصف الأول معهد' },
  { k: 'y5', en: 'Institute – Year 2', ar: 'الصف الثاني معهد' },
];
export function curYear() { return S.year || 'y5'; }
export function nextUnlock(at?: number) { const d = new Date(at || Date.now()); let u = new Date(d.getFullYear(), 5, 1); if (d >= u) u = new Date(d.getFullYear() + 1, 5, 1); return u; }
export function yearLocked() { if (!S.year || !S.yearAt) return false; return Date.now() < nextUnlock(S.yearAt).getTime(); }
export function setYear(y: string) { S.year = y; S.yearAt = Date.now(); const m = metaNow(); const subs = m ? Object.keys(m.SUBJECTS).filter((k) => m.SUBJECTS[k].yr === y) : []; if (subs.length && !subs.includes(S.sub)) { S.sub = subs[0]; const chs = Object.keys(m!.CHAPTERS).filter((n) => m!.CHAPTERS[n].sub === S.sub); if (chs.length) S.ch = +chs[0]; } cfg.chs = new Set([String(S.ch)]); if (m) syncTopicsFromChs(m); save(); if (DB.ok() && S.uid) DB.patch('/players/' + S.uid, { year: y, yearAt: S.yearAt }).catch(() => {}); }

export interface Cfg { mode: string; topics: Set<string>; types: Set<string>; n: number; chs: Set<string>; }
export let cfg: Cfg = { mode: 'review', topics: new Set(), types: new Set(['d', 'c', 'm', 't', 's', 'x']), n: 20, chs: new Set() };
export let RCFG = { topics: new Set<string>(), types: new Set(['m', 't']), n: 10, timer: 30, cap: 4, ar: true };
export function initCfg(meta: Meta) {
  const topics = chTopicsAll(meta);
  const rc = (S.cfg && S.cfg.topics) ? { mode: S.cfg.mode || 'review', topics: new Set<string>(S.cfg.topics), types: new Set<string>(S.cfg.types), n: S.cfg.n || 20, chs: new Set<string>(S.cfg.chs || []) } : { mode: 'review', topics: new Set(topics), types: new Set(Object.keys(meta.TYPES)), n: 20, chs: new Set<string>() };
  cfg = rc as Cfg;
  // Repair saved state after a chapter merge: drop chapter selections that no
  // longer exist and re-point the current chapter, so the session never ends
  // up with a stale chapter and an empty (or wrong-chapter) topic set.
  let repaired = false;
  if (!meta.CHAPTERS[String(S.ch)]) { const first = subChaptersOf(meta, S.sub)[0]; if (first) { S.ch = +first; repaired = true; } }
  const kept = [...cfg.chs].filter((n) => meta.CHAPTERS[String(n)]);
  if (kept.length !== cfg.chs.size) repaired = true;
  cfg.chs = new Set(kept);
  if (!cfg.chs.size) cfg.chs = new Set([String(S.ch)]);
  cfg.topics = new Set([...cfg.topics].filter((k) => topics.includes(k)));
  if (!cfg.topics.size || repaired) cfg.topics = new Set(repaired ? chsTopics(meta) : topics);
  RCFG.topics = new Set(topics);
}
export function saveCfg() { S.cfg = { mode: cfg.mode, topics: [...cfg.topics], types: [...cfg.types], n: cfg.n, chs: [...cfg.chs] }; save(); }
/* Topics of all currently selected chapters (multi-chapter quiz selection). */
export function chsTopics(meta: Meta): string[] {
  const out: string[] = [];
  [...cfg.chs].forEach((n) => { const c = meta.CHAPTERS[String(n)]; if (c) c.topics.forEach((t) => { if (!out.includes(t)) out.push(t); }); });
  return out;
}
export function syncTopicsFromChs(meta: Meta) {
  // Empty selection is allowed (the user may uncheck every chapter); topics
  // then stay empty too, so the session pool is empty and Start stays disabled
  // until at least one chapter is picked.
  cfg.topics = new Set(chsTopics(meta));
}
export function chTopicsAll(meta: Meta): string[] {
  const c = meta.CHAPTERS[S.ch] || meta.CHAPTERS[Object.keys(meta.CHAPTERS)[0]];
  return c ? c.topics.slice() : [];
}
export function subChaptersOf(meta: Meta, s: string) { return Object.keys(meta.CHAPTERS).filter((n) => meta.CHAPTERS[n].sub === s); }
export function subjectsForYear(meta: Meta, y: string) { return Object.keys(meta.SUBJECTS).filter((k) => meta.SUBJECTS[k].yr === y); }
export function chLabel(meta: Meta, n: string, count?: number) {
  const same = subChaptersOf(meta, meta.CHAPTERS[n].sub);
  const i = same.indexOf(String(n)) + 1;
  return meta.CHAPTERS[n].en.replace(/Chapter \d+/, 'Chapter ' + i) + ' — ' + meta.CHAPTERS[n].ar.replace(/الشابتر \d+/, 'الشابتر ' + i) + (count !== undefined ? ' (' + count + ')' : '');
}
