set -x
cd /root
(DEBIAN_FRONTEND=noninteractive apt-get update -qq && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq libnss3 libatk1.0-0t64 libatk-bridge2.0-0t64 libcups2t64 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libasound2t64 libpango-1.0-0 libcairo2 libxshmfence1 fonts-liberation libvulkan1 libegl1 libgl1 libgles2 ffmpeg >/root/apt.log 2>&1; echo APT_DONE $?) &
curl -fsSL https://nodejs.org/dist/v22.12.0/node-v22.12.0-linux-x64.tar.gz -o node.tgz && tar xzf node.tgz && ln -sf /root/node-v22.12.0-linux-x64/bin/* /usr/local/bin/
mkdir -p /root/v47 && cd /root/v47 && curl -fsSL https://d2ol7oe51mr4n9.cloudfront.net/user_3M5chM41ZjEwa7mWghJrFnnCkJA/__PIC__ -o pic.tgz && tar xzf pic.tgz
npm ci --no-audit --no-fund > /root/npm.log 2>&1; echo NPM_DONE $?
(npx remotion browser ensure > /root/br.log 2>&1; echo BR_DONE $?) &
node scratchpad/gpubundle.mjs /root/bundle > /root/bundle.log 2>&1; echo BUNDLE_DONE $?
wait
CH=$(find /root/v47/node_modules/.remotion -name chrome-headless-shell -type f | head -1); echo CH=$CH
MISS=$(ldd "$CH" | grep "not found"); echo "MISSING=[$MISS]"
ffmpeg -version | head -1 || echo NOFFMPEG
if [ -n "$MISS" ] || ! command -v ffmpeg; then echo SETUP_FAIL; exit 1; fi
echo SETUP_OK
for r in "0-346 347-693" "694-1039 1040-1385" "1386-1731 1732-2077"; do n=$((n+1)); SERVE=/root/bundle setsid nohup node scratchpad/gpuprev.mjs angle-egl 0.5 $r > /root/r$n.log 2>&1 < /dev/null & sleep 3; done
sleep 40; nvidia-smi --query-gpu=utilization.gpu,memory.used --format=csv; ps -eo pcpu,comm | sort -rn | head -4
while [ $(grep -l PREV_DONE /root/r1.log /root/r2.log /root/r3.log 2>/dev/null | wc -l) -lt 3 ]; do sleep 5; if ! pgrep -x node >/dev/null; then echo RENDER_STOPPED; break; fi; done
ls -la prev
cd prev && ls p_*.mp4 | sort | sed "s/.*/file '&'/" > list.txt && ffmpeg -loglevel error -y -f concat -safe 0 -i list.txt -c copy /root/v47prev.mp4; cd /root
N=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 v47prev.mp4 | tr -dc 0-9); echo FRAMES=$N
if [ "$N" != "2078" ]; then echo FRAMECOUNT_BAD; exit 1; fi
tar cf /root/v47prev.tar v47prev.mp4 && curl -s -o /dev/null -w "PUT %{http_code}\n" -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" --data-binary @/root/v47prev.tar '__PUT__'
echo ALL_DONE
