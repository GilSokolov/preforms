// SEO-4 and SEO-5, after `ng build`: writes sitemap.xml listing every prerendered route, and
// 404.html (a copy of the app shell) so GitHub Pages opens an unknown deep link in the app.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://preforms.dev';
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../dist/example-app/browser');
if (!existsSync(join(out, 'index.html'))) throw new Error(`No build in ${out}: run ng build first.`);

const routes = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name === 'index.html') {
      const rel = relative(out, dir).split('\\').join('/');
      routes.push(rel ? `/${rel}` : '/');
    }
  }
};
walk(out);
routes.sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

const today = new Date().toISOString().slice(0, 10);
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map((r) => `  <url><loc>${site}${r === '/' ? '/' : r + '/'}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  '\n</urlset>\n';
writeFileSync(join(out, 'sitemap.xml'), xml);
const shell = readFileSync(join(out, 'index.html'), 'utf-8');
writeFileSync(join(out, '404.html'), shell.replace('</head>', '<meta name="robots" content="noindex" /></head>'));
console.log(`sitemap.xml: ${routes.length} routes; 404.html written`);
