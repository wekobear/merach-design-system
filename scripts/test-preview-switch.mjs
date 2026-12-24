import assert from 'node:assert/strict';
import { contrast, verifyDotTargets } from './test-components.mjs';

const black = 'rgb(0, 0, 0)', white = 'rgb(255, 255, 255)', blue = 'rgb(20, 195, 255)';

async function verifyTouchTarget(control) {
  const { width, height, hits } = await control.evaluate(el => {
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    // A switch's native label activates the track even in the surrounding space.
    const target = el.labels?.[0] ?? el;
    const { width, height } = target.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const hits = [-21, 0, 21].map(dy => target.contains(
      document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2 + dy)));
    return { width, height, hits };
  });
  assert.ok(width >= 44 && height >= 44, control + ' target ' + width + ' × ' + height);
  assert.deepEqual(hits, [true, true, true], control + ' at -21, 0, +21px');
}

// Use one tab and never resize it. The first two clicks exercise the toolbar,
// the return trip exercises the sidebar and checks that both stay in sync.
export async function testPreviewSwitch(page, base, screenshots) {
  const { width, height } = page.viewportSize();
  const records = {};
  const toolbar = page.getByRole('group', { name: '组件尺寸基准' });
  const capture = async name => {
    if (screenshots) await page.screenshot({ path: screenshots + '/' + name + '.png', animations: 'disabled' });
  };
  const box = selector => page.locator(selector).first().evaluate(el => [el.offsetWidth, el.offsetHeight]);
  const style = (selector, ...keys) => page.locator(selector).first().evaluate((el, props) => {
    const css = getComputedStyle(el);
    return props.map(key => css[key]);
  }, keys);
  async function visit(id, selector, check) {
    const url = base + '?doc=' + id;
    if (page.url() !== url) await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.locator(selector).first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const phase of ['pc', 'mo', 'return']) {
      const phone = phase === 'mo';
      const local = toolbar.getByRole('button', { name: phone ? '手机 390' : '桌面 ' + width });
      const global = page.getByRole('button', { name: phone ? '移动端' : '网页', exact: true });
      await (phase === 'return' ? global : local).click();
      assert.equal(await local.getAttribute('aria-pressed'), 'true', id);
      assert.equal(await global.getAttribute('aria-pressed'), 'true', id);
      assert.deepEqual(await page.evaluate(() => [innerWidth, innerHeight, document.documentElement.scrollWidth,
        document.documentElement.dataset.merachViewport]), [width, height, width, phone ? 'phone' : 'desktop'], id);
      assert.equal(await page.locator('html').getAttribute('data-merach-width'),String(phone ? 390 : width));
      assert.equal(await page.locator('main details[open] summary').filter({hasText:'Props API'}).count(),0);
      const data = await check(phone, phase);
      if (phase === 'return') assert.deepEqual(data, records[id].pc, id + ' restored desktop');
      else (records[id] ??= {})[phase] = data;
    }
    assert.notDeepEqual(records[id].mo, records[id].pc, id);
  }

  await visit('atom-layout', '[data-space]', async (phone, phase) => {
    const gaps = await page.locator('[data-space]').evaluateAll(rows => rows.map(row =>
      row.lastElementChild.getBoundingClientRect().top - row.firstElementChild.getBoundingClientRect().bottom));
    assert.deepEqual(gaps, phone ? [0,24,32,64] : [0,48,64,width === 1440 ? 72 : 96]);
    const simulated = Number(await page.getByRole('slider', {name:'模拟视口宽度'}).inputValue());
    assert.equal(simulated, phone ? 390 : width);
    const columns = phone ? 4 : 12;
    const grid = page.getByRole('group', {name:'布局栅格'});
    const tracks = await grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').map(parseFloat));
    assert.equal(tracks.length, columns);
    assert.ok(Math.min(...tracks) > 0 && Math.max(...tracks) - Math.min(...tracks) < 1);
    assert.deepEqual(await grid.locator(':scope > *').allTextContents(), Array.from({length:columns}, (_,i) => String(i + 1)));
    assert.ok(await page.getByRole('heading', {name:'页面留白与 ' + columns + ' 列栅格'}).isVisible());
    assert.ok(await page.getByText('内容区 ' + columns + ' 等分', {exact:true}).isVisible());
    const tokens = page.locator('main details:last-child').filter({hasText:'三端间距与布局 CSS Tokens'});
    const summary = tokens.locator('summary');
    assert.equal(await tokens.evaluate(el => el.open), false);
    await summary.click();
    assert.equal(await tokens.locator('tbody tr:visible').count(), 9);
    assert.equal(await tokens.getByRole('button').count(), 9);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    await summary.press('Enter');
    assert.equal(await tokens.evaluate(el => el.open), false);
    await grid.scrollIntoViewIfNeeded();
    if (phase !== 'return') await capture('layout-' + phase);
    await verifyTouchTarget(page.getByRole('button', { name: '1920 Max' }));
    return {simulated, gaps, columns};
  });

  await visit('mol-button', '#button-preview button', async (phone, phase) => {
    const button = '#button-preview button';
    const dimensions = await box(button);
    const typography = await style(button, 'fontSize', 'lineHeight', 'paddingLeft', 'paddingRight');
    const hero = phone ? [120, 38] : [140, 44];
    assert.equal(dimensions[1], hero[1]);
    assert.deepEqual(typography, phone ? ['14px','18px','12px','12px'] : [width === 1440 ? '14px' : '16px','20px','20px','20px']);
    for (const target of ['#button-preview', '.button-states']) {
      const [w] = await box(target);
      assert.ok(phone ? w === 390 : w > 390, target);
    }
    const values = await style(button, 'width', 'height', 'borderRadius', 'fontSize', 'lineHeight');
    assert.deepEqual(await page.locator('#button-preview + dl dd').allTextContents(),
      values.map(value => Math.round(parseFloat(value)) + 'px'));
    const states = await page.locator('[data-button-state]').evaluateAll(nodes => nodes.map(el => {
      const css = getComputedStyle(el);
      return [el.offsetWidth, el.offsetHeight, css.fontSize, css.lineHeight];
    }));
    assert.deepEqual(states, Array(30).fill([...hero, ...typography.slice(0, 2)]));
    assert.ok((await page.locator('.button-states p').innerText()).includes(hero.join('px × ') + 'px'));
    const purchases = {};
    if (screenshots && phase !== 'return') {
      await capture('button-' + phase);
      await page.locator('.button-states').screenshot({ path: screenshots + '/button-states-' + phase + '.png', animations:'disabled' });
    }
    for (const role of ['pdp','sticky']) {
      for (const variant of ['primary','outline']) {
        const target = '.mv3-cta-' + role + '[data-v3-tone=' + variant + ']';
        const live = page.locator(target);
        await live.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
        await page.mouse.move(0,0);
        const normal = await style(target,'backgroundColor','color','borderColor');
        assert.deepEqual(normal.slice(0,2),variant === 'primary' ? [black,white] : [white,black]);
        if (variant === 'outline') assert.equal(normal[2],black);
        const bounds = await live.boundingBox();
        assert.equal(bounds.height, role === 'pdp' && !phone ? 56 : 48);
        await live.hover();
        const hover = await style(target,'backgroundColor','color','borderColor');
        assert.deepEqual(hover.slice(0,2),variant === 'primary' ? [blue,black] : [black,white]);
        if (variant === 'outline') assert.equal(hover[2],black);
        assert.deepEqual(await style('[data-variant=' + variant + '] [data-button-state=hover]','backgroundColor','color','borderColor'),hover);
        await page.mouse.down();
        assert.deepEqual(await live.boundingBox(),bounds);
        await page.mouse.up();
        purchases[role+'-'+variant] = {normal,hover,height:bounds.height};
      }
    }
    await verifyTouchTarget(page.getByRole('switch', { name: '加载' }));
    const heroSample = page.locator('.mv3-cta-hero:not([inert])').first();
    await heroSample.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    assert.ok(await heroSample.evaluate(el => {
      const rect=el.getBoundingClientRect();
      return [-21,21].every(dy=>document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2+dy)?.closest('button') === el);
    }));
    await page.evaluate(() => scrollTo({top:0, behavior:'instant'}));
    return { dimensions, typography, hero: states[0], count: states.length, purchases };
  });

  await visit('mol-carousel-controls', '.mv3-pager', async (phone, phase) => {
    const pager = page.locator('.mv3-pager').first();
    const arrows = await pager.locator('.mv3-arrow').count();
    assert.equal(arrows, phone ? 0 : 2);
    const size = await box('.mv3-pager');
    assert.equal(size[1], phone ? 56 : 44);
    const groups = [];
    for (const hero of [false,true]) {
      const group = hero ? page.locator('.mv3-pager-hero') : pager;
      await group.scrollIntoViewIfNeeded();
      await verifyDotTargets(group);
      const marks = await group.locator('.mv3-page-mark').evaluateAll(nodes => nodes.map((el,i) => {
        const r = el.getBoundingClientRect();
        return [r.width, r.height, getComputedStyle(el).backgroundColor, i ? r.left - nodes[i-1].getBoundingClientRect().right : 0];
      }));
      assert.deepEqual(marks, hero ? [[32,8,white,0],[8,8,white,8]] : [[18,6,blue,0],[6,6,black,6],[6,6,black,6]]);
      const visualWidth = await group.locator('.mv3-marks').evaluate(el=>el.offsetWidth);
      assert.equal(visualWidth, hero ? 48 : 42);
      groups.push({marks,visualWidth,hitHeight:44});
    }
    const opacity = await pager.locator('.mv3-arrow').evaluateAll(nodes => nodes.map(el => [
      el.offsetWidth,el.offsetHeight,getComputedStyle(el).opacity,getComputedStyle(el.firstElementChild).opacity,
    ]));
    if (!phone) {
      assert.deepEqual(opacity,Array(2).fill([40,40,'1','1']));
      const previous = pager.locator('.mv3-arrow').first();
      const next = pager.locator('.mv3-arrow').last();
      await previous.click();
      assert.equal(await pager.locator('.mv3-page').last().getAttribute('aria-pressed'),'true');
      await next.click();
      const loop = page.getByRole('switch',{name:/循环翻页/});
      await loop.click();
      assert.ok(await previous.isDisabled());
      assert.equal(await previous.evaluate(el=>getComputedStyle(el).opacity), '0.4');
      assert.ok(await next.isEnabled());
      await loop.click();
      await page.mouse.move(0,0);
    }
    if (phase !== 'return') await capture('carousel-' + phase);
    return { size, groups, arrows, opacity };
  });

  await visit('mol-radio', '.mv3-bundle-tier', async (phone, phase) => {
    const tiers = await box('.mv3-bundle-tiers');
    const marker = await box('.mv3-bundle-tier input:checked');
    const [gap] = await style('.mv3-bundle-tiers', 'gap');
    const [background] = await style('.mv3-bundle-tier:has(:checked)', 'backgroundColor');
    assert.equal(tiers[0], phone ? 326 : 528);
    assert.deepEqual(marker, phone ? [16,16] : [20,20]);
    assert.deepEqual(await style('.mv3-bundle-tier input:checked', 'borderRadius'), [phone ? '2px' : '0px']);
    assert.equal(gap, phone ? '4px' : '8px');
    assert.equal(background, phone ? 'rgb(16, 24, 32)' : white);
    const options = page.locator('.mv3-bundle-option');
    const row = await box('.mv3-bundle-option');
    const positions = () => options.locator('span, strong').evaluateAll(els=>els.map(el=>[el.offsetLeft,el.offsetTop,el.offsetWidth,el.offsetHeight]));
    const before = await positions();
    await options.nth(1).click({position:{x:row[0]-8,y:row[1]-8}});
    assert.ok(await options.nth(1).locator('input').isChecked());
    assert.deepEqual(await positions(),before,'selection does not move text or amounts');
    const [selected,radius] = await style('.mv3-bundle-option:has(:checked)','backgroundColor','borderRadius');
    const rowGap = await options.evaluateAll(rows=>rows[1].getBoundingClientRect().top-rows[0].getBoundingClientRect().bottom);
    assert.equal(selected,'rgb(245, 251, 255)');
    if (phone) assert.deepEqual([row,rowGap,radius],[[358,76],8,'6px']);
    else assert.ok(row[0]>358 && row[1]>=44);
    await page.mouse.move(0,0);
    if (phase !== 'return') await capture('radio-' + phase);
    await options.first().click();
    return { tiers, marker, gap, background, row, rowGap, selected, radius };
  });

  await visit('mol-price-label', '.mv3-bundle-price', async (phone, phase) => {
    const size = await box('.mv3-bundle-price');
    const fonts = await page.locator('[data-price=bundle] > *').evaluateAll(nodes => nodes.map(el => getComputedStyle(el).fontSize));
    const [gap] = await style('.mv3-bundle-price', 'gap');
    assert.deepEqual(fonts, phone ? ['24px','20px','12px'] : width === 1440 ? ['21px','18px','14px'] : ['28px','24px','16px']);
    assert.equal(size[1], phone ? 44 : 60);
    assert.equal(gap, phone ? '8px' : '12px');
    const prices = await page.locator('[data-price] strong').evaluateAll(nodes=>nodes.map(el=>[
      el.parentElement.dataset.price, getComputedStyle(el).fontSize, getComputedStyle(el).fontVariantNumeric,el.textContent,
    ]));
    assert.deepEqual(prices,[
      ['bundle',fonts[0],'tabular-nums','$399.00'],['pdp',phone ? '24px':'28px','tabular-nums','$399.99'],
      ['sticky',phone ? '20px':'22px','tabular-nums','$399.99'],
    ]);
    if (phase !== 'return') await capture('price-' + phase);
    return { size, fonts, gap, prices };
  });

  await visit('mol-dialog', 'main h1', async (phone, phase) => {
    const panels = {};
    for (const [kind,name] of [['accessory','查看配件'],['bundle','选择套餐']]) {
      const trigger = page.getByRole('button',{name,exact:true});
      await trigger.click();
      const panel = page.locator('.mv3-dialog-' + kind);
      const bounds = await panel.boundingBox();
      const [radius] = await style('.mv3-dialog', 'borderRadius');
      const sheet = phone && kind === 'bundle';
      assert.equal(bounds.width, kind === 'bundle' ? (phone ? 390 : 440) : (phone ? 358 : 560));
      assert.equal(bounds.x + bounds.width / 2,width/2);
      assert.equal(sheet ? bounds.y + bounds.height : bounds.y + bounds.height/2, sheet ? height : height/2);
      assert.equal(radius, sheet ? '16px 16px 0px 0px' : '16px');
      assert.deepEqual(await box('.mv3-dialog-close'),[44,44]);
      if (sheet) {
        assert.equal(bounds.height,332);
        assert.equal(await panel.evaluate(el=>el.scrollHeight),332);
        assert.deepEqual(await box('.mv3-bundle-option'),[358,76]);
      }
      if (phase !== 'return') await capture('dialog-' + kind + '-' + phase);
      await panel.locator('.mv3-dialog-close').click();
      await panel.waitFor({state:'hidden'});
      assert.ok(await trigger.evaluate(el=>el.matches(':focus')));
      await trigger.click();
      await page.keyboard.press('Escape');
      assert.ok(await trigger.evaluate(el=>el.matches(':focus')));
      panels[kind] = {bounds, radius, focusReturned:true};
    }
    return panels;
  });

  await visit('mol-link', '.mv3-link-hero', async (phone, phase) => {
    const links = await page.locator('.mv3-link-hero').evaluateAll(nodes=>nodes.map(el=>{
      const css = getComputedStyle(el);
      return [el.offsetWidth,el.offsetHeight,css.boxShadow,css.borderWidth];
    }));
    assert.notEqual(links[0][0],links[1][0]);
    for (const [,h,stroke,border] of links) {
      assert.equal(h,phone ? 38 : 46);
      assert.match(stroke,/inset/);
      assert.equal(border,'0px');
    }
    const gap = await page.locator('.mv3-link-hero').evaluateAll(([a,b])=>b.getBoundingClientRect().left-a.getBoundingClientRect().right);
    assert.equal(gap,phone ? 8 : 16);
    const link = page.getByRole('link',{name:'View specifications'});
    await verifyTouchTarget(page.getByRole('link', { name: '前往 MERACH 官网' }));
    await verifyTouchTarget(link);
    const inline = page.getByRole('link', { name: '完整参数表', exact: true });
    assert.equal(await inline.evaluate(el => el.offsetHeight), 21, 'inline links retain the prose line height');
    const appearance = () => link.evaluate(el=>{
      const css = getComputedStyle(el);
      return [css.color,css.opacity,css.textDecorationLine,getComputedStyle(el.closest('section')).backgroundColor];
    });
    await page.mouse.move(0,0);
    const normal = await appearance();
    assert.deepEqual(normal.slice(0,3),['rgb(0, 119, 168)','1','none']);
    await link.hover();
    const hover = await appearance();
    assert.deepEqual(hover.slice(0,3),['rgb(0, 107, 153)','1','underline']);
    const ratios = [normal,hover].map(([color,,,bg])=>Number(contrast(color,bg).toFixed(2)));
    assert.ok(ratios.every(ratio=>ratio>=4.5));
    if (phase !== 'return') await capture('link-' + phase);
    await page.mouse.move(0,0);
    return {links,gap,normal,hover,ratios};
  });

  // These depend on JS, fluid viewport units and component CSS together.
  for (const [id, selector, property, mobile, desktop] of [
    ['org-bundle-picker', '.mv3-bundle-list', 'open', false, true],
    ['org-media-banner', '.mv3-banner', 'height', '618px', '360px'],
    ['org-review-card', '.mv3-review', 'height', '507px', width === 1440 ? '365px' : '463px'],
    ['org-card-rail', '.mv3-rail .mv3-page', 'count', 3, 0],
    ['org-store-header', '.mv3-store-menu', 'count', 1, 0],
    ['org-store-footer', '.mv3-footer-main form', 'height', '53px', '60px'],
    ['org-image-hotspots', '.mv3-hotspot-pin span', 'width', '24px', '46px'],
    ['org-award-strip', '.mv3-awards li > span', 'width', '60px', width === 1440 ? '72px' : '96px'],
    ['org-feature-card', '.mv3-feature-category .mv3-feature-media', 'height', '100px', '156px'],
    ['mol-search', 'main kbd', 'display', 'none', 'flex'],
    ['org-transfer', '[aria-label="移动选项"]', 'flexDirection', 'row', 'column'],
  ]) {
    await visit(id, id.startsWith('org-') && id !== 'org-transfer' ? '[data-component]' : 'main h1', async phone => {
      const value = property === 'count' ? await page.locator(selector).count()
        : property === 'open' ? await page.locator(selector).evaluate(el => el.open)
        : (await style(selector, property))[0];
      assert.equal(value, phone ? mobile : desktop, id + ' ' + property);
      return { [property]: value };
    });
  }
  console.log(width + '×' + height + ': ' + Object.keys(records).length + ' fixed-window PC → MO → PC previews passed');
  return records;
}
