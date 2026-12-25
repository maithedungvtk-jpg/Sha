// Khoảng cách thật từ một điểm tới bề mặt cấu kiện (ống, hộp, lưới tam giác) và bê tông, tường.
window.KHE = (tang, b, bt) => {
  const { CE, KG, sd } = window.__x, h = [], hit = (x0, y0, z0, x1, y1, z1) => x1 > b[0] && y1 > b[1] && z1 > b[2] && x0 < b[3] && y0 < b[4] && z0 < b[5];
  const seg = [], box = [], tri = [], V = THREE.Vector3;
  const tr = (p, n, id, w) => { for (let i = 0; i < n; i += 9) { if (id && sd[id[i / 3]] === 2) continue; const q = p.subarray(i, i + 9); if (hit(Math.min(q[0], q[3], q[6]), Math.min(q[1], q[4], q[7]), Math.min(q[2], q[5], q[8]), Math.max(q[0], q[3], q[6]), Math.max(q[1], q[4], q[7]), Math.max(q[2], q[5], q[8]))) tri.push([new THREE.Triangle(new V(q[0], q[1], q[2]), new V(q[3], q[4], q[5]), new V(q[6], q[7], q[8])), w]); } };
  for (const c of CE) { if (c.f !== tang) continue; const g = c.o.geometry, a = g.attributes;
    if (a.a) { const A = a.a.array, B = a.b.array, r = a.r.array, id = a.id.array; for (let i = 0; i < id.length; i++) { if (sd[id[i]] === 2) continue; const j = i * 3, R = Math.max(r[i * 2], r[i * 2 + 1]); if (hit(Math.min(A[j], B[j]) - R, Math.min(A[j + 1], B[j + 1]) - R, Math.min(A[j + 2], B[j + 2]) - R, Math.max(A[j], B[j]) + R, Math.max(A[j + 1], B[j + 1]) + R, Math.max(A[j + 2], B[j + 2]) + R)) seg.push([A[j], A[j + 1], A[j + 2], B[j], B[j + 1], B[j + 2], R, id[i]]); } }
    else if (a.h) { const C = a.c.array, u = a.u.array, v = a.v.array, H = a.h.array, id = a.id.array; for (let i = 0; i < id.length; i++) { if (sd[id[i]] === 2) continue; const j = i * 3, R = Math.hypot(H[j], H[j + 1], H[j + 2]); if (hit(C[j] - R, C[j + 1] - R, C[j + 2] - R, C[j] + R, C[j + 1] + R, C[j + 2] + R)) { const U = [u[j], u[j + 1], u[j + 2]], W = [v[j], v[j + 1], v[j + 2]]; box.push([C[j], C[j + 1], C[j + 2], U, W, [U[1] * W[2] - U[2] * W[1], U[2] * W[0] - U[0] * W[2], U[0] * W[1] - U[1] * W[0]], H[j], H[j + 1], H[j + 2], id[i]]); } } }
    else if (a.pa) { const P = a.pa.array, id = a.id.array; for (let i = 0; i < id.length; i++) { if (sd[id[i]] === 2) continue; const j = i * 4; seg.push([P[j], P[j + 1], P[j + 2], P[j], P[j + 1], P[j + 2], .2, id[i]]); } }
    else tr(a.position.array, a.position.array.length, a.id.array, 'me');
  }
  KG.forEach((k, g) => { if (bt.includes(g)) k.m.forEach(m => { if (m.mk >> tang & 1) tr(m.o.geometry.attributes.position.array, m.o.geometry.attributes.position.array.length, null, 'bt' + g); }); });
  const o = new V(), pp = new V();
  return (x, y, z) => { let d = 99, w = null; const s = (e, k) => { if (e < d) { d = e; w = k; } };
    for (const q of seg) { const dx = q[3] - q[0], dy = q[4] - q[1], dz = q[5] - q[2], l = dx * dx + dy * dy + dz * dz, t = l ? Math.min(1, Math.max(0, ((x - q[0]) * dx + (y - q[1]) * dy + (z - q[2]) * dz) / l)) : 0; s(Math.hypot(x - q[0] - dx * t, y - q[1] - dy * t, z - q[2] - dz * t) - q[6], q[7]); }
    for (const q of box) { const X = x - q[0], Y = y - q[1], Z = z - q[2], f = (e, h) => Math.max(0, Math.abs(X * e[0] + Y * e[1] + Z * e[2]) - h); s(Math.hypot(f(q[3], q[6]), f(q[4], q[7]), f(q[5], q[8])), q[9]); }
    pp.set(x, y, z); for (const q of tri) { q[0].closestPointToPoint(pp, o); s(o.distanceTo(pp), q[1]); } return [d, w]; };
};
