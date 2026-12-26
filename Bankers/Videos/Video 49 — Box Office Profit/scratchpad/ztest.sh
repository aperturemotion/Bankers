#!/bin/bash
export TMPDIR=/dev/shm/tmp49 PATH=/home/user/ffbin:$PATH REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell CHROME_BIN="$PWD/scratchpad/chrome-proxy.sh"
node scratchpad/ztest.mjs "$@" 2>&1 | grep -v "docker\|lower amount" | tail -5 | cut -c1-400
