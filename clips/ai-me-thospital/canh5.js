// Cảnh bản v5, nạp sau canh4.js. c13: 24–30 máy xoay đủ một vòng quanh toàn bộ khối hầm B1–B4; cV5: 21–22 làm mờ ống che đoạn nắn; c11c: 22–22,6.
(() => {
  const X = window.__x, U = window.PH, T3 = THREE, kep = x => Math.max(0, Math.min(1, x)), muot = x => { x = kep(x); return x * x * x * (x * (6 * x - 15) + 10); };
  // ---- giãn tầng: mỗi tầng hạ thêm E mét so với tầng trên, chỉ khi vẽ cảnh kết
  let E = 0; const TG = { 1: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 4, 10: 4 };
  const gan = (o, f) => { o.onBeforeRender = () => { U.dzF.value = -E * (f - 1); o.material.uniformsNeedUpdate = true; }; };
  X.CE.forEach(q => gan(q.o, q.f)); X.KG.forEach((k, g) => k.m.forEach(m => { let f = TG[g]; if (!f) for (f = 0; f < 5 && !(m.mk >> f & 1); f++); gan(m.o, Math.max(1, f)); }));
  // ---- vòng xoay
  const V = CANH.V13 = { E: 5, p: 27, a0: 158, fov: 26, hop: [38, 520, 1042, 1640], bt: { 3: .13, 4: 1, 5: .13, 6: 1, 7: .13, 8: 1, 9: .13, 10: 1 } }; // hop: vùng khung hình dành cho khối, px trên 1080×1920
  const BAO = [[-21, 54], [-12, 72], [32, 64], [100, 69], [210, 69], [224, 64], [224, 56], [150, -20], [122, -36], [95, -19], [-12, -19], [-21, -12]];
  let K = null; const cuoi = () => [-1.0, -18.6 - 3 * V.E];
  const tinh = () => { // với từng góc: khoảng cách nhỏ nhất và tâm để khối lọt vùng hop; làm mượt theo vòng
    const n = 360, th = Math.tan(V.fov * Math.PI / 360), P = BAO.flatMap(q => cuoi().map(z => [q[0], q[1], z])), x0 = V.hop[0] / 540 - 1, x1 = V.hop[2] / 540 - 1, y1 = 1 - V.hop[1] / 960, y0 = 1 - V.hop[3] / 960, p = V.p * Math.PI / 180, R = [];
    const tam = (a, r) => { const f = [Math.cos(a) * Math.cos(p), Math.sin(a) * Math.cos(p), -Math.sin(p)], u = [Math.sin(a), -Math.cos(a), 0], w = [Math.cos(a) * Math.sin(p), Math.sin(a) * Math.sin(p), Math.cos(p)], d = (b, c) => b[0] * c[0] + b[1] * c[1] + b[2] * c[2]; let c = [101, 18, -20], b;
      for (let k = 0; k < 14; k++) { const e = c.map((v, i) => v - f[i] * r); b = [9, 9, -9, -9]; for (const q of P) { const v = q.map((s, i) => s - e[i]), z = d(v, f), sx = d(v, u) / z / th * 16 / 9, sy = d(v, w) / z / th; b = [Math.min(b[0], sx), Math.min(b[1], sy), Math.max(b[2], sx), Math.max(b[3], sy)]; } const mx = ((b[0] + b[2]) - (x0 + x1)) / 2 * r * th * 9 / 16, my = ((b[1] + b[3]) - (y0 + y1)) / 2 * r * th; c = c.map((v, i) => v + u[i] * mx + w[i] * my); }
      return { c, vua: b[2] - b[0] <= x1 - x0 && b[3] - b[1] <= y1 - y0 }; };
    for (let i = 0; i < n; i++) { let lo = 300, hi = 1500; for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; tam(i * Math.PI / 180, m).vua ? hi = m : lo = m; } R.push(hi); }
    const W = 14, mx = R.map((_, i) => { let m = 0; for (let k = -W; k <= W; k++) m = Math.max(m, R[(i + k + n) % n]); return m; }), lam = A => A.map((_, i) => { let s = 0, w = 0; for (let k = -W; k <= W; k++) { const q = 1 + Math.cos(Math.PI * k / (W + 1)); s += q * A[(i + k + n) % n]; w += q; } return s / w; });
    const r = lam(mx), C = r.map((v, i) => tam(i * Math.PI / 180, v).c); K = { r, c: [0, 1, 2].map(j => lam(C.map(v => v[j]))), khoa: JSON.stringify(V) }; };
  const lay = (A, d) => { d = (d % 360 + 360) % 360; const i = Math.floor(d), f = d - i; return A[i] * (1 - f) + A[(i + 1) % 360] * f; };
  // góc đã xoay sau t giây: tăng tốc 0,45 giây, đều, giảm tốc 0,45 giây; khung cuối (t = 179/30) đúng 360°
  const TT = 179 / 30, g = .45, chay = t => { t = Math.max(0, Math.min(TT, t)); const v = 360 / (TT - g), I = x => x - Math.sin(Math.PI * x) / Math.PI; return t < g ? v * g / 2 * I(t / g) : t > TT - g ? 360 - v * g / 2 * I((TT - t) / g) : v * (t - g / 2); };
  CANH.goc13 = f => chay((f - 720) / 30);
  CANH.may13 = T => { if (!K || K.khoa !== JSON.stringify(V)) tinh(); const d = V.a0 + chay(T - 24), r = lay(K.r, d), c = K.c.map(A => lay(A, d)), a = d * Math.PI / 180, p = V.p * Math.PI / 180; return { eye: [c[0] - Math.cos(a) * Math.cos(p) * r, c[1] - Math.sin(a) * Math.cos(p) * r, c[2] + Math.sin(p) * r], at: c, fov: V.fov, r }; };
  CANH.b13 = T => { const s = CANH.may13(T); VE.setCam({ ...s, near: 20, far: 1500 }); VE.cam.aspect = 9 / 16; VE.cam.updateProjectionMatrix(); let b = [9, 9, -9, -9]; for (const q of BAO) for (const z of cuoi()) { const v = new T3.Vector3(q[0], q[1], z).project(VE.cam); b = [Math.min(b[0], v.x), Math.min(b[1], v.y), Math.max(b[2], v.x), Math.max(b[3], v.y)]; } return [(b[0] + 1) * 540, (1 - b[3]) * 960, (b[2] + 1) * 540, (1 - b[1]) * 960].map(Math.round); };
  let an = null;
  CANH.c13 = T => { if (!an) { CANH.nghi(); an = 1; for (let i = 0; i < X.NE; i++) if (X.E[3][i] === 5) X.sd[i] = 2; X.tS.needsUpdate = true; } // giá treo, ty treo quá nhỏ ở cỡ này
    E = V.E; U.rMin.value = V.rm ?? .13; const s = CANH.may13(T);
    return { ...s, tang: [1, 2, 3, 4], he: [1, 1, 1, 1, 1, 1, 1], G: Array(8).fill(1), gl: [.08, .06, .06, .06, .1, .14, .16], hal: 0, bt: V.bt, btb: V.bt, bv: null, hop: [-21.2, -37, -60, 224.6, 72.3, 0], zkc: -1.1, near: s.r - 190, far: s.r + 260, lodc: V.lod || 60, shAt: [101, 18, -10 - 1.5 * V.E], shR: 142, sun: [-.35, -.5, .8], sunI: .5, amb: .76, aor: [.6, 3], edge: .10, bg: ['#ffffff', '#d5e8f8'], fc: '#e4edf6', fog: [2e3, 4e3] }; };
  // ---- 20–22: như v4, từ 20,93 các ống nằm che đoạn nắn mờ dần còn 1/8 số lượt vẽ
  const CHE = [5214, 5335, 5503, 23235, 24262, 24263, 25836, 25823, 99292, 24022, 5131, 5404], sg = CHE.map(i => X.sd[i]); let dem = 0, tr = null;
  CANH.cV5 = T => { const s = CANH.cV(T), ro = 1 - .875 * muot((T - 20.93) / .17), h = (dem++ % 8 + .5) / 8 < ro; if (h !== tr) { tr = h; CHE.forEach((i, k) => X.sd[i] = h ? sg[k] : 2); X.tS.needsUpdate = true; } return s; };
  CANH.vt5 = T => { const a = CANH.vt(T), q = p => { const v = new T3.Vector3(...p).project(VE.cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1000]; }, o = q([59.03, 14.12, -9.95]), rr = Math.max(...[[58.55, 14.95, -10.11], [59.52, 14.75, -9.8], [59.52, 13.37, -9.9], [58.55, 14.7, -9.8]].map(p => { const z = q(p); return Math.hypot(z[0] - o[0], z[1] - o[1]); })) + 34; return [...a, ...o, rr]; };
  // ---- 22–22,6: nối trước đường bay v4 (khung 660–677); khung 678–719 trùng khung 660–701 của v4
  const D = window.DUONG5, noi = u => { u = Math.max(0, Math.min(D.length - 1.001, u)); const i = Math.floor(u), f = u - i; return D[i].map((v, j) => v + (D[i + 1][j] - v) * f); };
  CANH.c11c = T => { const t = T - 22.6, u = (t + .02) / 4 * 95 + 15, e = noi(u); let ay = 0, az = 0, n = 0; for (let k = 6; k <= 24; k += 2) { const q = noi(u + k); ay += (q[1] - e[1]) / k; az += (q[2] - e[2]) / k; n++; } const s = CANH.c11(T - .6);
    return { ...s, bt: { 0: 1, 3: 1, 4: 1, 11: 1 }, eye: e, at: [e[0] + 3, e[1] + ay / n * 15 * .5 + .03 * Math.sin(t * 1.3), e[2] + az / n * 15 * .4 + .55], hlp: e }; };
})();
