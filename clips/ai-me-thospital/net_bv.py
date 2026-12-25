# Lấy nét bản vẽ HVAC thật (tam/hvac_net.pkl) trong khu quay -> tam/net_hvac.js. Bỏ chữ, khung ghi chú, bảng, viền mây.
import pickle,json,collections,sys
B=(32.5,-8.5,76.0,24.8)
O,T=pickle.load(open('tam/hvac_net.pkl','rb'))
bo={'*U2769','*U2771'};out=[];n=collections.Counter();thay=[]
def giao(p):
  xs=[a[0] for a in p];ys=[a[1] for a in p];return max(xs)>B[0] and min(xs)<B[2] and max(ys)>B[1] and min(ys)<B[3]
for (l,b),L in O.items():
  if not l.startswith('M.VK') or 'Control' in l: continue
  k=l[5:]
  for q in L:
    p=[(x/1000+1155.884,y/1000+454.613) for x,y in q]
    if len(p)<2 or not giao(p): continue
    xs=[a[0] for a in p];ys=[a[1] for a in p];w=max(xs)-min(xs);h=max(ys)-min(ys)
    if b is None and 4<=len(p)<=6 and p and abs(p[0][0]-p[-1][0])<.02 and abs(p[0][1]-p[-1][1])<.02:
      thay.append((k,round(w,2),round(h,2)))
    ns=len({(round(a[0],2),round(a[1],2)) for a in p})
    if b in bo:
      n['van bỏ']+=1; continue
    if ns<=5 and len(p) in(4,5) and w>1.7 and .6<h and w<6 and h<6 and all(abs(p[i][0]-p[i+1][0])<.01 or abs(p[i][1]-p[i+1][1])<.01 for i in range(len(p)-1)): n['khung '+k+' '+str(b)]+=1; continue
    # giản lược: bỏ điểm cách dưới 1,5 cm
    r=[p[0]]
    for a in p[1:]:
      if abs(a[0]-r[-1][0])+abs(a[1]-r[-1][1])>.015: r.append(a)
    if len(r)<2: continue
    m=2 if k in('Suplly Air','Exhaust Air','RAG','SAD AHU') and b is None else 1 if b is None else 0
    out.append([m,[round(v,3) for a in r for v in a]]);n[(k,str(b) if b else '-')]+=1
seen=set();u=[]
for m,p in out:
  k=(m,tuple(p[:4]),len(p))
  if k in seen: continue
  seen.add(k);u.append([m,p])
open('tam/net_hvac.js','w').write('window.NET_HVAC='+json.dumps(u,separators=(',',':'))+';')
print(len(u),n.most_common(40));print(collections.Counter(thay).most_common(12))
