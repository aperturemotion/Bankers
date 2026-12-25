#!/usr/bin/env bash
# sheet: c49_sheet.sh <out.jpg> <w> files…
o=$1; w=$2; shift 2; n=$#; a=(); f=""; i=0; for x in "$@"; do a+=(-i "$x"); f+="[$i:v]scale=$w:-1[v$i];"; i=$((i+1)); done
for ((j=0;j<n;j++)); do f+="[v$j]"; done; /home/user/ffbin/ffmpeg -v error -y "${a[@]}" -filter_complex "${f}hstack=inputs=$n" -frames:v 1 -q:v 3 "$o"
