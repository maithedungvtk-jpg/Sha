# Ghép đoạn 4–22 giây: ô bản vẽ 2D đứng yên ở trên, nhãn ở giữa, mô hình 3D (tam/k) ở dưới -> tam/s/%04d.png
# python3 song.py <từ> <đến> [mảnh] [số mảnh]   |   python3 song.py anh 4.3,5,7,9 <tệp lưới>
import sys,os,json,math,numpy as np
from PIL import Image,ImageFilter,ImageDraw
os.chdir(os.path.dirname(os.path.abspath(__file__)))
MAU=['#2a74ff','#f0202a','#0097b2','#ff6a10','#f2a900','#a840ff','#22b012'];TA=[0,2,3,1,4,5,6];SO=[TA.index(h) for h in range(7)]
C=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)],'f4')
MA=[C(m) for m in MAU];XAM=C('#8c9db1');KC=C('#22324c');TR=C('#5a6f8c');GIAY=np.array([253,254,255],'f4')
X0,Y1=29.5,27.8;S2=4096/49.5*.543;R4=(40,130,1040,765);SP=1000/44.5;CX,CY=54.25,8.2;CAT=455
may={int(k):v for k,v in json.load(open('tam/may.json')).items()}
kep=lambda x:max(0.,min(1.,x))
def muot(x):x=kep(x);return x*x*x*(x*(6*x-15)+10)
W2,H2=round(4096*.543),round(3252*.543);SX,SY=W2/49.5,H2/39.3
def nap():
  L=[]
  for i in range(9):
    im=Image.open(f'tam/lop_{i}.png').convert('RGB');r,g,_=im.split()
    k=1 if i in(2,7,8) else 3;q=[]
    for b in(k,3 if i==2 else 5 if i==4 else 9):
      a=r.filter(ImageFilter.MaxFilter(b)) if b>1 else r;q.append(a.resize((W2,H2),Image.BOX))
    a7=np.asarray(r.filter(ImageFilter.MaxFilter(9)).resize((W2,H2),Image.BOX),'f4');g7=np.asarray(g.filter(ImageFilter.MaxFilter(9)).resize((W2,H2),Image.BOX),'f4')
    q.append(Image.fromarray(np.clip(g7/np.maximum(a7,1)*255,0,255).astype('u1')));q.append(q[1].filter(ImageFilter.GaussianBlur(9)));L.append(q)
  return L
def cat(L):  # cắt đúng ô cuối, xoay 180 độ, thu về cỡ thật
  o=[];w,h=R4[2]-R4[0],R4[3]-R4[1]
  bx=((CX-w/2/SP-X0)*SX,(Y1-CY-h/2/SP)*SY,(CX+w/2/SP-X0)*SX,(Y1-CY+h/2/SP)*SY)
  for q in L:o.append([np.asarray(a.resize((w,h),Image.BOX,box=bx).transpose(Image.ROTATE_180),'f4')/255 for a in q])
  return o
