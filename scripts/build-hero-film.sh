#!/usr/bin/env bash
# Builds the hero film from the stills in assets/film/stills.
#
#   1 shoulder title        identity
#   2 hands on a site plan  the briefing
#   3 the estate from above
#   4 closer, with the layout drawn over it, then one finding in maroon
#   5 camera on the boundary wall
#   6 the main gate and gatehouse at night
#   7 the control room
#   8 an industrial gate     enterprise clients
#
# Output: assets/film/hero-film(.mp4|.webm) at 1440x1800, a 1080x1350 version of each
# (the "-720" files, named for their slot), and a poster.
# Requires ffmpeg (with libx264 and libvpx) and, to redraw the overlay PNGs from
# their SVGs, any SVG renderer. The PNGs are committed.
set -euo pipefail
cd "$(dirname "$0")/.."
S=assets/film/stills; O=assets/film/overlay; OUT=assets/film
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
W=1440; H=1800; FPS=25

# shot <name> <still> <seconds> <zoom from> <zoom to> <focus x> <focus y> <eq grade>
# A slow push towards a focus point, on a 2x canvas so the motion stays smooth.
shot() {
  local name=$1 src=$2 dur=$3 z0=$4 z1=$5 fx=$6 fy=$7 grade=$8
  local n; n=$(awk "BEGIN{print int($dur*$FPS)}")
  ffmpeg -loglevel error -y -loop 1 -framerate $FPS -t "$dur" -i "$src" -vf "\
scale=$((W*2)):$((H*2)):force_original_aspect_ratio=increase:flags=lanczos,crop=$((W*2)):$((H*2)),\
zoompan=z='$z0+($z1-$z0)*on/$n':x='iw*$fx-iw/zoom/2':y='ih*$fy-ih/zoom/2':d=1:s=${W}x${H}:fps=$FPS,\
eq=$grade,format=yuv420p" -t "$dur" -c:v libx264 -crf 12 -preset fast "$TMP/$name.mp4"
}

GRADE="contrast=1.06:saturation=0.72"
shot s1 $S/shoulder-c.jpg      2.8 1.00 1.08 0.58 0.36 "brightness=-0.02:contrast=1.08:saturation=0.95"
shot s2 $S/planning.jpg        2.0 1.04 1.12 0.54 0.44 "$GRADE"
shot s3 $S/aerial-wide.jpg     1.8 1.00 1.06 0.60 0.58 "brightness=-0.02:$GRADE"

# Shot 4: the close aerial. The layout draws itself from the gate up towards the
# house, then the unobserved stretch of wall appears in maroon.
ffmpeg -loglevel error -y \
  -loop 1 -framerate $FPS -t 3.8 -i $S/aerial-close.jpg \
  -loop 1 -framerate $FPS -t 3.8 -i $O/estate-layout.png \
  -loop 1 -framerate $FPS -t 3.8 -i $O/estate-finding.png -filter_complex "\
[1]format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':\
a='alpha(X,Y)*clip((Y-((1-clip((T-0.45)/1.3,0,1))*(H+120)-120))/120,0,1)'[lay];\
[2]format=rgba,fade=t=in:st=2.35:d=0.25:alpha=1[find];\
[0]format=rgba[bg];[bg][lay]overlay=format=auto[a];[a][find]overlay=format=auto,format=rgb24,\
scale=$((W*2)):$((H*2)):flags=lanczos,\
zoompan=z='1.0+0.05*on/95':x='iw*0.56-iw/zoom/2':y='ih*0.52-ih/zoom/2':d=1:s=${W}x${H}:fps=$FPS,\
eq=brightness=-0.02:$GRADE,format=yuv420p" -t 3.8 -c:v libx264 -crf 12 -preset fast "$TMP/s4.mp4"

shot s5 $S/camera-wall.jpg     1.8 1.04 1.10 0.64 0.36 "$GRADE"
shot s6 $S/gate-residence.jpg  2.0 1.00 1.06 0.62 0.50 "$GRADE"
shot s7 $S/control-room.jpg    1.8 1.02 1.08 0.58 0.44 "brightness=0.01:contrast=1.08:saturation=0.6"
shot s8 $S/gate-industrial.jpg 1.9 1.00 1.05 0.58 0.52 "brightness=-0.05:contrast=1.06:saturation=0.5"

# Join: quick dips through black, except a dissolve from the wide aerial into
# the close one, so it reads as moving in. Then the grade for the whole film:
# grain, vignette and an irregular flicker.
durs=(2.8 2.0 1.8 3.8 1.8 2.0 1.8 1.9)
trans=(fadeblack fadeblack fade fadeblack fadeblack fadeblack fadeblack)
tdur=(0.3 0.3 0.5 0.3 0.3 0.3 0.3)
inputs=""; for i in 1 2 3 4 5 6 7 8; do inputs+=" -i $TMP/s$i.mp4"; done
graph=""; prev="[0]"; acc=${durs[0]}
for i in 1 2 3 4 5 6 7; do
  off=$(awk "BEGIN{print $acc-${tdur[$((i-1))]}}")
  graph+="$prev[$i]xfade=transition=${trans[$((i-1))]}:duration=${tdur[$((i-1))]}:offset=$off[x$i];"
  prev="[x$i]"; acc=$(awk "BEGIN{print $off+${durs[$i]}}")
done
total=$acc; fadeout=$(awk "BEGIN{print $total-0.45}")
graph+="${prev}fade=t=in:st=0:d=0.5,fade=t=out:st=$fadeout:d=0.45,\
eq=eval=frame:brightness='0.012*sin(2*PI*t*5.3)+0.02*(random(0)-0.5)-0.09*lt(mod(t+0.3,3.7),0.05)-0.05*lt(mod(t,6.1),0.04)',\
vignette=angle=PI/4.2,unsharp=5:5:0.35,noise=alls=2,format=yuv420p"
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

# Poster: the first sharp frame of the shoulder shot.
ffmpeg -loglevel error -y -ss 1.0 -i $OUT/hero-film.mp4 -frames:v 1 -q:v 3 $OUT/hero-poster.jpg
echo "Film length: ${total}s"
ls -la $OUT
