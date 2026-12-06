#!/bin/bash
# rev 22 (2026-12-06): fetchseg.sh <url> <start_s> <dur_s> <out> — ONE continuous `-c copy` read of a long remote video (V42: the 3.5-h
# Senate hearing on Commons), never parallel, never per-frame seeks (AV1 broke on them and they drew HTTP 429). A 429 is waited out with
# long pauses (WAITS, seconds; the first wait is skipped with WAITS="0 240 …"), never worked around. Decode the segment locally afterwards.
U="$1"; shift
for wait in ${WAITS:-120 240 420 600 900}; do
  sleep $wait
  /home/user/ffbin/ffmpeg -v error -user_agent "Mozilla/5.0 (compatible; research-bot/1.0)" -ss $1 -i "$U" -t $2 -c copy -y "$3" </dev/null 2>$3.err
  if [ -s "$3" ] && /home/user/ffbin/ffprobe -v error "$3" >/dev/null 2>&1; then echo "OK after wait $wait: $(du -h $3)"; exit 0; fi
  echo "try after $wait failed: $(grep -m1 Error $3.err)"; rm -f "$3"
done
exit 1
