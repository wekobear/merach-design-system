import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const root = 'src/components/merach-ui/';
const catalog = JSON.parse(read(root + 'manifest.json'));
const entry = read(root + 'index.ts');
const llms = read('llms.txt');
const navigation = read('src/data/navigation.ts');
assert.equal(catalog.constraints.homepageV3.preview, '?doc=page-homepage');
assert.equal(navigation.match(/interactiveDemo: 'homepage-v3'/g)?.length, 1);
assert.match(navigation, /id: 'page-homepage'.*layer: 'pages'/);
const seen = new Set();
const examples = [];
for (const item of catalog.components) {
  const {name, propsType, file, example, homepageExample} = item;
  assert.ok(!seen.has(name), 'Duplicate: ' + name);
  seen.add(name);
  assert.ok(existsSync(file) && entry.includes(name) && entry.includes(propsType), 'Missing export: ' + name);
  assert.ok(llms.includes('- ' + name + ' —'), 'llms.txt: ' + name);
  if (item.file.endsWith(name + '.tsx') && navigation.includes('homepageCatalog.' + name + '.label')) {
    assert.ok(navigation.includes("interactiveDemo: '" + name + "'"), 'Missing demo: ' + name);
  }
  for (const sample of [example, homepageExample].filter(Boolean)) {
    const lines = [
      sample.reactImports && "import { " + sample.reactImports.join(',') + " } from 'react';",
      sample.typeImports && "import type { " + sample.typeImports.join(',') + " } from '" + catalog.importPath + "';",
      "import { " + sample.imports.join(',') + " } from '" + catalog.importPath + "';",
      'export function Example() {', sample.setup, 'return (' + sample.tsx + ');', '}',
    ];
    examples.push([name + (sample === example ? '' : 'V3'), lines.filter(Boolean).join('\n')]);
  }
}
assert.ok(llms.includes('共 ' + seen.size + ' 个组件'));
const foundation = read('src/index.css') + read(root + 'shell-v3.css');
const spec = catalog.constraints.homepageV3;
for (const name of spec.tokens) {
  assert.ok(foundation.includes(name + ':'), 'Missing CSS variable ' + name);
}
assert.deepEqual(spec.buttonMetricsPx.defaultMd, {
  phone: { height: 38, radius: 6 }, desktop: { height: 44, radius: 6 },
});
const styles = ['controls', 'commerce', 'media', 'cards', 'shell'].map(part => read(root + part + '-v3.css'));
styles.push(read('src/components/v3/demo.css'), read('src/components/v3/documentation.css'),
  read('src/components/docs/v3-commerce.css'), read('src/components/docs/v3-navigation.css'),
  read('src/components/v3/mediaSamples.css'), read('src/components/docs/v3-commerce-examples.css'),
  read('src/components/docs/v3-shell-examples.css'), read('src/components/docs/v3-button.css'));
for (const css of styles) {
  for (const [, property, value] of css.matchAll(/(?:^|[;{])\s*([\w-]+)\s*:\s*([^;{}]+)/gm)) {
    if (!/^(?:padding|margin|gap|row-gap|column-gap|border-radius|font-size|line-height|width|height|min-width|min-height|max-width|max-height)/.test(property)) continue;
    if (/round\(|calc\(|var\(|min\(|max\(|clamp\(/.test(value)) continue;
    const step = /gap|padding|margin/.test(property) ? 4 : property.endsWith('radius') ? 2 : 1;
    for (const match of value.matchAll(/(-?[\d.]+)px/g)) {
      assert.equal(Number(match[1]) % step === 0, true, property + ': ' + value);
    }
  }
}
const dir = mkdtempSync('.check-ui-');
try {
  for (const [name, code] of examples) writeFileSync(dir + '/' + name + '.tsx', code);
  writeFileSync(dir + '/tsconfig.json', JSON.stringify({
    extends: '../tsconfig.json', include: ['../src/vite-env.d.ts', './*.tsx'],
  }));
  execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', dir], {stdio:'inherit'});
} finally {
  rmSync(dir, {recursive: true, force: true});
}
console.log(seen.size + ' indexed components, ' + examples.length + ' TSX examples, V3 fixed px rules passed.');
