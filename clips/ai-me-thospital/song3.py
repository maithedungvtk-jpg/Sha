# Ghép bản v3 (khung 60–659): bản vẽ trên, khung chat AI giữa, dãy 7 AI, mô hình 3D từng hệ dưới. Mọi khung -> tam/g3/%04d.png
# python3 song3.py anh 3.7,5.2 <tệp> | python3 song3.py <từ> <đến> <mảnh> <số mảnh>
import sys,os,math,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import song as S
from song import C,kep,muot,to,MA,XAM,KC,TR,GIAY,TA,SX,SY,X0,Y1
R4=S.R4=(40,120,1040,632);SP=S.SP=1000/43.3;CX=S.CX=54.25;CY=S.CY=7.2
YC,HC=656,186;YD=894;Y3=930
TEN=['AI CẤP THOÁT NƯỚC','AI HVAC','AI TĂNG ÁP HÚT KHÓI','AI PCCC','AI ĐIỆN','AI ĐIỆN NHẸ','AI BMS']
LENH=['Dựng hệ cấp thoát nước hầm B1','Dựng hệ HVAC hầm B1','Dựng hệ tăng áp hút khói hầm B1','Dựng hệ PCCC hầm B1','Dựng hệ điện hầm B1','Dựng hệ điện nhẹ hầm B1','Dựng hệ BMS hầm B1']
MT=['#2a74ff','#f0202a','#00a3bd','#ff6a10','#f5ad00','#a840ff','#22b012'];M=[MT[h] for h in TA];NAVY='#0b2344'
F='/usr/share/fonts/opentype/inter/InterDisplay-';_f={}
def ft(k,s):
  if (k,s) not in _f:_f[k,s]=ImageFont.truetype(F+k+'.otf',s)
  return _f[k,s]
def robot(d,x,y,r,mau,nen,s):  # hình đầu máy tự vẽ
  d.ellipse([x-r,y-r,x+r,y+r],fill=nen);a=r*.52
  d.line([x,y-a*1.25,x,y-a*.6],fill=mau,width=max(1,round(r*.1)));d.ellipse([x-r*.11,y-a*1.5,x+r*.11,y-a*1.5+r*.22],fill=mau)
  d.rounded_rectangle([x-a,y-a*.65,x+a,y+a*.85],a*.38,fill=mau)
  for u in(-1,1):d.ellipse([x+u*a*.45-r*.1,y-a*.12-r*.1,x+u*a*.45+r*.1,y-a*.12+r*.1],fill=nen)
  d.rounded_rectangle([x-a*.4,y+a*.36,x+a*.4,y+a*.52],r*.04,fill=nen)
def the(k,t):  # khung chat của AI thứ k (0–6), 7 = gộp; trả RGBA 1080×HC+40
  s=2;im=Image.new('RGBA',(1080*s,(HC+40)*s),(0,0,0,0));sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).rounded_rectangle([40*s,14*s,1040*s,(HC+10)*s],28*s,fill=90);im.paste((25,55,95,255),(0,0),sh.filter(ImageFilter.GaussianBlur(11*s)))
  d=ImageDraw.Draw(im);m=M[k] if k<7 else NAVY;d.rounded_rectangle([40*s,4*s,1040*s,(4+HC)*s],28*s,fill=m);d.rounded_rectangle([46*s,98*s,1034*s,(HC-2)*s],23*s,fill='#ffffff');d.rectangle([46*s,98*s,1034*s,122*s],fill='#ffffff')
  cy=51*s;ch='#ffffff' if k!=4 else NAVY
  robot(d,96*s,cy,38*s,m,'#ffffff',s)
  ten=TEN[k] if k<7 else 'GỘP 7 HỆ, SOÁT VA CHẠM';co=58 if k<7 else 54
  d.text((152*s,cy),ten,font=ft('ExtraBold',co*s),fill=ch,anchor='lm')
  n=k+1 if k<7 else max(1,min(7,int(t/.5+1e-6)+1));tx=f'{n}/7';w=d.textlength(tx,font=ft('ExtraBold',44*s))
  d.rounded_rectangle([960*s-w-40*s,(51-31)*s,960*s,(51+31)*s],31*s,fill='#ffffff');d.text((960*s-w-20*s,cy),tx,font=ft('ExtraBold',44*s),fill=m if k!=4 else NAVY,anchor='lm')
  lenh=LENH[k] if k<7 else 'Đưa từng hệ vào cùng một mô hình';v=kep((t-.12)/.75);chu=lenh[:round(len(lenh)*v)];yb=141*s
  d.text((74*s,yb),'>',font=ft('ExtraBold',44*s),fill=m,anchor='lm');d.text((112*s,yb),chu,font=ft('SemiBold',44*s),fill=NAVY,anchor='lm')
  if v<1 or int(t*2.5)%2==0:x=112*s+d.textlength(chu,font=ft('SemiBold',44*s))+7*s;d.rectangle([x,yb-23*s,x+5*s,yb+23*s],fill=m)
  return im.resize((1080,HC+40),Image.BOX)
