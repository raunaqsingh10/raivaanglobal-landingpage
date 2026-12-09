#!/usr/bin/env bash
# Builds the hero film from three stills: shoulder title, aerial estate, survey plan.
# Output: assets/film/hero-film.mp4 (+ poster). Requires ffmpeg.
set -euo pipefail
cd "$(dirname "$0")/.."
A=assets; OUT=assets/film; TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
W=1080; H=1350; FPS=25

# Plan lines: crop the first-floor plan, invert to light lines on black.
ffmpeg -loglevel error -y -i $A/raivan-drawing-v6.jpg \
  -vf "crop=1700:1020:330:740,negate,format=gray,dilation,curves=all='0/0 0.25/0 0.6/0.9 1/1',scale=1300:-1" \
  "$TMP/plan.png"

# Shot 1 — the shoulder title. Slow push in towards the patch.
ffmpeg -loglevel error -y -loop 1 -t 6 -i $A/raivan-shoulder-v5.jpg -vf "\
scale=2244:2804,zoompan=z='1.22+0.0016*on':x='iw*0.55-iw/zoom/2':y='ih*0.42-ih/zoom/2':d=1:s=${W}x${H}:fps=$FPS,\
eq=brightness=-0.02:contrast=1.06:saturation=0.85,format=yuv420p" \
  -c:v libx264 -crf 12 -preset fast "$TMP/s1.mp4"

# Shot 2+3 — the aerial estate, near monochrome, drifting slowly;
# after 4.5s the survey plan draws across it from left to right.
ffmpeg -loglevel error -y -loop 1 -t 11 -i $A/raivan-aerial-v5.jpg -loop 1 -t 11 -i "$TMP/plan.png" -filter_complex "\
[0]scale=2508:2508,crop=2006:2508:250:0,zoompan=z='1.12-0.0004*on':x='iw*0.46-iw/zoom/2+on*0.35':y='ih*0.62-ih/zoom/2-on*0.25':d=1:s=${W}x${H}:fps=$FPS,\
eq=brightness=-0.07:contrast=1.1:saturation=0.2,colorbalance=bs=0.04:bm=0.02,format=gbrp[aer];\
[1]fps=$FPS,format=gray,crop=${W}:ih:(iw-${W})/2+40:0,pad=${W}:${H}:0:(oh-ih)/2+250:black[pp];\
color=black:s=${W}x${H}:r=$FPS:d=11[mask];\
[pp][mask]overlay=x='max(0,(t-4.5)*${W}/2.6)':y=0:eval=frame,format=gbrp[plw];\
[aer][plw]blend=all_mode=screen:all_opacity=0.5,format=yuv420p" \
  -c:v libx264 -crf 12 -preset fast -t 11 "$TMP/s2.mp4"

# Join with a dip through black, then grade: grain, vignette, irregular flicker.
ffmpeg -loglevel error -y -i "$TMP/s1.mp4" -i "$TMP/s2.mp4" -filter_complex "\
[0][1]xfade=transition=fadeblack:duration=0.9:offset=5.1,\
fade=t=in:st=0:d=0.7,fade=t=out:st=15.3:d=0.7,\
eq=eval=frame:brightness='0.012*sin(2*PI*t*5.3)+0.02*(random(0)-0.5)-0.09*lt(mod(t+0.3,3.7),0.05)-0.05*lt(mod(t,6.1),0.04)',\
vignette=angle=PI/4.2,noise=alls=9:allf=t+u,format=yuv420p" \
  -c:v libx264 -crf 27 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart -an \
  $OUT/hero-film.mp4

# A lighter version for phones.
ffmpeg -loglevel error -y -i $OUT/hero-film.mp4 -vf scale=720:900 -c:v libx264 -crf 28 -preset slow \
  -movflags +faststart -an $OUT/hero-film-720.mp4

# WebM (VP9) versions for browsers without H.264.
ffmpeg -loglevel error -y -i $OUT/hero-film.mp4 -c:v libvpx-vp9 -b:v 0 -crf 40 -row-mt 1 -deadline good -cpu-used 4 -an $OUT/hero-film.webm
ffmpeg -loglevel error -y -i $OUT/hero-film-720.mp4 -c:v libvpx-vp9 -b:v 0 -crf 42 -row-mt 1 -deadline good -cpu-used 4 -an $OUT/hero-film-720.webm

# Poster: the first sharp frame of the shoulder shot.
ffmpeg -loglevel error -y -ss 1.2 -i $OUT/hero-film.mp4 -frames:v 1 -q:v 3 $OUT/hero-poster.jpg
ls -la $OUT
