# Ghép bản v10, 1350 khung, 45 giây -> tam/g10/%04d.png (khung không đổi lấy lại từ tam/g9). python3 song10.py anh 3.7,5.2 <tệp> | python3 song10.py <từ> <đến> <mảnh> <số mảnh>
import sys,os,math,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
import song4 as R,song3 as V,song as S
from song import C,kep,muot,to,TA
from song3 import R4,MT,M,NAVY,ft,robot,dan
DO,XANH='#e5142a','#12a150';NOT5=[20,20.5,21,21.5,22,22.25,22.5];R.NOT=[t-2 for t in NOT5];R.S0=4.95;YC,HC,YD,Y3=648,152,858,920
TEN=V.TEN+['AI GỘP 7 HỆ','AI SOÁT VA CHẠM','AI NẮN TUYẾN','AI BÓC KHỐI LƯỢNG','AI TÌM LỖ CHỜ']
_s=R.sang
def sang(I,L,ds,T):  # lúc gộp: điện, điện nhẹ, BMS dùng nét mảnh để không che hệ khác
  if len(ds)<2:return _s(I,L,ds,T)
  for h,t0 in sorted(ds,key=lambda a:a[1]):
    if T<t0-.01:continue
    q=L[h];D=(T-t0+.04)/.45;c=R.chay(D,q[2]);m=C(MT[h]);dam=.25+.75*math.exp(-max(0,T-t0-.3)*3)
    if h>3 or h==1:I=to(I,m,np.clip(q[0]*1.1,0,1)*c*((.45 if h>3 else .7)+.3*dam));continue
    I=to(I,m,np.clip(q[3]*1.5,0,1)*c*.34*dam);I=to(I,m,np.clip(q[1]*1.25,0,1)*c*(.8 if h==3 else .92))
  return I
R.sang=sang
def cỡ(tx,k,cao,rong):
  s=cao
  while ft(k,s).getlength(tx)>rong:s-=1
  return s
_the={}
def the(k,xong=False):  # khung AI: hình máy, tên việc thật to; 0–6 thêm số thứ tự; từ 7 trở đi có dấu tích khi xong việc
  if (k,xong) in _the:return _the[k,xong]
  s=2;L=TEN[k].split('|');h=HC if len(L)<2 else 236;im=Image.new('RGBA',(1080*s,(h+40)*s),(0,0,0,0));sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).rounded_rectangle([40*s,14*s,1040*s,(h+10)*s],34*s,fill=100);im.paste((25,55,95,255),(0,0),sh.filter(ImageFilter.GaussianBlur(11*s)))
  d=ImageDraw.Draw(im);m=M[k] if k<7 else NAVY;ch='#ffffff' if k!=4 else NAVY;d.rounded_rectangle([40*s,4*s,1040*s,(4+h)*s],34*s,fill=m,outline='#ffffff',width=5*s);cy=4+h/2
  if k<7:
    robot(d,112*s,48*s,34*s,m,'#ffffff',s);d.text((112*s,116*s),f'{k+1}/7',font=ft('ExtraBold',52*s),fill=ch,anchor='mm');x0=188
  else:robot(d,112*s,cy*s,50*s,m,'#ffffff',s);x0=190
  rong=(960-x0-(0 if k<7 else 96));c=min(cỡ(t,'ExtraBold',90,rong) for t in L)
  for i,t in enumerate(L):d.text((x0*s,(cy+(i-(len(L)-1)/2)*c*1.12)*s),t,font=ft('ExtraBold',c*s),fill=ch,anchor='lm')
  if k>6:tich(d,922,cy,38,s,XANH if xong else '#3a5377','#ffffff' if xong else '#6d84a4')
  _the[k,xong]=im.resize((1080,h+40),Image.BOX);return _the[k,xong]
def tich(d,x,y,r,s,nen,net='#ffffff'):
  d.ellipse([(x-r)*s,(y-r)*s,(x+r)*s,(y+r)*s],fill=nen);d.line([((x-r*.46)*s,(y+r*.02)*s),((x-r*.12)*s,(y+r*.36)*s),((x+r*.48)*s,(y-r*.36)*s)],fill=net,width=round(r*.24*s),joint='curve')
