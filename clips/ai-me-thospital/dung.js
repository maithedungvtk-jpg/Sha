// Cách chạy: node dung.js trang | anh <cảnh> <t> <rộng> <cao> <tệp.png> [lượt] | khung <cảnh> <mảnh> <số mảnh> [lượt]
const fs = require('fs'), path = require('path'); const D = __dirname, P = (...a) => path.join(D, ...a);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
function trang() {
  let s = fs.readFileSync(P('nguon/combine-mep.html'), 'utf8');
  s = s.replace(/(<script[^>]*id="xl"[^>]*>)[^<]*/, '$1');           // bỏ bảng khối lượng đính kèm
  const rep = (a, b) => { if (!s.includes(a)) throw Error('không thấy: ' + a.slice(0, 60)); s = s.replace(a, () => b); };
  // mã đổ bóng: chỉ đổi cách tô, không đổi vị trí đỉnh
  const i = s.indexOf('const FR=`'), j = s.indexOf('const mt=(', i); if (i < 0 || j < 0) throw Error('FR');
  s = s.slice(0, i) + `window.PH={HC:{value:Array.from({length:7},()=>new T.Color())},b0:{value:new T.Vector3(-1e4,-1e4,-1e4)},b1:{value:new T.Vector3(1e4,1e4,1e4)},Gk:{value:new Float32Array(8).fill(1)},zf:{value:0},lg:{value:new T.Vector3(0,0,1)},pm:{value:0},tO:{value:null}};Object.assign(U,PH);
const FR=\`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform vec3 HC[7],b0,b1;uniform float pm;uniform sampler2D tO;varying float vK;varying vec3 vC,vW,vL;varying float vS;flat varying int vI;varying vec3 vN;
void main(){if(vS>1.5&&vS<2.5||vK<=0.)discard;if(any(lessThan(vW,b0))||any(greaterThan(vW,b1)))discard;
vec3 n=dot(vN,vN)>.01?vN:cross(dFdx(vW),dFdy(vW));n=dot(n,n)>0.?n/length(n):vec3(0.,0.,1.);if(any(isnan(n))||any(isinf(n)))n=vec3(0.,0.,1.);if(dot(n,cameraPosition-vW)<0.)n=-n;
int k=int(vS+.5);float l=dot(vC,vec3(.3,.6,.1));vec3 c;float id;if(k>=30){c=HC[4]*(.86+.2*l);id=n.z<-.7?9.:5.;}else if(k>=20){c=vec3(.30,.34,.40);id=8.;}else{int h=clamp(k-10,0,6);c=HC[h]*(.86+.2*l);id=float(h+1);}
if(pm>.5){if(k>=20&&k<30)discard;vec4 q=texelFetch(tO,ivec2(vI%512,vI/512),0);vec2 r=(vW.xy-q.xy)/max(q.zw,vec2(.01));float al=q.z>q.w?r.x:r.y;float f=fract(float(vI)*.61803);o0=vec4(clamp(al,0.,1.),f,fract(float(vI)*.37)*.9+.1,1.);}else o0=vec4(sqrt(clamp(mix(mix(c,vec3(1.),.25),c,vK),0.,1.)),id/255.);o1=vec4(n,-(viewMatrix*vec4(vW,1.)).z);}\`;\n` + s.slice(j);
  rep('uniforms:U,vertexShader:HD+vs', 'glslVersion:T.GLSL3,uniforms:U,vertexShader:HD+vs');
  s = s.split('gl_Position=vS>1.5?').join('vW=moc(vW);gl_Position=vS>1.5&&vS<2.5?');
  rep('varying float vS;flat varying int vI;attribute float id;attribute vec3 col;', `varying float vS;flat varying int vI;attribute float id;attribute vec3 col;uniform float Gk[8],zf;uniform vec3 lg;varying float vK;
vec3 moc(vec3 p){int k=int(vS+.5),h=k>=30?4:k>=20?k-20:k>=10?k-10:0;float g=Gk[h];if(g>=1.){vK=1.;return p;}float d=clamp(distance(p.xy,lg.xy)/lg.z,0.,1.)*.55;float t=clamp((g-d)/.45,0.,1.);vK=t;t=1.-pow(1.-t,3.);p.z=mix(zf+.02,p.z,t);return p;}`);
  rep('window.__a={M,S,', 'window.__x={SC,cam,R,U,HON,KG,SUB,ES,CE,E,H,M,S,NE,sd,tS,bb};window.__a={M,S,');
  rep('st.remove();loop();', 'st.remove();');
  s = s.replace(/<\/body>/, () => '<script>window.__nh=1</script></body>');
  fs.writeFileSync(P('tam/trang.html'), s);
}
async function mo() {
  const b = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 800 } }); p.on('pageerror', e => console.log('LỖI', e.message)); p.on('console', m => { if (['error', 'warning'].includes(m.type())) console.log(m.text().slice(0, 1500)); });
  await p.goto('file://' + P('tam/trang.html')); await p.waitForFunction('window.__ok===1', null, { timeout: 180000 });
  await p.addScriptTag({ path: P('ve.js') }); await p.addScriptTag({ path: P('duong11.js') }); await p.addScriptTag({ path: P('tam/net_hvac.js') }); await p.addScriptTag({ path: P('canh.js') }); return [b, p];
}
const chup = async (p, c, t, w, h, n, png, dt) => { const u = await p.evaluate(([c, t, w, h, n, png, dt]) => { VE.khung(CANH[c], t, w, h, n, dt); const v = document.querySelector('#cv'); return v.toDataURL(png ? 'image/png' : 'image/jpeg', .96); }, [c, t, w, h, n, png, dt]); return Buffer.from(u.split(',')[1], 'base64'); };
module.exports = { mo, chup, trang, P };
if (require.main === module) (async () => {
  const [k, ...a] = process.argv.slice(2);
  if (k === 'trang') return trang();
  const [b, p] = await mo();
  if (k === 'anh') { // nhiều ảnh: cảnh:t,cảnh:t
    const [ds, w, h, out, n = 3] = a; for (const x of ds.split(',')) { const [c, t] = x.split(':'); const t0 = Date.now(); fs.writeFileSync(P(out + '_' + c + '_' + t + '.png'), await chup(p, c, +t, +w, +h, +n, true, 1 / 120)); console.log(x, Date.now() - t0, 'ms'); }
  }
  if (k === 'khung') { // node dung.js khung <từ> <đến> <mảnh> <số mảnh> [lượt]: dựng khung phim [từ, đến) ra tam/k/%04d.png, bỏ qua khung đã có
    const [tu, den, i = 0, m = 1, n = 5] = a, K = await p.evaluate(() => KICH), dir = P('tam/k'); fs.mkdirSync(dir, { recursive: true });
    for (let f = +tu; f < +den; f++) { if ((f - tu) % m != i) continue; const o = path.join(dir, String(f).padStart(4, '0') + '.png'); if (fs.existsSync(o)) continue; const T = f / 30, c = Object.keys(K).find(c => T >= K[c].t0 - 1e-6 && T < K[c].t1 - 1e-6); const t0 = Date.now(), d = await chup(p, c, T, K[c].w, K[c].h, +n, true, 1 / 120); fs.writeFileSync(o + '.t', d); fs.renameSync(o + '.t', o); if (process.env.DO) console.log(f, c, Date.now() - t0, 'ms'); }
    console.log('xong', tu, den, i);
  }
  await b.close();
})();
