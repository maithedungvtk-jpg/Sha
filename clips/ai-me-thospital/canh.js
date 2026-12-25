// Các cảnh của clip. f(t) trả trạng thái: camera, tầng, độ hiện từng hệ, độ đục bê tông, ánh sáng.
// he: [CTN, PCCC, HVAC, TAHK, DIEN, DN, BMS]. Mọi hình cắt (hop) đúng khu quay để không lọt khu cần tránh.
window.CANH = {}; window.KICH = {};
{
  const Z = [0, -6.05, -9.45, -12.85, -17.55], NEN = ['#ffffff', '#cfe0f1'];
  const noi = (P, u) => { u = Math.max(0, Math.min(P.length - 1.001, u)); const i = Math.floor(u), f = u - i; return P[i].map((v, j) => v + (P[i + 1][j] - v) * f); };
  const kep = x => Math.max(0, Math.min(1, x)), muot = x => { x = kep(x); return x * x * x * (x * (x * 6 - 15) + 10); };
  const DU = [1, 1, 1, 1, 1, 1, 1];
  // ---- Cảnh 1: lao vào hành lang hầm B1 y 14,4, x 32,5 → 42,5 (cùng hành lang, khác đoạn với cảnh 11), ngang tầm mắt, ngước 20°
  CANH.c1 = t => { const u = t / 2, x = 32.5 + 10 * (1 - Math.pow(1 - u, 1.7)), y = 14.4; return { tang: [1], he: DU, gl: [.05, .05, .03, .05, .1, .15, .2], bt: { 0: 1, 3: 1, 11: 1, 15: 1 }, btb: {}, eye: [x, y, -4.45], at: [x + 4, y - .1, -4.45 + 4 * Math.tan(.35)], fov: 74, near: .05, far: 90, lodc: 32,
    shAt: [45, 14.4, -3], shR: 19, sun: [.35, -.5, .75], sunI: .45, amb: .77, hl: .3, aor: [.15, .8], edge: .3, fog: [7, 34], fc: '#e9f1f9', bg: ['#e9f1f9', '#e9f1f9'] }; };
  KICH.c1 = { t0: 0, t1: 2, w: 1080, h: 1920 };
  // ---- Cảnh 2–10: cú máy liền 2 → 22 giây, bản vẽ xoay ra mô hình. Khu A: hầm B1 x 32,5–76, y -8,5–24,8
  const KA = [32.5, -8.5, Z[1] - .2, 76, 24.8, 0], TA = [0, 2, 3, 1, 4, 5, 6]; // thứ tự mọc: CTN, HVAC, TAHK, PCCC, điện, điện nhẹ, BMS
  CANH.cA = T => {
    if (!VE.banVe.pl) VE.banVe({ tang: [1], hop: KA, btv: { 3: 1, 11: 1 }, eye: [0, 0, 0] }, [KA[0] - 3, KA[1] - 3, KA[3] + 3, KA[4] + 3], Z[1]);
    const G = Array(8).fill(0), gl = Array(7).fill(0), D = Array(9).fill(0), Av = Array(9).fill(1);
    TA.forEach((h, k) => { const t0 = 4 + 2 * k, n = 18 + .5 * k; G[h] = kep((T - t0 + .03) / .8);
      gl[h] = (T < t0 ? 0 : .4 * Math.exp(-Math.max(0, T - t0 - .5) * 3)) + (T < n - .01 ? 0 : 1.0 * Math.exp(-(T - n) * 4.2));
      if (h === 6 && T >= 16) gl[h] += .75 * (1 - muot((T - 17.6) / .8)) + .15; if (h === 5 && T >= 14) gl[h] += .75 * (1 - muot((T - 15.8) / .5));
      D[h] = h === 2 ? (T - 2.1) / 1.25 : (T - 2.8 - .04 * k) / .85; const a0 = h === 2 ? 1 : .5; Av[h] = a0 - (a0 - .06) * muot((T - t0) / 1.1); });
    G[7] = kep((T - 3.97) / 1.0); D[7] = (T - 1.8) / .95; Av[7] = .8 - .3 * muot((T - 4) / 1.2); D[8] = .7 + (T - 2) / .9; Av[8] = 1 - .7 * muot((T - 5) / 3);
    // máy: nghiêng 4–8, xoay 4–21,5, vào gần 12–17,5, lùi ra 17,4–18,1
    let w = Math.max(0, T - 4); w = w * w / (w + .32); const e = 1 - Math.pow(1 - kep(w / 3.9), 4), p = (90 - 50 * e) * Math.PI / 180;
    const xoay = x => x <= 0 ? 0 : x < 1.2 ? x * x / 2.4 : x - .6, hm = x => x < 0 ? x : x > .8 ? .4 : x - x * x / 1.6; const q = T < 21.2 ? xoay(T - 4) : 16.6 + hm(T - 21.2), az = (-150 * q / 17) * Math.PI / 180;
    const ga = muot((T - 11.6) / 4.6) * (1 - muot((T - 17.15) / 1.1)), gb = muot((T - 14.8) / 2.1) * (1 - muot((T - 17.15) / 1.1)), S = 46.5 - 3.5 * e - 15.5 * ga - 6 * gb + 2.5 * muot((T - 17.15) / 1.1), fov = 9 + 33 * e, r = S / 2 / Math.tan(fov * Math.PI / 360);
    const lech = 3.2 * e * (1 - ga), a0 = [54.2, 8.2 + 1.5 * (1 - muot((T - 6.5) / 4))], a1 = [66, 6], a2 = [59, 1.5], c = [0, 1].map(i => a0[i] + (a1[i] - a0[i]) * ga + (a2[i] - a1[i]) * gb); const cp = Math.cos(p), sp = Math.sin(p), ca = Math.cos(az), sa = Math.sin(az); c[0] += ca * lech; c[1] += sa * lech; c.push(Z[1] + 1.9 * e);
    const mo = .25 * muot((T - 13.8) / .5) * (1 - muot((T - 17.4) / .6)), dm = Array(8).fill(mo); dm[5] = mo * muot((T - 15.8) / .5); dm[6] = 0;
    return { tang: [1], dm, he: G.slice(0, 7).map(g => g > 0 ? 1 : 0), G, gl, hal: 1.1, zf: Z[1], lg: [54, 8, 27], zkc: Z[1] + 1.6, bt: { 3: G[7] > 0 ? 1 : 0, 11: G[7] > 0 ? 1 : 0 }, bv: { D, A: Av },
      eye: [c[0] - ca * cp * r, c[1] - sa * cp * r, c[2] + sp * r], at: c, up: [ca * sp, sa * sp, cp], fov, near: r * .3, far: r + 260, lodc: 900, hop: KA,
      shAt: [54, 8, Z[1]], shR: 29, sun: [.45, -.4, .8], sunI: .45, amb: .76, aor: [.25, 1.3], edge: .3, bg: NEN, fc: '#e4edf6', fog: [r + 22, r + 120] };
  };
  KICH.cA = { t0: 2, t1: 22, w: 1080, h: 1920 };
  // ---- Cảnh 11: bay trong trần hầm B1, hành lang trục AD1–AD, x 45 → 64; đường bay cách bề mặt cấu kiện ít nhất 0,18 m
  const D = window.DUONG11;
  CANH.c11 = T => { const t = T - 22; const u = 2.5 + (t + .02) / 4 * 93, e = noi(D, u); let ay = 0, az = 0, n = 0; for (let k = 8; k <= 30; k += 2) { const q = noi(D, u + k); ay += (q[1] - e[1]) / k; az += (q[2] - e[2]) / k; n++; }
    return { tang: [1], he: [1, 1, 1, 1, 1, 1, 1], gl: [.05, .05, .03, .05, .15, .2, .25], bt: { 0: 1, 3: 1, 11: 1, 15: 1 }, btb: {}, eye: e, at: [e[0] + 3, e[1] + ay / n * 15 * .5 + .03 * Math.sin(t * 1.3), e[2] + az / n * 15 * .4 + .2], roll: .05 * Math.sin(t * 1.57 + .3), fov: 74, near: .05, far: 90, lodc: 32,
      shAt: [57, 14, -3], shR: 19, sun: [.35, -.5, .75], sunI: .45, amb: .77, hl: .3, aor: [.15, .8], edge: .3, fog: [6, 34], fc: '#e9f1f9', bg: ['#e9f1f9', '#e9f1f9'], ex: 1.0, lp: 1.0 }; };
  KICH.c11 = { t0: 22, t1: 26, w: 1080, h: 1920 };
  // ---- Cảnh 12: mặt cắt hầm B1–B4, cùng phạm vi x, y với khu A; lùi 2 giây rồi đứng yên
  CANH.c12 = T => { const t = T - 26, u = kep(t / 2), k = 1 - Math.pow(1 - u, 3), a = ((CANH.a12 ?? 47) - 7 * (1 - k)) * Math.PI / 180, p = (CANH.p12 ?? 12) * Math.PI / 180, r = 46 + 32 * k, c = [53.2, 9, -9.6 + 3.4 * k], cp = Math.cos(p);
    return { tang: [1, 2, 3, 4], he: DU, gl: [.05, .05, .05, .05, .1, .15, .2], bt: CANH.b12 ?? { 3: .2, 4: 1, 5: .2, 6: 1, 7: .2, 8: 1, 9: .2, 10: 1, 11: .2 }, btb: {}, eye: [c[0] - Math.cos(a) * cp * r, c[1] - Math.sin(a) * cp * r, c[2] + Math.sin(p) * r], at: c, fov: 42, near: 5, far: 400, lodc: 900, hop: [KA[0], KA[1], -18.6, KA[3], KA[4], 0], zkc: -1.1,
      shAt: [53, 5.4, -10], shR: 36, sun: [-.3, -.75, .45], sunI: .55, amb: .70, aor: [.3, 1.6], edge: .3, bg: NEN, fc: '#e4edf6' }; };
  KICH.c12 = { t0: 26, t1: 30, w: 1080, h: 1920 };
}
