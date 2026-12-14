import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';

// Test the actual compiled controls in a DOM without opening or controlling a browser.
const html = await readFile('dist/work/index.html', 'utf8');
function load(url = 'https://portfolio.test/work/') {
  const dom = new JSDOM(html, { url, runScripts: 'outside-only' });
  const { window } = dom;
  window.matchMedia = () => ({ matches: false, addEventListener() {} });
  for (const script of window.document.querySelectorAll('script[type="module"]')) {
    assert.ok(!script.src, 'Update the test loader if the build externalizes the small scripts.');
    window.eval(`(() => { ${script.textContent}\n})();`);
  }
  return dom;
}
const dom = load();
const { window } = dom;
const document = window.document;
const visibleTitles = () =>
  Array.from(document.querySelectorAll('.project-card:not([hidden]) h3')).map((el) =>
    el.textContent.trim(),
  );
const search = document.querySelector('#project-search');
const setSearch = (value) => {
  search.value = value;
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
};
const filter = (category) => document.querySelector(`[data-filter="${category}"]`).click();

assert.equal(
  visibleTitles().length,
  7,
  'All original and presentation-based projects should be visible initially.',
);
filter('Hardware');
assert.deepEqual(visibleTitles(), [
  'Self-Contained Metal Detection System',
  'Theremin Circuit Design and Implementation',
  'An FPGA-based calculator',
  'Flywheel Kinetic Energy Storage',
]);
assert.equal(document.querySelector('#project-count').textContent, '4');
assert.equal(
  document.querySelector('[data-filter="Hardware"]').getAttribute('aria-pressed'),
  'true',
);
setSearch('VHDL');
assert.equal(visibleTitles().length, 2, 'Category and technology search should combine.');
setSearch('not-a-real-project');
assert.equal(visibleTitles().length, 0);
assert.equal(document.querySelector('.empty-state').hidden, false);
document.querySelector('#reset-filters').click();
assert.equal(visibleTitles().length, 7);
assert.equal(search.value, '');
assert.equal(document.activeElement, search, 'Reset should return keyboard focus to search.');
setSearch('  MeDiApIpE  ');
assert.deepEqual(
  visibleTitles(),
  ['Air Mouse'],
  'Search should ignore capitalization and surrounding whitespace.',
);
assert.equal(new URL(window.location.href).searchParams.get('q'), 'MeDiApIpE');

const shared = load('https://portfolio.test/work/?category=Software%20%26%20data&q=mediapipe');
const sharedDocument = shared.window.document;
assert.equal(sharedDocument.querySelector('#project-search').value, 'mediapipe');
assert.equal(
  sharedDocument.querySelector('[data-filter="Software & data"]').getAttribute('aria-pressed'),
  'true',
);
assert.ok(
  sharedDocument.querySelectorAll('.project-card:not([hidden])').length > 0,
  'Shared filters should initialize results.',
);

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#mobile-nav');
assert.equal(menu.hidden, true);
menuButton.click();
assert.equal(menu.hidden, false);
assert.equal(menuButton.getAttribute('aria-expanded'), 'true');
document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape' }));
assert.equal(menu.hidden, true);
assert.equal(document.activeElement, menuButton);
menuButton.click();
menu.querySelector('a').dispatchEvent(new window.Event('click'));
assert.equal(menu.hidden, true, 'Following a mobile navigation link should close the menu.');

dom.window.close();
shared.window.close();
console.log(
  'Interaction checks passed: project filters, combined search, no-results recovery, shared URLs, and mobile navigation controls.',
);
