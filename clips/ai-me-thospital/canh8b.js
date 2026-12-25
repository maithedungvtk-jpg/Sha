// Cảnh đổi của v8, nạp sau va8.js, ca8.js, canh9.js: c1e 0–3; cS 8–20; cV, cVt 28–34 (trước, sau); cH 36,5–39
(() => {
  const X = window.__x, U = window.PH, T3 = THREE, kep = x => Math.max(0, Math.min(1, x)), muot = x => { x = kep(x); return x * x * x * (x * (6 * x - 15) + 10); }, tron = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  const nhin = (c, az, p, r, fov) => { az *= Math.PI / 180; p *= Math.PI / 180; return { eye: [c[0] - Math.cos(az) * Math.cos(p) * r, c[1] - Math.sin(az) * Math.cos(p) * r, c[2] - Math.sin(p) * r], at: c, fov }; }; // nhìn chếch lên góc p
  const chieu = (s, w, h, P) => { VE.setCam(s); VE.cam.aspect = w / h; VE.cam.updateProjectionMatrix(); VE.cam.updateMatrixWorld(); return P.map(p => { const v = new T3.Vector3(...p).project(VE.cam); return [+((v.x + 1) / 2 * w).toFixed(1), +((1 - v.y) / 2 * h).toFixed(1)]; }); };
  // ---- 28–34: đoạn vướng sáng rực (mã 14 trong bộ đổ bóng), viền trắng; khi nắn thì sáng trắng rồi về ống thường, không pha đỏ với xanh
  const C = window.CA8, ma = m => new T3.ShaderMaterial({ glslVersion: T3.GLSL3, depthTest: false, side: T3.DoubleSide, uniforms: { c: { value: m } }, vertexShader: 'varying float d;void main(){vec4 q=viewMatrix*modelMatrix*vec4(position,1.);d=-q.z;gl_Position=projectionMatrix*q;}', fragmentShader: 'precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform vec3 c;varying float d;void main(){o0=vec4(sqrt(c),14./255.);o1=vec4(0.,0.,1.,d);}' });
  const cD = new T3.Color(), mD = ma(cD), mV = ma(new T3.Color(1, 1, 1)), cyl = new T3.CylinderGeometry(1, 1, 1, 40, 1, true), Y = new T3.Vector3(0, 1, 0), O = [];
  C.ong.forEach(o => { const a = new T3.Vector3(...o.do[0]), b = new T3.Vector3(...o.do[1]), v = [mV, mD].map((m, i) => { const q = new T3.Mesh(cyl, m); q.frustumCulled = false; q.visible = false; q.renderOrder = 60 + i; X.SC.add(q); return q; }), j = o.P0.findIndex((p, i) => i && o.P0[i + 1] && Math.abs(p[2] - o.P1[i][2]) > .1); O.push({ v, a, b, r: o.r, dz: o.P1[j][2] - o.P0[j][2], q: new T3.Quaternion().setFromUnitVectors(Y, b.clone().sub(a).normalize()), l: b.distanceTo(a) }); });
  const tat = () => O.forEach(o => o.v.forEach(q => q.visible = false));
  const V8 = CANH.V8 = { c: [36.02, 39.65, -7.08], az: 306, w: -1.4, p: 41, r0: 3.45, r: 3.35, fov: 54, xa: { p: 31, r: 4.2, fov: 66 }, dy: 0, dx: 0 };
  CANH.xV = T => { const t = T - 28, e = 1 - Math.pow(1 - kep(t / .9), 3), k = muot((T - 31.75) / .85), m = (a, b) => a + (b - a) * k; return nhin(V8.c, V8.az + V8.w * t, m(V8.p, V8.xa.p), m(V8.r0 + (V8.r - V8.r0) * e - .03 * t, V8.xa.r), m(V8.fov, V8.xa.fov)); };
  const caV = truoc => T => { const u = truoc ? 0 : muot((T - 31) / .5), may = CANH.xV(T), s = CANH.va(C, u, may, {}, 0), hien = kep((T - 28.75) / .15), het = truoc ? 0 : kep((T - 31.3) / .15), g = hien * (1 - het), k = truoc ? 0 : kep((T - 31) / .12), nh = .5 + .5 * Math.cos((T - 29) * Math.PI * 4);
    cD.setRGB(1, .004 + .035 * nh, .02 + .04 * nh).lerp(new T3.Color(1, 1, 1), k); mD.depthTest = mV.depthTest = u > .9;
    O.forEach(o => o.v.forEach((q, i) => { q.visible = g > .32; const r = o.r * (.8 + (i ? .35 : .35) * g) + (i ? 0 : .010 * g); q.quaternion.copy(o.q); q.position.copy(o.a).add(o.b).multiplyScalar(.5); q.position.z += o.dz * u; q.scale.set(r, o.l + (i ? 0 : .02), r); q.updateMatrixWorld(); })); return s; };
  CANH.cV = caV(false); CANH.cVt = caV(true);
  CANH.vV = T => { const u = muot((T - 31) / .5); return chieu(CANH.xV(T), 1080, 1920, C.ong.flatMap((o, i) => [O[i].a, O[i].b].map(p => [p.x, p.y, p.z + O[i].dz * u]))); };
  // ---- 36,5–39: ba ống qua vách 400, hầm B1; vòng khoanh rộng hơn lỗ 25%
  const LO = [[62.4, 16.57, -1.93], [62.8, 16.57, -1.83], [63.2, 16.57, -1.83]], RL = .095;
  const H8 = CANH.H8 = { c: [62.75, 16.57, -1.68], az: 130, w: 2, p: 26, r: 2.6, fov: 50 };
  CANH.xH = T => { const t = T - 37.75; return nhin(H8.c, H8.az + H8.w * t, H8.p, H8.r - .12 * t, H8.fov); };
  CANH.cH = T => { CANH.nghi5(); return { ...CANH.c1(0), tang: [1], bt: { 0: 1, 1: 1, 3: 1, 4: 1, 11: 1, 15: 1 }, ...CANH.xH(T), lodc: 30, near: .05, far: 90, shAt: H8.c, shR: 8, bg: ['#aebbcb', '#aebbcb'] }; };
  CANH.vH = T => LO.map(p => chieu(CANH.xH(T), 1080, 1920, [...Array(48).keys()].map(i => { const a = i / 48 * 2 * Math.PI; return [p[0] + RL * 1.25 * Math.cos(a), p[1] - .01, p[2] + RL * 1.25 * Math.sin(a)]; })));
  // ---- 0–3: hành lang
  const D8 = CANH.D8 = { e0: [36.25, 14.55, -4.45], e1: [39.75, 14.3, -4.45], g: .35, dy: -.35, fov: 74 };
  CANH.c1e = T => { CANH.nghi5(); const u = kep(T / 3), v = CANH.c1(0), e = tron(D8.e0, D8.e1, 1 - Math.pow(1 - u, 1.35)); return { ...v, eye: e, at: [e[0] + 4, e[1] + D8.dy, e[2] + 4 * Math.tan(D8.g)], fov: D8.fov }; };
  // ---- 8–20: ô 3D của 6 hệ đổi chỗ quay (ô cấp thoát nước 6–8 giữ khung v3)
  const o9 = (c, q, S, az, p, z = 1.9) => ({ c, q, S, az, w: -10, p, z, zk: .75 });
  CANH.V9 = [null, o9([117, 3], [9, 9], 13.5, -92, 32), o9([25, -4], [11, 9], 16, -38, 34), o9([78.3, -14], [7.5, 6.5], 10, 76, 31), o9([55, 60], [9, 7], 13, 72, 34), o9([62.3, 27.2], [6, 5.2], 7.9, -22, 30, 2), o9([41.6, 26.2], [6, 5.2], 7, -16, 28, 1.9)];
  // mỗi hàm cảnh mới tự tắt đoạn sáng khi không phải 28–34
  for (const k of Object.keys(CANH)) if (/^c|^m[A-Z]|^[de]\d/.test(k) && typeof CANH[k] === 'function' && !/^cVt?$|^chiTiet$/.test(k)) { const f = CANH[k]; CANH[k] = (...a) => { tat(); return f(...a); }; }
})();
