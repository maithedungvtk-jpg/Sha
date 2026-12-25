# Ghép bản v4, khung 60–659: tổng mặt bằng hầm B1 -> ô trên; khung chat; dãy 7 AI; ô 3D (tam/k3 cho 4–18, tam/k4 cho 18–22). -> tam/g4/%04d.png
# python3 song4.py anh 3.7,5.2 <tệp> | python3 song4.py <từ> <đến> <mảnh> <số mảnh>
import sys,os,math,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
import song as S,song3 as V
from song import C,kep,muot,to,MA,XAM,KC,GIAY,TA
from song3 import R4,YC,HC,YD,Y3,MT,M,NAVY,ft,the,the7,dan
import mat_bang as B
K=10;PW,PH=round((B.B[2]-B.B[0])*K),round((B.B[3]-B.B[1])*K);TX,TY=101.75,17.6;S0,S1=7.38,4.0
NOT=[18,18.5,19,19,19.5,19.5,19.5];KA=(32.5,-8.5,76,24.8);DO,XANH='#e5142a','#12a150'
def nap():
  from scipy.ndimage import maximum_filter as mf
  g=lambda a:np.asarray(Image.fromarray(a).resize((PW,PH),Image.BOX),'f4')
  tep='tam/mb_nho.npy';moi=max(os.path.getmtime(f'tam/mb_{i}.png') for i in range(8))
  if not(os.path.exists(tep) and os.path.getmtime(tep)>moi):
    L=[]
    for i in range(8):
      p=np.asarray(Image.open(f'tam/mb_{i}.png').convert('RGB'));r,o=p[...,0],p[...,1];q=[g(mf(r,b))/255 for b in(3,{0:13,1:11,2:7,3:5,4:13,5:17,6:21,7:7}[i])];m=g(mf(r,21))
      q+=[np.clip(g(mf(o,21))/np.maximum(m,1),0,1),np.asarray(Image.fromarray((q[1]*255).astype('u1')).filter(ImageFilter.GaussianBlur(7)),'f4')/255];L.append(q)
    np.save(tep+f'.{os.getpid()}.npy',np.array(L,'f4'));os.replace(tep+f'.{os.getpid()}.npy',tep)
  return np.load(tep)
def chay(D,o):return np.clip((D*1.1-o)/.05,0,1) if D<1.25 else 1.
def sang(I,L,ds,T):
  gop=len(ds)>1
  for h,t0 in ds:
    if T<t0-.01:continue
    q=L[h];D=(T-t0+.04)/(.45 if gop else .8);c=chay(D,q[2]);m=C(MT[h]);dam=1. if not gop else .25+.75*math.exp(-max(0,T-t0-.3)*3)
    I=to(I,m,np.clip(q[3]*1.5,0,1)*c*.34*dam);I=to(I,m,np.clip(q[1]*1.25,0,1)*c*(1. if not gop else .8 if h==3 else .92))
    if D<1.25:I=to(I,m*.35+165,q[1]*np.clip(1-abs(D*1.1-q[2]-.03)/.05,0,1)*.7)
  return I
