import { testPreviewSwitch } from './test-preview-switch.mjs';
import { testComponents } from './test-components.mjs';
import { chromium } from 'playwright';
import { preview } from 'vite';
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';

const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
const base = server.resolvedUrls.local[0];
const shots = process.env.SCREENSHOTS;
if (shots) mkdirSync(shots, {recursive: true});
const errors = [];
let browser;
const css = (el, property, pseudo) => el.evaluate((node, [prop, part]) => getComputedStyle(node, part)[prop], [property, pseudo]);
const measure = el => el.evaluate(node => [node.offsetWidth, node.offsetHeight]);
const capture = async (p, name, fullPage = false) => {
  if (shots) await p.screenshot({path: shots + '/' + name + '.jpg', fullPage, quality: 92});
};
async function open(width, route = '?doc=page-homepage&view=full', height = width <= 767 ? 844 : 1080) {
  const p = await browser.newPage({ viewport: { width, height },
    hasTouch: width <= 767, reducedMotion: 'reduce' });
  p.setDefaultTimeout(7500);
  p.on('pageerror', error => errors.push(error.message));
  p.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  p.on('response', r => { if (r.url().startsWith(base) && !r.ok() && r.status() !== 304) errors.push(r.url()); });
  p.on('request', r => { if (r.method() !== 'GET') errors.push(r.method() + ' ' + r.url()); });
  await p.goto(base + route, {waitUntil: 'domcontentloaded'});
  await p.locator(route.includes('view=full') ? '.mv3-store-footer' : 'h1').waitFor();
  await p.evaluate(() => document.fonts.ready);
  return p;
}

const audit = JSON.parse(readFileSync(new URL('../docs/homepage-v3/computed.json', import.meta.url), 'utf8'));
async function verifyComputedStyles(p, width) {
  const rows = audit.viewports[width];
  const actual = await p.evaluate(({ selectors, properties }) => selectors.map(selector => {
    const el = document.querySelector(selector);
    if (!el?.getClientRects().length) return null;
    const style = getComputedStyle(el);
    return Object.fromEntries(properties.map(key => [key, style[key]]));
  }), { selectors: rows.map(row => row.component), properties: audit.properties });
  for (const [i, { component, reference, changes }] of rows.entries()) {
    const expected = changes ? { ...reference, ...changes } : reference;
    assert.deepEqual(actual[i], expected, width + 'px ' + component + ' computed styles');
  }
  console.log(width + 'px: ' + rows.length + ' computed style samples passed');
}

async function layout(p, width) {
  const phone = width <= 767;
  const at = selector => p.locator(selector).first();
  await p.waitForFunction(mobile => document.querySelectorAll('.mv3-hotspot-pin').length === (mobile ? 1 : 3), phone);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
  assert.equal(await p.locator('h1').count(), 1);
  assert.deepEqual(await p.locator('.mv3-hero .mv3-cta').allTextContents(), ['Shop Now', 'Learn More']);
  assert.equal(await css(at('.mv3-hero .mv3-cta'), 'backgroundColor'), 'rgb(0, 0, 0)');
  assert.equal(await css(at('.mv3-hero .mv3-cta'), 'color'), 'rgb(255, 255, 255)');
  assert.equal(await at('.mv3-bundle-list').evaluate(el => el.open), !phone);
  assert.equal(await p.locator('.mv3-segment').count(), 7);
  assert.equal(await p.locator('.mv3-segment[aria-pressed=true]').count(), 3);
  assert.equal(await css(at('.mv3-awards ul'), 'animationName'), 'none');
  assert.equal(await p.locator('.mv3-arrow').count(), phone ? 0 : 4);
  const gaps = await p.evaluate(() => {
    const rect = selector => document.querySelector(selector).getBoundingClientRect();
    return [['.mv3-store-header','#hero'], ['#hero','#categories .mv3-card-header'],
      ['#system','#bundle .mv3-bundle'], ['#bundle','#moments h2']].map(([a,b])=>rect(b).top-rect(a).bottom);
  });
  assert.deepEqual(gaps,phone ? [0,32,24,64] : [0,64,48,width < 1680 ? 72 : 96],width + 'px home module gaps');
  if (![390,1920].includes(width)) return;
  for (const [selector, mobile, desktop] of [
    ['.mv3-hero', [390,620], [1920,900]], ['.mv3-hero .mv3-cta', [120,38], [140,44]],
    ['#categories .mv3-segments', [225,49], [246,60]], ['.mv3-feature-category', [183,172], [272,252]],
    ['.mv3-hotspot-detail', [358,140], [612,281]], ['.mv3-bundle', [358,932], [1440,679]],
    ['.mv3-bundle-actions .mv3-cta[data-v3-tone=primary]', [326,38], [528,56]],
    ['.mv3-tag-savings',[71,22],[97,27]], ['.mv3-cta-scene',[158,48],[156,47]],
    ['.mv3-feature-scene',[320,415],[467,604]], ['.mv3-benefit',[358,154],[278,154]],
    ['.mv3-review',[285,507],[350,463]], ['.mv3-product-strip',[261,88],[310,88]],
    ['.mv3-feature-discount',[350,183],[796,416]], ['.mv3-feature-guide',[344,337],[345,336]],
    ['.mv3-subscribe input',[245,53],[279,60]], ['.mv3-subscribe button',[87,42],[91,60]],
  ]) assert.deepEqual(await measure(at(selector)), phone ? mobile : desktop, width + 'px ' + selector);
  assert.equal(await css(at('.mv3-subscribe form'), 'gap'), '8px');
  assert.equal(await css(at('.mv3-bundle-actions [data-v3-tone=white]'),'height'), phone ? '40px' : '56px');
  for (const [selector, radius] of [['hero',6],['bundle',6],['scene',4],['app',4],['brand',6],['subscribe',8]]) {
    assert.equal(await css(at('.mv3-cta-' + selector),'borderRadius'), radius + 'px');
  }
  if (phone) {
    assert.equal(await css(at('.mv3-cta-hero'), 'height', '::after'), '44px');
    assert.equal(await p.locator('#categories .mv3-page').count(), 3);
  }
}

