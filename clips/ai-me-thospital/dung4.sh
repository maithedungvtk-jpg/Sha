#!/bin/bash
# Bản v4: bash dung4.sh [tên tệp ra]. Cần sẵn tam/g (0–59), tam/k3 (120–539) của các bản trước.
cd "$(dirname "$0")"; ra=${1:-ban-v4}; for x in $ra.mp4 $ra-nhe.mp4; do [ -e $x ] && { echo "đã có $x"; exit 1; }; done
[ -e tam/mb_7.png ] || python3 mat_bang.py; node dung4.js vt
for i in 0 1 2 3; do ( for l in 1 2 3; do node dung4.js khung 540 900 $i 4 5 && break; done ) > tam/k4_$i.log 2>&1 & done; wait
[ $(ls tam/k4/*.png | wc -l) = 360 ] || { echo "thiếu khung 3D"; exit 1; }
rm -rf tam/g4; mkdir tam/g4; python3 song4.py 60 61 0 1; for i in 0 1 2 3; do python3 song4.py 60 660 $i 4 & done; wait
for f in $(seq -f %04g 0 59); do ln tam/g/$f.png tam/g4/$f.png; done; for f in $(seq -f %04g 660 779); do ln tam/k4/$f.png tam/g4/$f.png; done
python3 chu4.py || exit 1; [ $(ls tam/g4/*.png | wc -l) = 900 ] || { echo "thiếu khung ghép"; exit 1; }
CH="-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -af volume=-0.3dB -c:a aac -b:a 320k -ar 48000 -t 30 -movflags +faststart"
V="-v error -y -framerate 30 -i tam/g4/%04d.png -i nhac.wav -map 0:v -map 1:a -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1 -c:v libx264 -profile:v high"
ffmpeg $V -preset slow -crf 16 -maxrate 30M -bufsize 45M $CH tam/$ra.mp4 && mv tam/$ra.mp4 $ra.mp4
ffmpeg $V -preset slow -crf 22 -maxrate 9M -bufsize 16M $CH tam/$ra-nhe.mp4 && mv tam/$ra-nhe.mp4 $ra-nhe.mp4
ls -la $ra*.mp4; echo HET