def sai(d,x,y,r,s):
  d.ellipse([(x-r)*s,(y-r)*s,(x+r)*s,(y+r)*s],fill=DO)
  for u in(-1,1):d.line([((x-r*.38)*s,(y-u*r*.38)*s),((x+r*.38)*s,(y+u*r*.38)*s)],fill='#ffffff',width=round(r*.24*s))
def day(T):  # dãy 7 AI; T theo giờ v5
  s=2;im=Image.new('RGBA',(1080*s,116*s),(0,0,0,0));d=ImageDraw.Draw(im);X=[150+130*i for i in range(7)];y=58*s;gop=T>=20;k=int((T-6+1e-6)//2)
  d.line([X[0]*s,y,X[6]*s,y],fill='#c4d0dd',width=6*s);d.line([X[0]*s,y,X[6 if gop else k]*s,y],fill='#8fa3b8',width=6*s)
  for i in range(7):
    x=X[i]*s;m=M[i];u=T-NOT5[i];r=27.;dang=not gop and i==k;co=(i<k) if not gop else True
    if gop and u>=0:r=27+17*math.exp(-u*4);d.ellipse([x-(r+11)*s,y-(r+11)*s,x+(r+11)*s,y+(r+11)*s],fill=m+'%02x'%int(110*math.exp(-u*3)))
    if dang:t=T-6-2*k;r=40+6*math.exp(-t*7);d.ellipse([x-(r+8)*s,y-(r+8)*s,x+(r+8)*s,y+(r+8)*s],fill=m+'48')
    d.ellipse([x-r*s,y-r*s,x+r*s,y+r*s],fill=m if co or dang else '#d3dce6',outline='#ffffff',width=3*s);ch='#ffffff' if i!=4 else NAVY
    if co and not dang:d.line([(x-12*s,y),(x-3*s,y+10*s),(x+13*s,y-10*s)],fill=ch,width=7*s,joint='curve')
    elif dang:d.text((x,y),str(i+1),font=ft('ExtraBold',54*s),fill=ch,anchor='mm')
  return im.resize((1080,116),Image.BOX)
def the7(T):  # 7 thẻ AI ở 3,3–4,2
  s=2;im=Image.new('RGBA',(1080*s,310*s),(0,0,0,0));N=['Cấp thoát nước','HVAC','Tăng áp hút khói','PCCC','Điện','Điện nhẹ','BMS'];x,y=48,8;fo=ft('Bold',50*s)
  for i,n in enumerate(N):
    if i in(2,4):x=48;y+=100
    w=fo.getlength(n)/s+112;u=(T-3.25-.12*i)/.16
    if u>0:
      z=.6+.4*(1-(1-kep(u))**3)+.07*math.sin(kep(u/1.6)*math.pi);a=kep(u*1.5);p=Image.new('RGBA',(round((w+20)*s),110*s),(0,0,0,0));d=ImageDraw.Draw(p)
      d.rounded_rectangle([12*s,10*s,(w+10)*s,98*s],44*s,fill='#1e467022');d.rounded_rectangle([10*s,6*s,(w+8)*s,92*s],43*s,fill='#ffffff',outline=M[i],width=5*s);robot(d,56*s,49*s,31*s,'#ffffff',M[i],s);d.text((98*s,49*s),n,font=fo,fill=NAVY,anchor='lm')
      q=p.resize((round(p.width*z),round(p.height*z)),Image.LANCZOS)
      if a<1:q.putalpha(q.getchannel('A').point(lambda v:int(v*a)))
      im.alpha_composite(q,(max(0,round((x+w/2)*s-q.width/2)),max(0,round((y+51)*s-q.height/2))))
    x+=w+14
  return im.resize((1080,310),Image.BOX)
def tieu(tx,c,y,k='ExtraBold',nen=True):  # thẻ chữ lớn, các dòng cách nhau bằng |
  s=2;L=tx.split('|');im=Image.new('RGBA',(1080*s,(len(L)*round(c*1.14)+80)*s),(0,0,0,0));d=ImageDraw.Draw(im)
  if nen:w=max(ft(k,c).getlength(t) for t in L);d.rounded_rectangle([48*s,6*s,(48+w+60)*s,(len(L)*c*1.14+46)*s],28*s,fill='#fffffff2')
  for i,t in enumerate(L):d.text((78*s if nen else 500*s,(26+c*.57+i*c*1.14)*s),t,font=ft(k,c*s),fill=NAVY,anchor='lm' if nen else 'mm')
  return im.resize((1080,im.height//2),Image.BOX)
DONG=[(0,'Thoát nước rửa D200','239,218 m'),(2,'Ống gió thải 200x200','285,375 m'),(1,'Sprinkler DN150 (vòng khu, nhánh)','2.167,18 m'),(4,'Đèn panel 600x600','1.065 bộ')];NK=[29,29.28,29.56,29.85];YB,HB=842,170
_kl=[]
def net_kl():  # đoạn trục thật của từng cấu kiện trong 4 dòng, lấy từ hình học mô hình
  if not _kl:
    K=json.load(open('tam/kl6.json'));S_=np.fromfile('tam/dv_seg.f32','<f4').reshape(-1,10);X=np.fromfile('tam/dv_tri.f32','<f4').reshape(-1,12);X=X[X[:,0]==1];bb=np.fromfile('tam/bb.bin','f4').reshape(-1,6)
    for k,a in enumerate(K):
      if k in(0,2):_kl.append(S_[np.isin(S_[:,2],a)][:,3:9])
      elif k==1:
        o=[]
        for i in a:
          p=X[X[:,2]==i][:,3:].reshape(-1,3)
          if len(p):
            c=p.mean(0);w,v=np.linalg.eigh(np.cov((p-c).T));t=(p-c)@v[:,2];o.append([*(c+v[:,2]*t.min()),*(c+v[:,2]*t.max())])
        _kl.append(np.array(o))
      else:c=(bb[a,:3]+bb[a,3:])/2;_kl.append(np.hstack([c,c]))
  return _kl
def chieu(M_,p):q=np.hstack([p,np.ones((len(p),1))])@np.array(M_).reshape(4,4);return np.stack([(q[:,0]/q[:,3]+1)*540,(1-q[:,1]/q[:,3])*280+350],1)
def to_dam(F,T,M_):
  def g(d,s):
    for k,p in enumerate(net_kl()):
      u=T-NK[k]
      if u<0:continue
      m=MT[DONG[k][0]];A,B=chieu(M_,p[:,:3]),chieu(M_,p[:,3:]);w=(7 if k!=3 else 5)+5*math.exp(-u*7)
      for a,b in zip(A,B):
        if k==3:d.ellipse([(a[0]-w)*s,(a[1]-w*.8)*s,(a[0]+w)*s,(a[1]+w*.8)*s],fill=m)
        else:d.line([*(a*s),*(b*s)],fill=m,width=round(w*s));[d.ellipse([q[0]*s-w,q[1]*s-w,q[0]*s+w,q[1]*s+w],fill=m) for q in(a,b)]
  return lop(F,g)
def dau(M_):  # điểm bay ra của từng dòng: cấu kiện dài nhất gần giữa mặt bằng
  o=[]
  for p in net_kl():l=np.linalg.norm(p[:,3:]-p[:,:3],axis=1)-abs(p[:,0]-95)*.05;i=int(l.argmax());o.append(chieu(M_,((p[i,:3]+p[i,3:])/2)[None])[0]-[0,350])
  return o
def bang(F,T,vt):  # bảng khối lượng: thẻ màu bay từ cấu kiện vào dòng
  s=2;im=Image.new('RGBA',(1080*s,708*s),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle([40*s,4*s,1040*s,(4+4*HB)*s],30*s,fill='#ffffff',outline='#c9d6e4',width=3*s)
  for i,(h,a,q) in enumerate(DONG):
    y=4+i*HB
    if i:d.line([60*s,y*s,1020*s,y*s],fill='#dbe4ee',width=2*s)
    v=kep((T-NK[i]-.3)/.1)
    if v<=0:continue
    m=MT[h];d.rounded_rectangle([60*s,(y+16)*s,76*s,(y+HB-16)*s],8*s,fill=m)
    d.text((98*s,(y+51)*s),a,font=ft('Bold',52*s),fill=NAVY,anchor='lm',features=['-calt'])
    d.text((960*s,(y+120)*s),q,font=ft('ExtraBold',60*s),fill=NAVY,anchor='rm',features=['-kern'])
  F=dan(F,im.resize((1080,708),Image.BOX),0,YB-4);im=Image.new('RGBA',(1080,1920),(0,0,0,0));d=ImageDraw.Draw(im);co=0
  for i,(h,a,q) in enumerate(DONG):
    u=(T-NK[i])/.36
    if 0<=u<1.25:  # viên màu dạt sang mép trái rồi rơi xuống, thu lại thành vạch màu đầu dòng, không đè chữ và số
      x0,y0=vt[i][0],vt[i][1]+350;x1,y1=68,YB+i*HB+HB/2;al=int(255*(1-kep((u-1)/.25)));m=tuple(int(v) for v in C(MT[h]));co=1
      di=lambda g:(x0+(x1-x0)*muot(g/.62),y0+(y1-y0)*muot((g-.3)/.7))
      for j in range(8):xx,yy=di(u-j*.035);r=max(3,(20-2*j)*(1-.6*kep(u)));d.ellipse([xx-r,yy-r,xx+r,yy+r],fill=(*m,int(al*.35)))
      x,y=di(u);e=muot(u/.62);w=60*(1-e)+8*e;t=26*(1-e)+(HB/2-16)*e;r=min(w,t);d.rounded_rectangle([x-w-4,y-t-4,x+w+4,y+t+4],r+4,fill=(255,255,255,al));d.rounded_rectangle([x-w,y-t,x+w,y+t],r,fill=(*m,al))
  return dan(F,im,0,0) if co else F
_da=[]
def ten_da(tx="TỔ HỢP BỆNH VIỆN T'HOSPITAL",x0=32,x1=960,k=-.03):  # tên dự án một dòng, cỡ lớn nhất lọt x0–x1
  if not _da:
    s=2;rong=lambda c:ft('ExtraBold',c*s).getlength(tx)/s+k*c*(len(tx)-1);c=100
    while rong(c)>x1-x0:c-=.5
    fo=ft('ExtraBold',c*s);im=Image.new('RGBA',(1080*s,120*s),(0,0,0,0));d=ImageDraw.Draw(im);x=x0*s
    for i,g in enumerate(tx):d.text((x,60*s),g,font=fo,fill=NAVY,anchor='lm');x+=fo.getlength(tx[i:i+2])-fo.getlength(tx[i+1:i+2])+k*c*s
    print('cỡ tên dự án',c) if __name__=='__main__' and sys.argv[1]=='anh' else 0;_da.append(im.resize((1080,120),Image.BOX))
  return _da[0]
def lop(F,ve_):  # vẽ nét khử răng cưa trên cả khung
  im=Image.new('RGBA',(2160,3840),(0,0,0,0));ve_(ImageDraw.Draw(im),2);return dan(F,im.resize((1080,1920),Image.BOX),0,0)
doc=lambda p:np.array(Image.open(p).convert('RGB'),'f4')
def mo_tren(F,h=300):  # nền sáng sau khung chữ
  a=(1-np.clip((np.arange(1920)-h)/260,0,1))**2*.85;return to(F,C('#ffffff'),np.repeat(a[:,None],1080,1))
Lo=vt=None
DOI=[(420,480),(540,612),(765,840),(1020,1095),(1095,1170)]
def K9(k,f):
  k=k.replace('k','');return next((a for a in(f'tam/k{n}{k}/{f:04d}.png' for n in(10,9)) if os.path.exists(a)),f'tam/k8{k}/{f:04d}.png')
vt8=None;V9=[(32.5,-8.5,76,24.8)]+[(x-a,y-b,x+a,y+b) for x,y,a,b in((117,3,9,9),(25,-4,11,9),(78.3,-14,7.5,6.5),(55,60,9,7),(62.3,27.2,6,5.2),(168.3,45.65,6,5.2))]
def khung(f):  # khung v8. Cảnh đổi: 0–89, 240–599, 690–1019, 1095–1169; còn lại là nội dung v6 (từ 840 dời 150 khung)
  global vt8
  if f<90 or 690<=f<840:return Image.open(K9('k',f)).convert('RGB')
  if 180<=f<600:  # khung khoanh vùng trên bản vẽ chạy theo chỗ quay của từng hệ
    k,t=divmod(f/30-6+1e-6,2);k=int(k);u=muot(t/.4) if k else 1;R.KA=tuple(a+(b-a)*u for a,b in zip(V9[max(0,k-1)],V9[k]))
  if vt8 is None and f>=840:vt8=json.load(open('tam/vt10.json'))
  if 840<=f<1020:return anh(vacham(f))
  if 1095<=f<1170:return anh(locho(f))
  return khung6(f if f<690 else f-150)
anh=lambda F:Image.fromarray(np.clip(F+.5,0,255).astype('u1'))
def vacham(f):
  T=f/30;F=doc(K9('k',f));p=np.array(vt8[str(f)]);lo,hi=p.min(0),p.max(0);x,y=(lo+hi)/2;R0=np.hypot(*(p-(x,y)).T).max()+46;w=muot((T-32.5)/.28);u=kep((T-29.05)/.2);xong=T>=31.4-1e-6
  if w>0:  # cạnh nhau: trái = trước, phải = sau; lấy dải 540 px có cụm ống ở giữa
    A=doc(K9('t',f));x0=int(np.clip(round(x)-270,0,540));G=F.copy();c=round(540*w);sx=round(x0*w);G[:,c:]=F[:,sx:sx+1080-c];G[:,:c]=A[:,x0+540-c:x0+540]
    F=G;F[:,max(0,c-5):c+5]=255
  F=mo_tren(F)
  if w<=0 and u>0:
    mau=XANH if xong else DO;n=1+.35*(1-muot(u))+.05*math.exp(-abs(T-29.55)*14)+(.08*math.exp(-(T-31.4)*9) if xong else 0);r=R0*n
    F=lop(F,lambda d,s:(R.vong(d,x,y,r,mau,s,u),(tich(d,x+r*.72,y-r*.72,66,s,XANH) if xong else sai(d,x+r*.72,y-r*.72,66*(1-kep((T-31)/.12)),s) if T<31.11 else 0) if T>29.3 else 0))
  elif w>=1:F=lop(F,lambda d,s:(sai(d,110,1330,66,s),tich(d,650,1330,66,s,XANH)))
  return dan(F,the(9,xong) if T>=31 else the(8,T>=29.3),0,260)
def locho(f):
  T=f/30;F=mo_tren(doc(K9('k',f)));P=[np.array(q) for q in vt8[str(f)]]
  def g(d,s):
    a=kep((T-37.4)/.15);xm=min(np.mean([q[:,0].mean() for q in P])+40,820);y=max(q[:,1].max() for q in P)+215
    if a>0:
      for q in P:
        e=q[q[:,1].argmax()]
        for w_,m in((15,'#ffffff'),(8,NAVY)):d.line([(xm*s,y*s),(e[0]*s,(e[1]+8)*s)],fill=m,width=w_*s)
    for j,q in enumerate(P):
      u=(T-36.75-.18*j)/.16
      if u<=0:continue
      c=q.mean(0);z=1+.8*(1-muot(u));p=[tuple((c+(k-c)*z)*s) for k in q];p+=p[:2]
      for w_,m in((26,'#ffffff'),(16,XANH)):d.line(p,fill=m,width=w_*s,joint='curve')
    if a>0:
      z=.7+.3*muot(a);fo=ft('ExtraBold',round(100*z*s));w=fo.getlength('Ø190')/s/2+44;h=70*z
      d.rounded_rectangle([(xm-w)*s,(y-h)*s,(xm+w)*s,(y+h)*s],h*s,fill='#ffffff');d.rounded_rectangle([(xm-w+7)*s,(y-h+7)*s,(xm+w-7)*s,(y+h-7)*s],(h-7)*s,fill=NAVY);d.text((xm*s,y*s),'Ø190',font=fo,fill='#ffffff',anchor='mm')
  return dan(lop(F,g),the(11,T>=37.75),0,260)
def khung6(f):  # mốc giờ theo bản 40 giây
  global Lo,vt
  T=f/30
  if f<90:return Image.open(f'tam/k6/{f:04d}.png').convert('RGB')
  if Lo is None and T<23:Lo=R.nap()
  if vt is None and f>=690:vt=json.load(open('tam/vt6.json'))
  if f<180:
    T4=T-.8 if T<4.2 else 3.4+(T-4.2)*.2/1.4 if T<5.6 else T-2;R.TX=101.75+300/4.95*(1-muot((T4-3.62)/.4));F=R.to_giay(np.zeros((1920,1080,3),'f4'),Lo,T4);a=(1-kep((T-5.62)/.1))
    if T4>3.62:F0=np.broadcast_to(np.array([247,250,253],'f4'),(1920,1080,3)).copy();F=R.to_giay(F0,Lo,T4)
    if a>0:F=dan(F,tieu('7 HỆ, MỖI HỆ MỘT AI',82,0),0,250,a);F=dan(F,the7(T),0,392,a)
  elif f<690:
    F=np.broadcast_to(np.array([247,250,253],'f4'),(1920,1080,3)).copy();a=doc(f'tam/k3/{f-60:04d}.png' if f<240 else K9('s',f) if f<600 else f'tam/k6/{f:04d}.png');v=np.clip(np.arange(1000)/70,0,1);v=np.repeat((v*v*(3-2*v))[:,None],1080,1)
    if f<600:v=v*kep((T-5.98)/.13)
    F[Y3:]=to(F[Y3:],a[:1000],v);R.TX=101.75;F=R.to_giay(F,Lo,T-2);k=min(7,int((T-6+1e-6)//2));F=dan(F,the(k,T>=22.7),0,YC-4);F=dan(F,day(T),0,YD-58)
    t=T-6-2*k
    if k<7 and t<.1:F[YC:YC+HC,45:1035]=to(F[YC:YC+HC,45:1035],C('#ffffff'),np.full((HC,990),.35*(1-t/.1)))
  elif f<870:
    F=doc(f'tam/k6/{f:04d}.png');q=vt[str(f)];sau=T>=26;w=muot((T-27.5)/.28);u=kep((T-24.05)/.2)
    if w>0:  # cạnh nhau: trái = trước, phải = sau
      A=doc(f'tam/k6t/{f:04d}.png');x0=round(300*w);G=F.copy();c=round(1080-540*w);G[:,c:]=F[:,x0:x0+1080-c];G[:,:c]=A[:,300+540-c:840] if c<=840 else np.pad(A[:,:840],((0,0),(c-840,0),(0,0)),'edge')
      F=G;F[:,max(0,c-5):c+5]=255
    F=mo_tren(F)
    if w<=0:
      m=muot((T-26)/.5);xong=T>=26.4-1e-6;x=q[0][0]*(1-m)+q[1][0]*m;y=q[0][1]*(1-m)+q[1][1]*m;mau=XANH if xong else DO;n=1+.7*(1-muot(u))+.07*math.exp(-abs(T-24.55)*14)+(.12*math.exp(-(T-26.4)*9) if xong else 0);r=215*n
      if u>0:F=lop(F,lambda d,s:(R.vong(d,x,y,r,mau,s,u),(tich(d,x+r*.76,y-r*.76,58,s,XANH) if xong else sai(d,x+r*.76,y-r*.76,58*(1-kep((T-26)/.12)),s) if T<26.11 else 0) if T>24.3 else 0))
    elif w>=1:F=lop(F,lambda d,s:(sai(d,120,1400,66,s),tich(d,660,1400,66,s,XANH)))
    F=dan(F,the(9,T>=26.4-1e-6) if sau else the(8,T>=24.3),0,260)
  elif f<945:
    F=np.full((1920,1080,3),255.,'f4');F[350:910]=doc(f'tam/k6/{f:04d}.png');F=to_dam(F,T,vt[str(f)]);F=bang(F,T,dau(vt[str(f)]));F=dan(F,the(10,T>=30.3),0,260)
  elif f<1020:
    F=mo_tren(doc(f'tam/k6/{f:04d}.png'));P=vt[str(f)];thu=sorted(range(6),key=lambda i:np.mean([p[0] for p in P[i]]))
    def g(d,s):
      for j,i in enumerate(thu):
        u=(T-31.85-.14*j)/.16
        if u<=0:continue
        c=np.mean(P[i],0);z=1+.8*(1-muot(u));p=[tuple((c+(np.array(a)-c)*z)*s) for a in P[i]];p+=p[:2]
        for w_,m in((17,'#ffffff'),(10,XANH)):d.line(p,fill=m,width=w_*s,joint='curve')
      for nhom,tx,t0 in(([i for i in thu if i>1],'Ø370',32.75),([i for i in thu if i<2],'Ø430',32.95)):
        a=kep((T-t0)/.15)
        if a<=0:continue
        e=[min(P[i],key=lambda q:q[1]) for i in nhom];xm=np.mean([q[0] for q in e]);xm=min(xm,850);y=min(q[1] for q in e)-(170 if nhom[0]>1 else 150);y=max(y,580);fo=ft('ExtraBold',72*s);w=fo.getlength(tx)/s/2+34
        for q in e:d.line([(xm*s,y*s),(q[0]*s,(q[1]-6)*s)],fill='#ffffff',width=11*s);
        for q in e:d.line([(xm*s,y*s),(q[0]*s,(q[1]-6)*s)],fill=NAVY,width=5*s)
        d.rounded_rectangle([(xm-w)*s,(y-52)*s,(xm+w)*s,(y+52)*s],52*s,fill='#ffffff');d.rounded_rectangle([(xm-w+6)*s,(y-46)*s,(xm+w-6)*s,(y+46)*s],46*s,fill=NAVY);d.text((xm*s,y*s),tx,font=fo,fill='#ffffff',anchor='mm')
    F=lop(F,g);F=dan(F,the(11,T>=32.75),0,260)
  else:F=dan(mo_tren(doc(f'tam/k6/{f:04d}.png'),330),ten_da(),0,396)
  return Image.fromarray(np.clip(F+.5,0,255).astype('u1'))
if __name__=='__main__':
  if sys.argv[1]=='anh':
    Q=[khung(round(float(t)*30)) for t in sys.argv[2].split(',')];n=min(5,len(Q));A=Image.new('RGB',(n*560+20,-(-len(Q)//n)*980+20),(40,46,56))
    for i,k in enumerate(Q):A.paste(k.resize((540,960),Image.LANCZOS),(20+i%n*560,20+i//n*980))
    A.save(sys.argv[3],quality=92)
  else:
    a,b,i,m=map(int,sys.argv[1:5]);os.makedirs('tam/g10',exist_ok=True)
    CU=[*range(90,240),*range(600,690),*range(1170,1350)]  # khung giống hệt v7: lấy lại từ tam/g7 nếu còn
    for f in range(a,b):
      if (f-a)%m==i:o=f'tam/g10/{f:04d}.png';g=f"tam/g9/{f:04d}.png";os.link(g,o) if not any(a<=f<b for a,b in DOI) and os.path.exists(g) else (khung(f).save(o+'.t','PNG',compress_level=1),os.rename(o+'.t',o))
