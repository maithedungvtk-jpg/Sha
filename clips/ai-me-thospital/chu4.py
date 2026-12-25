# Chữ cảnh cuối bản v4: khung 780–899 từ tam/k4 -> tam/g4; dừng nếu thiếu chữ
import os,sys,numpy as np
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__)));a=Image.open('tam/chu_c12a.png').convert('RGBA')
for f in range(780,900):
  im=Image.open(f'tam/k4/{f:04d}.png').convert('RGB');im.paste(a,(0,0),a)
  if (np.asarray(im.crop((0,360,1080,450)).convert('L'))<60).mean()<.03:sys.exit(f'khung {f}: không thấy chữ')
  o=f'tam/g4/{f:04d}.png'
  if os.path.exists(o):os.unlink(o)
  im.save(o,compress_level=1)
