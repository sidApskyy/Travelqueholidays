// Dev-only: writes og-pages.json for scripts/_og.py (headline rows come from each page's h1).
// Usage: node scripts/_og-pages.mjs [slug,slug] > og-pages.json && python scripts/_og.py og-pages.json E:\qa
import { pages } from '../site/content.mjs';

const only = process.argv[2]?.split(',');
const wrap = (text, max) => {
  const out = [];
  let line = '';
  for (const w of text.trim().split(/\s+/)) {
    if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w;
  }
  if (line) out.push(line);
  return out;
};
const rows = (h1) => {
  const [plain, em = ''] = h1.split('*');
  return [...wrap(plain, 24).map((t) => [t]), ...wrap(em, 24).map((t) => [t, 1])].slice(0, 4);
};
console.log(JSON.stringify(pages
  .filter((p) => !only || only.includes(p.slug))
  .map((p) => ({ slug: p.slug, name: p.name, kind: p.kind, film: p.film, rows: p.rows || rows(p.h1) }))));