async function flows(width) {
  const p = await open(width);
  const phone = width === 390;
  const at = selector => p.locator(selector).first();
  const click = el => phone ? el.tap() : el.click();
  const close = async () => { await p.keyboard.press('Escape'); await p.locator('dialog[open]').waitFor({state:'hidden'}); };
  await p.evaluate(async () => {
    await Promise.all([...document.images].map(img => { img.loading = 'eager'; return img.decode(); }));
    await document.fonts.ready;
  });
  await layout(p, width);
  await verifyComputedStyles(p, width);
  await capture(p, 'homepage-' + width, true);
  await capture(p, 'hero-' + width);
  await click(p.locator('.mv3-hero .mv3-page').last());
  assert.equal(await at('h1').textContent(), 'Home Strength');
  await click(at('.mv3-hero .mv3-page'));
  if (phone) {
    await click(p.getByRole('button',{name:'Menu',exact:true}));
    await click(at('dialog a[href="#categories"]'));
    await p.locator('dialog').waitFor({state:'hidden'});
    const discountImage = at('#group-discount .mv3-track img');
    const original = await discountImage.getAttribute('src');
    await click(at('#group-discount .mv3-page'));
    assert.notEqual(await discountImage.getAttribute('src'), original);
    await click(p.locator('#categories .mv3-page').last());
    await p.waitForFunction(() => document.querySelector('#categories .mv3-page:last-child').ariaPressed === 'true');
    const track = at('#categories .mv3-track');
    assert.equal(await track.evaluate(e => e.scrollWidth - e.clientWidth - e.scrollLeft), 0);
    await click(p.locator('#categories .mv3-segment').last());
    assert.equal(await track.evaluate(e => e.scrollLeft), 0);
    // Actual touch drag through Chromium, with native scroll snap.
    const scene = at('#moments .mv3-track');
    await scene.evaluate(el => el.scrollIntoView({block:'center'}));
    const box = await scene.boundingBox();
    const cdp = await p.context().newCDPSession(p);
    const touch = (type, x) => cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x ? [{x,y:box.y+100}] : []});
    await touch('touchStart', 330);
    for (let x=310; x>40; x-=20) await touch('touchMove', x);
    await touch('touchEnd');
    await p.waitForFunction(() => document.querySelector('#moments .mv3-track').scrollLeft > 150);
    await click(p.locator('#moments .mv3-page').last());
    await p.waitForFunction(() => {const el=document.querySelector('#moments .mv3-track');return el.scrollWidth-el.clientWidth-el.scrollLeft < 1;});
  } else {
    for (const option of await p.locator('.mv3-segment').all()) {
      await p.mouse.move(0,0);
      const before = await Promise.all(['color','backgroundColor'].map(key => css(option,key)));
      await option.hover();
      assert.deepEqual(await Promise.all(['color','backgroundColor'].map(key => css(option,key))),before);
      assert.equal(await css(option,'cursor'),'pointer');
      assert.equal(before[0],'rgb(8, 10, 15)');
    }
    for (const id of ['#moments','#group-discount']) {
      const arrow = p.locator(id + ' .mv3-arrow').last();
      await arrow.hover();
      assert.deepEqual(await measure(arrow),[40,40]);
      assert.equal(await css(arrow,'width','::after'),'44px');
      assert.equal(await css(arrow,'borderRadius'),'0px');
      assert.equal(await css(arrow,'backgroundColor'),'rgb(233, 237, 240)');
      const first = at(id + ' .mv3-track img');
      const initial = await first.getAttribute('src');
      await p.mouse.down();
      assert.equal(await css(arrow,'backgroundColor'),'rgb(20, 195, 255)');
      await p.mouse.up();
      assert.notEqual(await first.getAttribute('src'),initial);
      await p.keyboard.press('Shift+Tab');
      assert.equal(await css(at(id+' .mv3-arrow'),'outlineColor'),'rgb(0, 119, 168)');
    }
    for (const [selector, child, prop] of [
      ['.mv3-feature-category','img','width'], ['.mv3-benefit','.mv3-benefit-icon','filter'],
      ['.mv3-product-strip','.mv3-product-more','color'],['.mv3-feature-guide','.mv3-feature-arrow','color'],
      ['.mv3-feature-discount','.mv3-feature-arrow','backgroundColor'],
    ]) {
      const card = selector === '.mv3-feature-discount' ? p.locator(selector).nth(1) : at(selector);
      await p.mouse.move(0,0);
      const state = () => Promise.all(['backgroundColor','transform','color','boxShadow'].map(k => css(card,k)));
      const normal = await state();
      const before = await css(card.locator(child).first(),prop);
      await card.hover();
      assert.notEqual(await css(card.locator(child).first(),prop),before,selector);
      if (selector === '.mv3-benefit') assert.equal(await css(card,'backgroundColor'),'rgb(245, 251, 255)');
      else assert.deepEqual(await state(),normal,selector);
    }
  }
  await at('#moments .mv3-segment').press('ArrowRight');
  assert.equal(await at('#moments h3').textContent(),'Quiet Morning Walk');
  await click(p.locator('#reviews .mv3-segment').last());
  assert.equal(await p.locator('.mv3-review').count(),2);
  for (const selector of ['.mv3-review-story','.mv3-product-strip','.mv3-feature-guide button','.mv3-benefit button']) {
    const trigger=at(selector);
    await click(trigger);
    await p.locator('dialog[open]').waitFor();
    if (selector === '.mv3-feature-guide button') {
      const panel = at('dialog[open] .mv3-dialog');
      assert.equal(await css(panel, 'width'), phone ? '352px' : '440px');
      assert.equal(await css(panel, 'borderRadius'), '16px');
      assert.deepEqual(await measure(panel.locator('.mv3-dialog-close')), [44, 44]);
    }
    await close();
    if (!phone) assert.ok(await trigger.evaluate(el=>document.activeElement===el));
  }
  const pin = at('.mv3-hotspot-pin');
  if (!phone) await click(pin);
  assert.equal(await pin.getAttribute('aria-expanded'),'true');
  await click(pin);
  assert.equal(await pin.getAttribute('aria-expanded'),'false');
  await click(pin);
  await p.keyboard.press('Escape');
  await at('.mv3-hotspot-detail').waitFor({state:'hidden'});
  const radio = p.locator('.mv3-bundle-tier input');
  assert.ok(await radio.nth(1).isChecked());
  await radio.nth(1).press('ArrowRight');
  assert.ok(await radio.nth(2).isChecked());
  await click(at('.mv3-bundle-list summary'));
  assert.equal(await at('.mv3-bundle-list').evaluate(el=>el.open),phone);
  await click(at('.mv3-bundle-actions [data-v3-tone=white]'));
  const action = at('dialog[open] .mv3-cta-dialog');
  assert.deepEqual(await measure(action), [phone ? 127 : 138, 46]);
  assert.equal(await css(action,'borderRadius'), '6px');
  await click(at('.mv3-dialog-close'));
  await click(at('.mv3-bundle-actions [data-v3-tone=primary]'));
  await p.getByText(/option 3 added to bag/).waitFor();
  await click(at('[aria-label^="Shopping bag"]'));
  await p.getByText('Subtotal · $798.00').waitFor();
  assert.deepEqual(await measure(at('.mv3-quantity button')), [44,44]);
  assert.equal(await css(at('.mv3-quantity'),'borderRadius'), '4px');
  await click(at('dialog [aria-label^="Remove one"]'));
  await p.getByText('Subtotal · $399.00').waitFor();
  await close();
  await click(p.getByRole('button',{name:'Search',exact:true}));
  const search = p.getByRole('searchbox');
  assert.deepEqual(await measure(search), [phone ? 288 : 376, 45]);
  assert.equal(await css(search, 'borderRadius'), '4px');
  assert.ok(await search.evaluate(el => el === document.activeElement));
  await search.fill('no-such-item');
  await p.getByText('No results found.').waitFor();
  await search.fill('rowing');
  await click(p.getByRole('button',{name:'Rowing Machine',exact:true}));
  await p.locator('dialog img').waitFor();
  await close();
  const email = at('.mv3-subscribe input');
  await email.fill('invalid');
  await email.press('Enter');
  assert.equal(await email.evaluate(el=>el.validity.valid),false);
  await email.fill('example@example.org');
  await click(at('.mv3-subscribe button'));
  await p.getByText(/No email was submitted/).waitFor();
  await p.emulateMedia({reducedMotion:'no-preference'});
  const awards = at('.mv3-awards ul');
  assert.equal(await css(awards,'animationDuration'),'28s');
  await at('.mv3-awards').focus();
  assert.equal(await css(awards,'animationPlayState'),'paused');
  if (!phone) {
    await at('.mv3-hotspot-pin').focus();
    await at('.mv3-awards').hover();
    assert.equal(await css(awards,'animationPlayState'),'paused');
  }
  await p.close();
  console.log(width + 'px: layout, controls, cards, bundle, dialogs, search, subscription and motion passed');
}

