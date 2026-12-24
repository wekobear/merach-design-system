import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { chromium } from 'playwright';

// Compile a consumer from just the documented entry and stylesheet. No App, catalog, HTML page or simulated breakpoint.
const manifest = JSON.parse(readFileSync('src/components/merach-ui/manifest.json', 'utf8'));
const entries = manifest.components.filter(item => ['atoms', 'molecules'].includes(item.layer));
const checks = entries.flatMap(({ name, example, homepageExample }) =>
  [example, homepageExample].filter(Boolean).map((sample, i) => ({ name: name + (i ? 'V3' : ''), ...sample })));
const imports = [...new Set(['Form', ...checks.flatMap(sample => sample.imports)])];
const source = `
  import { createRoot } from 'react-dom/client';
  import { useState } from 'react';
  import { ChevronRight } from 'lucide-react';
  import { ${imports.join(',')} } from '@/components/merach-ui';
  import '@/index.css';
  ${checks.map(sample => 'function Sample' + sample.name + '(){' + (sample.setup || '') + ' return (' + sample.tsx + '); }').join('\n')}
  function Consumer() {
    const phone = innerWidth < 768;
    return <>
      <div id="direct">
        <Button>Buy now</Button>
        <Button preset="hero">Shop Now</Button>
        <Button preset="hero" variant="outline">Learn More</Button>
        <div style={{width: phone ? 326 : 528}}>
          <Button preset="bundle" block>Add to Cart</Button>
          <Button preset="bundle" variant="white" block>Learn More</Button>
        </div>
        <Button preset="brand" variant={phone ? "white" : "primary"}>{phone ? "Learn More" : "Add to Cart"}</Button>
        <Button preset="scene" variant="white" iconRight={<ChevronRight />}>Learn More</Button>
        <Button preset="app" variant="white" iconRight={<ChevronRight />}>Home Fitness Solution</Button>
        <Link preset="app" href="#download">Explore Our App</Link>
        <Button preset="subscribe">Submit</Button>
        <Button preset="dialog">Add to Cart</Button>
      </div>
      <div id="foundation">
        <Input label="Standalone" />
        <Form><Input label="Form field" /></Form>
        <Price price={123.45} />
      </div>
      <div id="purchases">
        <Button preset="pdp">Buy now</Button><Button preset="sticky" variant="outline">Add to cart</Button>
        <Link preset="hero" href="#direct">Learn More</Link>
        <Price price={149.99} preset="pdp" />
        <Price price={149.99} preset="sticky" />
        <Price price={149.99} preset="bundle" />
        <span role="timer">00:10:00</span>
      </div>
      <div id="stretch" style={{ display: 'flex' }}>
        <Button>Buy</Button><Button preset="bundle">Add</Button><Button preset="bundle" variant="white">Details</Button>
      </div>
      <Button preset="nav" aria-label="Search"><ChevronRight /></Button>
      <Button id="busy" preset="subscribe" loading>Submit</Button>
      <Button id="brand" preset="hero" variant="brand">Shop Now</Button>
      <Dialog preset="store" open onClose={() => {}} title="Corner Gym" showActions={false} />
      ${checks.map(sample => '<section id="sample-' + sample.name + '"><Sample' + sample.name + ' /></section>').join('\n')}
    </>;
  }
  createRoot(document.getElementById('root')).render(<Consumer />);
`;

// Vite's in-memory output is intercepted by Playwright. No test page is written or served by the app.
const entry = resolve('scripts/standalone-consumer.tsx');
const result = await build({
  base: '/', publicDir: false, logLevel: 'error',
  plugins: [{ name: 'standalone-consumer', resolveId: id => id === entry ? id : null, load: id => id === entry ? source : null }],
  build: { write: false, rollupOptions: { input: entry } },
});
const output = result.output;
const script = output.find(file => file.isEntry).fileName;
const styles = output.filter(file => file.fileName.endsWith('.css')).map(file => '<link rel="stylesheet" href="/' + file.fileName + '">').join('');
const html = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">' + styles +
  '<div id="root"></div><script type="module" src="/' + script + '"></script>';
