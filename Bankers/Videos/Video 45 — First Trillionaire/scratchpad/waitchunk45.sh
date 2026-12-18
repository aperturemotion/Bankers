#!/usr/bin/env bash
# wait until chunk <a> of the running final render has been swept, then print its condensed sweep and a contact sheet path
cd "$(dirname "$0")/.."; a=$1
until grep -q "swept $a\|render gone" out/sweepwatch45.log; do sleep 15; done
grep -v "^BLIP" out/sweep_$a.log
grep "^BLIP" out/sweep_$a.log | awk '{print $3}' | sort -n | uniq -c | awk '{printf "%s(%s) ", $2, $1} END{print ""}'
python3 scratchpad/swsheet.py out/rv/sheet$a.jpg $a $((a+239 > 2097 ? 2097 : a+239)) 12 >/dev/null
grep -E "^seg|try|RENDER" out/render_final45.log | tail -3
