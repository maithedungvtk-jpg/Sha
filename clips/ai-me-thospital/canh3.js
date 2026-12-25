// Cảnh cB (bản v3, 4–22 giây): mỗi 2 giây chỉ một hệ, mọc từ nét trên sàn; 18–22 gộp dần 7 hệ. Khung 1080×1000 cho ô dưới.
(() => {
  const Z1 = -6.05, KA = [32.5, -8.5, Z1 - .2, 76, 24.8, 0], TA = [0, 2, 3, 1, 4, 5, 6], NEN = ['#ffffff', '#dcebf8'];
  const kep = x => Math.max(0, Math.min(1, x)), muot = x => { x = kep(x); return x * x * x * (x * (6 * x - 15) + 10); };
  // c: tâm nhìn, S: chiều cao nhìn thấy (m), az: hướng đầu (độ), w: độ/giây, p: góc cao cuối
  CANH.V3 = [
    { c: [54, 13], S: 27, az: 0, w: -22, p: 40 }, { c: [55, 9], S: 31, az: -38, w: -10, p: 42 }, { c: [55, 9], S: 31, az: -62, w: -10, p: 40 },
    { c: [54, 9], S: 31, az: -100, w: -10, p: 42 }, { c: [55, 8], S: 29, az: -125, w: -10, p: 44 }, { c: [68, 8], S: 19, az: -60, w: -12, p: 42 }, { c: [55, 1], S: 17, az: -105, w: -12, p: 42 },
    { c: [55, 9], S: 31, az: -30, w: -16, p: 40 }];
  CANH.cB = T0 => {
    const T = T0 + .005, k = Math.min(7, Math.floor((T - 4) / 2)), t = T - 4 - 2 * k, V = CANH.V3[k];
    const G = Array(8).fill(0), gl = Array(7).fill(0), D = Array(9).fill(2), A = Array(9).fill(0);
    if (k < 7) { const h = TA[k]; G[h] = kep((t + .02) / .8); gl[h] = .12 + .38 * Math.exp(-Math.max(0, t - .45) * 3) + (h > 4 ? .22 : 0); A[h] = 1 - .85 * muot((t - .2) / .8); }
    else TA.forEach((h, i) => { const u = T - 18 - .5 * i; if (u >= 0) { G[h] = kep((u + .02) / .5); gl[h] = .95 * Math.exp(-Math.max(0, u - .12) * 3.4) + (h > 4 ? .1 : 0); A[h] = .5 * (1 - muot(u / .5)); } });
    G[7] = k ? 1 : kep((T - 3.97) / 1); A[7] = .5; A[8] = .3;
    const e = k ? 1 : 1 - Math.pow(1 - kep(t / 1.5), 3), n = k ? 1 - Math.pow(1 - kep(t / 1.0), 3) : 1, p = (k === 0 ? 90 + (V.p - 90) * e : k === 7 ? V.p : 66 + (V.p - 66) * n) * Math.PI / 180;
    let q = t; if (k === 7 && t > 3.3) { const x = Math.min(t - 3.3, .7); q = 3.3 + x - x * x / 1.5; } if (k === 0) q = t < 1 ? t * t / 2 : t - .5;
    const az = (V.az + V.w * q) * Math.PI / 180, S = k === 7 ? V.S - 2.5 * (1 - muot(t / 3.6)) : V.S * (1.10 - .10 * n - .025 * t), fov = 9 + 33 * e, r = S / 2 / Math.tan(fov * Math.PI / 360);
    const cp = Math.cos(p), sp = Math.sin(p), ca = Math.cos(az), sa = Math.sin(az), c = [V.c[0], V.c[1], Z1 + 1.9 * e];
    return { tang: [1], he: G.slice(0, 7).map(g => g > 0 ? 1 : 0), G, gl, hal: 1.1, zf: Z1, lg: [54, 8, 27], zkc: Z1 + 1.6, bt: { 3: 1, 11: 1 }, bv: { D, A },
      eye: [c[0] - ca * cp * r, c[1] - sa * cp * r, c[2] + sp * r], at: c, up: [ca * sp, sa * sp, cp], fov, near: r * .3, far: r + 260, lodc: 900, hop: KA,
      shAt: [54, 8, Z1], shR: 29, sun: [.45, -.4, .8], sunI: .45, amb: .76, aor: [.25, 1.3], edge: .3, bg: NEN, fc: '#e4edf6', fog: [r + 22, r + 120] };
  };
})();
