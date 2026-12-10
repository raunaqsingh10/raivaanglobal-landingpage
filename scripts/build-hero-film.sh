#!/usr/bin/env bash
# Builds the hero film: real photographs with drawn linework over them, each scene
# showing a threat met by security that works.
#
#   1 the estate and its approach road   an unregistered vehicle is flagged
#   2 the close aerial                   cameras swing, the gate locks, the family
#                                        moves, a response reaches the gate; held outside
#   3 the corridor to the safe room      the family is secured
#   4 an enterprise campus               a fence breach; the site locks down
#   5 its service yard                   dock doors lock, the intruder is intercepted;
#                                        the sheet closes with a RAIVAN title block
#
# Each scene is a page in scripts/film (scene.js, scene.css) rendered frame by frame
# by render-drawing.cjs. Slow dissolves between scenes; no flicker, a fine grain.
#
# Output: assets/film/hero-film(.mp4|.webm) at 1440x1800, a 1080x1350 version of each
# (the "-720" files, named for their slot), and a poster.
# Requires ffmpeg (with libx264 and libvpx) and Node with Playwright.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=assets/film
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
FPS=25

scenes=(estate-road estate-response corridor campus yard)
durs=(5.0 7.0 4.5 6.5 8.2)
for i in 0 1 2 3 4; do
  node scripts/film/render-drawing.cjs "${scenes[$i]}.html" "$TMP/s$i.mp4" "${durs[$i]}" $FPS
done

# Join with slow dissolves, then the grade for the whole film: a light vignette,
# gentle sharpening and a fine static grain.
TD=1.0
inputs=""; graph=""
for i in 0 1 2 3 4; do inputs+=" -i $TMP/s$i.mp4"; graph+="[$i]settb=AVTB,fps=$FPS,format=yuv420p[v$i];"; done
prev="[v0]"; acc=${durs[0]}
for i in 1 2 3 4; do
  off=$(awk "BEGIN{print $acc-$TD}")
  graph+="$prev[v$i]xfade=transition=fade:duration=$TD:offset=$off[x$i];"
  prev="[x$i]"; acc=$(awk "BEGIN{print $off+${durs[$i]}}")
done
total=$acc; fadeout=$(awk "BEGIN{print $total-1.2}")
graph+="${prev}fade=t=in:st=0:d=1.0,fade=t=out:st=$fadeout:d=1.2,\
vignette=angle=PI/5,unsharp=5:5:0.35,noise=alls=2,format=yuv420p"
# shellcheck disable=SC2086
ffmpeg -loglevel error -y $inputs -filter_complex "$graph" -t "$total" \
  -c:v libx264 -crf 25 -maxrate 2200k -bufsize 4400k -preset slow -tune film -x264-params aq-mode=3 -profile:v high -pix_fmt yuv420p -movflags +faststart -an \
  $OUT/hero-film.mp4

# A lighter version for phones (still sharp on high-density screens).
ffmpeg -loglevel error -y -i $OUT/hero-film.mp4 -vf scale=1080:1350:flags=lanczos -c:v libx264 -crf 26 -maxrate 1300k -bufsize 2600k -preset slow -tune film -x264-params aq-mode=3 \
  -movflags +faststart -an $OUT/hero-film-720.mp4

# WebM (VP9) versions.
ffmpeg -loglevel error -y -i $OUT/hero-film.mp4 -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -deadline good -cpu-used 4 -an $OUT/hero-film.webm
ffmpeg -loglevel error -y -i $OUT/hero-film-720.mp4 -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -deadline good -cpu-used 4 -an $OUT/hero-film-720.webm

# Poster: the estate and its road, once faded up.
ffmpeg -loglevel error -y -ss 1.0 -i $OUT/hero-film.mp4 -frames:v 1 -q:v 3 $OUT/hero-poster.jpg
echo "Film length: ${total}s"
ls -la $OUT
