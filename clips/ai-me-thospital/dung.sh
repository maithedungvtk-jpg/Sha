#!/bin/bash
# Dựng bản đầy đủ. bash dung.sh khung  -> 900 khung vào tam/k (ngắt được, chạy lại tiếp tục)   |   bash dung.sh ghep [tệp ra] -> ghép chữ, nhạc
cd "$(dirname "$0")"; set -u
if [ "$1" = khung ]; then
  [ -f tam/trang.html ] || node dung.js trang; [ -f tam/net_hvac.js ] || python3 -I net_bv.py
  for i in 0 1 2 3; do ( for lan in 1 2 3; do node dung.js khung 0 841 $i 4 5 && break; done ) > tam/khung_$i.log 2>&1 & done; wait
  # từ khung 840 (giây 28,0) máy đứng yên: các khung sau giống hệt
  for f in $(seq 841 899); do cp -n tam/k/0840.png tam/k/0$f.png; done; ls tam/k/*.png | wc -l
fi
if [ "$1" = ghep ]; then
  ra=${2:-ban-v1.mp4}; [ -e "$ra" ] && { echo "đã có $ra, không ghi đè"; exit 1; }
  node chu.js > tam/chu.log || exit 1
  for i in 0 1 2 3; do python3 song.py 120 660 $i 4 & done; wait
  rm -rf tam/g; mkdir -p tam/g; for f in $(seq -f %04g 0 899); do q=tam/k/$f.png; [ -f tam/s/$f.png ] && q=tam/s/$f.png; [ -f $q ] || { echo "thiếu khung $f"; exit 1; }; ln $q tam/g/$f.png; done
  [ $(ls tam/s/*.png | wc -l) = 540 ] || { echo "thiếu khung ghép 4–22 giây"; exit 1; }
  in=(); fc="[0:v]format=gbrp[v0];"; n=0
  them(){ n=$((n+1)); in+=(-i "tam/chu_$1.png"); fc+="[v$((n-1))][$((n+1)):v]overlay=format=gbrp:enable='between(n,$2,$3)'[v$n];"; }
  them c01 0 59; them c02 60 119   # 120–659: chữ đã nằm trong tam/s
  # lớp sáng thêm khi hình dừng: hiện dần 28,0 → 28,5
  n=$((n+1)); in+=(-loop 1 -framerate 30 -t 30 -i tam/chu_c12b.png); fc+="[$((n+1)):v]format=rgba,fade=t=in:st=28:d=0.5:alpha=1[l];[v$((n-1))][l]overlay=format=gbrp:enable='gte(n,840)':shortest=1[v$n];"
  them c12a 780 899
  fc+="[v$n]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1[v]"
  ffmpeg -v warning -y -framerate 30 -i tam/g/%04d.png -i nhac.wav "${in[@]}" -filter_complex "$fc" -map '[v]' -map 1:a -frames:v 900 -t 30 -r 30 -c:v libx264 -preset slow -crf 16 -maxrate 30M -bufsize 45M -profile:v high -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$ra"
fi
