# Lớp nét TỔNG mặt bằng hầm B1 -> tam/mb_<0..6 hệ, 7 tường cột>.png (R = nét, G = nét × thứ tự chạy), 20 px/m. Không chữ, không trục, không khung tên.
# HVAC lấy nét bản vẽ thật; các hệ khác và tường cột chiếu từ mô hình. tam/loai.json: danh sách cấu kiện không vẽ (đang để trống).
import os,json,pickle,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import binary_erosion,binary_fill_holes
os.chdir(os.path.dirname(os.path.abspath(__file__)))
B=(-22.,-38.,226.,74.);K=20;W,H=round((B[2]-B[0])*K),round((B[3]-B[1])*K)
px=lambda x,y:((x-B[0])*K,(B[3]-y)*K)
def lop():a=Image.new('L',(W,H),0);b=Image.new('L',(W,H),0);return a,b,ImageDraw.Draw(a),ImageDraw.Draw(b)
def luu(i,L):Image.merge('RGB',(L[0],L[1],Image.new('L',(W,H)))).save(f'tam/mb_{i}.png',compress_level=1)
tt=lambda x,y,e:int(1+254*min(1,max(0,.80*(x-B[0])/(B[2]-B[0])+.08*(1-(y-B[1])/(B[3]-B[1]))+.12*((e*.618)%1))))
def ve(L,p,w,o):
  L[2].line(p,fill=255,width=w,joint='curve');L[3].line(p,fill=o,width=w,joint='curve')
if __name__=='__main__':
  loai=set(json.load(open('tam/loai.json')));M=json.load(open('tam/meta.json'));T=np.array(M['EL'][3])
  doc=lambda t,n:(lambda a:a[a[:,0]==1])(np.fromfile(f'tam/dv_{t}.f32','<f4').reshape(-1,n))
  S,X,G=doc('seg',10),doc('box',15),doc('tri',12);an=np.array([i not in loai for i in range(len(T))])
  S,X,G=[a[an[a[:,2].astype(int)]&(T[a[:,2].astype(int)]!=5)] for a in(S,X,G)]
  for h in range(7):
    L=lop()
    if h==2:
      O,_=pickle.load(open('tam/hvac_net.pkl','rb'));thay=set();n=0
      for (l,b),Q in O.items():
        if not l.startswith('M.VK') or 'Control' in l or b in('*U2769','*U2771'):continue
        k=l[5:];w=3 if b is None and k in('Suplly Air','Exhaust Air','RAG','SAD AHU') else 2
        for q in Q:
          p=[(x/1000+1155.884,y/1000+454.613) for x,y in q]
          if len(p)<2:continue
          xs=[a[0] for a in p];ys=[a[1] for a in p]
          if min(xs)<-20.5 or max(xs)>224 or min(ys)<-36.5 or max(ys)>72:continue
          ww,hh=max(xs)-min(xs),max(ys)-min(ys);r=[p[0]]+[a for i,a in enumerate(p[1:]) if abs(a[0]-p[i][0])+abs(a[1]-p[i][1])>.01]
          if len(p)>40 and max(ww,hh)>12:continue  # viền mây, đường bao ghi chú
          ns=len({(round(a[0],2),round(a[1],2)) for a in p})
          if ns<=5 and len(p) in(4,5) and 1.7<ww<6 and .6<hh<6 and all(abs(p[i][0]-p[i+1][0])<.01 or abs(p[i][1]-p[i+1][1])<.01 for i in range(len(p)-1)):continue
          kk=(w,round(p[0][0],3),round(p[0][1],3),round(p[1][0],3),round(p[1][1],3),len(p))
          if kk in thay or len(r)<2:continue
          thay.add(kk);n+=1;ve(L,[px(*a) for a in r],w,tt(sum(xs)/len(xs),sum(ys)/len(ys),n))
      print('nét HVAC',n);luu(2,L);continue
    for s in S[S[:,1]==h]:
      w=max(2,round(s[9]*2*K));ve(L,[px(s[3],s[4]),px(s[6],s[7])],w,tt((s[3]+s[6])/2,(s[4]+s[7])/2,s[2]))
    for b in X[X[:,1]==h]:
      u,v=b[6:9]*b[12],b[9:12]*b[13];w_=np.cross(b[6:9],b[9:12])*b[14];c=b[3:5];P=[a[:2] for a in(u,v,w_)];P=sorted(P,key=lambda a:-abs(a[0])-abs(a[1]))[:2]
      q=[c+P[0]+P[1],c+P[0]-P[1],c-P[0]-P[1],c-P[0]+P[1]];q=[px(*a) for a in q];ve(L,q+q[:2],2,tt(c[0],c[1],b[2]))
    g=G[G[:,1]==h]
    for r in g:
      q=[px(r[i],r[i+1]) for i in(3,6,9)];o=tt(r[3],r[4],r[2]);
      # tam giác nằm ngang tô nhẹ, cạnh vẽ nét
      L[2].polygon(q,fill=110);L[3].polygon(q,fill=int(o*110/255))
    for r in g:
      q=[px(r[i],r[i+1]) for i in(3,6,9)];o=tt(r[3],r[4],r[2]);l=[(np.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]),i) for i in range(3)]
      for _,i in sorted(l)[:2]:ve(L,[q[i-1],q[i]],2,o)  # bỏ cạnh chéo dài nhất
    print(h,'xong');luu(h,L)
  # tường, cột: chỉ lấy đường viền mảnh như nhau cho mọi loại tường
  D=json.load(open('tam/bt_b1.json'));m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);bao=Image.new('L',(W,H),0);db=ImageDraw.Draw(bao)
  for g in('11','1','3'):
    a=np.array(D[g],'f4').reshape(-1,3,3)/100;a=a[(a[:,:,2].max(1)>-5)&(a[:,:,0].min(1)>-21.5)&(a[:,:,0].max(1)<225)&~((a[:,:,0].min(1)>190)&(a[:,:,1].max(1)<28))]
    for t in a:
      q=[px(x,y) for x,y,_ in t];d.polygon(q,fill=255,outline=255)
      if g!='11':db.polygon(q,fill=255,outline=255)
  M_=np.asarray(m)>0;vien=M_&~binary_erosion(M_,iterations=3);x=np.arange(W)/K+B[0];y=B[3]-np.arange(H)/K
  o=np.clip(1+254*(.85*(x[None]-B[0])/(B[2]-B[0])+.15*(1-(y[:,None]-B[1])/(B[3]-B[1]))),1,255)
  Image.merge('RGB',(Image.fromarray((vien*255).astype('u1')),Image.fromarray((vien*o).astype('u1')),Image.new('L',(W,H)))).save('tam/mb_7.png',compress_level=1)
  # chỉ giữ nét trong chu vi tầng
  F=binary_fill_holes(np.asarray(bao.filter(ImageFilter.MaxFilter(21)))>0);F&=~((x[None]>190)&(x[None]-y[:,None]>167));print('chu vi',F.mean())
  for h in range(8):
    a=np.asarray(Image.open(f'tam/mb_{h}.png')).copy();a[~(F if h<7 else ~((x[None]>190)&(x[None]-y[:,None]>167)))]=0;Image.fromarray(a).save(f'tam/mb_{h}.png',compress_level=1)
