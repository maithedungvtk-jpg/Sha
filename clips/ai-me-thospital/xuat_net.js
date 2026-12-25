// Xuất lớp nét bản vẽ (R = nét, G = nét × thứ tự chạy) và đường máy của cảnh 2–22 -> tam/lop_0..8.png, tam/may.json
const { mo, P } = require('./dung.js'), fs = require('fs');
(async () => { const [b, p] = await mo();
  await p.evaluate(() => VE.khung(CANH.cA, 3.9, 64, 64, 1, 1 / 120));
  for (let i = 0; i < 9; i++) { const u = await p.evaluate(i => { const { R } = window.__x, T = THREE, W = 4096, H = Math.round(4096 * 39.3 / 49.5), t = VE.BV['p' + i].value;
      const m = new T.ShaderMaterial({ uniforms: { t: { value: t } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rg,0.,1.);}', depthTest: false, depthWrite: false });
      const s = new T.Scene(); s.add(new T.Mesh(new T.PlaneGeometry(2, 2), m)); const rt = new T.WebGLRenderTarget(W, H); R.setRenderTarget(rt); R.render(s, new T.Camera()); const a = new Uint8Array(W * H * 4); R.readRenderTargetPixels(rt, 0, 0, W, H, a); R.setRenderTarget(null); rt.dispose();
      const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), d = g.createImageData(W, H); for (let y = 0; y < H; y++) d.data.set(a.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); g.putImageData(d, 0, 0); return c.toDataURL('image/png'); }, i);
    fs.writeFileSync(P('tam/lop_' + i + '.png'), Buffer.from(u.split(',')[1], 'base64')); }
  fs.writeFileSync(P('tam/may.json'), JSON.stringify(await p.evaluate(() => { const o = {}; for (let f = 118; f < 660; f++) { const s = CANH.cA(f / 30), dx = s.at[0] - s.eye[0], dy = s.at[1] - s.eye[1]; o[f] = { c: s.at, up: s.up, d: [dx, dy], gl: s.gl }; } return o; })));
  await b.close(); })();
