#!/usr/bin/env bash
# V49: copy what each builder added or changed (src, public) from its mirror into the project. collect49.sh [--dry] A B …
# A builder's file = differs from the commit the mirrors were made from ($BASE). The integrator's files are never overwritten; two builders changing one file is reported.
P="$(cd "$(dirname "$0")/.." && pwd)"; BASE=${BASE:-a1a692e}; dry=; [ "$1" = --dry ] && { dry=1; shift; }
KEEP='^src/w3d/(Main|stations|windows|take|shift)\.tsx?$|^src/bnx/(SfxLayer|fonts)\.tsx?$|^src/Root\.tsx$'
B=$(mktemp); git -C "$P" ls-tree -r $BASE -- . | awk -F'\t' '{split($1,a," "); print a[3]"\t"$2}' | sed 's/"//g' > $B
for m in "$@"; do cd /dev/shm/m49/$m || exit 1
  find src public scratchpad -type f -not -name "*.pyc" | sort | while read -r f; do
    if cmp -s "$f" "$P/$f"; then continue; fi
    if [ -e "$P/$f" ]; then
      # unchanged since the mirror was made? (LFS files: compare with the project's own copy only)
      h=$(git hash-object "$f"); b=$(awk -F'\t' -v f="$f" '$2==f{print $1}' $B); [ "$h" = "$b" ] && continue
      [[ "$f" =~ $KEEP ]] && { echo "$m KEPT-OURS $f"; continue; }
      echo "$m changed $f"; else echo "$m new $f"; fi
    [ -z "$dry" ] && { mkdir -p "$P/$(dirname "$f")"; cp "$f" "$P/$f"; }
  done; done; rm -f $B
