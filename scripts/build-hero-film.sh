#!/usr/bin/env bash
# Builds the hero film from the stills in assets/film/stills.
#
# The film shows RAIVAN's work, examination rather than guarding:
#   1 the estate at dusk, from above                  the client's world
#   2 closer: its security layout draws itself, then one gap appears in maroon
#   3 a wall camera: its field of view traced, the stretch behind it marked
#   4 a hand tracing a plan in raking light           analysis
#   5 hands over a site plan under a lamp             the briefing
#   6 the Special Forces shoulder title               who did the work
#
# Output: assets/film/hero-film(.mp4|.webm) at 1440x1800, a 1080x1350 version of each
# (the "-720" files, named for their slot), and a poster.
# Requires ffmpeg (with libx264 and libvpx). The overlay PNGs are rendered from the
# SVGs beside them and committed.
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

# traced <name> <still> <layout png> <finding png> <seconds> <zoom from> <zoom to> <focus x> <focus y>
#        <wipe axis X|Y> <wipe start> <wipe seconds> <finding at>
# A 4:5 still with a line overlay that draws itself (a soft wipe from the right or
# from the bottom), then a maroon finding that fades in. Only the photograph is
# graded, so the lines and the maroon keep their colour.
traced() {
  local name=$1 src=$2 lay=$3 find=$4 dur=$5 z0=$6 z1=$7 fx=$8 fy=$9 ax=${10} ws=${11} wd=${12} fa=${13}
  local n; n=$(awk "BEGIN{print int($dur*$FPS)}")
  local size; [ "$ax" = X ] && size=W || size=H
  ffmpeg -loglevel error -y \
    -loop 1 -framerate $FPS -t "$dur" -i "$src" \
    -loop 1 -framerate $FPS -t "$dur" -i "$lay" \
    -loop 1 -framerate $FPS -t "$dur" -i "$find" -filter_complex "\
[1]format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':\
a='alpha(X,Y)*clip(($ax-((1-clip((T-$ws)/$wd,0,1))*($size+120)-120))/120,0,1)'[lay];\
[2]format=rgba,fade=t=in:st=$fa:d=0.3:alpha=1[find];\
[0]eq=$GRADE,format=rgba[bg];[bg][lay]overlay=format=auto[a];[a][find]overlay=format=auto,format=rgb24,\
scale=$((W*2)):$((H*2)):flags=lanczos,\
zoompan=z='$z0+($z1-$z0)*on/$n':x='iw*$fx-iw/zoom/2':y='ih*$fy-ih/zoom/2':d=1:s=${W}x${H}:fps=$FPS,\
format=yuv420p" -t "$dur" -c:v libx264 -crf 12 -preset fast "$TMP/$name.mp4"
}

shot   s1 $S/aerial-wide.jpg 2.6 1.00 1.07 0.58 0.56 "brightness=0.02:$GRADE"
traced s2 $S/aerial-close.jpg $O/estate-layout.png $O/estate-finding.png 3.9 1.00 1.05 0.56 0.52 Y 0.5 1.4 2.5
traced s3 $S/camera-wall.jpg $O/camera-fov.png $O/camera-blind.png 2.8 1.02 1.08 0.56 0.40 X 0.35 0.9 1.55
shot   s4 assets/planning-light.jpg 2.2 1.04 1.12 0.50 0.50 "brightness=-0.03:contrast=1.08:saturation=0.6" 0.42
shot   s5 $S/planning.jpg 2.3 1.04 1.12 0.54 0.44 "$GRADE"
shot   s6 $S/shoulder-c.jpg 3.0 1.00 1.08 0.58 0.36 "brightness=-0.02:contrast=1.08:saturation=0.95"

# Join: a slow dissolve from the wide aerial into the close one, quick dips
# through black elsewhere, and a longer dip before the shoulder title so it lands
# as a signature. Then the grade for the whole film: vignette, a fine grain and
# an irregular flicker.
durs=(2.6 3.9 2.8 2.2 2.3 3.0)
trans=(fade fadeblack fadeblack fadeblack fadeblack)
tdur=(0.7 0.35 0.35 0.35 0.6)
inputs=""; for i in 1 2 3 4 5 6; do inputs+=" -i $TMP/s$i.mp4"; done
graph=""; prev="[0]"; acc=${durs[0]}
for i in 1 2 3 4 5; do
  off=$(awk "BEGIN{print $acc-${tdur[$((i-1))]}}")
  graph+="$prev[$i]xfade=transition=${trans[$((i-1))]}:duration=${tdur[$((i-1))]}:offset=$off[x$i];"
  prev="[x$i]"; acc=$(awk "BEGIN{print $off+${durs[$i]}}")
done
total=$acc; fadeout=$(awk "BEGIN{print $total-0.6}")
graph+="${prev}fade=t=in:st=0:d=0.8,fade=t=out:st=$fadeout:d=0.6,\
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

# Poster: the opening aerial, once it has faded up.
ffmpeg -loglevel error -y -ss 1.2 -i $OUT/hero-film.mp4 -frames:v 1 -q:v 3 $OUT/hero-poster.jpg
echo "Film length: ${total}s"
ls -la $OUT
