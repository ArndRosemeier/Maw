// Smoke test: plays the whole tutorial through the real page in headless Chromium.
// Usage: node tools/smoke.js      (needs `playwright`; if cdnjs is unreachable, also `npm i three@0.128.0`)
// The game is one closed scope, so the test acts through the DOM, like a player.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mp3': 'audio/mpeg' };
const localThree = ['node_modules/three/build/three.min.js', '../node_modules/three/build/three.min.js']
  .map(p => path.join(ROOT, p)).find(p => fs.existsSync(p));

(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1366, height: 1024 } });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/GPU stall/.test(m.text())) errors.push(m.text()); });
  await page.route('http://maw.test/**', r => {
    const f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname));
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  if (localThree) await page.route('**/three.min.js', r => r.fulfill({ status: 200, body: fs.readFileSync(localThree), contentType: 'text/javascript' }));
  await page.goto('http://maw.test/index.html');
  await page.waitForTimeout(2500);
  await page.keyboard.press('Enter');                    // "Tap to begin"
  await page.waitForTimeout(1200);
  await page.click('[data-act=tutorial]');
  await page.waitForTimeout(3000);
  let last = '', steps = 0, finished = false;
  const SHOTS = process.env.SHOTS;   // set SHOTS=<folder> to save three screenshots after every action
  for (let k = 0; k < 90; k++) {
    const st = await page.evaluate(() => {
      const c = document.getElementById('coach'); if (c.hidden) return null;
      const r = document.querySelector('.ring.tut'), rr = r && !r.hidden ? r.getBoundingClientRect() : null;
      return { text: c.querySelector('p').textContent, next: !!c.querySelector('[data-act=tnext]'),
        ring: rr ? [rr.x + rr.width / 2, rr.y + rr.height / 2] : null, hl: [...document.querySelectorAll('.hl')].map(e => e.id || e.className) };
    });
    if (!st) { finished = true; break; }
    if (st.text !== last) { steps++; last = st.text; console.log(String(steps).padStart(2), st.text.slice(0, 100)); }
    if (st.next) await page.click('[data-act=tnext]');
    else if (st.ring) await page.mouse.click(st.ring[0], st.ring[1]);
    else if (st.hl.some(h => /scrub/.test(h))) await page.evaluate(() => { const i = document.getElementById('preview'); i.value = 5; i.dispatchEvent(new Event('input', { bubbles: true })); });
    else if (st.hl.length) await page.evaluate(() => document.querySelector('.hl').click());
    else { console.log('stuck: the coach points at nothing'); break; }
    if (SHOTS) for (const [ms, tag] of [[280, 'a'], [650, 'b'], [900, 'c']]) { await page.waitForTimeout(ms); await page.screenshot({ path: path.join(SHOTS, String(k).padStart(2, '0') + tag + '.png'), timeout: 20000 }).catch(() => {}); }
    else await page.waitForTimeout(st.hl.includes('end') || st.ring ? 1500 : 450);
  }
  const state = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('maw-game-v1')); return { turn: s.t, yours: s.habs.filter(h => h.owner === 0).length, rival: s.habs.filter(h => h.owner === 1).length }; });
  console.log(JSON.stringify(state), errors.length ? errors.slice(0, 5) : 'no page errors');
  await browser.close();
  const ok = finished && !errors.length && state.yours >= 3;
  console.log(ok ? 'PASS' : 'FAIL');
  process.exit(ok ? 0 : 1);
})();
