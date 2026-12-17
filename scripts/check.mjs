// Garde-fous du site, lancés après la compilation (npm run check).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const errors = [];

// 1. Le nom est du texte seul : aucune image dans le bloc du nom.
for (const file of walk('dist').filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const name = html.match(/<p[^>]*class="name[^"]*"[^>]*>([\s\S]*?)<\/p>/);
  if (name && /<(img|picture|image)\b/i.test(name[1])) errors.push(`${file}: image dans le nom`);
  // 2. Le site ne vise que le Maroc.
  if (/Hong\s?Kong/i.test(html)) errors.push(`${file}: mention de Hong Kong`);
}

// 3. Les couleurs passent par les variables déclarées dans global.css.
for (const file of walk('src').filter((f) => ['.astro', '.css', '.ts'].includes(extname(f)))) {
  if (file.endsWith('global.css')) continue;
  const src = readFileSync(file, 'utf8').replace(/theme-color" content="#[0-9a-f]{6}"/gi, '');
  const hits = src.match(/#[0-9a-f]{3,8}\b(?![\w-])|rgba?\(\s*\d/gi);
  if (hits) errors.push(`${file}: couleur écrite en dur (${[...new Set(hits)].join(', ')})`);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Contrôles OK : nom sans image, pas de Hong Kong, couleurs par variables.');
