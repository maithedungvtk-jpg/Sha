// Bộ vẽ cho clip: chèn vào bản sao trang mô hình (tam/trang.html), không sửa hình học.
// Dựng hoãn (G-buffer) + AO + bóng đổ + sương + viền sáng; mỗi khung là trung bình nhiều lượt vẽ
// (khử răng cưa, nhòe chuyển động, bê tông trong suốt).
window.VE = (() => {
const T = THREE, A = window.__a, X = window.__x, { SC, KG, CE, U, R, E, H, SUB, ES, NE, sd, tS, bb, M } = X;
const HE = { CTN: 0, PCCC: 1, HVAC: 2, TAHK: 3, DIEN: 4, DN: 5, BMS: 6 };
const lin = c => new T.Color(c).convertSRGBToLinear();
// ---- màu 7 hệ, giữ nguyên cả clip
const MAU = ['#2a74ff', '#f0202a', '#00bdd2', '#ff7018', '#ffbe0a', '#a840ff', '#38c926'];
const PH = window.PH; // uniform dùng chung với FR/VS đã thay
PH.HC.value = MAU.map(lin);
// ---- ẩn phần tham chiếu trùng: TAHK trong HVAC; máng BMS trùng máng điện nhẹ
const TRUNG = new Uint8Array(NE);
for (let i = 0; i < NE; i++) {
  const s = SUB[ES[i]], h = E[1][i];
  if (h === 2 && ['HK', 'CG', 'TA', 'NEN'].includes(s.s)) TRUNG[i] = 1;
  if (h === 6 && s.s === 'MC') TRUNG[i] = 1;
}
const setHe = () => { for (let i = 0; i < NE; i++) sd[i] = TRUNG[i] ? 2 : E[3][i] === 5 ? 20 + E[1][i] : E[1][i] === 4 && SUB[ES[i]].s === 'DE' ? 30 : 10 + E[1][i]; tS.needsUpdate = true; };
setHe();
{ const w = 512, h = Math.ceil(NE / w), a = new Float32Array(w * h * 4); for (let i = 0; i < NE; i++) { const o = i * 6; a.set([bb[o], bb[o + 1], bb[o + 3] - bb[o], bb[o + 4] - bb[o + 1]], i * 4); } PH.tO.value = new T.DataTexture(a, w, h, T.RGBAFormat, T.FloatType); PH.tO.value.needsUpdate = true; }
const S1 = { value: new T.Vector3(1e4, 1e4, 1e4) };
// ---- vật liệu bê tông
SC.background = null;
SC.children.forEach(o => o.visible = false);
const mBT = KG.map((k, i) => new T.ShaderMaterial({ glslVersion: T.GLSL3, side: T.DoubleSide, uniforms: { ...PH, s1: S1, c: { value: lin(i === 11 ? '#c9d4e0' : i === 14 ? '#eef2f6' : i === 12 ? '#b7c9dc' : [15, 4, 8, 6, 10].includes(i) ? '#e2e8ef' : '#bcc8d6') } },
  vertexShader: 'varying vec3 vW;uniform float Gk[8],zf;uniform vec3 lg;void main(){vW=position;float g=Gk[7];if(g<1.){float d=clamp(distance(vW.xy,lg.xy)/lg.z,0.,1.)*.4;float t=clamp((g-d)/.6,0.,1.);t=1.-pow(1.-t,3.);vW.z=mix(min(vW.z,zf-.05),vW.z,t);}gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
  fragmentShader: `precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;uniform vec3 c,b0,s1;uniform float pm;varying vec3 vW;
void main(){if(any(lessThan(vW,b0))||any(greaterThan(vW,s1)))discard;vec3 n=cross(dFdx(vW),dFdy(vW));n=dot(n,n)>0.?n/length(n):vec3(0.,0.,1.);if(any(isnan(n))||any(isinf(n)))n=vec3(0.,0.,1.);if(dot(n,cameraPosition-vW)<0.)n=-n;
o0=vec4(sqrt(c),0.);if(pm>.5)o0=vec4(.5,.5,.5,1.);o1=vec4(n,-(viewMatrix*vec4(vW,1.)).z);}` }));
KG.forEach((k, i) => k.m.forEach(m => { m.o.material = mBT[i]; m.o.renderOrder = 5; m.w.visible = false; }));
// ---- đích vẽ
let W = 0, Hh = 0, G, AC, B1, B2; const SM = 4096;
const SH = new T.WebGLRenderTarget(SM, SM, { depthTexture: new T.DepthTexture(SM, SM, T.UnsignedIntType), minFilter: T.NearestFilter, magFilter: T.NearestFilter });
const shC = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); shC.up.set(0, 0, 1);
const rt = (w, h) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, format: T.RGBAFormat, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter });
const size = (w, h) => {
  if (w === W && h === Hh) return; W = w; Hh = h;
  G = new T.WebGLMultipleRenderTargets(w, h, 2, { minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  G.texture[1].type = T.FloatType; G.texture[0].type = T.UnsignedByteType; G.texture.forEach(t => { t.format = T.RGBAFormat; t.minFilter = t.magFilter = T.NearestFilter; });
  AC = rt(w, h); B1 = rt(w >> 2, h >> 2); B2 = rt(w >> 2, h >> 2);
  R.setPixelRatio(1); R.setSize(w, h, false);
};
const fsc = new T.Scene(), fcam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), fq = new T.Mesh(new T.PlaneGeometry(2, 2)); fsc.add(fq); fq.frustumCulled = false;
const fvs = 'varying vec2 uv_;void main(){uv_=uv;gl_Position=vec4(position.xy,0.,1.);}';
const L = { hal: { value: 0 }, lp: { value: 1 }, g0: { value: null }, g1: { value: null }, sm: { value: SH.depthTexture }, sM: { value: new T.Matrix4() }, cp: { value: new T.Vector3() }, iv: { value: new T.Matrix4() }, vm: { value: new T.Matrix4() }, pm: { value: new T.Matrix4() },
  th: { value: new T.Vector2() }, rs: { value: new T.Vector2() }, sun: { value: new T.Vector3() }, sunC: { value: new T.Color() }, amb: { value: 1 }, hl: { value: 0 }, hlp: { value: new T.Vector3() }, fog: { value: new T.Vector2(1e4, 2e4) }, fc: { value: lin('#06101f') }, bg0: { value: lin('#ffffff') }, bg1: { value: lin('#d5e4f3') }, sb: { value: 0 }, gl: { value: new Float32Array(8) }, dm: { value: new Float32Array(8) }, aor: { value: new T.Vector2(.35, 1.4) }, edge: { value: .35 }, w: { value: 1 }, wm: { value: 1 }, wt: { value: 0 } };
const BV = { on: { value: 0 }, box: { value: new T.Vector4() }, zp: { value: 0 }, Dn: { value: new Float32Array(9) }, An: { value: new Float32Array(9) }, mu: { value: [...MAU, '#22324c', '#5a6f8c'].map(x => lin(x)) }, nM: { value: 0 } };
for (let i = 0; i < 9; i++) BV['p' + i] = { value: null };
const mL = new T.ShaderMaterial({ uniforms: { ...L, ...BV }, depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneFactor, vertexShader: fvs, fragmentShader: `precision highp float;precision highp sampler2D;
uniform sampler2D g0,g1,sm;uniform mat4 sM,iv,vm,pm;uniform vec3 cp,sun,sunC,fc,bg0,bg1,hlp;uniform vec2 th,rs,fog,aor;uniform float hal,lp,amb,hl,sb,edge,w,wt;uniform float gl[8];uniform float dm[8];varying vec2 uv_;
uniform float on,zp,Dn[9],An[9];uniform vec4 box;uniform vec3 mu[9];uniform sampler2D p0,p1,p2,p3,p4,p5,p6,p7,p8;
vec3 net(vec3 c,vec2 t,int i,vec2 u,vec2 dx,vec2 dy){return c;}
#define NET(i,s) if(An[i]>0.){vec2 q=textureGrad(s,u,dx,dy).rg;float o=q.g/max(q.r,1e-3);float a=min(1.,q.r*bo)*smoothstep(-.012,.012,Dn[i]-o)*An[i];float tip=An[i]>.9?exp(-abs(Dn[i]-o)*60.)*q.r:0.;c=mix(c,mu[i]*(1.-.12*tip),clamp(a,0.,1.));}
vec3 banve(vec3 c,vec2 P,vec2 Px,vec2 Py){vec2 S=box.zw-box.xy,u=(P-box.xy)/S,dx=(Px-P)/S,dy=(Py-P)/S;if(any(lessThan(u,vec2(0)))||any(greaterThan(u,vec2(1))))return c;float bo=1.+.35*clamp(length(dx)*2000.,0.,1.);
if(An[8]>0.){float q=textureGrad(p8,u,dx,dy).r;c=mix(c,mu[8],q*An[8]*smoothstep(0.,.05,Dn[8]-u.x*.5-.5*u.y));}
NET(7,p7) NET(6,p6) NET(5,p5) NET(4,p4) NET(1,p1) NET(3,p3) NET(2,p2) NET(0,p0) return c;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 ray(vec2 u){return mat3(iv)*vec3((u*2.-1.)*th,-1.);}
void main(){vec4 a=texture2D(g0,uv_),g=texture2D(g1,uv_);vec3 rd=ray(uv_);float vg=length((uv_-vec2(.5,.45))*vec2(.9,1.));vec3 bg=mix(bg0,bg1,smoothstep(.0,.75,vg));
if(g.w<=0.){gl_FragColor=vec4(bg*w,w);return;}
vec3 P=cp+rd*g.w,n=normalize(g.xyz),v=-normalize(rd);float rn=ign(gl_FragCoord.xy+sb*vec2(17.3,9.1)),ao=0.;
vec3 t=normalize(abs(n.z)<.9?cross(n,vec3(0,0,1)):cross(n,vec3(1,0,0))),b=cross(n,t);
for(int k=0;k<9;k++){float f=(float(k)+rn)/9.,an=6.2831853*(float(k)*.381966+rn*3.+sb*.17),rad=(k%2==0?aor.x:aor.y),z=1.-f*.9,q=sqrt(1.-z*z);float r2=rad*(.15+.85*fract(f*7.13+rn));
vec3 S=P+n*.012+(t*cos(an)*q+b*sin(an)*q+n*z)*r2;vec4 c=vm*vec4(S,1.);vec4 cl=pm*c;vec2 u=cl.xy/cl.w*.5+.5;if(any(lessThan(u,vec2(0)))||any(greaterThan(u,vec2(1))))continue;float d=texture2D(g1,u).w;if(d<=0.)continue;float dz=-c.z-d;ao+=step(.006+g.w*.0006,dz)*smoothstep(2.2*rad,.6*rad,dz);}
ao=pow(clamp(1.-ao/9.*1.25,0.,1.),1.4);
vec4 sp=sM*vec4(P+n*.03,1.);float sh=0.;float nl=max(0.,dot(n,sun));if(nl>0.){for(int k=0;k<3;k++){float an=6.2831853*(float(k)*.381966+rn),r=sqrt((float(k)+.5)/3.)*2.2/${SM}.;sh+=step(sp.z-.0006,texture2D(sm,sp.xy+vec2(cos(an),sin(an))*r).x);}sh/=3.;}
if(any(lessThan(sp.xy,vec2(0)))||any(greaterThan(sp.xy,vec2(1))))sh=1.;
int id=int(a.a*255.+.5);float met=id>0&&id<8?1.:id==8?.35:0.;float den=id==9?1.:0.;if(id==10)met=0.;float em=id>0&&id<8?gl[id-1]:0.;
vec3 al=a.rgb*a.rgb;if(id==10){vec2 e=1./rs;vec3 r1=ray(uv_+vec2(e.x,0.)),r2=ray(uv_+vec2(0.,e.y));al=banve(al,P.xy,(cp+r1*((zp-cp.z)/r1.z)).xy,(cp+r2*((zp-cp.z)/r2.z)).xy);}vec3 sky=mix(vec3(.74,.80,.90),vec3(.98,1.0,1.04),n.z*.5+.5);float aoS=mix(.30,1.,ao);
vec3 hv=normalize(sun+v);float spc=pow(max(0.,dot(n,hv)),48.)*sh*nl;
vec3 rf=reflect(-v,n);float fr=pow(1.-max(0.,dot(n,v)),4.);
vec3 col=al*(sky*amb*aoS+sunC*nl*sh);
vec3 lv=hlp-P;float ld=length(lv);lv/=ld;float hh=hl/(1.+ld*ld*.09);col+=al*hh*max(0.,dot(n,lv))*mix(ao,1.,.3);
col+=met*(sunC*spc*.55+(vec3(.8,.9,1.)*smoothstep(-.1,.9,rf.z)*.16*fr+pow(max(0.,dot(n,normalize(lv+v))),40.)*hh*.1)*ao);
vec2 px=1./rs;float e=0.;for(int k=0;k<4;k++){vec2 o=(k==0?vec2(1,0):k==1?vec2(-1,0):k==2?vec2(0,1):vec2(0,-1))*px;float d=texture2D(g1,uv_+o*1.).w;if(d<=0.)d=1e3;e=max(e,smoothstep(.02,.10,(d-g.w)/g.w-.0));}
col*=1.-edge*e*(met>0.?1.:.35);
col=mix(col,vec3(1.,.86,.42)*1.05,den*lp);col+=em*(al*.9+.10);
if(id>0&&id<9){float lu=dot(col,vec3(.3,.5,.2));col=mix(col,vec3(lu)*.45+vec3(.44,.47,.52),dm[id-1]);}float ha=0.;int hi=-1;if(hal>0.){for(int k=0;k<12;k++){float an=6.2831853*(float(k)+rn)/12.,r=(2.+22.*fract(rn+float(k)*.618))*rs.y/1920.;int q=int(texture2D(g0,uv_+vec2(cos(an),sin(an))*r/rs).a*255.+.5);if(q>0&&q<8&&q!=id&&gl[q-1]>.02){ha+=gl[q-1]/12.;hi=q-1;}}if(hi>=0)col=mix(col,mu[hi]*.75+.42,clamp(ha*hal,0.,.75));}
float fo=smoothstep(fog.x,fog.y,g.w);col=mix(col,mix(fc,bg,step(fog.y,9e3)*0.),fo);
if(any(isnan(col))||any(isinf(col)))col=fc;gl_FragColor=vec4(min(col,vec3(20.))*w,w);}` });
// ---- bản vẽ: chiếu từng hệ xuống mặt bằng, lấy nét viền; R = nét, G = nét * thứ tự chạy
const banVe = (s, bx, zp, W0 = 4096) => {
  const w = W0, h = Math.round(W0 * (bx[3] - bx[1]) / (bx[2] - bx[0])), ob = new T.OrthographicCamera(bx[0], bx[2], bx[3], bx[1], 0, 60); ob.position.set(0, 0, zp + 40); ob.lookAt(0, 0, zp); ob.up.set(0, 1, 0); ob.lookAt(0, 0, zp); ob.updateMatrixWorld(); ob.updateProjectionMatrix();
  const q = new T.WebGLMultipleRenderTargets(w, h, 2); q.texture.forEach(t => { t.format = T.RGBAFormat; t.minFilter = t.magFilter = T.NearestFilter; }); q.texture[0].type = T.UnsignedByteType; q.texture[1].type = T.FloatType;
  BV.box.value.set(...bx); BV.zp.value = zp; PH.pm.value = 1; PH.Gk.value.fill(1); const hb = s.hop; PH.b0.value.set(hb[0], hb[1], hb[2]); PH.b1.value.set(hb[3], hb[4], hb[5]); S1.value.set(hb[3], hb[4], hb[5]);
  const uE = { a: { value: q.texture[0] }, b: { value: q.texture[1] }, px: { value: new T.Vector2(1 / w, 1 / h) }, bt: { value: 0 }, mpp: { value: (bx[2] - bx[0]) / w }, bx: BV.box, hop: { value: new T.Vector4(hb[0], hb[1], hb[3], hb[4]) } };
  const mE = fsm(uE, `uniform sampler2D a,b;uniform vec2 px;uniform float bt,mpp;uniform vec4 bx,hop;void main(){vec4 A=texture2D(a,uv_);float d=texture2D(b,uv_).w;if(d<=0.){gl_FragColor=vec4(0.);return;}float e=0.;float r=bt>.5?.045:.032;
for(int i=0;i<16;i++){float an=float(i)*.3926991;vec2 u=uv_+vec2(cos(an),sin(an))*r/mpp*px;float q=texture2D(b,u).w;if(q<=0.||q-d>.05)e=1.;else if(bt<.5){vec4 B=texture2D(a,uv_+vec2(cos(an),sin(an))*r*.5/mpp*px);if(abs(B.b-A.b)>.004)e=max(e,.40);}}
vec2 xy=mix(bx.xy,bx.zw,uv_);vec2 k=(xy-hop.xy)/(hop.zw-hop.xy);float o;if(bt>.5){e=max(e,.26);o=clamp(k.x*.7+.3*k.y,0.,1.);}else o=clamp((k.x*.6+.4*(1.-k.y))*.5+.32*A.r+.18*A.g,0.,1.);gl_FragColor=vec4(e,e*o,0.,1.);}`);
  for (let i = 0; i < 8; i++) {
    const v = { ...s, he: Array(7).fill(0).map((_, k) => +(k === i)), bt: i === 7 ? s.btv : {}, eye: [0, 0, 0] };
    show(v, ob, 1e6, 0, 1, true); R.setRenderTarget(q); R.clear(); R.render(SC, ob);
    const o = new T.WebGLRenderTarget(w, h, { format: T.RGFormat, type: T.UnsignedByteType, depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, anisotropy: 2 }); uE.bt.value = i === 7 ? 1 : 0; pass(mE, o, 1); BV['p' + i].value = o.texture;
  }
  q.dispose(); PH.pm.value = 0;
  if (window.NET_HVAC) { // hệ HVAC: nét bản vẽ thật thay cho nét chiếu. Kênh đỏ = nét, xanh = nét × thứ tự chạy
    const cv = document.createElement('canvas'); cv.width = 6144; cv.height = Math.round(6144 * h / w); const g = cv.getContext('2d'), sc = 6144 / (bx[2] - bx[0]), X = x => (x - bx[0]) * sc, Y = y => (bx[3] - y) * sc; g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.rect(X(hb[0]), Y(hb[4]), (hb[3] - hb[0]) * sc, (hb[4] - hb[1]) * sc); g.clip();
    for (const m of [0, 1, 2]) NET_HVAC.forEach(([k, p], ii) => { if (k !== m) return; const kx = (p[0] - hb[0]) / (hb[3] - hb[0]), ky = (p[1] - hb[1]) / (hb[4] - hb[1]), o0 = (Math.max(0, Math.min(1, kx * .6 + .4 * (1 - ky)))) * .55 + .12 * ((ii * .618) % 1); let L = 0; const D = [0]; for (let i = 2; i < p.length; i += 2) D.push(L += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1])); const den = Math.max(6, L);
      g.lineWidth = [.022, .05, .075][k] * sc; let i = 1; while (i < D.length) { const j0 = i; const o = o0 + .3 * D[i] / den; g.beginPath(); g.moveTo(X(p[2 * i - 2]), Y(p[2 * i - 1])); do { const a = D[i] - D[i - 1], n = Math.floor(a / 1.5); if (n > 0 && i === j0) { for (let q = 1; q <= n; q++) { const f = q / (n + 1); g.lineTo(X(p[2 * i - 2] + (p[2 * i] - p[2 * i - 2]) * f), Y(p[2 * i - 1] + (p[2 * i + 1] - p[2 * i - 1]) * f)); const oo = Math.round(255 * Math.min(1, o0 + .3 * (D[i - 1] + a * f) / den)); g.strokeStyle = `rgb(255,${oo},0)`; g.stroke(); g.beginPath(); g.moveTo(X(p[2 * i - 2] + (p[2 * i] - p[2 * i - 2]) * f), Y(p[2 * i - 1] + (p[2 * i + 1] - p[2 * i - 1]) * f)); } } g.lineTo(X(p[2 * i]), Y(p[2 * i + 1])); i++; } while (i < D.length && D[i] - D[j0] < .4); g.strokeStyle = `rgb(255,${Math.round(255 * Math.min(1, o))},0)`; g.stroke(); } });
    const t = new T.CanvasTexture(cv); t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 2; BV.p2.value = t; BV.mu.value[2] = lin('#008fa8');
  }
  // lưới trục
  const cv = document.createElement('canvas'); cv.width = 4096; cv.height = Math.round(4096 * h / w); const g = cv.getContext('2d'), sc = 4096 / (bx[2] - bx[0]), X = x => (x - bx[0]) * sc, Y = y => (bx[3] - y) * sc; g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = .035 * sc; g.font = `600 ${.95 * sc}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const x0 = hb[0] - 1.6, x1 = hb[3] + 1.6, y0 = hb[1] - 1.6, y1 = hb[4] + 1.6;
  for (const n in M.AX) for (const a of M.AX[n]) { if (!/^A[A-F0-9]+$/.test(n)) continue; const v = Math.abs(a[0] - a[2]) < .01, z = Math.abs(a[1] - a[3]) < .01; if (!v && !z) continue; if (v && (a[0] < hb[0] || a[0] > hb[3]) || z && (a[1] < hb[1] || a[1] > hb[4])) continue; g.setLineDash([1.6 * sc, .3 * sc, .25 * sc, .3 * sc]); g.beginPath(); if (v) { g.moveTo(X(a[0]), Y(y0)); g.lineTo(X(a[0]), Y(y1)); } else { g.moveTo(X(x0), Y(a[1])); g.lineTo(X(x1), Y(a[1])); } g.stroke(); }
  const tx = new T.CanvasTexture(cv); tx.minFilter = T.LinearMipmapLinearFilter; tx.anisotropy = 2; BV.p8.value = tx;
  const pl = new T.Mesh(new T.PlaneGeometry(1200, 1200), new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}', fragmentShader: 'precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;varying vec3 vW;void main(){o0=vec4(.925,.96,.995,10./255.);o1=vec4(0.,0.,1.,-(viewMatrix*vec4(vW,1.)).z);}' })); pl.position.set((bx[0] + bx[2]) / 2, (bx[1] + bx[3]) / 2, zp); pl.updateMatrixWorld(); pl.frustumCulled = false; pl.visible = false; SC.add(pl); banVe.pl = pl;
};
const fsm = (u, f) => new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: fvs, fragmentShader: 'precision highp float;varying vec2 uv_;' + f });
const uB = { t: { value: null }, d: { value: new T.Vector2() }, k: { value: 0 } };
const mB = fsm(uB, 'uniform sampler2D t;uniform vec2 d;uniform float k;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-12;i<=12;i++){float g=exp(-float(i*i)/50.);vec4 q=texture2D(t,uv_+d*float(i));vec3 c=q.rgb;if(k>.5){c/=max(q.a,1e-4);c=max(c-.85,0.);c=min(c,3.);}s+=c*g;w+=g;}gl_FragColor=vec4(s/w,1.);}');
const uF = { t: { value: null }, b: { value: null }, ex: { value: 1 }, bl: { value: .5 }, rs: L.rs };
const mF = fsm(uF, `uniform sampler2D t,b;uniform float ex,bl;uniform vec2 rs;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec4 q=texture2D(t,uv_);vec3 c=q.rgb/max(q.a,1e-4)+texture2D(b,uv_).rgb*bl;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,1.12));c=mix(c,.80+.20*(1.-exp(-(c-.80)/.20)),step(.80,c));c=min(c*1.075,1.);vec2 z=uv_-.5;c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c+=(rn(gl_FragCoord.xy)-.5)/255.*1.5;gl_FragColor=vec4(c,1.);}`);
const pass = (m, to, clr) => { fq.material = m; R.setRenderTarget(to); if (clr) R.clear(); R.render(fsc, fcam); };
R.autoClear = false; R.setClearColor(0, 0); R.outputEncoding = T.LinearEncoding;
// ---- chọn thứ hiện: s.tang (danh sách tầng), s.he (độ hiện từng hệ 0..1), s.bt {nhóm: độ đục 0..1}
const fr = new T.Frustum(), mx = new T.Matrix4(), bs = new T.Sphere(new T.Vector3(), 18);
const show = (s, c, lodc, j, N, shadow) => {
  mx.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); fr.setFromProjectionMatrix(mx);
  const p = shadow ? s.lodp || s.eye : s.eye, h0 = s.hop;
  for (const q of CE) { let v = s.tang.includes(q.f) && (s.he[q.h] || 0) > (shadow ? .5 : (j + .5) / N); if (v) { const zc = q.z; bs.center.set(q.x, q.y, zc); const d = Math.max(0, Math.hypot(p[0] - q.x, p[1] - q.y, p[2] - zc) - 14); if (q.l === 2) v = d < lodc; else if (q.l === 1) v = d < lodc * 3.2; if (v && h0) v = q.x + 13 > h0[0] && q.x - 13 < h0[3] && q.y + 13 > h0[1] && q.y - 13 < h0[4]; if (v) v = fr.intersectsSphere(bs); } q.o.visible = v; }
  KG.forEach((k, g) => { const al = ((shadow && s.btb) || s.bt || {})[g] || 0; k.m.forEach(m => { m.o.visible = al > (shadow ? .6 : (j + .5) / N) && s.tang.some(f => m.mk >> f & 1); }); });
};
const cam = new T.PerspectiveCamera(50, 1, .1, 500); cam.up.set(0, 0, 1);
const V = a => new T.Vector3(...a); let shK = '';
const setCam = s => { cam.fov = s.fov || 50; cam.aspect = W / Hh; cam.near = s.near || .08; cam.far = s.far || 300; cam.up.set(...(s.up || [0, 0, 1])); cam.position.set(...s.eye); cam.lookAt(V(s.at)); if (s.roll) cam.rotateZ(s.roll); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); };
// f(t) -> trạng thái cảnh. Vẽ một khung tại t, N lượt, cửa trập dt giây
const khung = (f, t, w, h, N = 6, dt = 1 / 60) => {
  size(w, h); R.setRenderTarget(AC); R.clear();
  let s;
  for (let j = 0; j < N; j++) {
    s = f(t + dt * ((j + .5) / N - .5));
    const b = s.hop || [-1e4, -1e4, -1e4, 1e4, 1e4, 1e4]; PH.b0.value.set(b[0], b[1], b[2]); PH.b1.value.set(b[3], b[4], b[5]);
    PH.b1.value.z = b[5]; S1.value.set(b[3], b[4], s.zkc ?? b[5]); for (let i = 0; i < 8; i++) PH.Gk.value[i] = s.G ? s.G[i] : 1; if (s.G) { PH.zf.value = s.zf; PH.lg.value.set(...s.lg); }
    if (banVe.pl) banVe.pl.visible = !!s.bv; if (s.bv) for (let i = 0; i < 9; i++) { BV.Dn.value[i] = s.bv.D[i]; BV.An.value[i] = s.bv.A[i]; }
    // bóng đổ
    const sn = V(s.sun || [.45, -.5, .8]).normalize(), key = JSON.stringify([s.sun, s.shAt, s.shR, s.he.map(x => x > .5), s.hop, s.bt, s.G]);
    if (key !== shK && j === 0) {
      shK = key; const c = V(s.shAt), r = s.shR; shC.left = shC.bottom = -r; shC.right = shC.top = r; shC.near = 0; shC.far = r * 4; shC.position.copy(c).addScaledVector(sn, r * 2); shC.lookAt(c); shC.updateMatrixWorld(); shC.updateProjectionMatrix();
      show(s, shC, 1e4 > (s.lodc || 40) ? (s.lodc || 40) : 1e4, 0, 1, true); R.setRenderTarget(SH); R.clear(); R.render(SC, shC);
      L.sM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(shC.projectionMatrix).multiply(shC.matrixWorldInverse);
    }
    setCam(s); const jx = [.5, .25, .75, .125, .625, .375, .875, .0625][j % 8] - .5, jy = [.333, .667, .111, .444, .778, .222, .556, .889][j % 8] - .5; cam.setViewOffset(w, h, jx, jy, w, h);
    show(s, cam, s.lodc || 40, j, N, false); R.setRenderTarget(G); R.clear(); R.render(SC, cam); cam.clearViewOffset(); cam.updateProjectionMatrix();
    L.g0.value = G.texture[0]; L.g1.value = G.texture[1]; L.cp.value.copy(cam.position); L.iv.value.copy(cam.matrixWorld); L.vm.value.copy(cam.matrixWorldInverse); L.pm.value.copy(cam.projectionMatrix);
    const th = Math.tan(cam.fov * Math.PI / 360); L.th.value.set(th * cam.aspect, th); L.rs.value.set(w, h); L.sun.value.copy(sn); L.sunC.value.set(s.sunC || '#fff8f0').convertSRGBToLinear().multiplyScalar(s.sunI ?? 2.2);
    L.hal.value = s.hal || 0; L.lp.value = s.lp ?? .8; L.amb.value = s.amb ?? .8; L.hl.value = s.hl || 0; L.hlp.value.set(...(s.hlp || s.eye)); L.fog.value.set(...(s.fog || [1e4, 2e4])); L.sb.value = j; for (let i = 0; i < 8; i++) L.dm.value[i] = (s.dm && s.dm[i]) || 0; for (let i = 0; i < 7; i++) L.gl.value[i] = (s.gl && s.gl[i]) || 0;
    L.edge.value = s.edge ?? .35; if (s.aor) L.aor.value.set(...s.aor); if (s.bg) { L.bg0.value.copy(lin(s.bg[0])); L.bg1.value.copy(lin(s.bg[1])); } if (s.fc) L.fc.value.copy(lin(s.fc)); L.w.value = 1 / N;
    pass(mL, AC);
  }
  uB.t.value = AC.texture; uB.d.value.set(4 / w, 0); uB.k.value = 1; pass(mB, B1, 1); uB.t.value = B1.texture; uB.d.value.set(0, 4 / h); uB.k.value = 0; pass(mB, B2, 1);
  uF.t.value = AC.texture; uF.b.value = B2.texture; uF.ex.value = s.ex ?? 1; uF.bl.value = s.bl ?? 0; pass(mF, null, 1);
};
return { BV, banVe, khung, MAU, TRUNG, HE, cam, setCam };
})();
