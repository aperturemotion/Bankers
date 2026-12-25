export PATH=/home/user/ffbin:$PATH
A=$(ls "/home/user/bankers/Bankers/Videos/Video 47 — Equifax Glitch/delivered/"*v4.mp4); B=$(ls "/home/user/bankers/Bankers/Videos/Video 41 — Buffett Fortune/delivered/"*v3.mp4)
for s in 02 09 16 24 32 41 50 60; do ffmpeg -v error -y -ss $s -i "$A" -frames:v 1 -vf scale=400:-1 out/ref47_$s.jpg </dev/null; done
for s in 01 06 14 22 30 38 48 58; do ffmpeg -v error -y -ss $s -i "$B" -frames:v 1 -vf scale=400:-1 out/ref41_$s.jpg </dev/null; done
for v in 47 41; do ffmpeg -v error -y -pattern_type glob -i "out/ref${v}_*.jpg" -vf "tile=8x1" -frames:v 1 out/refs$v.jpg </dev/null; done
