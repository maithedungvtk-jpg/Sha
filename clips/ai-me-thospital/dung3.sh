#!/bin/bash
# Bản v3: bash dung3.sh <tệp ra không đuôi>. Khung 3D từng hệ (tam/k3) -> ghép (tam/g3) -> xuất bản đầy đủ và bản nhẹ. Khung 3D đã có thì bỏ qua.
cd "$(dirname "$0")"; ra=${1:-ban-v3}; for x in $ra.mp4 $ra-nhe.mp4; do [ -e $x ] && { echo "đã có $x"; exit 1; }; done
for i in 0 1 2 3; do ( for l in 1 2 3; do node dung3.js khung 120 660 $i 4 5 && break; done ) > tam/k3_$i.log 2>&1 & done; wait
[ $(ls tam/k3/*.png | wc -l) = 540 ] || { echo "thiếu khung 3D"; exit 1; }
rm -rf tam/g3; mkdir tam/g3; for i in 0 1 2 3; do python3 song3.py 60 660 $i 4 & done; wait
for f in $(seq -f %04g 0 59) $(seq -f %04g 660 899); do ln tam/g/$f.png tam/g3/$f.png; done
[ $(ls tam/g3/*.png | wc -l) = 900 ] || { echo "thiếu khung ghép"; exit 1; }
CH="-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -af volume=-0.3dB -c:a aac -b:a 320k -ar 48000 -t 30 -movflags +faststart"
V="-v error -y -framerate 30 -i tam/g3/%04d.png -i nhac.wav -map 0:v -map 1:a -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1 -c:v libx264 -profile:v high"
ffmpeg $V -preset slow -crf 16 -maxrate 30M -bufsize 45M $CH tam/$ra.mp4 && mv tam/$ra.mp4 $ra.mp4
ffmpeg $V -preset slow -crf 22 -maxrate 9M -bufsize 16M $CH tam/$ra-nhe.mp4 && mv tam/$ra-nhe.mp4 $ra-nhe.mp4
ls -la $ra*.mp4