_nen={}
def ve(L,T):  # tờ tổng mặt bằng ở hướng đông tây, 10 px/m
  I=np.broadcast_to(GIAY,(PH,PW,3)).copy();o4=muot((T-3.66)/.38);z=lambda i,k:(1-o4)*L[i][0]+o4*np.clip(L[i][k],0,1)
  if T<4.3:
    I=to(I,KC,L[7][1]*.62*chay((T-1.93)/.9,L[7][2])*(1-.45*o4))
    for h in(4,5,6,1,3,0,2):
      D=(T-2.1)/1.2 if h==2 else (T-2.45-.05*TA.index(h))/1.05
      if D<=0:continue
      c=chay(D,L[h][2]);t=1-o4
      if t>0:
        I=to(I,MA[h],np.clip(L[h][0]*1.25,0,1)*c*(.95 if h==2 else .8)*t)
        if D<1.25:I=to(I,MA[h]*.4+150,L[h][1]*np.clip(1-abs(D*1.1-L[h][2]-.03)/.04,0,1)*.8*t)
      if o4>0:I=to(I,XAM,L[h][0]*.34*o4)
  else:
    if 'n' not in _nen:
      I=to(I,KC,L[7][1]*.34)
      for h in range(7):I=to(I,XAM,L[h][0]*.34)
      _nen['n']=I
    I=_nen['n'].copy()
    k=min(6,int((T-4+1e-6)//2))
    if T<18 and T-4-2*k>1.1:  # hệ đã sáng hẳn: dùng lại tờ đã vẽ
      if _nen.get('k')!=k:_nen['k']=k;_nen['t']=sang(I,L,[(TA[k],0)],9)
      return _nen['t']
  if T<4-.01:return I
  gop=T>=18;ds=[(h,NOT[i]) for i,h in enumerate(TA)] if gop else [(TA[min(6,int((T-4+1e-6)//2))],4+2*min(6,int((T-4+1e-6)//2)))]
  return sang(I,L,ds,T)
def ka(d,q,s,a):  # khung khu đang phóng to ở ô 3D
  d.rectangle(q,outline=(255,255,255,int(235*a)),width=8*s);d.rectangle([q[0]+2*s,q[1]+2*s,q[2]-2*s,q[3]-2*s],outline=(11,35,68,int(255*a)),width=4*s)
def to_giay(F,L,T):
  u=muot((T-3.62)/.40);rect=[p*(1-u)+q*u for p,q in zip((0,0,1080,1920),R4)];s=S0**(1-u)*S1**u*(1 if T>3.62 else 1-.012*(3.62-T));an=-u*math.pi/2;ri=(-math.sin(an),-math.cos(an));up=(math.cos(an),-math.sin(an));mx,my=(rect[0]+rect[2])/2,(rect[1]+rect[3])/2
  if u<=0:my+=40  # chừa chỗ cho chữ và thẻ AI phía trên
  else:my+=40*(1-u)
  I=Image.fromarray(np.clip(ve(L,T),0,255).astype('u1'));nv=tuple(int(x) for x in GIAY);x0,y0,x1,y1=(0,0,1080,1920) if u<1 else R4
  wx=(ri[0]/s/2,-up[0]/s/2,TX+(ri[0]*(x0-mx)-up[0]*(y0-my))/s);wy=(ri[1]/s/2,-up[1]/s/2,TY+(ri[1]*(x0-mx)-up[1]*(y0-my))/s)
  P=np.asarray(I.transform(((x1-x0)*2,(y1-y0)*2),Image.AFFINE,[wx[0]*K,wx[1]*K,(wx[2]-B.B[0])*K,-wy[0]*K,-wy[1]*K,(B.B[3]-wy[2])*K],Image.BILINEAR,fillcolor=nv).resize((x1-x0,y1-y0),Image.BOX),'f4')
  if u<1:A=P
  else:A=np.zeros((1920,1080,3),'f4');A[y0:y1,x0:x1]=P
  if u<=0:return P.copy()
  F=S.dan_giay(F,A,rect,20*u)
  a=kep((T-4.5)/.25)*(1-kep((T-17.85)/.15))
  if a>0:
    q=[mx+(KA[0]-TX)*s,my-(KA[3]-TY)*s,mx+(KA[2]-TX)*s,my-(KA[1]-TY)*s];im=Image.new('RGBA',(2160,1280),(0,0,0,0));g=14*(1-muot((T-4.5)/.3));ka(ImageDraw.Draw(im),[2*(q[0]-g),2*(q[1]-g),2*(q[2]+g),2*(q[3]+g)],2,1);F=dan(F,im.resize((1080,640),Image.BOX),0,0,a)
  return F
# ---- ô trên 20–22: mặt bằng hầm B3 quanh chỗ giao, chiếu từ mô hình
BX,BY,BS=59.6,14.1,64.
def b3():
  M_=json.load(open('tam/meta.json'));T=np.array(M_['EL'][3]);H=np.array(M_['EL'][1]);loai=set(json.load(open('tam/loai.json')));bb=np.fromfile('tam/bb.bin','f4').reshape(-1,6);s=2;w,h=1000*s,512*s
  p=lambda x,y:((x-BX)*BS*s+w/2,h/2-(y-BY)*BS*s);tb=bytearray(len(T));doc=lambda t,n:(lambda a:a[a[:,0]==3])(np.fromfile(f'tam/dv_{t}.f32','<f4').reshape(-1,n))
  G,X,D=doc('tri',12),doc('seg',10),doc('box',15);im=Image.new('RGB',(w,h),'#fdfeff');d=ImageDraw.Draw(im);bo={5212,5334,5502,64045,64046,64047,64048};nh=lambda c,a:tuple(round(v*a+253*(1-a)) for v in C(c))
  ok=lambda e:e not in loai and e not in bo and T[e]!=5
  gan=lambda x,y:abs(x-BX)<14 and abs(y-BY)<10
  tam=[]
  for r in G:
    if ok(int(r[2])) and gan(r[3],r[4]):tam.append((min(r[5],r[8],r[11]),'g',r))
  for r in X:
    if ok(int(r[2])) and min(r[3],r[6])<BX+9 and max(r[3],r[6])>BX-9 and min(r[4],r[7])<BY+5 and max(r[4],r[7])>BY-5:tam.append((max(r[5],r[8]),'s',r))
  for _,k,r in sorted(tam,key=lambda a:a[0]):
    m=MT[int(r[1])]
    if k=='g':d.polygon([p(r[i],r[i+1]) for i in(3,6,9)],fill=nh(m,.17))
    else:
      z=max(2*s,r[9]*2*BS*s);a,b=np.array(p(r[3],r[4])),np.array(p(r[6],r[7]));d.line([*a,*b],fill=nh(m,.5),width=round(z));z2=z-3*s
      if z2>2:d.line([*a,*b],fill=nh(m,.2),width=round(z2))
  for r in G:
    if int(r[2]) in(64045,64046,64047,64048):d.polygon([p(r[i],r[i+1]) for i in(3,6,9)],fill=MT[3])
  return im,p,s
_b={}
NAN=([(58.55,18.32),(58.55,13.37),(76,13.37)],[(58.55,18.32),(58.55,15.6),(58.61,15.2),(58.61,14.75),(59.516,14.75),(59.516,13.37),(76,13.37)])
def ong(d,p,s,P,m):
  P=[p(*a) for a in P];z=.2*BS*s
  for w_,c in((z,m),):
    d.line(P,fill=c,width=round(w_));[d.ellipse([x-w_/2,y-w_/2,x+w_/2,y+w_/2],fill=c) for x,y in P]
def vong(d,x,y,r,mau,s,a=1.):
  for w_,c in((17,(255,255,255,int(230*a))),(11,(*[int(v) for v in C(mau)],int(255*a)))):
    q=r+w_/2;d.ellipse([(x-q)*s,(y-q)*s,(x+q)*s,(y+q)*s],outline=c,width=round(w_*s))
def pha(T):return muot((T-21)/.42)
def vg(T):  # bán kính nhân, độ rõ, màu của vòng khoanh
  return 1+.9*(1-muot((T-20.17)/.2))+.10*math.exp(-abs(T-20.55)*14),kep((T-20.17)/.08)*(1-kep((T-21.72)/.2)),(DO if T<21.4 else XANH)
def to_b3(F,T):
  if not _b:_b['n']=b3()
  n,p,s=_b['n'];im=n.copy();d=ImageDraw.Draw(im);u=pha(T);m=MT[0]
  if u<=0:ong(d,p,s,NAN[0],m)
  else:
    if u<1:pass
    A=[(58.55,18.32),(58.55,15.6),(58.55,15.2),(58.55,14.75),(58.55,14.0),(58.55,13.37),(59.516,13.37),(76,13.37)];Z=[(58.55,18.32),(58.55,15.6),(58.61,15.2),(58.61,14.75),(59.516,14.75),(59.516,13.37),(59.516,13.37),(76,13.37)]
    ong(d,p,s,[(a[0]*(1-u)+z[0]*u,a[1]*(1-u)+z[1]*u) for a,z in zip(A,Z)],m)
  k,a,mau=vg(T)
  if a>0:
    o=Image.new('RGBA',im.size,(0,0,0,0));x,y=p(58.62,13.9);vong(ImageDraw.Draw(o),x/s,y/s,.86*BS*k,mau,s,a);im=Image.alpha_composite(im.convert('RGBA'),o).convert('RGB')
  I=np.zeros((1920,1080,3),'f4');I[R4[1]:R4[3],R4[0]:R4[2]]=np.asarray(im.resize((1000,512),Image.BOX),'f4');return S.dan_giay(F,I,R4,20)
def vien(tx,mau,a):  # nhãn trong ô 3D
  s=2;f=ft('ExtraBold',48*s);w=ImageDraw.Draw(Image.new('L',(8,8))).textlength(tx,font=f)/s+76;im=Image.new('RGBA',(1080*s,120*s),(0,0,0,0));d=ImageDraw.Draw(im);x=max(40,min(500-w/2,960-w))
  d.rounded_rectangle([x*s,10*s,(x+w)*s,98*s],44*s,fill='#ffffff');d.rounded_rectangle([(x+5)*s,15*s,(x+w-5)*s,93*s],39*s,fill=mau);d.text(((x+w/2)*s,54*s),tx,font=f,fill='#ffffff',anchor='mm');return im.resize((1080,120),Image.BOX)
def the4(k,t,T):  # khung chat 18–22: đếm hệ theo nốt mới, đổi dòng lệnh lúc 20 giây
  if k<7:return the(k,t)
  g=V.the.__globals__;im=V.the(7,(sum(T>=n-1e-6 for n in NOT)-1)*.5+.01) if T<20 else V.the(7,3.4)
  s=2;im=im.resize((1080*s,(HC+40)*s),Image.BICUBIC);d=ImageDraw.Draw(im);d.rectangle([60*s,114*s,1020*s,170*s],fill='#ffffff')
  tx,v=('Đưa từng hệ vào cùng một mô hình',kep((T-18.1)/.7)) if T<20 else ('Soát chỗ giao nhau, nắn ống tránh',kep((T-20.03)/.5));c=tx[:round(len(tx)*v)];yb=141*s;f=ft('SemiBold',44*s)
  d.text((74*s,yb),'>',font=ft('ExtraBold',44*s),fill=NAVY,anchor='lm');d.text((112*s,yb),c,font=f,fill=NAVY,anchor='lm')
  if v<1 or int(T*2.5)%2==0:x=119*s+d.textlength(c,font=f);d.rectangle([x,yb-23*s,x+5*s,yb+23*s],fill=NAVY)
  return im.resize((1080,HC+40),Image.BOX)
def day(T):
  if T<18:return V.day(T)
  s=2;im=Image.new('RGBA',(1080*s,96*s),(0,0,0,0));d=ImageDraw.Draw(im);X=[150+130*i for i in range(7)];y=48*s;d.line([X[0]*s,y,X[6]*s,y],fill='#8fa3b8',width=5*s)
  for i in range(7):
    x=X[i]*s;m=M[i];u=T-NOT[i];r=25+17*math.exp(-u*4) if u>=0 else 25
    if u>=0:d.ellipse([x-(r+11)*s,y-(r+11)*s,x+(r+11)*s,y+(r+11)*s],fill=m+'%02x'%int(110*math.exp(-u*3)))
    d.ellipse([x-r*s,y-r*s,x+r*s,y+r*s],fill=m,outline='#ffffff',width=3*s);d.line([(x-11*s,y),(x-3*s,y+9*s),(x+12*s,y-9*s)],fill='#ffffff' if i!=4 else NAVY,width=6*s,joint='curve')
  return im.resize((1080,96),Image.BOX)
L=vt=None
def khung(f):
  global L,vt
  T=f/30
  if L is None and T<20:L=nap()
  F=np.broadcast_to(np.array([247,250,253],'f4'),(1920,1080,3)).copy()
  if f>=120:
    a=np.asarray(Image.open(f'tam/k{4 if f>=540 else 3}/{f:04d}.png').convert('RGB'),'f4');v=np.clip(np.arange(990)/70,0,1);v=np.repeat((v*v*(3-2*v))[:,None],1080,1)
    if f<540:v=v*kep((T-3.98)/.13)
    F[Y3:]=to(F[Y3:],a[5:995],v)
  F=to_giay(F,L,T) if T<20-1e-6 else to_b3(F,T)
  if f<120:
    a=1-kep((T-3.62)/.1)
    if a>0:
      c=np.asarray(Image.open('tam/chu_c02.png').convert('RGBA'),'f4');F=to(F,c[...,:3],c[...,3]/255*a)
      if f>=86:F=dan(F,the7(T+.177),0,416,a)
    return Image.fromarray(np.clip(F+.5,0,255).astype('u1'))
  k=min(7,int((T-4+1e-6)//2));t=T-4-2*k;e=1-(1-kep((t+.034)/.22))**3
  if t<.22 and k:F=dan(F,the(k-1,2.),round(-1080*e),YC-4)
  F=dan(F,the4(k,t,T),round(1080*(1-e)),YC-4);F=dan(F,day(T),0,YD-48)
  if f>=600:
    if vt is None:vt=json.load(open('tam/vt4.json'))
    n,a,mau=vg(T);x,y,r=vt[str(f)]
    if a>0:im=Image.new('RGBA',(2160,2000),(0,0,0,0));vong(ImageDraw.Draw(im),x,y,r*n,mau,2,a);im=np.asarray(im.resize((1080,1000),Image.BOX),'f4')[5:995];F[Y3:]=to(F[Y3:],im[...,:3],im[...,3]/255)
    F=dan(F,vien('Va chạm trong mô hình, hầm B3',DO,1) if T<21-1e-6 else vien('Phương án nắn (minh họa)',XANH,1),0,940,kep((T-19.99)/.1+.3))
  return Image.fromarray(np.clip(F+.5,0,255).astype('u1'))
if __name__=='__main__':
  if sys.argv[1]=='anh':
    Q=[khung(round(float(t)*30)) for t in sys.argv[2].split(',')];n=min(5,len(Q));A=Image.new('RGB',(n*740+20,-(-len(Q)//n)*1300+20),(40,46,56))
    for i,k in enumerate(Q):A.paste(k.resize((720,1280),Image.LANCZOS),(20+i%n*740,20+i//n*1300))
    A.save(sys.argv[3],quality=92)
  else:
    a,b,i,m=map(int,sys.argv[1:5]);os.makedirs('tam/g4',exist_ok=True)
    for f in range(a,b):
      if (f-a)%m==i:o=f'tam/g4/{f:04d}.png';khung(f).save(o+'.t','PNG',compress_level=1);os.rename(o+'.t',o)
