#!/usr/bin/env bash
# while the final render runs: sweep each chunk as its "seg a-b" line appears in the render log -> out/sweep_<a>.log
cd "$(dirname "$0")/.."
for a in 240 480 720 960 1200 1440 1680 1920; do
  [ -s out/sweep_$a.log ] && continue
  until grep -q "^seg $a-" out/render_final45.log 2>/dev/null; do
    pgrep -f render_final45.sh >/dev/null || { grep -q "^seg $a-" out/render_final45.log || { echo "render gone before chunk $a"; exit 1; }; }
    sleep 20
  done
  sleep 3
  bash scratchpad/sweepchunk45.sh $a > out/sweep_$a.log 2>&1
  echo "swept $a"
done
