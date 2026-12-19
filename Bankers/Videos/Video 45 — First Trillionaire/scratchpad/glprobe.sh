#!/usr/bin/env bash
# which WebGL renderer headless Chrome gets with each GL flag set (Remotion's gl options)
C=$(find node_modules/.remotion -name chrome-headless-shell -type f | head -1)
P="file://$PWD/scratchpad/glprobe.html"
for mode in "swangle:--use-gl=angle --use-angle=swiftshader" "angle-egl:--use-gl=angle --use-angle=gl-egl" "vulkan:--use-angle=vulkan --enable-features=Vulkan --disable-vulkan-fallback-to-gl-for-testing" "egl:--use-gl=egl"; do
  n=${mode%%:*}; f=${mode#*:}
  echo "$n: $(timeout 40 $C --headless --no-sandbox --ignore-gpu-blocklist --enable-unsafe-swiftshader $f --virtual-time-budget=3000 --dump-dom "$P" 2>/dev/null | grep -o 'RENDERER=[A-Z][^<]*')"
done
