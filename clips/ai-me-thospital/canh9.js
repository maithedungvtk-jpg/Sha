// Ô 3D của 7 hệ bản v8 (6–20 giây): mỗi hệ quay ở chỗ dày và hoàn chỉnh nhất của hệ đó, hầm B1. Nhịp mọc, ánh sáng như cảnh cB của v3. Nạp sau canh8.js
(() => {
  const Z1 = -6.05, TA = [0, 2, 3, 1, 4, 5, 6], NEN = ['#ffffff', '#dcebf8'], kep = x => Math.max(0, Math.min(1, x)), muot = x => { x = kep(x); return x * x * x * (x * (6 * x - 15) + 10); };
  // c: tâm nhìn; S: chiều cao nhìn thấy (m); az, w: hướng đầu, độ/giây; p: góc cao cuối; q: nửa cạnh vùng cắt; z: cao độ tâm
  let bv = '';
  CANH.cS = T => { const TT = T + .005, k = Math.max(0, Math.min(6, Math.floor((TT - 6) / 2))); return CANH.cS1(CANH.V9[k], TA[k], TT - 6 - 2 * k, k); };
  CANH.cS1 = (V, h, t, k) => { CANH.nghi5(); const KA = [V.c[0] - V.q[0], V.c[1] - V.q[1], Z1 - .2, V.c[0] + V.q[0], V.c[1] + V.q[1], 0], kh = KA.join();
    if (kh !== bv) { bv = kh; VE.banVe({ tang: [1], hop: KA, btv: {}, eye: [0, 0, 0] }, [KA[0] - 2.5, KA[1] - 2.5, KA[3] + 2.5, KA[4] + 2.5], Z1, 2048); }
    const G = Array(8).fill(0), gl = Array(7).fill(0), D = Array(9).fill(2), A = Array(9).fill(0); G[h] = kep((t + .02) / .8); gl[h] = .10 + .38 * Math.exp(-Math.max(0, t - .45) * 3) + (h > 4 ? .15 : 0); A[h] = 1 - .85 * muot((t - .2) / .8); G[7] = k ? 1 : kep((t + .03) / 1); A[7] = .5; A[8] = .3;
    const n = 1 - Math.pow(1 - kep(t), 3), p = (66 + (V.p - 66) * n) * Math.PI / 180, az = (V.az + V.w * t) * Math.PI / 180, S = V.S * (1.10 - .10 * n - .025 * t), fov = 42, r = S / 2 / Math.tan(fov * Math.PI / 360), cp = Math.cos(p), sp = Math.sin(p), ca = Math.cos(az), sa = Math.sin(az), c = [V.c[0] + (V.d || [0, 0])[0], V.c[1] + (V.d || [0, 0])[1], Z1 + (V.z || 1.9)];
    return { tang: [1], he: G.slice(0, 7).map(g => g > 0 ? 1 : 0), G, gl, hal: 1.1, zf: Z1, lg: [c[0], c[1], Math.max(...V.q) + 5], zkc: Z1 + (V.zk || 1.2), bt: V.bt || { 3: 1, 11: 1 }, bv: { D, A }, eye: [c[0] - ca * cp * r, c[1] - sa * cp * r, c[2] + sp * r], at: c, up: [ca * sp, sa * sp, cp], fov, near: r * .2, far: r + 260, lodc: V.lod || 900, hop: KA,
      shAt: [c[0], c[1], Z1], shR: Math.max(...V.q) + 4, sun: [.45, -.4, .8], sunI: .45, amb: .76, aor: [.2, 1], edge: .3, bg: NEN, fc: '#e4edf6', fog: [r + 22, r + 120] }; };
})();
