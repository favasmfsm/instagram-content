#!/bin/sh
# Contact sheet of a reel's stills: reel_engine/sheet.sh <brand> <NN-slug>  ->  src/<NN-slug>/out/sheet.png
d="$(dirname "$0")/../$1/reels/src/$2/out"
ffmpeg -y -v error -pattern_type glob -i "$d/still-*.png" -vf "scale=360:-1,tile=5x2:padding=6:color=white" -frames:v 1 "$d/sheet.png" && echo "$d/sheet.png"
