#!/usr/bin/env bash
# Builds the hero film from the stills in assets/film/stills.
#
# The film shows RAIVAN's work, examination rather than guarding, in three beats:
#   1 the estate at dusk, from above                      the client's world
#   2 closer: its security layout draws itself over the aerial, one gap appears in
#     maroon, then the photograph falls away and the analysis continues as linework
#     on black: coverage sweeps, survey ticks, a dimensioned finding. The plan is then
#     annotated (cameras, response rings, patrol, the finding, scale, title block), a
#     detail bubble marks the gap, and the view pushes into Section A: the wall and the
#     camera sightline that leaves it unseen
#     (rendered from scripts/film/estate-drawing.html)
# The film ends on the section and fades out; the loop returns to the estate.
# (The Special Forces shoulder title now sits in the firm section of the page.)
# Slow dissolves throughout; no dips to black, no flicker, a fine static grain.
#
# Output: assets/film/hero-film(.mp4|.webm) at 1440x1800, a 1080x1350 version of each
# (the "-720" files, named for their slot), and a poster.
# Requires ffmpeg (with libx264 and libvpx) and Node with Playwright (for beat 2).
set -euo pipefail
cd "$(dirname "$0")/.."
S=assets/film/stills; O=assets/film/overlay; OUT=assets/film
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
W=1440; H=1800; FPS=25
GRADE="contrast=1.06:saturation=0.72"

# shot <name> <image> <seconds> <zoom from> <zoom to> <focus x> <focus y> <eq grade> [crop x]
# A slow push towards a focus point, on a 2x canvas so the motion stays smooth.
# [crop x] places a 4:5 crop across a landscape image (0 left, 0.5 centre, 1 right).
shot() {
  local name=$1 src=$2 dur=$3 z0=$4 z1=$5 fx=$6 fy=$7 grade=$8 cx=${9:-0.5}
  local n; n=$(awk "BEGIN{print int($dur*$FPS)}")
  ffmpeg -loglevel error -y -loop 1 -framerate $FPS -t "$dur" -i "$src" -vf "\
scale=$((W*2)):$((H*2)):force_original_aspect_ratio=increase:flags=lanczos,crop=$((W*2)):$((H*2)):(iw-ow)*$cx:(ih-oh)/2,\
zoompan=z='$z0+($z1-$z0)*on/$n':x='iw*$fx-iw/zoom/2':y='ih*$fy-ih/zoom/2':d=1:s=${W}x${H}:fps=$FPS,\
eq=$grade,format=yuv420p" -t "$dur" -c:v libx264 -crf 12 -preset fast "$TMP/$name.mp4"
}

shot s1 $S/aerial-wide.jpg 4.0 1.00 1.06 0.58 0.56 "brightness=0.02:$GRADE"
node scripts/film/render-drawing.cjs "$TMP/s2.mp4" 18.6 $FPS

# Join with slow dissolves, then the grade for the whole film: a light vignette,
# gentle sharpening and a fine static grain.
durs=(4.0 18.6)
TD=1.0
inputs=""; for i in 1 2; do inputs+=" -i $TMP/s$i.mp4"; done
graph="[0]settb=AVTB,fps=$FPS,format=yuv420p[v0];[1]settb=AVTB,fps=$FPS,format=yuv420p[v1];"
prev="[v0]"; acc=${durs[0]}
for i in 1; do
  off=$(awk "BEGIN{print $acc-$TD}")
  graph+="$prev[v$i]xfade=transition=fade:duration=$TD:offset=$off[x$i];"
  prev="[x$i]"; acc=$(awk "BEGIN{print $off+${durs[$i]}}")
done
total=$acc; fadeout=$(awk "BEGIN{print $total-1.2}")
graph+="${prev}fade=t=in:st=0:d=1.0,fade=t=out:st=$fadeout:d=1.2,\
vignette=angle=PI/5,unsharp=5:5:0.35,noise=alls=2,format=yuv420p"
# shellcheck disable=SC2086
ffmpeg -loglevel error -y $inputs -filter_complex "$graph" -t "$total" \
  -c:v libx264 -crf 23 -maxrate 3M -bufsize 6M -preset slow -tune film -x264-params aq-mode=3 -profile:v high -pix_fmt yuv420p -movflags +faststart -an \
  $OUT/hero-film.mp4

# A lighter version for phones (still sharp on high-density screens).
ffmpeg -loglevel error -y -i $OUT/hero-film.mp4 -vf scale=1080:1350:flags=lanczos -c:v libx264 -crf 24 -maxrate 1800k -bufsize 3600k -preset slow -tune film -x264-params aq-mode=3 \
  -movflags +faststart -an $OUT/hero-film-720.mp4

# WebM (VP9) versions.
ffmpeg -loglevel error -y -i $OUT/hero-film.mp4 -c:v libvpx-vp9 -b:v 0 -crf 33 -row-mt 1 -deadline good -cpu-used 4 -an $OUT/hero-film.webm
ffmpeg -loglevel error -y -i $OUT/hero-film-720.mp4 -c:v libvpx-vp9 -b:v 0 -crf 35 -row-mt 1 -deadline good -cpu-used 4 -an $OUT/hero-film-720.webm

# Poster: the opening aerial, once it has faded up.
ffmpeg -loglevel error -y -ss 1.5 -i $OUT/hero-film.mp4 -frames:v 1 -q:v 3 $OUT/hero-poster.jpg
echo "Film length: ${total}s"
ls -la $OUT
