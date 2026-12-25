# Đặt chữ lên khung 0–119 và 780–899 -> tam/g/%04d.png; các khung còn lại nối cứng từ tam/s, tam/k. Dừng nếu thiếu khung hoặc thiếu chữ.
import os,sys,numpy as np
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('tam/g',exist_ok=True)
C={k:Image.open(f'tam/chu_{k}.png').convert('RGBA') for k in('c01','c02','c12a','c12b')}
def dat(im,k,a=1.):
  c=C[k]
  if a<1:c=c.copy();c.putalpha(c.getchannel('A').point(lambda v:round(v*a)))
  im.paste(c,(0,0),c)
for f in range(900):
  o=f'tam/g/{f:04d}.png'
  if os.path.lexists(o):os.unlink(o)
  if 120<=f<660:os.link(f'tam/s/{f:04d}.png',o);continue
  if 660<=f<780:os.link(f'tam/k/{f:04d}.png',o);continue
  im=Image.open(f'tam/k/{f:04d}.png').convert('RGB')
  if f<120:dat(im,'c01' if f<60 else 'c02')
  else:
    if f>=840:dat(im,'c12b',min(1,(f-839)/15))
    dat(im,'c12a')
  h=(0,360,1080,450) if f>=780 else (0,280,1080,380)
  toi=(np.asarray(im.crop(h).convert('L'))<60).mean()
  if toi<.03:sys.exit(f'khung {f}: không thấy chữ ({toi:.3f})')
  im.save(o,compress_level=1)
print('đủ 900 khung')
