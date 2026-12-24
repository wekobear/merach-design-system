import assert from 'node:assert/strict';

export function contrast(first, second) {
  const luminance = color => color.match(/\d+/g).map(value => Number(value) / 255)
    .map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)
    .reduce((sum, x, i) => sum + x * [.2126, .7152, .0722][i], .05);
  const a = luminance(first), b = luminance(second);
  return Math.max(a, b) / Math.min(a, b);
}

// Verify both sides of every midpoint and the two outward 44px targets.
export async function verifyDotTargets(group) {
  const hits = await group.locator('.mv3-page').evaluateAll(buttons => buttons.map((button, i) => {
    const { left, right, top, bottom } = button.getBoundingClientRect();
    const halfGap = parseFloat(getComputedStyle(button.parentElement).columnGap) / 2;
    const start = i === 0 ? right + halfGap - 44 : left - halfGap;
    const end = i === buttons.length - 1 ? left - halfGap + 44 : right + halfGap;
    return bottom - top === 44 && [start + 1, end - 1].every(x => [top + 1, bottom - 1].every(y =>
      document.elementFromPoint(x, y)?.closest('button') === button));
  }));
  assert.ok(hits.length >= 2 && hits.every(Boolean), '44px hit height, midpoint split and outward edges: ' + hits);
}

async function testPropsDisclosure(root) {
  const summary = root.locator('summary').filter({hasText:'Props API'});
  const region = root.getByRole('region', {name:'组件属性'});
  assert.equal(await region.count(), 0, 'Props API starts collapsed');
  await summary.click();
  await region.waitFor();
  const count = await region.locator('tbody tr').count();
  assert.ok(count > 0 && (await summary.innerText()).includes(count + ' 项'));
  await summary.press('Enter');
  await region.waitFor({state:'hidden'});
}

async function testUsageExamples(page) {
  const blocks = page.locator('main details').filter({hasText:'用法示例 · TSX'});
  const states = () => blocks.evaluateAll(items => items.map(item => item.open));
  assert.deepEqual(await states(), [false, false]);
  assert.equal(await blocks.getByRole('button', {name:'复制'}).count(), 0);
  // Keep the automated suite from replacing the user's clipboard.
  await page.evaluate(() => {
    navigator.clipboard.writeText = async text => { window.copiedCode = text; };
  });
  await blocks.first().locator('summary').click();
  assert.deepEqual(await states(), [true, false]);
  await blocks.last().locator('summary').press('Enter');
  for (const block of await blocks.all()) {
    const code = block.locator('pre code');
    await code.waitFor();
    await block.getByRole('button', {name:'复制'}).click();
    await block.getByText('已复制', {exact:true}).waitFor();
    assert.equal(await page.evaluate(() => window.copiedCode), await code.textContent());
    assert.deepEqual(await states(), [true, true]);
  }
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), page.viewportSize().width);
  await blocks.first().locator('summary').press('Space');
  assert.deepEqual(await states(), [false, true]);
  await blocks.last().locator('summary').click();
  assert.deepEqual(await states(), [false, false]);
}

async function testButtonStates(page, sample) {
  const appearance = button => button.evaluate(el => {
    const style = getComputedStyle(el);
    return [style.backgroundColor, style.color, style.borderColor, style.opacity, style.scale,
      style.outline, style.outlineOffset, style.boxShadow];
  });
  for (const variant of ['primary', 'outline', 'brand', 'white', 'outline-white']) {
    const column = page.locator(`[data-variant="${variant}"]`);
    const state = name => column.locator(`[data-button-state="${name}"]`);
    const compare = async name => assert.deepEqual(await appearance(state(name)), await appearance(sample), variant + ' ' + name);
    await page.getByRole('group',{name:'颜色',exact:true}).getByRole('button',{name:variant,exact:true}).click();
    await compare('default');
    await sample.hover();
    await compare('hover');
    await page.mouse.down();
    await compare('active');
    await page.mouse.up();
    await page.mouse.move(0,0);
    await page.keyboard.press('Tab');
    await sample.focus();
    assert.ok(await sample.evaluate(el => el.matches(':focus-visible')));
    await compare('focus-visible');
    assert.ok(await state('disabled').isDisabled());
    assert.ok(await state('loading').isDisabled());
    assert.equal(await state('loading').getAttribute('aria-busy'), 'true');
    assert.equal(await state('loading').locator('svg').count(), 1);
  }
}

