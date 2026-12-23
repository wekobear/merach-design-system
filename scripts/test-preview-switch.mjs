import assert from 'node:assert/strict';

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
      const local = toolbar.getByRole('button', { name: phone ? '手机 390' : '桌面 1920' });
      const global = page.getByRole('button', { name: phone ? '移动端' : '网页', exact: true });
      await (phase === 'return' ? global : local).click();
      assert.equal(await local.getAttribute('aria-pressed'), 'true', id);
      assert.equal(await global.getAttribute('aria-pressed'), 'true', id);
      assert.deepEqual(await page.evaluate(() => [innerWidth, innerHeight, document.documentElement.scrollWidth,
        document.documentElement.dataset.merachViewport]), [width, height, width, phone ? 'phone' : 'desktop'], id);
      const data = await check(phone, phase);
      if (phase === 'return') assert.deepEqual(data, records[id].pc, id + ' restored desktop');
      else (records[id] ??= {})[phase] = data;
    }
    assert.notDeepEqual(records[id].mo, records[id].pc, id);
  }

  await visit('mol-button', '#button-preview button', async (phone, phase) => {
    const button = '#button-preview button';
    const dimensions = await box(button);
    const typography = await style(button, 'fontSize', 'lineHeight', 'paddingLeft', 'paddingRight');
    const hero = phone ? [120, 38] : [140, 44];
    assert.equal(dimensions[1], hero[1]);
    assert.deepEqual(typography, phone ? ['14px','18px','12px','12px'] : ['16px','20px','20px','20px']);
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
    assert.deepEqual(states, Array(24).fill([...hero, ...typography.slice(0, 2)]));
    assert.ok((await page.locator('.button-states p').innerText()).includes(hero.join('px × ') + 'px'));
    if (screenshots && phase !== 'return') {
      await capture('button-' + phase);
      await page.locator('.button-states').screenshot({ path: screenshots + '/button-states-' + phase + '.png' });
      await page.locator('#button-preview').evaluate(el => el.scrollIntoView({block:'start', behavior:'instant'}));
      await capture('button-live-' + phase);
      await page.evaluate(() => scrollTo({top:0, behavior:'instant'}));
    }
    return { dimensions, typography, hero: states[0], count: states.length };
  });

  await visit('mol-carousel-controls', '.mv3-pager', async (phone, phase) => {
    const pager = page.locator('.mv3-pager').first();
    const arrows = await pager.locator('.mv3-arrow').count();
    const targets = await pager.locator('.mv3-page').evaluateAll(nodes => nodes.map(el => [el.offsetWidth, el.offsetHeight]));
    assert.equal(arrows, phone ? 0 : 2);
    assert.deepEqual(targets, phone ? [[44,44],[44,44],[44,44]] : [[32,44],[8,44],[8,44]]);
    if (phone) {
      assert.ok(await page.locator('.mv3-page').evaluateAll(nodes => nodes.every(el => {
        const rect = el.getBoundingClientRect();
        return [1,43].every(x => [1,43].every(y =>
          document.elementFromPoint(rect.x + x, rect.y + y)?.closest('button') === el));
      })), 'all five mobile touch targets');
    } else assert.deepEqual(await box('.mv3-arrow'), [40,40]);
    const size = await box('.mv3-pager');
    assert.equal(size[1], phone ? 56 : 44);
    if (phase !== 'return') await capture('carousel-' + phase);
    return { size, targets, arrows };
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
    assert.equal(background, phone ? 'rgb(16, 24, 32)' : 'rgb(255, 255, 255)');
    if (phase !== 'return') await capture('radio-' + phase);
    return { tiers, marker, gap, background };
  });

  await visit('mol-price-label', '.mv3-bundle-price', async (phone, phase) => {
    const size = await box('.mv3-bundle-price');
    const fonts = await page.locator('.mv3-bundle-price > *').evaluateAll(nodes => nodes.map(el => getComputedStyle(el).fontSize));
    const [gap] = await style('.mv3-bundle-price', 'gap');
    assert.deepEqual(fonts, phone ? ['24px','20px','12px'] : ['28px','24px','16px']);
    assert.equal(size[1], phone ? 44 : 60);
    assert.equal(gap, phone ? '8px' : '12px');
    if (phase !== 'return') await capture('price-' + phase);
    return { size, fonts, gap };
  });

  await visit('mol-dialog', 'main h1', async (phone, phase) => {
    // Native modal dialogs intentionally make the rest of the document inert.
    await page.getByRole('button', { name: '选择套餐', exact: true }).click();
    const panel = page.locator('.mv3-dialog-sheet .mv3-dialog');
    const bounds = await panel.boundingBox();
    const [radius] = await style('.mv3-dialog', 'borderRadius');
    const [title] = await style('.mv3-dialog-title', 'fontSize');
    assert.equal(bounds.width, phone ? 390 : 440);
    assert.equal(bounds.x + bounds.width / 2, width / 2);
    assert.equal(phone ? bounds.y + bounds.height : bounds.y + bounds.height / 2, phone ? height : height / 2);
    assert.equal(radius, phone ? '16px 16px 0px 0px' : '16px');
    assert.equal(title, phone ? '22px' : '24px');
    if (phase !== 'return') await capture('dialog-' + phase);
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden' });
    return { bounds, radius, title };
  });

  // These depend on JS, fluid viewport units and component CSS together.
  for (const [id, selector, property, mobile, desktop] of [
    ['org-bundle-picker', '.mv3-bundle-list', 'open', false, true],
    ['org-media-banner', '.mv3-banner', 'height', '618px', '360px'],
    ['org-review-card', '.mv3-review', 'height', '507px', '463px'],
    ['org-card-rail', '.mv3-rail .mv3-page', 'count', 3, 0],
    ['org-store-header', '.mv3-store-menu', 'count', 1, 0],
    ['org-store-footer', '.mv3-footer-main form', 'height', '53px', '60px'],
    ['org-image-hotspots', '.mv3-hotspot-pin span', 'width', '24px', '46px'],
    ['org-award-strip', '.mv3-awards li > span', 'width', '60px', '96px'],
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
