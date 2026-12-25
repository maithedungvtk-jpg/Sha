// Khung 3D bản v4 -> tam/k4/%04d.png. node dung4.js khung <từ> <đến> <mảnh> <số mảnh> [lượt] | anh <cảnh:t,..> <tiền tố> <rộng> <lượt> | vt (vị trí vòng khoanh -> tam/vt4.json)
const { P } = require('./dung.js'), fs = require('fs'); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const thay = (s, a, b) => { if (!s.includes(a)) throw Error('không thấy ' + a.slice(0, 50)); return s.split(a).join(b); };
async function mo(them) { // them: {ten, s, v, tep} sửa thêm trang và bộ vẽ cho bản sau
  let s = fs.readFileSync(P('tam/trang.html'), 'utf8'); s = thay(s, 'if(k>=30){c=HC[4]', 'if(k>=40){c=HC[k-40]*(.86+.2*l);id=float(k-28);}else if(k>=30){c=HC[4]'); s = thay(s, 'h=k>=30?4:', 'h=k>=40?k-40:k>=30?4:'); s = thay(s, 'any(greaterThan(vW,b1)))discard;', 'any(greaterThan(vW,b1))||vW.x>190.&&vW.x-vW.y>167.)discard;'); if (them) s = them.s(s, thay); const tr = P('tam/' + (them ? them.ten : 'trang4') + '.html'); if (!fs.existsSync(tr) || fs.readFileSync(tr, 'utf8') !== s) { fs.writeFileSync(tr + process.pid, s); fs.renameSync(tr + process.pid, tr); }
  let v = fs.readFileSync(P('ve.js'), 'utf8'); v = thay(v, 'float met=id>0&&id<8?1.', 'float met=id>0&&id<8||id>11?1.'); v = thay(v, 'float em=id>0&&id<8?gl[id-1]:0.', 'float em=id>0&&id<8?gl[id-1]:id>11?.10:0.');
  v = thay(v, 'any(greaterThan(vW,s1)))discard;', 'any(greaterThan(vW,s1))||vW.x>190.&&vW.x-vW.y>167.)discard;');
  if (them) v = them.v(v, thay);
  const b = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] }), p = await b.newPage({ viewport: { width: 1200, height: 800 } }); p.on('pageerror', e => console.log('LỖI', e.message)); p.on('console', m => { if (m.type() === 'error') console.log(m.text().slice(0, 800)); });
  await p.goto('file://' + tr); await p.waitForFunction('window.__ok===1', null, { timeout: 180000 }); await p.addScriptTag({ content: v }); await p.addScriptTag({ content: 'window.LOAI=' + fs.readFileSync(P('tam/loai.json')) });
  for (const f of ['duong11.js', 'duong4.js', 'canh.js', 'canh4.js', ...(them ? them.tep : [])]) await p.addScriptTag({ path: P(f) });
  await p.evaluate(() => { VE.banVe({ tang: [1], hop: [32.5, -8.5, -6.25, 76, 24.8, 0], btv: {}, eye: [0, 0, 0] }, [30, -11, 79, 28], -6.05, 256); }); return [b, p]; }
const canh = T => T < 20 - 1e-6 ? 'cT' : T < 22 - 1e-6 ? 'cV' : T < 26 - 1e-6 ? 'c11b' : 'c12b', cao = c => c === 'cT' || c === 'cV' ? 1000 : 1920;
const chup = async (p, c, t, w, h, n) => Buffer.from((await p.evaluate(([c, t, w, h, n]) => { VE.khung(CANH[c], t, w, h, n, 1 / 120); return document.querySelector('#cv').toDataURL('image/png'); }, [c, t, w, h, n])).split(',')[1], 'base64');
module.exports = { mo, chup, canh, cao, P };
if (require.main === module) (async () => { const [k, ...a] = process.argv.slice(2), [b, p] = await mo();
  if (k === 'anh') { if (a[4]) await p.evaluate(s => eval(s), a[4]); for (const t of a[0].split(',')) { const t0 = Date.now(), c = canh(+t), w = +a[2]; fs.writeFileSync(a[1] + '_' + t + '.png', await chup(p, c, +t, w, Math.round(w * cao(c) / 1080), +a[3])); console.log(t, Date.now() - t0, 'ms', c === 'c12b' ? JSON.stringify(await p.evaluate(t => CANH.h12(t - 26), +t)) : ''); } }
  if (k === 'vt') fs.writeFileSync(P('tam/vt4.json'), JSON.stringify(await p.evaluate(() => { const o = {}; for (let f = 600; f < 660; f++) o[f] = CANH.vt(f / 30, 1080, 1000); return o; })));
  if (k === 'khung') { fs.mkdirSync(P('tam/k4'), { recursive: true }); const [tu, den, i, m, n = 5] = a.map(Number); for (let f = tu; f < den; f++) { if ((f - tu) % m !== i) continue; const o = P('tam/k4/' + String(f).padStart(4, '0') + '.png'); if (fs.existsSync(o)) continue; const c = canh(f / 30); fs.writeFileSync(o + '.t', await chup(p, c, f / 30, 1080, cao(c), n)); fs.renameSync(o + '.t', o); } console.log('xong', a.join(' ')); }
  await b.close(); })();
