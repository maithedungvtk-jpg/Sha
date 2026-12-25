#!/bin/bash
# Bản v6: bash dung6.sh [tên tệp ra]. Cần sẵn tam/k3 (120–539), tam/mb_*.png của các bản trước.
cd "$(dirname "$0")"; ra=${1:-ban-v6}; for x in $ra.mp4 $ra-nhe.mp4; do [ -e $x ] && { echo "đã có $x"; exit 1; }; done
[ -e nhac40b.wav ] || python3 nhac40.py b; node dung6.js vt || exit 1
for i in 0 1 2 3; do ( for l in 1 2 3; do node dung6.js khung 0 90 $i 4 && node dung6.js khung 600 1200 $i 4 && break; done ) > tam/k6_$i.log 2>&1 & done; wait
[ $(ls tam/k6/*.png | wc -l) = 690 ] && [ $(ls tam/k6t/*.png | wc -l) = 60 ] || { echo "thiếu khung 3D"; exit 1; }
rm -rf tam/g6; for i in 0 1 2 3; do python3 song6.py 0 1200 $i 4 & done; wait
[ $(ls tam/g6/*.png | wc -l) = 1200 ] || { echo "thiếu khung ghép"; exit 1; }
CH="-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -af volume=-0.3dB -c:a aac -b:a 320k -ar 48000 -t 40 -movflags +faststart"
V="-v error -y -framerate 30 -i tam/g6/%04d.png -i nhac40b.wav -map 0:v -map 1:a -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1 -c:v libx264 -profile:v high -preset slow"
ffmpeg $V -crf 16 -maxrate 30M -bufsize 45M $CH tam/$ra.mp4 && mv tam/$ra.mp4 $ra.mp4
ffmpeg $V -crf 22 -maxrate 7400k -bufsize 14M $CH tam/$ra-nhe.mp4 && mv tam/$ra-nhe.mp4 $ra-nhe.mp4
ls -la $ra*.mp4; echo HET
