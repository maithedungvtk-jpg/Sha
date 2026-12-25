// Cảnh sửa của v10, nạp sau canh9b.js: lỗ chờ chỉ quay hai lỗ 0240, 0242; điện, BMS, cú 2
(() => {
  const X = window.__x, U = window.PH, ten = i => X.M.ST[X.E[4][i]], LO = [[62.8, -1.83], [63.2, -1.83]];
  Object.assign(CANH.H9, { c: [63.02, 16.57, -1.86], az: 97, w: 1.6, p: 20, r: 2, fov: 44 });
  const chieu = (s, w, h, P) => { VE.setCam(s); VE.cam.aspect = w / h; VE.cam.updateProjectionMatrix(); VE.cam.updateMatrixWorld(); return P.map(p => { const v = new THREE.Vector3(...p).project(VE.cam); return [+((v.x + 1) / 2 * w).toFixed(1), +((1 - v.y) / 2 * h).toFixed(1)]; }); };
  CANH.vH = T => LO.map(p => chieu(CANH.xH(T), 1080, 1920, [...Array(64).keys()].map(i => { const a = i / 64 * 2 * Math.PI; return [p[0] + .118 * Math.cos(a), 16.565, p[1] + .118 * Math.sin(a)]; })));
  // số đo khung: mép phải nhất của ống, lỗ 0243, đầu vách (phải < 0) và mép hai lỗ, theo điểm ảnh
  CANH.doH = (T, o) => { if (o) Object.assign(CANH.H9, o); const s = CANH.xH(T), V = VE.cam, f = new THREE.Vector3(...s.at).sub(new THREE.Vector3(...s.eye)).normalize(), P = []; const them = (x, y, z) => { if ((x - s.eye[0]) * f.x + (y - s.eye[1]) * f.y + (z - s.eye[2]) * f.z > .06) P.push([x, y, z]); };
    for (let y = 13; y <= 16.6; y += .02) for (let k = 0; k < 16; k++) them(62.4 + .075 * Math.cos(k * .3927), y, -1.93 + .075 * Math.sin(k * .3927)); for (let k = 0; k < 32; k++) them(62.4 + .102 * Math.cos(k * .19635), 16.56, -1.93 + .102 * Math.sin(k * .19635)); for (let z = -6; z <= -.05; z += .05) them(62.35, 16.57, z);
    const q = chieu(s, 1080, 1920, P).filter(p => p[1] > -20 && p[1] < 1940), h = LO.map(l => chieu(s, 1080, 1920, [...Array(32).keys()].map(k => [l[0] + .095 * Math.cos(k * .19635), 16.57, l[1] + .095 * Math.sin(k * .19635)]))); const mm = a => [Math.min(...a.map(p => p[0])), Math.max(...a.map(p => p[0])), Math.min(...a.map(p => p[1])), Math.max(...a.map(p => p[1]))].map(Math.round); return { ngoai: Math.round(Math.max(-9999, ...q.map(p => p[0]))), lo: h.map(mm) }; };
  const V9 = CANH.V9; V9[4].an.push(78036);
  V9[6] = { ...V9[6], c: [168.3, 45.65], S: 3.25, az: 58, p: 24, z: 1.7, tw: [.65, .76, 141.4, -5.35] };
  for (const k of Object.keys(CANH)) if (/^c|^[de]\d/.test(k) && typeof CANH[k] === 'function' && k !== 'chiTiet') { const f = CANH[k]; CANH[k] = (...a) => { U.tw.value.set(0, 0, 0, 0); return f(...a); }; }
  const s1 = CANH.cS1; CANH.cS1 = (V, ...a) => { const s = s1(V, ...a); if (V.tw) U.tw.value.set(...V.tw); return s; };
  // cú 2: đường bay 1,9 m (v9: 3 m), kết thúc trước khi khe hở ống gió nối dàn lạnh lại gần
  const m0 = CANH.cM; CANH.cM = T => { const s = m0(T); if (T > 25.48) { const x = 105 + 1.9 * Math.max(0, Math.min(1, (T - 25.5) / 2.5)); s.eye = [x, 10.8, -4.3]; s.at = [x + 3.682, 10.8, -2.737]; } return s; };
})();