def to(I,c,a):a=a[...,None];return I*(1-a)+c*a
def giay(L,T):
  I=np.broadcast_to(GIAY,L[0][0].shape+(3,)).copy();I=to(I,TR,L[8][0]*.35);I=to(I,KC,L[7][0]*.5)
  dang=min(6,int((T-4)//2)) if T<18 else -1;th=sorted(range(7),key=lambda h:(h==(TA[dang] if dang>=0 else TA[min(6,int((T-18)//.5))]),h==2))
  for h in th:
    k=SO[h];t0=4+2*k;q=L[h];qua=muot((T-t0-1.8)/.4);D=(T-t0+.03)/.95;ch=np.clip((D*1.15-q[2])/.05,0,1) if D<1.3 else 1.
    I=to(I,XAM,q[0]*(.62 if h==2 else .42)*(1-ch if D>0 else 1))
    if D<=0:continue
    n=18+.5*k;loe=0 if T<n-.01 else math.exp(-max(0,T-n-.12)*3.2)
    I=to(I,MA[h],q[0]*ch*(.8 if h==2 else .75))
    dam=max(1-qua,loe)
    if dam>.01:
      I=to(I,MA[h],np.clip(q[3]*1.3,0,1)*ch*.30*dam);I=to(I,MA[h],q[1]*ch*dam)
      dau=np.clip(1-abs(D*1.15-q[2]-.04)/.05,0,1) if D<1.3 else None
      if dau is not None:I=to(I,MA[h]*.35+165,q[1]*dau*.7)
  return I
def bo(w,h,r,rect,s=2):  # mặt nạ bo góc có khử răng cưa
  m=Image.new('L',(w*s,h*s),0);ImageDraw.Draw(m).rounded_rectangle([rect[0]*s,rect[1]*s,rect[2]*s-1,rect[3]*s-1],r*s,fill=255);return np.asarray(m.resize((w,h),Image.BOX),'f4')/255
_nho={}
def nen():
  if 'n' not in _nho:
    y=np.arange(1920,dtype='f4')[:,None,None];a=np.clip((y-700)/200,0,1);_nho['n']=np.broadcast_to(np.array([240,245,250],'f4')*(1-a)+np.array([251,255,255],'f4')*a,(1920,1080,3)).copy()
  return _nho['n'].copy()
def dan_giay(F,I,rect,r):  # I: ảnh cả khung 1080×1920 hoặc đúng ô
  key=(tuple(rect),r)
  if _nho.get('k')!=key:
    m=bo(1080,1920,r,rect);b=np.asarray(Image.fromarray((m*255).astype('u1')).filter(ImageFilter.GaussianBlur(16)),'f4')/255;b=np.roll(b,8,0)
    v=m-bo(1080,1920,max(0,r-2),[rect[0]+2,rect[1]+2,rect[2]-2,rect[3]-2]);_nho.update(k=key,m=m,b=b,v=np.clip(v,0,1))
  F=to(F,np.array([40,80,125],'f4'),_nho['b']*.20*(1-_nho['m']));F=to(F,I,_nho['m']);return to(F,np.array([150,170,192],'f4'),_nho['v'])
def goc(F,f,T):  # góc nhìn của máy trên bản vẽ
  o=muot((T-4.65)/.4)*(1-muot((T-21.6)/.3))
  if o<=0:return F
  m=may[f];d=np.array([-m['d'][0],m['d'][1]]) if T>4.2 else np.array([-1.,0]);d/=np.hypot(*d);rx,ry=(R4[0]+R4[2])/2,(R4[1]+R4[3])/2
  c=np.array([rx+(CX-m['c'][0])*SP,ry+(m['c'][1]-CY)*SP]);R=235;p=c-d*R;p=np.array([min(max(p[0],R4[0]+34),R4[2]-34),min(max(p[1],R4[1]+34),R4[3]-34)])
  s=3;x0,y0,x1,y1=R4;A=Image.new('L',((x1-x0)*s,(y1-y0)*s),0);B=A.copy();E=A.copy();an=math.atan2(d[1],d[0]);q=lambda v:((v[0]-x0)*s,(v[1]-y0)*s);g=math.radians(19);le=150
  P=[q(p)]+[q(p+le*np.array([math.cos(an+u*g),math.sin(an+u*g)])) for u in np.linspace(-1,1,17)]
  ImageDraw.Draw(A).polygon(P,fill=255);e=ImageDraw.Draw(E);e.line([P[1],P[0],P[-1]],fill=255,width=2*s+1,joint='curve')
  a=q(p);e.ellipse([a[0]-15*s,a[1]-15*s,a[0]+15*s,a[1]+15*s],fill=0);ImageDraw.Draw(B).ellipse([a[0]-15*s,a[1]-15*s,a[0]+15*s,a[1]+15*s],fill=255);K=Image.new('L',A.size,0);ImageDraw.Draw(K).ellipse([a[0]-11*s,a[1]-11*s,a[0]+11*s,a[1]+11*s],fill=255)
  z=lambda i:np.asarray(i.resize((x1-x0,y1-y0),Image.BOX),'f4')/255*o;G=F[y0:y1,x0:x1];na=C('#0b2344')
  G=to(G,na,z(A)*.13);G=to(G,na,z(E)*.75);G=to(G,np.array([255,255,255],'f4'),z(B));F[y0:y1,x0:x1]=to(G,na,z(K));return F
def chu(k):
  if k not in _nho:_nho[k]=np.asarray(Image.open(f'tam/chu_{k}.png').convert('RGBA'),'f4')
  return _nho[k]
def thu(F,lon,T,u):  # tờ bản vẽ toàn màn hình thu lên ô trên
  rect=[p*(1-u)+q*u for p,q in zip((0,0,1080,1920),R4)];s=(1920/46.5)**(1-u)*SP**u;cx,cy=54.2+(CX-54.2)*u,9.7+(CY-9.7)*u;an=u*math.pi/2;ri=(-math.sin(an),-math.cos(an));up=(math.cos(an),-math.sin(an));mx,my=(rect[0]+rect[2])/2,(rect[1]+rect[3])/2
  # điểm màn hình (x2 mẫu) -> tọa độ công trình
  wx=(ri[0]/s/2,-up[0]/s/2,cx-ri[0]*mx/s+up[0]*my/s);wy=(ri[1]/s/2,-up[1]/s/2,cy-ri[1]*mx/s+up[1]*my/s)
  P=Image.fromarray(np.clip(giay(lon,T),0,255).astype('u1'));nv=tuple(int(x) for x in GIAY)
  P=P.transform((2160,3840),Image.AFFINE,[wx[0]*SX,wx[1]*SX,(wx[2]-X0)*SX,-wy[0]*SY,-wy[1]*SY,(Y1-wy[2])*SY],Image.BILINEAR,fillcolor=nv).resize((1080,1920),Image.BOX)
  s0=1920/46.5;Q=Image.open('tam/k/0119.png').convert('RGB').transform((2160,3840),Image.AFFINE,[-wy[0]*s0,-wy[1]*s0,540-(wy[2]-9.7)*s0,-wx[0]*s0,-wx[1]*s0,960-(wx[2]-54.2)*s0],Image.BILINEAR,fillcolor=nv).resize((1080,1920),Image.BOX)
  w=muot((T-4)/.3);F=dan_giay(F,np.asarray(Q,'f4')*(1-w)+np.asarray(P,'f4')*w,rect,20*u)
  return F
LON=None;NHO=None
def khung(f):
  global LON,NHO
  if LON is None:LON=nap();NHO=cat(LON)
  T=f/30;F=nen();a=np.asarray(Image.open(f'tam/k/{f:04d}.png').convert('RGB'),'f4');y0=880;v=np.clip((np.arange(y0,1920)-y0)/70,0,1)
  F[y0:]=to(F[y0:],a[y0-CAT:1920-CAT],np.repeat((v*v*(3-2*v))[:,None],1080,1))
  u=muot((T-4)/.6)
  if u>=1:
    I=np.zeros((1920,1080,3),'f4');I[R4[1]:R4[3],R4[0]:R4[2]]=giay(NHO,T);F=dan_giay(F,I,R4,20);F=goc(F,f,T)
  else:
    lon=_nho.setdefault('lon',None) or [[np.asarray(z,'f4')/255 for z in q] for q in LON];_nho['lon']=lon;F=thu(F,lon,T,u)
  L=chu('s%02d'%(3+min(7,int((T-4)//2+1e-6))));F=to(F,L[...,:3],L[...,3]/255)
  return Image.fromarray(np.clip(F+.5,0,255).astype('u1'))
if __name__=='__main__':
  if sys.argv[1]=='anh':
    K=[khung(round(float(t)*30)) for t in sys.argv[2].split(',')];A=Image.new('RGB',(len(K)*1100+20,1960),(40,46,56))
    for i,k in enumerate(K):A.paste(k,(20+i*1100,20))
    A.save(sys.argv[3],quality=92)
  else:
    a,b,i,m=[int(x) for x in (sys.argv[1:]+['0','1'])[:4]] if len(sys.argv)<5 else [int(x) for x in sys.argv[1:5]];os.makedirs('tam/s',exist_ok=True)
    for f in range(a,b):
      o=f'tam/s/{f:04d}.png'
      if (f-a)%m!=i or os.path.exists(o) or not os.path.exists(f'tam/k/{f:04d}.png'):continue
      khung(f).save('%s.t'%o,'PNG',compress_level=1);os.rename('%s.t'%o,o)
