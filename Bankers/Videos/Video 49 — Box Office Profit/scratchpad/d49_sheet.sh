#!/usr/bin/env bash
# d49_sheet.sh <name> <frames…>: queue stills at 0.4 and tile them
cd /dev/shm/m49/D; n=$1; shift; for f in "$@"; do rm -f out/s/f$f.png; done
STILL_OUT=out/s PORT_STILL=6084 /dev/shm/m49/stq.sh --scale 0.4 "$@" > out/$n.log 2>&1
i=(); for f in "$@"; do [ -f out/s/f$f.png ] && i+=(-i out/s/f$f.png); done; c=$(( ${#i[@]} / 2 ))
[ $c -gt 1 ] && /home/user/ffbin/ffmpeg -v error -y "${i[@]}" -filter_complex hstack=$c out/s/$n.png; echo "$n: $c of $# frames"; grep -m2 -E "Error" out/$n.log | cut -c1-300; date
