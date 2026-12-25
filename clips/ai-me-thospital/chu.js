// Lớp chữ -> tam/chu_<cảnh>.png (1080×1920, nền trong). node chu.js
const { P } = require('./dung.js'); let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const MAU = { ctn: '#2a74ff', hvac: '#00bdd2', tahk: '#ff7018', pccc: '#f0202a', dien: '#ffbe0a', dn: '#a840ff', bms: '#38c926' };
const css = `*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;font-family:"Inter Display","Inter",sans-serif;color:#0b2344;position:relative;overflow:hidden;background:transparent}
.the{position:absolute;left:52px;top:264px;max-width:908px;background:#ffffffe8;border-radius:26px;padding:26px 36px 28px 34px;box-shadow:0 10px 36px #1e467026;display:flex;gap:26px}
.v{width:12px;border-radius:6px;flex:none}.h{font-weight:800;letter-spacing:-.012em;line-height:1.08;white-space:nowrap}.p{font-size:50px;font-weight:600;line-height:1.15;color:#1c4672;margin-top:8px;white-space:nowrap}`;
const nhan = (m, t, p, c = 88) => `<div class="the"><div class="v" style="background:${m}"></div><div><div class="h" style="font-size:${c}px">${t}</div>${p ? `<div class="p">${p}</div>` : ''}</div></div>`;
const don = (t, c) => `<div class="the"><div class="h" style="font-size:${c}px">${t}</div></div>`;
// nhãn một hàng nằm giữa ô bản vẽ và ô mô hình (4–22 giây)
const ngang = (m, t, p) => `<div class="the" style="left:40px;top:785px;height:106px;max-width:none;padding:0 34px 0 26px;align-items:center;gap:22px;background:#fffffff2;border-radius:24px">${m ? `<div class="v" style="background:${m};height:62px"></div>` : ''}<div class="h" style="font-size:58px">${t}</div>${p ? `<div class="p" style="margin:6px 0 0 4px;font-size:42px">${p}</div>` : ''}</div>`;
const C = { s03: ngang(MAU.ctn, 'AI CẤP THOÁT NƯỚC', 'Ống nước'), s04: ngang(MAU.hvac, 'AI HVAC', 'Ống gió, dàn lạnh'), s05: ngang(MAU.tahk, 'AI TĂNG ÁP HÚT KHÓI', ''), s06: ngang(MAU.pccc, 'AI PCCC', 'Đầu phun, ống chính'), s07: ngang(MAU.dien, 'AI ĐIỆN', 'Đèn, ống luồn'), s08: ngang(MAU.dn, 'AI ĐIỆN NHẸ', 'Máng cáp'), s09: ngang(MAU.bms, 'AI BMS', 'Relay box'), s10: ngang('', 'GỘP 7 HỆ, SOÁT VA CHẠM', ''),
   c01: don('AI DỰNG MÔ HÌNH M.E NÀY', 64), c02: don('7 HỆ, MỖI HỆ MỘT AI', 76),
  c03: nhan(MAU.ctn, 'AI CẤP THOÁT NƯỚC', 'Ống nước', 76), c04: nhan(MAU.hvac, 'AI HVAC', 'Ống gió, dàn lạnh'), c05: nhan(MAU.tahk, 'AI TĂNG ÁP HÚT KHÓI', '', 68), c06: nhan(MAU.pccc, 'AI PCCC', 'Đầu phun, ống chính'),
  c07: nhan(MAU.dien, 'AI ĐIỆN', 'Đèn, ống luồn'), c08: nhan(MAU.dn, 'AI ĐIỆN NHẸ', 'Máng cáp'), c09: nhan(MAU.bms, 'AI BMS', 'Relay box'), c10: don('GỘP 7 HỆ, SOÁT VA CHẠM', 66),
  c12a: `<div style="position:absolute;inset:0 0 auto 0;height:660px;background:linear-gradient(#ffffffe6 0,#ffffffd9 60%,#fff0)"></div><div class="h" style="position:absolute;left:40px;width:920px;top:372px;text-align:center;font-weight:900;letter-spacing:-.022em;font-size:62px">TỔ HỢP BỆNH VIỆN T'HOSPITAL</div>`,
  c12b: `<div style="position:absolute;inset:0;background:#ffffff10"></div>` };
(async () => { const b = await pw.chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const k in C) { await p.setContent(`<style>${css}</style><body>${C[k]}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(120);
    const r = await p.evaluate(() => [...document.querySelectorAll('.h,.p')].map(e => { const r = document.createRange(); r.selectNodeContents(e); const q = r.getBoundingClientRect(); return [q.left, q.right, q.top, q.bottom].map(Math.round); })); console.log(k, JSON.stringify(r));
    await p.screenshot({ path: P('tam/chu_' + k + '.png'), omitBackground: true }); }
  await b.close(); })();
