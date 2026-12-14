import { readdir, readFile, stat, access } from 'node:fs/promises';
import { resolve, join, relative, sep } from 'node:path';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const root = resolve('dist');
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory() ? walk(join(directory, entry.name)) : [join(directory, entry.name)],
    ),
  );
  return nested.flat();
}
const files = await walk(root);
const pages = files.filter((file) => file.endsWith('.html'));
const errors = [];
const documents = new Map(
  await Promise.all(pages.map(async (file) => [file, await readFile(file, 'utf8')])),
);
const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
const ids = (html) => [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
const readable = (file) => relative(root, file).split(sep).join('/');

for (const [file, html] of documents) {
  const name = readable(file);
  const isRedirect = /http-equiv="refresh"/i.test(html);
  if (!isRedirect) {
    if ((html.match(/<h1\b/g) || []).length !== 1) errors.push(`${name}: expected exactly one h1`);
    if (!/<meta\s+name="description"\s+content="[^"]+"/.test(html))
      errors.push(`${name}: missing description`);
    if (!html.includes('rel="canonical"')) errors.push(`${name}: missing canonical URL`);
    const allIds = ids(html);
    if (new Set(allIds).size !== allIds.length) errors.push(`${name}: duplicate element IDs`);
    for (const match of html.matchAll(/<img\b[^>]*>/g))
      if (!/\balt(?:\s*=|\s|>)/.test(match[0])) errors.push(`${name}: image missing alt text`);
    for (const match of html.matchAll(/<iframe\b[^>]*>/g))
      if (!/\btitle=/.test(match[0])) errors.push(`${name}: iframe missing title`);
  }
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = decode(match[1]);
    if (!value || /^(?:https?:|mailto:|data:|tel:|\/\/)/.test(value)) continue;
    const current = '/' + name.replace(/index\.html$/, '');
    const url = new URL(value, 'https://portfolio.local' + current);
    let target = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (relative(root, target).startsWith('..')) {
      errors.push(`${name}: link leaves output`);
      continue;
    }
    try {
      if ((await stat(target)).isDirectory()) target = join(target, 'index.html');
      await access(target);
      if (url.hash && target.endsWith('.html')) {
        const doc = documents.get(target) || (await readFile(target, 'utf8'));
        if (!ids(doc).includes(decodeURIComponent(url.hash.slice(1))))
          errors.push(`${name}: missing anchor ${value}`);
      }
    } catch {
      errors.push(`${name}: missing internal resource ${value}`);
    }
  }
}

const work = documents.get(join(root, 'work', 'index.html')) || '';
const projectCount = (work.match(/class="project-card"/g) || []).length;
assert.equal(
  projectCount,
  7,
  'The project library should contain four original projects and three owner-supplied studies.',
);
for (const slug of ['metal-detector', 'theremin', 'air-mouse', 'fpga-calculator']) {
  assert.ok(work.includes(`/projects/${slug}/`), `Missing original project: ${slug}`);
}
assert.ok(!work.includes('/projects/crm/'), 'CRM must not appear in the project collection.');
assert.ok(!work.includes('Customer Relationship Management'), 'CRM title is still published.');
assert.ok(
  documents.get(join(root, 'projects', 'crm', 'index.html'))?.includes('http-equiv="refresh"'),
  'The retired CRM URL should redirect to the work collection.',
);
let figureCount = 0;
for (const [file, html] of documents) {
  if (!/\bclass="prose"/.test(html)) continue;
  const dom = new JSDOM(html);
  const figures = dom.window.document.querySelectorAll('.prose figure img');
  assert.ok(figures.length, `${readable(file)} should include explained project figures.`);
  for (const img of figures) {
    const link = img.closest('a');
    assert.equal(
      link?.getAttribute('href'),
      img.getAttribute('src'),
      `${readable(file)}: figure must link to its original image.`,
    );
    assert.ok(link.getAttribute('aria-label'), `${readable(file)}: full-size link needs a label.`);
    figureCount++;
  }
  dom.window.close();
}
const flywheel =
  documents.get(join(root, 'projects', 'flywheel-energy-storage', 'index.html')) || '';
assert.ok(
  flywheel.includes('/assets/images/flywheel-wiring-diagram.png'),
  'Flywheel wiring diagram is missing.',
);
for (const slug of ['afm-scratch-depth', 'perovskite-materials', 'flywheel-energy-storage']) {
  assert.ok(work.includes(`/projects/${slug}/`), `Missing presentation-based project: ${slug}`);
}
assert.ok(
  work.includes('/assets/images/Curserpoint.jpeg'),
  'Air Mouse needs its demonstration image.',
);
const research = documents.get(join(root, 'research', 'clean-energy-siting', 'index.html')) || '';
for (const filename of ['clean-energy-siting-thesis.pptx', 'informs-preference-frontiers.pptx']) {
  assert.ok(
    research.includes(`/presentations/${filename}`),
    `Missing research presentation: ${filename}`,
  );
}
for (const slug of [
  'population-projections',
  'community-energy-compass',
  'energy-downscaling',
  'materials-explorer',
  'map-data-workflows',
  'betterbuy',
  'course-web-apps',
]) {
  assert.ok(
    !documents.has(join(root, 'projects', slug, 'index.html')),
    `Removed GitHub addition is still published: ${slug}`,
  );
}
const homepage = documents.get(join(root, 'index.html')) || '';
assert.ok(
  homepage.includes('/projects/metal-detector/'),
  'Metal detector must be featured on the homepage.',
);
assert.ok(homepage.includes('/projects/theremin/'), 'Theremin must be featured on the homepage.');
assert.ok(!homepage.includes('IMG_20230607_120532'), 'Homepage must use the new portrait.');
for (const file of [
  'mywork.html',
  'mywriting.html',
  'work/2024/02/18/metal-deductor.html',
  'work/2024/02/18/Air-mouse.html',
  'work/2024/02/18/CRM-app.html',
  'work/2023/07/01/FPGA-project.html',
  'work/2023/07/01/Thermine-circuit.html',
]) {
  if (!documents.get(join(root, file))?.includes('http-equiv="refresh"'))
    errors.push(`Missing legacy redirect: ${file}`);
}
for (const file of files)
  if (/\.(mov|mp4)$/i.test(file))
    errors.push(`Unreferenced video archive included: ${readable(file)}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(
  `Verified ${pages.length} HTML pages, ${projectCount} projects, ${figureCount} full-size figure links, all internal links and assets, heading structure, accessible image labels, and legacy redirects.`,
);
