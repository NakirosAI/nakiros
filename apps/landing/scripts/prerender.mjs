/**
 * Writes the static pages after the Vite build: the landing page in French at
 * `/` and in English at `/en/`, then the legal texts. The text is in the HTML
 * before any script runs, so search engines and link previews read the real
 * page. Legal texts have nothing to run: they ship without any script.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssr = resolve(root, '.ssr');

const { LEGAL_BLANKS, PAGES, render } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href);
const template = await readFile(resolve(dist, 'index.html'), 'utf8');

const still = template.replace(/\s*<(script type="module"|link rel="modulepreload")[^>]*>(<\/script>)?/g, '');
if (still.includes('<script')) throw new Error('A legal page would ship a script: check the template.');

for (const entry of PAGES) {
  const { locale, path, legal } = entry;
  const { head, html } = render(entry);
  const page = (legal ? still : template)
    .replace('<html lang="fr">', `<html lang="${locale}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => html);
  const file = resolve(dist, `.${path}`, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
  console.log(`prerendered ${path} (${Math.round(page.length / 1024)} kB)`);
}
await rm(ssr, { recursive: true, force: true });
if (LEGAL_BLANKS.length) console.warn(`\n⚠ Legal texts are incomplete, do not publish. Fill in src/legal/publisher.ts: ${LEGAL_BLANKS.join(', ')}`);
