// Cảnh bản v4. cT 18–20: toàn tầng hầm B1; cV 20–22: va chạm thật ở hầm B3 và phương án nắn; c11b 22–26; c12b 26–30. Nạp sau ve.js, canh.js.
(() => {
  const X = window.__x, T3 = THREE, Z1 = -6.05, TA = [0, 2, 3, 1, 4, 5, 6], NEN = ['#ffffff', '#dcebf8'], KA = [32.5, -8.5, Z1 - .2, 76, 24.8, 0];
  const kep = x => Math.max(0, Math.min(1, x)), muot = x => { x = kep(x); return x * x * x * (x * (6 * x - 15) + 10); }, tr = (a, b, u) => a + (b - a) * u;
  (window.LOAI || []).forEach(i => X.sd[i] = 2); X.tS.needsUpdate = true;
  // ---- 18–20: nốt vào của 7 hệ, theo thứ tự TA
  const N = window.NOT = [18, 18.5, 19, 19, 19.5, 19.5, 19.5];
  CANH.cT = T0 => { const T = T0 + .005, t = T - 18, G = Array(8).fill(0), gl = Array(7).fill(0);
    TA.forEach((h, i) => { const u = T - N[i]; if (u >= 0) { G[h] = kep((u + .03) / .5); gl[h] = .03 + .4 * Math.exp(-Math.max(0, u - .15) * 3.2) + (h > 4 ? .15 : 0); } }); G[7] = 1;
    const V = CANH.VT || { c: [118, 38, -12.5], az: 151, w: 3.5, p: 42, r: 352, r1: 296, fov: 32, lod: 60 }, u = t / 2, az = (V.az + V.w * t) * Math.PI / 180, p = V.p * Math.PI / 180, r = tr(V.r, V.r1, u * (2 - u) * .6 + u * .4), ca = Math.cos(az), sa = Math.sin(az), cp = Math.cos(p), c = V.c;
    return { tang: [1], he: G.slice(0, 7).map(g => g > 0 ? 1 : 0), G, gl, hal: .8, zf: Z1, lg: [100, 18, 132], zkc: Z1 + 1.5, bt: { 1: 1, 3: 1, 11: 1 }, bv: { D: Array(9).fill(2), A: Array(9).fill(0) }, hop: [-21.2, -37, Z1 - .2, 224.6, 72.3, 0],
      eye: [c[0] - ca * cp * r, c[1] - sa * cp * r, c[2] + Math.sin(p) * r], at: c, fov: V.fov, roll: V.roll || 0, near: 20, far: 900, lodc: V.lod || 60, shAt: [101, 18, Z1], shR: 135, sun: [.45, -.4, .8], sunI: .5, amb: .76, aor: [.7, 3.5], edge: .22, bg: NEN, fc: '#e4edf6', fog: [r + 250, r + 900] }; };
  // ---- 20–22: hai cấu kiện va chạm giữ nguyên hình học; ống nắn là hình thêm cho clip
  const ONG = [5212, 5334], GIO = [64045, 64046, 64047, 64048], TREO = 5502, goc = [...ONG, ...GIO, TREO].map(i => X.sd[i]);
  const A0 = [[58.55, 18.32, -10.11], [58.55, 15.6, -10.11], [58.55, 14.95, -10.11], [58.55, 14.70, -10.11], [58.55, 14.4, -10.11], [58.55, 13.9, -10.11], [58.55, 13.37, -10.11], [58.55, 13.37, -10.0], [58.55, 13.37, -9.79], [59.516, 13.37, -9.79], [76, 13.37, -9.79]];
  const A1 = [[58.55, 18.32, -10.11], [58.55, 15.6, -10.11], [58.61, 15.2, -10.11], [58.61, 14.95, -10.11], [58.61, 14.95, -9.885], [58.61, 14.75, -9.885], [59.516, 14.75, -9.885], [59.516, 14.13, -9.885], [59.516, 14.13, -10.02], [59.516, 13.37, -10.02], [59.516, 13.37, -9.79]];
  A0.splice(10, 0, [59.516, 13.37, -9.79]); A1.push([76, 13.37, -9.79]); window.NAN = [A0, A1];
  const mat = new T3.ShaderMaterial({ glslVersion: T3.GLSL3, uniforms: { ...window.PH, c: { value: new T3.Color(VE.MAU[0]).convertSRGBToLinear() } }, vertexShader: 'varying vec3 vW,vN;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
    fragmentShader: 'precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform vec3 c,b0,b1;varying vec3 vW,vN;void main(){if(any(lessThan(vW,b0))||any(greaterThan(vW,b1)))discard;o0=vec4(sqrt(c),12./255.);o1=vec4(normalize(vN),-(viewMatrix*vec4(vW,1.)).z);}' });
  const cyl = new T3.CylinderGeometry(.1, .1, 1, 40, 1, true), cau = new T3.SphereGeometry(.104, 32, 20), doan = [], khop = [];
  for (let i = 0; i < 12; i++) { const s = new T3.Mesh(cau, mat); khop.push(s); if (i < 11) doan.push(new T3.Mesh(cyl, mat)); }
  [...doan, ...khop].forEach(m => { m.frustumCulled = false; m.visible = false; X.SC.add(m); }); const Y = new T3.Vector3(0, 1, 0);
  let cu = '';
  const dat = (hien, u, sang) => { // hien: ống nắn thay ống gốc; sang: tô đậm hai cấu kiện va chạm
    const k = [hien, sang].join(); if (k !== cu) { cu = k; ONG.forEach(i => X.sd[i] = hien ? 2 : sang ? 40 : goc[0]); X.sd[TREO] = hien ? 2 : goc[6]; GIO.forEach(i => X.sd[i] = sang ? 43 : goc[2]); X.tS.needsUpdate = true; }
    [...doan, ...khop].forEach(m => m.visible = hien); if (!hien) return; const P = A0.map((a, i) => new T3.Vector3(...a.map((v, j) => tr(v, A1[i][j], u))));
    khop.forEach((m, i) => { m.position.copy(P[i]); m.visible = i > 0 && i < 11; m.updateMatrixWorld(); }); doan.forEach((m, i) => { const d = P[i + 1].clone().sub(P[i]), l = d.length(); if (l < .004) { m.visible = false; return; } m.position.copy(P[i]).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(Y, d.divideScalar(l)); m.scale.set(1, l, 1); m.updateMatrixWorld(); }); };
  CANH.nghi = () => dat(false, 0, false); // trả mô hình về nguyên trạng
  CANH.cV = T0 => { const t = T0 + .005 - 20, V = CANH.VV || { c0: [58.7, 13.9, -10.05], c: [58.95, 14.0, -10.0], az: 205, w: 6, p: 50, r0: 9.8, r: 4.8, fov: 40, dy: .2 };
    dat(t >= 1, muot((t - 1) / .42), true); const e = 1 - Math.pow(1 - kep(t / .55), 3), az = (V.az + V.w * t) * Math.PI / 180, p = V.p * Math.PI / 180, r = tr(V.r0, V.r, e) - .12 * t, ca = Math.cos(az), sa = Math.sin(az), cp = Math.cos(p), sp = Math.sin(p), c = V.c.slice();
    // dịch tâm nhìn xuống để chỗ giao nằm nửa trên ô 3D
    c[0] += -ca * sp * V.dy * (r / V.r) * -1 * -1; c[1] += -sa * sp * V.dy * (r / V.r); c[2] += -cp * V.dy * (r / V.r);
    return { tang: [3], he: [1, 1, 1, 1, 1, 1, 1], G: Array(8).fill(1), gl: Array(7).fill(0), dm: [.8, .8, .8, .8, .8, .8, .8, .8], hal: 0, zf: -12.85, lg: [58, 14, 9], bt: {}, bv: null, hop: V.hop || [53.5, 9, -11.3, 64.5, 18.6, -9.45],
      eye: [c[0] - ca * cp * r, c[1] - sa * cp * r, c[2] + sp * r], at: c, fov: V.fov, near: .3, far: 60, lodc: 900, shAt: [58.8, 14, -10.4], shR: 6, sun: [.35, .25, .9], sunI: .5, amb: .76, aor: [.12, .6], edge: .3, bg: NEN, fc: '#eef4fa', fog: [r + 1.2, r + 6.5] }; };
  CANH.vt = T => { const s = CANH.cV(T); VE.setCam(s); VE.cam.aspect = 1.08; VE.cam.updateProjectionMatrix(); const q = p => { const v = new T3.Vector3(...p).project(VE.cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1000]; }, g = [58.62, 13.9, -9.95], e = new T3.Vector3(1, 0, 0).applyQuaternion(VE.cam.quaternion), a = q(g), b = q([g[0] + e.x * .63, g[1] + e.y * .63, g[2] + e.z * .63]); return [a[0], a[1], Math.hypot(b[0] - a[0], b[1] - a[1])]; };
  // ---- 22–26: bay thấp hơn, dưới lớp ống; x như bản trước
  const D = window.DUONG4; const noi = u => { u = Math.max(0, Math.min(D.length - 1.001, u)); const i = Math.floor(u), f = u - i; return D[i].map((v, j) => v + (D[i + 1][j] - v) * f); };
  CANH.c11b = T => { const t = T - 22, u = (t + .02) / 4 * (D.length - 26), e = noi(u); let ay = 0, az = 0, n = 0; for (let k = 6; k <= 24; k += 2) { const q = noi(u + k); ay += (q[1] - e[1]) / k; az += (q[2] - e[2]) / k; n++; } const s = CANH.c11(T);
    return { ...s, bt: { 0: 1, 3: 1, 4: 1, 11: 1 }, eye: e, at: [e[0] + 3, e[1] + ay / n * 15 * .5 + .03 * Math.sin(t * 1.3), e[2] + az / n * 15 * .4 + (CANH.nguoc ?? .55)], hlp: e }; };
  // ---- 26–30: trọn khối 4 tầng hầm, xoay đều tới hết
  const Z0 = -18.6, Z9 = -1.1, C = [54.25, 8.15, -9.8]; let R12 = 0;
  const m12 = t => { const V = CANH.V12 || { a: 8, w: 4.5, p: 17 }; return [(V.a + V.w * t) * Math.PI / 180, V.p * Math.PI / 180]; };
  const e12 = (t, r) => { const [a, p] = m12(t), cp = Math.cos(p); return { eye: [C[0] - Math.cos(a) * cp * r, C[1] - Math.sin(a) * cp * r, C[2] + Math.sin(p) * r - 1.2], at: [C[0], C[1], C[2] - 1.2], fov: 42 }; };
  const hop12 = (t, r, w, h) => { const s = CANH.c12(28); VE.setCam({ ...s, ...e12(t, r) }); VE.cam.aspect = w / h; VE.cam.updateProjectionMatrix(); let b = [9, 9, -9, -9]; for (const x of [KA[0], KA[3]]) for (const y of [KA[1], KA[4]]) for (const z of [Z0, Z9]) { const v = new T3.Vector3(x, y, z).project(VE.cam); b = [Math.min(b[0], v.x), Math.min(b[1], v.y), Math.max(b[2], v.x), Math.max(b[3], v.y)]; } return b; };
  CANH.h12 = (t, w = 1080, h = 1920) => { const b = hop12(t, r12(t), w, h); return [(b[0] + 1) / 2 * w, (1 - b[3]) / 2 * h, (b[2] + 1) / 2 * w, (1 - b[1]) / 2 * h].map(Math.round); };
  const r12 = t => { if (!R12) for (R12 = 60; R12 < 200; R12 += .5) { let ok = 1; for (let q = 0; q <= 4; q += .25) { const b = hop12(q, R12, 1080, 1920); if (b[2] - b[0] > 1.84) ok = 0; } if (ok) break; } return R12 * (.95 + .05 * (1 - Math.exp(-t * 1.2))); };
  const giua = (t, r) => { const e = e12(t, r), b = hop12(t, r, 1080, 1920), k = (b[0] + b[2]) / 2 * r * Math.tan(21 * Math.PI / 180) * 9 / 16, a = m12(t)[0]; [e.eye, e.at].forEach(v => { v[0] += Math.sin(a) * k; v[1] -= Math.cos(a) * k; }); return e; };
  CANH.c12b = T => { const t = T - 26, s = CANH.c12(28); CANH.nghi(); return { ...s, ...giua(t, r12(t)) }; };
})();
