import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { load as parseYaml } from 'js-yaml';

const walk = (directory) =>
  readdirSync(directory).flatMap((name) => {
    const file = path.join(directory, name);
    return statSync(file).isDirectory() ? walk(file) : [file];
  });

// The owner asked for no em dash in the texts of the site (2026-11-28), and
// docs/WRITING-STYLE.md already says so for editorial text. The pages and the
// interface strings are checked here; an en dash is refused with it.
test('the pages and the interface strings carry no em dash and no en dash', () => {
  const files = [
    ...walk('site-content').filter((file) => file.endsWith('index.md')),
    'src/lib/i18n/pt-BR.json',
    'src/lib/i18n/en.json',
    'src/lib/content/products.ts',
    'src/lib/content/product-evidence.ts'
  ];
  const found = files.filter((file) => /[—–]/.test(readFileSync(file, 'utf8')));
  assert.deepEqual(found, []);
});

// The Content Gateway reads a page whose frontmatter is not valid YAML as a
// page with no title and no description, without an error. Two stored pages
// were in that state until 2026-11-28 (a colon inside an unquoted value).
test('the frontmatter of every page is valid YAML and names a title', () => {
  for (const file of walk('site-content').filter((name) => name.endsWith('index.md'))) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'));
    assert.ok(match, `${file} has no frontmatter`);
    let meta;
    assert.doesNotThrow(() => (meta = parseYaml(match[1])), `${file} frontmatter`);
    assert.equal(typeof meta?.title, 'string', `${file} has no title`);
  }
});
