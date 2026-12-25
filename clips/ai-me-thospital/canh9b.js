// Cảnh sửa của v9, nạp cuối cùng: lỗ chờ có miệng lỗ thật, BMS, tăng áp hút khói, điện, cú 2, ẩn giá treo riêng của bốn ống PPR ở hình SAU
(() => {
  const X = window.__x, U = window.PH, T3 = THREE, goc = new Map(), lin = c => new T3.Color(c).convertSRGBToLinear(), ten = i => X.M.ST[X.E[4][i]];
  const dat = (i, v) => { if (!goc.has(i)) goc.set(i, X.sd[i]); if (X.sd[i] !== v) { X.sd[i] = v; X.tS.needsUpdate = true; } }, tra = () => goc.forEach((v, i) => { if (X.sd[i] !== v) { X.sd[i] = v; X.tS.needsUpdate = true; } });
  const an = L => L.forEach(i => dat(i, 2)), loc = f => [...Array(X.NE).keys()].filter(f);
  // ---- lỗ chờ: khoét thật mặt vách (vách 400, y 16,57–16,97) đúng Ø190 quanh ba ống D140, thêm lòng lỗ và vành mép
  const LO = [[62.4, -1.93], [62.8, -1.83], [63.2, -1.83]], RL = .095;
  const mat = (m, side) => new T3.ShaderMaterial({ glslVersion: T3.GLSL3, side, uniforms: { c: { value: lin(m) } }, vertexShader: 'varying vec3 vW,vN;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}', fragmentShader: 'precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform vec3 c;varying vec3 vW,vN;void main(){vec3 n=normalize(vN);if(dot(n,cameraPosition-vW)<0.)n=-n;o0=vec4(sqrt(c),0.);o1=vec4(n,-(viewMatrix*vec4(vW,1.)).z);}' });
  const M = []; LO.forEach(([x, z]) => { const t = new T3.Mesh(new T3.CylinderGeometry(RL, RL, .4, 72, 1, true), mat('#5d6b7c', T3.DoubleSide)); t.position.set(x, 16.77, z); M.push(t);
    const v = new T3.Mesh(new T3.TorusGeometry(RL + .004, .006, 16, 72), mat('#3d4a5a', T3.FrontSide)); v.rotation.x = Math.PI / 2; v.position.set(x, 16.568, z); M.push(v); });
  M.forEach(o => { o.visible = false; o.frustumCulled = false; o.updateMatrixWorld(); X.SC.add(o); });
  const LG = [156, 200, 215, 1321, 1335, 1342]; let ANH = null; const anLo = () => ANH = ANH || [...loc(i => X.E[0][i] === 1 && [0, 3, 4, 6].includes(X.E[3][i]) && !LG.includes(i) && X.bb[i * 6] < 62.9 && X.bb[i * 6 + 3] > 57 && X.bb[i * 6 + 1] < 24 && X.bb[i * 6 + 4] > 15.5 && X.bb[i * 6 + 2] < -2), ...loc(i => X.E[0][i] === 1 && X.E[3][i] === 5 && X.bb[i * 6] < 64.6 && X.bb[i * 6 + 3] > 61 && X.bb[i * 6 + 1] < 17 && X.bb[i * 6 + 4] > 13)];
  const H9 = CANH.H9 = { c: [62.8, 16.57, -1.86], az: 119, w: 2.4, p: 23, r: 2.62, fov: 46 };
  CANH.H8 = H9; const nhin = (c, az, p, r, fov) => { az *= Math.PI / 180; p *= Math.PI / 180; return { eye: [c[0] - Math.cos(az) * Math.cos(p) * r, c[1] - Math.sin(az) * Math.cos(p) * r, c[2] - Math.sin(p) * r], at: c, fov }; };
  CANH.xH = T => { const t = T - 37.75; return nhin(H9.c, H9.az + H9.w * t, H9.p, H9.r - .08 * t, H9.fov); };
  const chieu = (s, w, h, P) => { VE.setCam(s); VE.cam.aspect = w / h; VE.cam.updateProjectionMatrix(); VE.cam.updateMatrixWorld(); return P.map(p => { const v = new T3.Vector3(...p).project(VE.cam); return [+((v.x + 1) / 2 * w).toFixed(1), +((1 - v.y) / 2 * h).toFixed(1)]; }); };
  CANH.vH = T => LO.map(p => chieu(CANH.xH(T), 1080, 1920, [...Array(64).keys()].map(i => { const a = i / 64 * 2 * Math.PI; return [p[0] + .118 * Math.cos(a), 16.565, p[1] + .118 * Math.sin(a)]; })));
  // ---- 7 hệ: chỗ quay sửa; an: cấu kiện ẩn khi quay
  const V9 = CANH.V9; Object.assign(V9[2], { c: [25, -3], q: [17, 13], d: [0, -1] }); V9[6] = { c: [167.55, 45.8], q: [8, 7], S: 4.55, az: 56, w: -7, p: 27, z: 1.75, zk: 2.15, an: loc(i => X.E[0][i] === 1 && X.E[1][i] === 6 && /Relay box/.test(ten(i))) }; V9[4].an = loc(i => X.E[0][i] === 1 && X.E[1][i] === 4 && ten(i).startsWith('Ống chờ có sẵn trong dầm bo'));
  const f0 = {}; for (const k of Object.keys(CANH)) if (/^c|^[de]\d/.test(k) && typeof CANH[k] === 'function' && k !== 'chiTiet') { const f = f0[k] = CANH[k]; CANH[k] = (...a) => { M.forEach(o => o.visible = false); U.rl9.value = 0; tra(); const s = f(...a); TRON(/^cS|^[de]\d/.test(k) && !(a[0] >= 23) ? 'o' : k === 'cM' && a[0] < 25.48 ? 'm' : k === 'cM' ? 'n' : /^cH/.test(k) ? 'h' : null); return s; }; }
  const s1 = CANH.cS1; CANH.cS1 = (V, ...a) => { const s = s1(V, ...a); if (V.an) an(V.an); return s; };
  const h0 = CANH.cH; CANH.cH = T => { const s = h0(T); an(anLo()); M.forEach(o => o.visible = true); U.rl9.value = RL; return { ...s, ...CANH.xH(T), shAt: [62.8, 16.4, -2], shR: 5 }; };
  // ---- 28–34: giá treo riêng của bốn ống có đầu bu lông đâm qua ống, ẩn cả ở hình SAU
  for (const k of ['cV', 'cVt']) { const f = CANH[k]; CANH[k] = T => { const s = f(T); window.CA8.ong.forEach(o => an(o.treo)); return s; }; }
  // ---- cú 2, 25,5–28: đường bay của v8, ẩn ống luồn D20 đỏ võng giữa hành lang (8548, phụ kiện 8930, 9391 và giá treo của nó)
  const m0 = CANH.cM; CANH.cM = T => { const s = m0(T); if (T > 25.48) an([8548, 8930, 9391, 10394,10686,11585]); return s; };
})();
