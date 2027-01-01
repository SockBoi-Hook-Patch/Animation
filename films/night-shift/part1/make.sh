#!/usr/bin/env bash
# [PART=../part2] ./make.sh out.mp4 [voice.wav]   renders picture + sound (needs node playwright, ffmpeg, python3 numpy)
set -euo pipefail; cd "$(dirname "$0")"; export PART=${PART:-.}; out=${1:?out.mp4}; tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
node -e "global.window={};const p=require('path').resolve(process.env.PART);require(p+'/durations.js');const m=require(p+'/beats.js');console.log(JSON.stringify({beats:m.BEATS,total:m.TOTAL}))" > "$tmp/b.json"
python3 audio.py "$tmp/b.json" "$tmp/a.wav" ${2:+--voice "$2"}
[ -n "${PICTURE:-}" ] && cp "$PICTURE" "$tmp/v.mp4" || node render.cjs video "$tmp/v.mp4" "${WORKERS:-4}"
ffmpeg -v error -y -i "$tmp/v.mp4" -i "$tmp/a.wav" -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "$out"