try {
  browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'chrome'});
  for (const [width,height] of [[1440,900],[1920,1080]]) {
    const fixed = await open(width, '?doc=mol-button', height);
    await testPreviewSwitch(fixed, base, shots && shots + '/' + width);
    await fixed.close();
  }
  await testComponents({ open, css, capture, measure });
  const p = await open(320);
  for (const width of [320,375,430,767,768,1024,1280,1440,1679]) {
    await p.setViewportSize({width,height:900});
    await layout(p,width);
  }
  await p.close();
  console.log('Responsive checks passed at 320/375/430/767/768/1024/1280/1440/1679');
  await flows(390);
  await flows(1920);
  const docs = await open(1536,'?doc=page-homepage');
  await docs.locator('.mv3-doc-preview iframe').waitFor();
  assert.equal(await docs.locator('iframe').count(), 1);
  assert.equal(await docs.locator('main [aria-label="组件属性"]').count(), 0);
  assert.equal(await docs.locator('#v3-component option').count(), 21);
  for (const width of [390,1440,1920]) {
    await docs.locator('.mv3-doc-toolbar button').filter({hasText:String(width)}).click();
    const frame = docs.frameLocator('.mv3-doc-preview iframe');
    await frame.locator('.mv3-hero').waitFor();
    assert.equal(await frame.locator('body').evaluate(el => el.clientWidth),width);
    await docs.getByRole('button', { name:width === 390 ? '移动端' : '网页', exact:true })
      .evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
    await frame.locator('body').evaluate(el => el.ownerDocument.fonts.ready);
    await capture(docs,'library-' + width);
  }
  await docs.locator('#v3-component').selectOption('BundlePicker');
  await docs.frameLocator('iframe').locator('.mv3-bundle-tier').first().waitFor();
  const atBundle = () => docs.waitForFunction(() => {
    const el = document.querySelector('iframe')?.contentDocument?.getElementById('bundle');
    return el && Math.abs(el.getBoundingClientRect().top) <= 2;
  });
  await atBundle();
  await docs.locator('.mv3-doc-toolbar button').filter({hasText:'390'}).click();
  await atBundle();
  assert.equal(await docs.locator('.mv3-doc-toolbar a').getAttribute('href'), '?doc=page-homepage&view=full#bundle');
  await docs.locator('#v3-component').selectOption('MediaBanner');
  await docs.waitForFunction(() => document.querySelector('iframe')?.contentWindow?.scrollY === 0);
  await docs.close();
  assert.deepEqual(errors,[]);
  console.log('Documentation and local network checks passed');
} finally {
  await browser?.close();
  await server.close();
}