const properties = ['width', 'height', 'borderRadius', 'fontSize', 'lineHeight', 'fontWeight', 'padding', 'borderWidth', 'gap', 'color', 'backgroundColor'];
const metrics = async (locator) => locator.evaluateAll((elements, keys) => elements.map(el => {
  const style = getComputedStyle(el);
  return Object.fromEntries(keys.map(k => [k, style[k]]));
}), properties);
const report = {};
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
try {
  for (const width of [390, 1920]) {
    const phone = width === 390;
    const page = await browser.newPage({ viewport: { width, height: phone ? 844 : 1080 }, hasTouch: phone, isMobile: phone, reducedMotion: 'reduce' });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => { errors.push(error.message); console.error(error.message); });
    await page.route('http://localhost/**', route => {
      const path = new URL(route.request().url()).pathname.slice(1);
      if (!path) return route.fulfill({ contentType: 'text/html', body: html });
      const file = output.find(o => o.fileName === path);
      if (!file) return route.fulfill({ path: 'public/' + path });
      const body = file.type === 'chunk' ? file.code : file.source;
      return route.fulfill({ body: typeof body === 'string' ? body : Buffer.from(body),
        contentType: path.endsWith('.js') ? 'text/javascript' : path.endsWith('.css') ? 'text/css' : 'font/woff2' });
    });
    await page.goto('http://localhost/');
    await page.locator('#direct').waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('[data-merach-viewport], iframe, .mv3-demo').count(), 0);
    assert.equal(await page.locator('section[id^=sample-]').count(), checks.length);
    const actual = await metrics(page.locator('#direct button, #direct a'));
    const names = ['defaultMd','hero','hero','bundle','bundleWhite','brand','scene','app','app','subscribe','dialog'];
    assert.equal(actual.length, names.length);
    const selectors = ['Button', '.hero-shop', '.hero-learn',
      '.bundle-actions .btn-dark', '.bundle-actions .btn-white', phone ? '.brand-message .v3l-learn' : '.brand-message [data-add]',
      '.space-story button', '.scene-copy a', '.v3l-app-link', '.vf-footer form button', '.v3-dialog .btn-pill'];
    report[width] = Object.fromEntries(selectors.map((selector, i) => [selector, actual[i]]));
    const standalone = [
      ['.nav-tools [data-open=search]', '.mv3-store-tool', ['width','height','borderRadius']],
      ['.nav-tools [data-open=search] img', '.mv3-store-tool svg', ['width','height']],
      ['.v3l-stars','.mv3-review-stars', ['width','height']],
      ['.v3l-face','.mv3-review-avatar', ['width','height']],
      ['.v3-count','.mv3-badge-bag', ['width','height','borderRadius','padding','fontSize','fontWeight','lineHeight','color','backgroundColor']],
      ['#categories .v3-switch','.mv3-segments', ['width','height','borderRadius','padding','backgroundColor']],
      ['.bundle-total span','.mv3-tag-savings', properties.filter(k => k !== 'gap')],
      ['.bundle-total strong','.mv3-bundle-price strong', ['height','fontSize','lineHeight','fontWeight','color']],
      ['.bundle-total s','.mv3-bundle-price s', ['fontSize','lineHeight','color']],
      ['.vf-footer form input','.mv3-input-subscribe', ['height','padding','borderRadius','fontSize','lineHeight']],
      ['.v3-dialog','.mv3-dialog', ['width','borderRadius','padding']],
      ['.v3-dialog > button','.mv3-dialog-close', ['width','height','borderRadius','fontSize']],
      ['.v3-dialog input','.mv3-search-input', ['height','borderRadius','fontSize','lineHeight','padding']],
      ['.cart-quantity','.mv3-quantity', ['width','height','borderRadius','gap']],
      ['.cart-quantity button','.mv3-quantity button', ['width','height','borderRadius','fontSize','lineHeight']],
    ];
    if (!phone) standalone.push(['.space-controls > button','.mv3-arrow', ['width','height','borderRadius']]);
    const selectProps = (style, keys) => Object.fromEntries(keys.map(k=>[k,style[k]]));
    for (const [selector, component, keys] of standalone) {
      const [style] = await metrics(page.locator(component).first());
      report[width][selector] = selectProps(style,keys);
    }
    if (process.env.V3_HTML) {
      await page.goto(pathToFileURL(resolve(process.env.V3_HTML)).href, { waitUntil: 'domcontentloaded' });
      await page.locator('[data-open=bundle]').first().evaluate(el => el.click());
      await page.locator('.v3-dialog[open] .btn-pill').waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const [i, selector] of selectors.entries()) {
        if (i === 0) continue; // Generic mobile md is a library rule shared by several source actions.
        const [expected] = await metrics(page.locator(selector).first());
        assert.deepEqual(actual[i], expected, width + ' ' + selector + '\n' + JSON.stringify({actual:actual[i], expected}));
      }
      const openPanel = async name => {
        await page.keyboard.press('Escape');
        await page.locator('[data-open=' + name + ']').first().evaluate(el => el.click());
        await page.locator('dialog[open]').waitFor();
      };
      // In the HTML reference the desktop bag count is hidden until its first change.
      await page.keyboard.press('Escape');
      await page.locator('.bundle-actions [data-add]').evaluate(el => el.click());
      await openPanel('cart');
      await page.locator('.cart-quantity [aria-label="Remove one"]').first().click();
      await openPanel('bundle');
      for (const [selector,,keys] of standalone) {
        if (selector === '.v3-dialog input') await openPanel('search');
        if (selector === '.cart-quantity') await openPanel('cart');
        const [style] = await metrics(page.locator(selector).first());
        assert.deepEqual(report[width][selector],selectProps(style,keys),width+' '+selector);
      }
      console.log(width + 'px: 10 actions and ' + standalone.length + ' further component samples matched v3.html');
      await page.goto('http://localhost/');
      await page.locator('#direct').waitFor();
      await page.evaluate(() => document.fonts.ready);
    }
    for (const [i,name] of names.entries()) {
      const target = manifest.constraints.homepageV3.buttonMetricsPx[name][phone ? 'phone' : 'desktop'];
      assert.deepEqual([actual[i].height,actual[i].borderRadius],[target.height+'px',target.radius+'px'],width+' '+name);
      if (target.width) assert.equal(actual[i].width,target.width+'px',width+' '+name);
    }
    assert.deepEqual([actual[1].backgroundColor,actual[1].color],['rgb(0, 0, 0)','rgb(255, 255, 255)']);
    const [brand] = await metrics(page.locator('#brand'));
    assert.deepEqual([brand.backgroundColor,brand.color],['rgb(20, 195, 255)','rgb(0, 0, 0)']);
    const sheet = page.locator('.mv3-dialog-sheet .mv3-dialog');
    const [sheetStyle] = await metrics(sheet);
    assert.equal(sheetStyle.width,phone ? '390px' : '440px');
    assert.equal(sheetStyle.borderRadius,phone ? '16px 16px 0px 0px' : '16px');
    assert.equal(await sheet.evaluate(el => getComputedStyle(el).animationName),'none');
    report[width]['.v3-dialog[data-kind=bundles]'] = selectProps(sheetStyle,['width','borderRadius','padding']);
    const shape = selector => page.locator(selector).first().evaluate(el => [el.getBoundingClientRect().width, el.getBoundingClientRect().height, getComputedStyle(el).borderRadius]);
    const row = await metrics(page.locator('#stretch button'));
    assert.deepEqual(row.map(x => x.height),phone ? ['38px','38px','40px'] : ['44px','56px','56px']);
    assert.equal((await shape('#busy'))[1], phone ? 42 : 60);
    assert.deepEqual(await shape('.mv3-review-avatar').then(x=>x.slice(0,2)), phone ? [30,30] : [35,35]);
    assert.deepEqual(await shape('.mv3-review-stars').then(x=>x.slice(0,2)), phone ? [55,9] : [65,11]);
    assert.deepEqual(await shape('.mv3-badge-bag'),[16,16,'20px']);
    assert.deepEqual((await shape('.mv3-search-input')).slice(1),[45,'4px']);
    assert.deepEqual(await shape('.mv3-store-tool'),[44,44,'0px']);
    assert.deepEqual((await shape('.mv3-store-tool svg')).slice(0,2),phone ? [21,21] : [24,24]);
    assert.deepEqual(await shape('.mv3-quantity button'),[44,44,'0px']);
    assert.deepEqual(await shape('.mv3-segments'),phone ? [225,49,'4px'] : [246,60,'4px']);
    assert.deepEqual((await shape('.mv3-input-subscribe')).slice(1),[phone ? 53 : 60,'8px']);
    assert.deepEqual((await shape('.mv3-bundle-tier')).slice(-1),['4px']);
    assert.deepEqual(await shape('.mv3-tag-savings'),phone ? [71,22,'6px'] : [97,27,'6px']);
    assert.deepEqual(await page.locator('#foundation input').evaluateAll(nodes=>nodes.map(el=>
      getComputedStyle(el.parentElement).borderRadius)), ['4px','8px']);
    const number = page.locator('#foundation .tabular-nums > .tabular-nums');
    assert.deepEqual(await number.locator('span').evaluateAll(els=>els.slice(-2).map(el=>
      [el.textContent,getComputedStyle(el).fontSize])), [['123','19px'],['.45','19px']]);
    assert.deepEqual(await page.locator('#purchases > :is(button,a)').evaluateAll(els=>els.map(e=>e.offsetHeight)),
      phone ? [48,48,38] : [56,48,46]);
    for (const target of ['#purchases strong', '#purchases [role=timer]', '.mv3-quantity output', '.mv3-badge-bag']) {
      const numeric = await page.locator(target).evaluateAll(els => els.map(e => getComputedStyle(e).fontVariantNumeric));
      assert.ok(numeric.length > 0 && numeric.every(value => value === 'tabular-nums'),target);
    }
    assert.equal(await page.locator('.mv3-arrow:visible').count(),phone ? 0 : 2);
    if (!phone) assert.deepEqual(await shape('.mv3-arrow'),[40,40,'0px']);
    assert.deepEqual(errors, []);
    console.log(width + 'px: ' + entries.length + ' public atoms/molecules, ' + checks.length + ' examples, independent sizes and paired buttons passed');
    if (phone) {
      for (const width of [375, 767, 768, 1024, 1440, 1679, 1680, 1920]) {
        await page.setViewportSize({width,height:844});
        const sizes = await page.evaluate(() => {
          const root = getComputedStyle(document.documentElement);
          return {
            spacing: ['none','small','medium','large','default'].map(key=>parseInt(root.getPropertyValue('--merach-space-'+key))),
            fonts: [...document.querySelectorAll('#purchases strong')].map(el=>parseInt(getComputedStyle(el).fontSize)),
          };
        });
        assert.deepEqual(sizes.spacing, width < 768 ? [0,24,32,64,32] : [0,48,64,width < 1680 ? 72 : 96,64], 'spacing ' + width);
        assert.deepEqual(sizes.fonts, width < 768 ? [24,20,24] : [28,22,width < 1680 ? 21 : 28], 'prices ' + width);
        assert.deepEqual((await shape('#direct button')).slice(1),[width < 768 ? 38 : 44,'6px']);
        assert.deepEqual(await shape('#direct .mv3-cta-hero'),width < 768 ? [120,38,'6px'] : [140,44,'6px']);
        assert.equal((await shape('.mv3-dialog-sheet .mv3-dialog'))[0], width < 768 ? width : 440);
      }
    }
    await page.close();
  }
  if (process.env.SCREENSHOTS) {
    mkdirSync(process.env.SCREENSHOTS, { recursive:true });
    writeFileSync(resolve(process.env.SCREENSHOTS, 'primitives.json'), JSON.stringify(report, null, 2) + '\n');
  }
} finally {
  await browser.close();
}
