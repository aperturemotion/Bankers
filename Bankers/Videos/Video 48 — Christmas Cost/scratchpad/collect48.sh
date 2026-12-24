#!/bin/bash
# copies every file a builder added or changed (src/w3d, public) from its mirror into the project; the integrator's own files are never overwritten.
# usage: collect48.sh [--dry] [A B C ...]
P="$(cd "$(dirname "$0")/.." && pwd)"; dry=; [ "$1" = --dry ] && { dry=1; shift; }
KEEP='src/w3d/((Main|stations|windows|take)\.tsx?|a48_.*|h48_.*|xm_hook\.tsx|xm_depart\.tsx)$|src/bnx/SfxLayer\.tsx$'   # rev 1: the hook's files are the integrator's too
for m in ${@:-A B C D E F}; do
  R=/dev/shm/m48/$m; cd "$R" || exit 1
  find src public -type f | while read -r f; do
    [[ "$f" =~ $KEEP ]] && { cmp -s "$f" "$P/$f" || echo "$m KEPT-OURS $f"; continue; }
    if [ ! -e "$P/$f" ]; then echo "$m new $f"; elif cmp -s "$f" "$P/$f"; then continue; else echo "$m changed $f"; fi
    [ -z "$dry" ] && { mkdir -p "$P/$(dirname "$f")"; cp "$f" "$P/$f"; }
  done
done
