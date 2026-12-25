export PATH=/home/user/ffbin:$PATH
V=$(ls "/home/user/bankers/Bankers/Videos/Video 48"*/delivered/*v5.mp4 | head -1)
ffmpeg -v error -y -i "$V" -vf "fps=1/5,scale=300:-1,tile=8x2" -frames:v 1 out/ref48.jpg </dev/null
