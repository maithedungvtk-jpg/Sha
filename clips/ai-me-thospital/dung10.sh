#!/bin/bash
# Bản v10: bash dung10.sh [tên tệp ra]. Cần sẵn mọi thứ của v8, v9 (tam/k8*, k9*, g8, g9: bash dung8.sh, dung9.sh <tên khác>) và khung 3D và bảng vị trí của v6 (tam/k6, tam/k6t, tam/vt6.json, tam/kl6.json: bash dung6.sh <tên khác>), tam/k3, tam/mb_*.png.
cd "$(dirname "$0")"; ra=${1:-ban-v10}; for x in $ra.mp4 $ra-nhe.mp4; do [ -e $x ] && { echo "đã có $x"; exit 1; }; done
[ $(ls tam/k6/*.png | wc -l) = 690 ] && [ $(ls tam/k6t/*.png | wc -l) = 60 ] || { echo "thiếu khung 3D v6"; exit 1; }
[ -e nhac45.wav ] || python3 nhac40.py c
for i in 0 1 2 3; do ( for l in 1 2 3; do node dung10.js khung $i 4 && break; done ) > tam/k10_$i.log 2>&1 & done; wait
node dung10.js vt
[ $(ls tam/k10/*.png | wc -l) = 150 ] && [ $(ls tam/k10s/*.png | wc -l) = 120 ] || { echo "thiếu khung 3D"; exit 1; }
rm -rf tam/g10; for i in 0 1 2 3; do python3 song10.py 0 1350 $i 4 & done; wait
[ $(ls tam/g10/*.png | wc -l) = 1350 ] || { echo "thiếu khung ghép"; exit 1; }
CH="-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -af volume=-0.3dB -c:a aac -b:a 320k -ar 48000 -t 45 -movflags +faststart"
V="-v error -y -framerate 30 -i tam/g10/%04d.png -i nhac45.wav -map 0:v -map 1:a -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1 -c:v libx264 -profile:v high -preset slow"
ffmpeg $V -crf 16 -maxrate 30M -bufsize 45M $CH tam/$ra.mp4 && mv tam/$ra.mp4 $ra.mp4
ffmpeg $V -crf 22 -maxrate 6800k -bufsize 13M $CH tam/$ra-nhe.mp4 && mv tam/$ra-nhe.mp4 $ra-nhe.mp4
ls -la $ra*.mp4; echo HET
