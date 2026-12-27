#!/usr/bin/env bash
# Dev-only: encodes the owner's WhatsApp clips (Dec 2026 batch) into public/videos/v17..v24 + posters.
# Originals are copied to source-videos/ first. Same delivery spec as v1..v16: 720x1280, ≤12s, no audio.
set -e
FF=node_modules/ffmpeg-static/ffmpeg.exe
SRC="WhatsApp Video 2026-12-07 at"
GRADE="hqdn3d=1:1:4:4,unsharp=5:5:0.5:5:5:0,eq=contrast=1.03:saturation=1.08"
enc() { # n file start dur extra-filter
  local n=$1 f="$SRC $2.mp4" ss=$3 t=$4 pre=$5
  cp "$f" "source-videos/v$n.mp4"
  "$FF" -y -loglevel error -ss "$ss" -i "$f" -t "$t" -an \
    -vf "${pre}scale=720:1280:flags=lanczos:force_original_aspect_ratio=increase,crop=720:1280,setsar=1,$GRADE,format=yuv420p" \
    -c:v libx264 -profile:v high -preset slow -crf 22 -maxrate 1800k -bufsize 3600k -g 60 -movflags +faststart \
    "public/videos/v$n.mp4"
  "$FF" -y -loglevel error -ss 0.4 -i "public/videos/v$n.mp4" -frames:v 1 -vf scale=480:854:flags=lanczos -q:v 4 "public/posters/v$n.jpg"
  echo "v$n <- $2 ($ss +$t)"
}
enc 17 "10.24.35 PM" 0 9.3
enc 18 "10.24.40 PM" 0 12
enc 19 "10.24.41 PM" 0 12
enc 20 "10.24.49 PM" 3.07 11.9
enc 21 "10.24.54 PM" 1 12 "crop=iw*0.76:ih*0.76:iw*0.12:ih*0.22,"
enc 22 "10.24.56 PM (1)" 0.5 12
enc 23 "10.47.28 PM" 4.7 12
enc 24 "10.24.57 PM" 10.3 10.8
