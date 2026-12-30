// Draws the language cards (assets/langs-<lang>-<theme>.svg) from the GitHub API. No dependencies.
import { readFile, writeFile } from 'node:fs/promises';

const USER = 'Paria-hub';
const MAX = 8;
const THEMES = {
  dark: { bg: '#0d1117', border: '#3d444d', title: '#e59b2c', text: '#f0f6fc' },
  light: { bg: '#ffffff', border: '#d1d9e0', title: '#9a5b00', text: '#1f2328' },
};
const TITLES = {
  en: 'Most Used Languages',
  fr: 'Langages les plus utilisés',
  es: 'Lenguajes más usados',
  pt: 'Linguagens mais usadas',
  de: 'Meistgenutzte Sprachen',
  ru: 'Самые используемые языки',
};
const NOTES = {
  en: 'Public and private projects',
  fr: 'Projets publics et privés',
  es: 'Proyectos públicos y privados',
  pt: 'Projetos públicos e privados',
  de: 'Öffentliche und private Projekte',
  ru: 'Публичные и приватные проекты',
};
// GitHub's own language colors.
const COLORS = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', CSS: '#663399', PLpgSQL: '#336790', PowerShell: '#012456', HTML: '#e34c26',
  'C#': '#178600', 'C++': '#f34b7d', C: '#555555', Python: '#3572a5', Shell: '#89e051', GDScript: '#355570',
  ShaderLab: '#222c37', HLSL: '#aace60', SCSS: '#c6538c', Rust: '#dea584', Go: '#00add8', Java: '#b07219', Lua: '#000080',
};
const color = (name) => COLORS[name] ?? '#8b949e';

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
// Bytes of code in private projects, counted by hand: the API only sees public ones.
const hidden = JSON.parse(await readFile(new URL('./private-langs.json', import.meta.url), 'utf8'));
// Checked before the private ones are added: keep the current card when GitHub returns nothing.
if (!Object.keys(totals).length) throw new Error('No language data returned');
for (const [name, bytes] of Object.entries(hidden)) totals[name] = (totals[name] ?? 0) + bytes;
const sum = Object.values(totals).reduce((a, b) => a + b, 0);

const langs = Object.entries(totals)
  .sort((a, b) => b[1] - a[1])
  .slice(0, MAX)
  .map(([name, bytes]) => ({ name, share: bytes / sum }));
const pct = (share) => `${(share * 100).toFixed(2)}%`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Tiny shares keep a visible sliver; the largest segment absorbs the difference.
const WIDTH = 250;
const widths = langs.map((l) => Math.max(2, l.share * WIDTH));
widths[0] = WIDTH - widths.slice(1).reduce((a, b) => a + b, 0);

let x = 25;
const bar = langs.map((l, i) => {
  const rect = `<rect x="${x.toFixed(2)}" y="55" width="${widths[i].toFixed(2)}" height="8" fill="${color(l.name)}"/>`;
  x += widths[i];
  return rect;
}).join('');
const legend = langs.map((l, i) => {
  const lx = 25 + Math.floor(i / 4) * 150;
  const ly = 86 + (i % 4) * 25;
  return `<circle cx="${lx + 5}" cy="${ly}" r="5" fill="${color(l.name)}"/><text x="${lx + 15}" y="${ly + 4}">${esc(l.name)} ${pct(l.share)}</text>`;
}).join('');
const label = esc(langs.map((l) => `${l.name} ${pct(l.share)}`).join(', '));

for (const [lang, title] of Object.entries(TITLES)) {
  for (const [theme, t] of Object.entries(THEMES)) {
    await writeFile(
      new URL(`../assets/langs-${lang}-${theme}.svg`, import.meta.url),
      `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="205" viewBox="0 0 300 205" role="img" aria-label="${title}: ${label}">`
      + `<rect x="0.5" y="0.5" width="299" height="204" rx="4.5" fill="${t.bg}" stroke="${t.border}"/>`
      + `<g font-family="'Segoe UI',Ubuntu,'Noto Sans',Helvetica,Arial,sans-serif">`
      + `<text x="25" y="35" font-size="18" font-weight="600" fill="${t.title}">${title}</text>`
      + `<clipPath id="r"><rect x="25" y="55" width="${WIDTH}" height="8" rx="4"/></clipPath><g clip-path="url(#r)">${bar}</g>`
      + `<g font-size="11" fill="${t.text}">${legend}</g>`
      + `<text x="25" y="190" font-size="10" fill="${t.text}" opacity="0.7">${NOTES[lang]}</text></g></svg>\n`,
    );
  }
}
console.log(label);