// Exercise the components as consumers see them from the catalog, outside the home page.
export async function testComponents({ open, capture, css, measure }) {
  async function noPagePreview(page) {
    assert.equal(await page.locator('iframe, .mv3-doc-preview, .mv3-doc-toolbar, .mv3-demo, #v3-component').count(), 0, page.url());
    assert.equal(await page.getByText(/首页实景|全屏预览/).count(), 0, page.url());
  }
  const dimensions = async (button, h, r) => {
    assert.equal(await css(button, 'height'), h + 'px', 'button ' + await button.textContent());
    assert.equal(await css(button, 'borderRadius'), r + 'px', 'radius ' + await button.textContent());
  };
  const choose = (page, text) => page.getByRole('group', {name:'组件尺寸基准'}).getByRole('button', {name:text}).click();
  for (const width of [390, 1920]) {
    const page = await open(width, '?doc=mol-button');
    const sample = page.locator('[data-button-sample] button');
    await sample.waitFor();
    await noPagePreview(page);
    await dimensions(sample, 38, 6);
    await page.locator('dd').getByText('38px', {exact:true}).first().waitFor();
    assert.equal(await css(sample, 'height', '::after'), '44px');
    await page.getByRole('link',{name:'实时预览'}).click();
    await sample.scrollIntoViewIfNeeded();
    const box = await sample.boundingBox();
    const outer = await page.evaluate(([x,y]) => document.elementFromPoint(x,y)?.closest('button')?.textContent,
      [box.x + box.width / 2, box.y - 2]);
    assert.equal(outer, '立即购买');
    if (width === 390) await capture(page, 'button-390');
    await sample.click();
    await page.getByText(/已点击 1 次/).waitFor();
    if (width === 1920) {
      const desktop = page.getByRole('button', {name:'网页',exact:true});
      await desktop.click();
      assert.equal(await desktop.getAttribute('aria-pressed'), 'true');
      await dimensions(sample, 44, 6);
      await page.locator('dd').getByText('44px', {exact:true}).first().waitFor();
      await desktop.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
      await capture(page, 'button-1920');
      await page.getByRole('button', {name:'移动端',exact:true}).click();
      await dimensions(sample, 38, 6);
    }
    const select = text => page.getByRole('group',{name:'使用场景'}).getByRole('button',{name:text,exact:true}).click();
    for (const phone of [true,false]) {
      await choose(page,phone ? '手机 390' : '桌面 1920');
      const cells = page.locator('[data-button-state]');
      assert.equal(await cells.count(), 30);
      assert.ok(await cells.evaluateAll((buttons, [w,h]) => buttons.every(button => {
        const rect = button.getBoundingClientRect(), cell = button.parentElement.getBoundingClientRect();
        // The active state must retain both layout and painted dimensions.
        return button.inert && rect.width === w && rect.height === h && button.offsetWidth === w && button.offsetHeight === h &&
          rect.left >= cell.left + 5 && rect.right <= cell.right - 5 &&
          rect.top >= cell.top + 5 && rect.bottom <= cell.bottom - 5;
      }), phone ? [120,38] : [140,44]), 'Full-size buttons and focus rings fit inside the grid');
      await select('通用');
      await dimensions(sample,phone ? 38 : 44, 6);
      assert.equal(await css(sample,'fontSize'), phone ? '14px' : '16px');
      assert.equal(await css(sample,'lineHeight'), phone ? '18px' : '20px');
      assert.equal(await css(sample,'paddingLeft'), phone ? '12px' : '20px');
      assert.equal(await css(sample,'fontWeight'), '600');
      for (const [label,mobile,desktop,radius] of [
        ['首屏',38,44,6], ['商详正文',48,56,6], ['吸底',48,48,6], ['套餐',38,56,6], ['品牌',38,48,6], ['场景',48,47,4], ['App',48,56,4], ['订阅',42,60,8], ['弹窗',46,46,6], ['导航',44,44,0],
      ]) {
        await select(label);
        await dimensions(sample, phone ? mobile : desktop, radius);
        await page.waitForFunction(() => {
          const style = getComputedStyle(document.querySelector('[data-button-sample] button'));
          const values = [style.width, style.height, style.borderRadius, style.fontSize, style.lineHeight];
          return values.every((value, i) => document.querySelectorAll('dl dd')[i]?.textContent === Math.round(parseFloat(value)) + 'px');
        });
        if (label === '首屏') {
          assert.equal(await css(sample, 'width'),phone ? '120px' : '140px');
          assert.equal(await css(sample, 'backgroundColor'),'rgb(0, 0, 0)');
          assert.equal(await css(sample, 'color'),'rgb(255, 255, 255)');
          if (width === 1920) {
            await sample.hover();
            assert.equal(await css(sample,'backgroundColor'),'rgb(20, 195, 255)');
            assert.equal(await css(sample,'opacity'),'1');
            await page.mouse.down();
            assert.equal(await css(sample,'backgroundColor'),'rgb(16, 24, 32)');
            await page.mouse.up();
            await page.mouse.move(0,0);
          }
        }
        if (label === '套餐') {
          await page.getByRole('group', {name:'颜色', exact:true}).getByRole('button',{name:'white',exact:true}).click();
          await dimensions(sample,phone ? 40 : 56,6);
          if (width === 1920) {
            await sample.hover();
            assert.equal(await css(sample,'backgroundColor'),'rgb(227, 233, 237)');
            assert.equal(await css(sample,'opacity'),'1');
          }
        }
        if (label === '首屏' && width === 390 && phone) {
          await page.evaluate(() => window.scrollTo(0,0));
          await page.locator('dd').getByText('14px',{exact:true}).last().waitFor();
          await capture(page, 'button-hero-390');
        }
        if (label === '首屏' && width === 1920 && !phone) {
          await page.evaluate(() => window.scrollTo(0,0));
          await capture(page, 'button-hero-1920');
          await testButtonStates(page, sample);
        }
      }
    }
    await choose(page, '手机 390');
    await select('通用');
    for (const [size,h,r] of [['sm',32,4],['lg',48,4],['md',38,6]]) {
      await page.getByRole('group',{name:'尺寸',exact:true}).getByRole('button',{name:size,exact:true}).click();
      await dimensions(sample,h,r);
    }
    for (const [label, r] of [['4px',4],['胶囊',200],['默认',6]]) {
      await page.getByRole('group',{name:'圆角',exact:true}).getByRole('button',{name:label,exact:true}).click();
      await dimensions(sample,38,r);
    }
    const lock = page.getByRole('switch',{name:'禁用',exact:true}).first();
    await lock.click();
    assert.ok(await sample.isDisabled());
    await lock.click();
    await testPropsDisclosure(page);
    if (width === 390) {
      await page.setViewportSize({width:320,height:844});
      await choose(page,'桌面 1920');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    }
    await page.close();
  }
  console.log('Button: mobile hit area, platform switch, ten presets, rounded metrics, 30 states and Props API passed');
  for (const [id, selector] of [
    ['atom-typography','[data-spec=h1]'], ['atom-layout','[aria-label="模拟视口宽度"]'],
    ['atom-radius','.mv3-cta-hero'], ['mol-input-field','.mv3-input-subscribe'], ['mol-link','a.mv3-cta-app'],
    ['mol-subscribe-form','.mv3-subscribe form'], ['mol-tabs','.mv3-segments'],
    ['mol-radio','.mv3-bundle-tier'], ['mol-carousel-controls','.mv3-pager'],
    ['mol-price-label','.mv3-bundle-price'], ['mol-tag','.mv3-tag-savings'],
    ['atom-colors','main h2'], ['atom-effects','.mv3-arrow'],
  ]) {
    const page = await open(1536, '?doc=' + id);
    const el = page.locator(selector).first();
    await el.waitFor();
    await noPagePreview(page);
    await page.evaluate(() => document.fonts.ready);
    for (const phone of [true,false]) {
      if (!phone && id !== 'atom-colors') await choose(page,'桌面 1920');
      const expect = (mo,pc) => phone ? mo : pc;
      if (id === 'atom-typography') {
        assert.equal(await css(el,'fontSize'),expect('32px','56px'));
        assert.equal(await css(el,'lineHeight'),expect('36px','68px'));
        assert.equal(await css(page.locator('[data-spec=h2]'),'lineHeight'),expect('32px','58px'));
      }
      if (id === 'atom-layout') await page.getByText(expect('358px','1440px'), {exact:true}).first().waitFor();
      if (id === 'atom-radius') await dimensions(el,expect(38,44),6);
      if (id === 'mol-link') {
        assert.deepEqual(await measure(el),expect([228,48],[258,56]));
        assert.equal(await css(el,'borderRadius'),'4px');
        assert.equal(await el.getAttribute('href'),'#merach-link-downloads');
      }
      if (id === 'mol-tabs') {
        const tracks = await page.locator('.mv3-segments').all();
        assert.deepEqual(await Promise.all(tracks.map(measure)),expect([[225,49],[315,49],[234,49]],[[246,60],[342,60],[246,60]]));
        await page.locator('.mv3-nav-doc-row').first().getByText(expect('225 × 49 px','246 × 60 px'), {exact:true}).waitFor();
        await tracks[0].locator('button').last().click();
        assert.equal(await tracks[0].locator('button').last().getAttribute('aria-pressed'),'true');
      }
      if (id === 'mol-carousel-controls') {
        assert.equal(await el.locator('.mv3-arrow').count(), expect(0,2));
        const pages = el.locator('.mv3-page');
        const hero = page.locator('.mv3-pager-hero').first();
        const activeMark = '.mv3-page[aria-pressed=true] .mv3-page-mark';
        assert.equal(await css(el.locator('.mv3-marks'),'gap'),'6px');
        assert.deepEqual(await measure(el.locator(activeMark)),[18,6]);
        assert.deepEqual(await measure(el.locator('[aria-pressed=false] .mv3-page-mark').first()),[6,6]);
        assert.deepEqual(await measure(hero.locator(activeMark)),[32,8]);
        assert.deepEqual(await measure(hero.locator('[aria-pressed=false] .mv3-page-mark').first()),[8,8]);
        assert.equal(await css(hero.locator('.mv3-marks'),'gap'),'8px');
        for (const group of [el,hero]) {
          await group.scrollIntoViewIfNeeded();
          await verifyDotTargets(group);
        }
        await el.locator('.mv3-page').first().press('End');
        assert.equal(await el.locator('.mv3-page').last().getAttribute('aria-pressed'),'true');
        assert.equal(await css(pages.last().locator('.mv3-page-mark'),'outlineColor'),'rgb(0, 119, 168)');
        await pages.last().press('Home');
        if (!phone) await dimensions(el.locator('.mv3-arrow').last(),40,0);
      }
      if (id === 'mol-radio') {
        assert.equal(await css(el, 'borderRadius'),'4px');
        assert.equal(await css(page.locator('.mv3-bundle-tiers'),'gap'),expect('4px','8px'));
        await el.click();
        assert.ok(await el.locator('input').isChecked());
        assert.deepEqual(await measure(el.locator('input')), expect([16,16],[20,20]));
        const options = page.locator('.mv3-bundle-option');
        const first = options.first().locator('input');
        assert.deepEqual(await measure(first),[20,20]);
        assert.ok((await measure(options.first()))[1] >= 44);
        await first.press('ArrowDown');
        assert.ok(await options.nth(1).locator('input').isChecked());
        assert.equal(await css(options.nth(1),'outlineWidth'),'2px');
        assert.equal(await css(options.nth(1).locator('input'),'backgroundColor'),'rgb(0, 190, 250)');
        await options.first().hover();
        assert.equal(await css(options.first(),'color'),'rgb(0, 107, 153)');
        await page.emulateMedia({ forcedColors:'active' });
        assert.notEqual(await css(first,'appearance'),'none');
        await page.emulateMedia({ forcedColors:'none' });
      }
      if (id === 'mol-input-field' || id === 'mol-subscribe-form') {
        const email = page.locator('.mv3-input-subscribe').first();
        assert.deepEqual(await measure(email),expect([245,53],[279,60]));
        assert.equal(await css(email,'borderRadius'),'8px');
        if (id === 'mol-subscribe-form') {
          await dimensions(el.locator('button'),expect(42,60),8);
          await email.fill('someone@example.org');
          await email.press('Enter');
          await page.getByText(/邮箱格式校验通过/).waitFor();
        }
      }
      if (id === 'mol-price-label') {
        assert.equal(await css(el.locator('strong'),'fontSize'),expect('24px','28px'));
        assert.equal(await el.getAttribute('aria-live'),'polite');
        const tag = el.locator('.mv3-tag-savings');
        for (const target of [el.locator('strong'),el.locator('s'),tag]) {
          assert.equal(await css(target,'fontVariantNumeric'),'tabular-nums');
        }
        const promo = await css(tag,'color');
        const original = await css(el.locator('s'),'color');
        assert.equal(promo,'rgb(185, 56, 18)');
        assert.equal(original,'rgb(95, 100, 106)');
        assert.equal(contrast(promo,await css(tag,'backgroundColor')).toFixed(2),'5.35');
        assert.equal(contrast(original,await css(page.locator('.v3-commerce-tray').first(),'backgroundColor')).toFixed(2),'5.97');
        const toggle = page.getByRole('switch',{name:'促销现价'});
        await toggle.click();
        assert.equal(await css(el.locator('strong'),'color'),promo);
        await toggle.click();
      }
      if (['mol-price-label','mol-carousel-controls','mol-radio'].includes(id)) {
        await page.setViewportSize({width:expect(390,1920),height:expect(844,1080)});
        if (phone) {
          const target = id === 'mol-radio' ? page.locator('.mv3-bundle-options') : el;
          await target.evaluate(e => e.scrollIntoView({block:'center'}));
        } else await page.evaluate(() => window.scrollTo(0,0));
        await capture(page,id + '-' + expect(390,1920));
        await page.setViewportSize({width:1536,height:1080});
        await page.evaluate(() => window.scrollTo(0,0));
      }
      if (id === 'mol-tag') {
        assert.deepEqual(await measure(el),expect([71,22],[97,27]));
        await page.locator('.v3-commerce-sample').first().getByText(expect('71 × 22 px','97 × 27 px')).waitFor();
        assert.equal(await css(el,'borderRadius'),'6px');
        assert.equal(await css(page.locator('.mv3-tag-discount').first(),'borderRadius'),'4px');
      }
      if (id === 'atom-effects') await dimensions(el,40,0);
      if (phone && ['mol-tabs','atom-radius','mol-radio','mol-input-field'].includes(id)) await capture(page,id);
    }
    await page.setViewportSize({width:390,height:844});
    if (id !== 'atom-colors') await choose(page, '手机 390');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390,id);
    if (id === 'mol-tabs') assert.deepEqual(await measure(page.locator('.mv3-segments-scene')), [315,49]);
    if (id === 'mol-input-field') await testUsageExamples(page);
    if (id === 'mol-radio') {
      assert.deepEqual(await measure(page.locator('.mv3-bundle-tiers')), [326,124]);
      assert.deepEqual(await measure(page.locator('.mv3-bundle-option').first()),[358,76]);
    }
    if (id === 'mol-subscribe-form') {
      assert.deepEqual(await measure(el), [340,53]);
      assert.deepEqual(await measure(el.locator('input')), [245,53]);
      await page.evaluate(()=>window.scrollTo(0,0));
      await capture(page, 'mol-subscribe-form-390');
    }
    await page.close();
    console.log(id + ' passed');
  }

  for (const width of [390, 1920]) {
    const phone = width === 390;
    const page = await open(width, '?doc=mol-dialog');
    if (!phone) await choose(page,'桌面 1920');
    const trigger = page.getByRole('button',{name:'确认套餐',exact:true});
    const sheet = page.locator('.mv3-dialog-sheet .mv3-dialog');
    const close = sheet.locator('.mv3-dialog-close');
    const confirm = sheet.getByRole('button',{name:'确认选择'});
    await trigger.click();
    assert.deepEqual(await measure(close),[44,44]);
    assert.ok(await close.evaluate(e=>e.matches(':focus')));
    assert.equal(await css(sheet,'borderRadius'),phone ? '16px 16px 0px 0px' : '16px');
    assert.equal(await css(sheet,'width'),phone ? '390px' : '440px');
    assert.equal(await css(sheet,'animationName'),'none');
    assert.equal(await css(sheet.locator('h2'),'fontSize'),phone ? '22px' : '24px');
    assert.equal(await css(sheet.locator('.mv3-dialog-description'),'fontSize'),'16px');
    await dimensions(confirm,phone ? 48 : 46,6);
    const bounds = await sheet.boundingBox();
    assert.equal(phone ? bounds.y + bounds.height : bounds.y + bounds.height/2,phone ? 844 : 540);
    await capture(page,'sheet-' + width);
    await page.keyboard.press('Shift+Tab');
    assert.ok(await confirm.evaluate(e=>e.matches(':focus')));
    await page.keyboard.press('Tab');
    assert.ok(await close.evaluate(e=>e.matches(':focus')));
    await sheet.locator('.mv3-bundle-option').nth(1).click();
    await page.keyboard.press('Escape');
    await sheet.waitFor({state:'hidden'});
    assert.ok(await trigger.evaluate(e=>e.matches(':focus')));
    await trigger.click();
    assert.ok(await sheet.locator('input').first().isChecked());
    await page.mouse.click(8,8);
    await sheet.waitFor({state:'hidden'});
    await trigger.click();
    await sheet.locator('.mv3-bundle-option').nth(1).click();
    await confirm.click();
    await page.getByText('已选 NovaRow 950',{exact:true}).waitFor();
    await trigger.click();
    await close.click();
    assert.ok(await trigger.evaluate(e=>e.matches(':focus')));
    if (phone) {
      await page.emulateMedia({reducedMotion:'no-preference'});
      await trigger.click();
      assert.equal(await css(sheet,'animationName'),'mv3-show-sheet');
      await page.keyboard.press('Escape');
      await sheet.waitFor({state:'hidden'});
      await page.emulateMedia({reducedMotion:'reduce'});
    }
    await page.getByText('打开商城弹窗',{exact:true}).click();
    const panel = page.locator('.mv3-dialog');
    await dimensions(panel.locator('.mv3-cta-dialog'),46,6);
    assert.equal(await css(panel,'borderRadius'),'16px');
    await capture(page,'dialog-' + width);
    await panel.locator('.mv3-dialog-close').click();
    assert.equal(await page.locator('dialog[open]').count(),0);
    const base = page.url().split('?')[0];
    for (const [id, selector] of [
      ['mol-input-number', '.mv3-quantity'], ['mol-search', '.mv3-search-input'],
      ['mol-avatar', '.mv3-review-avatar'], ['mol-rate', '.mv3-review-stars'],
      ['mol-badge', '.mv3-badge-bag'], ['mol-alert', 'main h1'], ['mol-notification', 'main h1'],
      ['atom-icon','.mv3-store-tool'], ['atom-material','main img'],
    ]) {
      await page.goto(base + '?doc=' + id, { waitUntil:'domcontentloaded' });
      const el = page.locator(selector).first();
      await el.waitFor();
      if (!phone && id !== 'mol-notification') await choose(page,'桌面 1920');
      await page.evaluate(() => document.fonts.ready);
      await noPagePreview(page);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,id);
      if (id === 'mol-input-number') {
        await el.getByRole('button',{name:'增加'}).click();
        assert.equal(await el.locator('output').textContent(),'2');
        await dimensions(el,46,4);
      }
      if (id === 'mol-search') {
        await dimensions(el,45,4);
        await el.fill('row');
        assert.equal(await el.inputValue(),'row');
      }
      if (id === 'mol-avatar') assert.deepEqual(await measure(el),phone ? [30,30] : [35,35]);
      if (id === 'mol-rate') assert.deepEqual(await measure(el),phone ? [55,9] : [65,11]);
      if (id === 'mol-badge') await dimensions(el,16,20);
      if (id === 'mol-alert') {
        await page.getByText('显示底部提示',{exact:true}).click();
        await page.locator('.mv3-toast').waitFor();
        assert.equal(await css(page.locator('.mv3-toast'),'borderRadius'),'200px');
      }
      if (id === 'atom-icon') {
        await dimensions(el,44,0);
        assert.deepEqual(await measure(el.locator('img')),phone ? [21,21] : [24,24]);
      }
    }
    await page.close();
  }

  for (const [name, selector] of [
    ['bundle-picker','.mv3-bundle-tier'], ['media-banner','.mv3-banner'], ['award-strip','.mv3-awards'],
    ['card-rail','.mv3-rail'], ['feature-card','.mv3-feature'], ['benefit-card','.mv3-benefit'],
    ['review-card','.mv3-review'], ['image-hotspots','.mv3-hotspot-pin'], ['store-header','.mv3-store-header'],
    ['store-footer','.mv3-store-footer'], ['product-card','.mv3-product-strip'],
  ]) {
    const page = await open(1536, '?doc=org-' + name);
    const sample = page.locator('[data-component]');
    await sample.locator(selector).first().waitFor();
    await noPagePreview(page);
    await testPropsDisclosure(sample);
    if (name === 'bundle-picker') {
      await sample.locator(selector).first().click();
      assert.ok((await sample.locator('.mv3-bundle-price').innerText()).includes('299'));
      await sample.getByText('模拟加购').click();
      await sample.getByText(/模拟购物袋共 1 件/).waitFor();
    }
    if (name === 'feature-card') {
      await sample.getByText('场景',{exact:true}).click();
      await sample.locator('.mv3-feature-scene').waitFor();
    }
    if (name === 'media-banner') {
      await sample.locator('.mv3-page').last().click();
      await sample.locator('.mv3-message h2').getByText('Home Strength').waitFor();
    }
    if (name === 'store-footer') {
      await sample.getByText('FAQ',{exact:true}).click();
      await sample.getByText(/已选择 FAQ/).waitFor();
    }
    await page.setViewportSize({width:390,height:844});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390,name);
    if (name === 'bundle-picker') {
      await page.evaluate(()=>window.scrollTo(0,0));
      await capture(page,'bundle-component-390');
    }
    await page.close();
  }
  console.log('Standalone component docs passed without embedded pages');
}