def dan(F,im,x,y,a=1.):
  A=np.asarray(im,'f4');h,w=A.shape[:2];x0,x1=max(0,x),min(1080,x+w)
  if x1<=x0:return F
  B=A[:,x0-x:x1-x];F[y:y+h,x0:x1]=to(F[y:y+h,x0:x1],B[...,:3],B[...,3]/255*a);return F
def day(T):  # dãy 7 AI
  s=2;im=Image.new('RGBA',(1080*s,96*s),(0,0,0,0));d=ImageDraw.Draw(im);X=[150+130*i for i in range(7)];y=48*s
  gop=T>=18;k=int((T-4)//2)
  d.line([X[0]*s,y,X[6]*s,y],fill='#c4d0dd',width=5*s)
  d.line([X[0]*s,y,X[6 if gop else min(6,k)]*s,y],fill='#8fa3b8',width=5*s)
  for i in range(7):
    x=X[i]*s;r=25.;m=M[i];xong=gop or i<k;dang=not gop and i==k;t=T-4-2*k
    if dang:r=25+15*(1-(1-kep(t/.18))**3)+4*math.exp(-t*7)*math.sin(min(t*18,3.14))
    if gop:
      u=T-18-.5*i;r=25+17*math.exp(-u*4) if u>=0 else 25
      if u>=0:d.ellipse([x-(r+11)*s,y-(r+11)*s,x+(r+11)*s,y+(r+11)*s],fill=m+'%02x'%int(110*math.exp(-u*3)))
    elif dang:d.ellipse([x-(r+7)*s,y-(r+7)*s,x+(r+7)*s,y+(r+7)*s],fill=m+'48')
    d.ellipse([x-r*s,y-r*s,x+r*s,y+r*s],fill=m if xong or dang else '#d3dce6',outline='#ffffff',width=3*s)
    ch='#ffffff' if i!=4 or not(xong or dang) else NAVY
    if xong:d.line([(x-11*s,y+0*s),(x-3*s,y+9*s),(x+12*s,y-9*s)],fill=ch,width=6*s,joint='curve')
    else:d.text((x,y),str(i+1),font=ft('ExtraBold',(44 if dang else 34)*s),fill=ch if dang else '#5f7389',anchor='mm')
  return im.resize((1080,96),Image.BOX)
def giay(L,T):
  I=np.broadcast_to(GIAY,L[0][0].shape+(3,)).copy();I=to(I,TR,L[8][0]*.3);I=to(I,KC,L[7][0]*.45)
  for h in range(7):I=to(I,XAM,L[h][0]*(.42 if h==2 else .30))
  gop=T>=18;ds=[(h,18+.5*i) for i,h in enumerate(TA)] if gop else [(TA[min(6,int((T-4)//2))],4+2*min(6,int((T-4)//2)))]
  for h,t0 in ds:
    if T<t0-.01:continue
    q=L[h];D=(T-t0+.03)/(.4 if gop else .85);ch=np.clip((D*1.15-q[2])/.05,0,1) if D<1.3 else 1.;m=C(MT[h]);dam=1. if not gop else math.exp(-max(0,T-t0-.35)*3)
    I=to(I,m,q[0]*ch*.8);I=to(I,m,np.clip(q[3]*1.3,0,1)*ch*.28*dam);I=to(I,m,q[1]*ch*dam)
    if D<1.3:I=to(I,m*.35+165,q[1]*np.clip(1-abs(D*1.15-q[2]-.04)/.05,0,1)*.7)
  return I
S.giay=giay
_t=[]
def the7(T):  # 7 thẻ AI nhỏ ở 3–4 giây
  s=2;im=Image.new('RGBA',(1080*s,190*s),(0,0,0,0));N=['Cấp thoát nước','HVAC','Tăng áp hút khói','PCCC','Điện','Điện nhẹ','BMS'];x,y=52,8;fo=ft('Bold',36*s)
  for i,n in enumerate(N):
    if i==3:x,y=52,96
    w=ImageDraw.Draw(im).textlength(n,font=fo)/s+84;u=(T-3-.1*i)/.16
    if u>0:
      z=.6+.4*(1-(1-kep(u))**3)+.07*math.sin(kep(u/1.6)*math.pi);a=kep(u*1.5);p=Image.new('RGBA',(round((w+20)*s),94*s),(0,0,0,0));d=ImageDraw.Draw(p)
      d.rounded_rectangle([12*s,10*s,(w+10)*s,84*s],37*s,fill='#1e467022');d.rounded_rectangle([10*s,6*s,(w+8)*s,78*s],36*s,fill='#ffffff',outline=M[i],width=4*s);robot(d,45*s,42*s,25*s,'#ffffff',M[i],s);d.text((78*s,42*s),n,font=fo,fill=NAVY,anchor='lm')
      q=p.resize((round(p.width*z),round(p.height*z)),Image.LANCZOS)
      if a<1:q.putalpha(q.getchannel('A').point(lambda v:int(v*a)))
      im.alpha_composite(q,(max(0,round((x-10+w/2+10)*s-q.width/2)),max(0,round((y+36+6)*s-q.height/2-6*s))))
    x+=w+16
  return im.resize((1080,190),Image.BOX)
LON=NHO=lon=None
def khung(f):
  global LON,NHO,lon
  T=f/30
  if f<120:
    F=np.array(Image.open(f'tam/k/{f:04d}.png').convert('RGB'),'f4');c=np.asarray(Image.open('tam/chu_c02.png').convert('RGBA'),'f4');F=to(F,c[...,:3],c[...,3]/255)
    if f>=90:F=dan(F,the7(T+.017),0,416)
    return Image.fromarray(np.clip(F+.5,0,255).astype('u1'))
  if LON is None:LON=S.nap();NHO=S.cat(LON)
  F=np.broadcast_to(np.array([247,250,253],'f4'),(1920,1080,3)).copy()
  a=np.asarray(Image.open(f'tam/k3/{f:04d}.png').convert('RGB'),'f4');v=np.clip(np.arange(990)/70,0,1);F[Y3:]=to(F[Y3:],a[5:995],np.repeat((v*v*(3-2*v))[:,None],1080,1))
  u=muot((T-4)/.6)
  if u>=1:I=np.zeros((1920,1080,3),'f4');I[R4[1]:R4[3],R4[0]:R4[2]]=giay(NHO,T);F=S.dan_giay(F,I,R4,20)
  else:
    if lon is None:lon=[[np.asarray(z,'f4')/255 for z in q] for q in LON]
    F=S.thu(F,lon,T,u)
  k=min(7,int((T-4+1e-6)//2));t=T-4-2*k;e=1-(1-kep((t+.034)/.22))**3
  if t<.22 and k:F=dan(F,the(k-1,2.),round(-1080*e),YC-4)
  F=dan(F,the(k,t),round(1080*(1-e)),YC-4)
  F=dan(F,day(T),0,YD-48)
  return Image.fromarray(np.clip(F+.5,0,255).astype('u1'))
if __name__=='__main__':
  if sys.argv[1]=='anh':
    K=[khung(round(float(t)*30)) for t in sys.argv[2].split(',')];n=min(5,len(K));A=Image.new('RGB',(n*740+20,-(-len(K)//n)*1300+20),(40,46,56))
    for i,k in enumerate(K):A.paste(k.resize((720,1280),Image.LANCZOS),(20+i%n*740,20+i//n*1300))
    A.save(sys.argv[3],quality=92)
  else:
    a,b,i,m=map(int,sys.argv[1:5]);os.makedirs('tam/g3',exist_ok=True)
    for f in range(a,b):
      if (f-a)%m==i:o=f'tam/g3/{f:04d}.png';khung(f).save(o+'.t','PNG',compress_level=1);os.rename(o+'.t',o)
