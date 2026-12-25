// Khung 3D bản v3: node dung3.js khung <từ> <đến> <mảnh> <số mảnh> [lượt] -> tam/k3/%04d.png (1080×1000)   |   node dung3.js anh <t,t,..> <rộng> <cao> <tiền tố> [lượt]
const { mo, chup, P } = require('./dung.js'), fs = require('fs');
(async () => { const [k, ...a] = process.argv.slice(2), [b, p] = await mo();
  await p.evaluate(() => VE.khung(CANH.cA, 3.9, 64, 64, 1, 1 / 120)); // dựng lớp nét của cảnh 2–22
  await p.addScriptTag({ path: P('canh3.js') });
  if (k === 'anh') for (const t of a[0].split(',')) { const t0 = Date.now(); fs.writeFileSync(P(a[3] + '_' + t + '.png'), await chup(p, 'cB', +t, +a[1], +a[2], +(a[4] || 3), true, 1 / 120)); console.log(t, Date.now() - t0, 'ms'); }
  else { fs.mkdirSync(P('tam/k3'), { recursive: true }); const [tu, den, i, m, n = 5] = a.map(Number); for (let f = tu; f < den; f++) { if ((f - tu) % m !== i) continue; const o = P('tam/k3/' + String(f).padStart(4, '0') + '.png'); if (fs.existsSync(o)) continue; fs.writeFileSync(o + '.t', await chup(p, 'cB', f / 30, 1080, 1000, n, true, 1 / 120)); fs.renameSync(o + '.t', o); } console.log('xong', a.join(' ')); }
  await b.close(); })();
