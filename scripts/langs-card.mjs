// Draws the language card (assets/langs-*.svg) from the GitHub API. No dependencies.
import { writeFile } from 'node:fs/promises';

const USER = 'Paria-hub';
const MAX = 6;
const THEMES = {
  dark: { text: '#f0f6fc', muted: '#9198a1', colors: ['#e59b2c', '#f0f6fc', '#9198a1', '#a8641a', '#f5cf8e', '#59636e'] },
  light: { text: '#1f2328', muted: '#59636e', colors: ['#9a5b00', '#1f2328', '#818b98', '#d99a3a', '#5c3700', '#b7bfc8'] },
};

async function api(path) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'langs-card' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status} on ${path}`);
  return res.json();
}

const totals = {};
const repos = await api(`/users/${USER}/repos?per_page=100&type=owner`);
for (const repo of repos.filter((r) => !r.fork)) {
  for (const [name, bytes] of Object.entries(await api(`/repos/${repo.full_name}/languages`))) {
    totals[name] = (totals[name] ?? 0) + bytes;
  }
}
const sum = Object.values(totals).reduce((a, b) => a + b, 0);
// Keep the current card rather than publish an empty one.
if (!sum) throw new Error('No language data returned');

const langs = Object.entries(totals)
  .sort((a, b) => b[1] - a[1])
  .slice(0, MAX)
  .map(([name, bytes]) => ({ name, share: bytes / sum }));
const pct = (share) => (share < 0.001 ? '<0.1%' : `${(share * 100).toFixed(1)}%`);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Tiny shares keep a visible sliver; the largest segment absorbs the difference.
const WIDTH = 1192;
const GAP = 4;
const widths = langs.map((l) => Math.max(8, l.share * WIDTH));
widths[0] = WIDTH - GAP * (langs.length - 1) - widths.slice(1).reduce((a, b) => a + b, 0);

const label = esc(langs.map((l) => `${l.name} ${pct(l.share)}`).join(', '));
for (const [theme, t] of Object.entries(THEMES)) {
  let x = 4;
  const bar = widths.map((w, i) => {
    const rect = `<rect x="${x.toFixed(1)}" y="8" width="${w.toFixed(1)}" height="20" fill="${t.colors[i]}"/>`;
    x += w + GAP;
    return rect;
  }).join('');
  const legend = langs.map((l, i) => {
    const lx = 4 + (i % 3) * 400;
    const ly = 82 + Math.floor(i / 3) * 52;
    return `<rect x="${lx}" y="${ly - 18}" width="20" height="20" fill="${t.colors[i]}"/>`
      + `<text x="${lx + 34}" y="${ly}" fill="${t.text}" font-weight="600">${esc(l.name)}`
      + `<tspan dx="12" fill="${t.muted}" font-weight="400">${esc(pct(l.share))}</tspan></text>`;
  }).join('');
  const height = 104 + (Math.ceil(langs.length / 3) - 1) * 52;
  await writeFile(
    new URL(`../assets/langs-${theme}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 ${height}" role="img" aria-label="${label}">`
    + `<g font-family="-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif" font-size="26">${bar}${legend}</g></svg>\n`,
  );
}
console.log(label);
