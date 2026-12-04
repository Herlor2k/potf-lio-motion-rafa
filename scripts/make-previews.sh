#!/usr/bin/env bash
# Gera capa (.webp) e preview em loop (.mp4 leve) a partir de um render.
# Uso: bash scripts/make-previews.sh "<arquivo de vídeo>" <slug> [segundo_inicial] [duração]
# Ex.: bash scripts/make-previews.sh "Motion Heineken v13 4k.mp4" heineken 12 6
set -euo pipefail

SRC="${1:?Informe o arquivo de vídeo}"
SLUG="${2:?Informe o slug do projeto}"
START="${3:-5}"
DUR="${4:-6}"
OUT="assets/projects/${SLUG}"
mkdir -p "$OUT"

command -v ffmpeg >/dev/null || { echo "Instale o ffmpeg primeiro (https://ffmpeg.org)"; exit 1; }

# Preview: 960px de largura, sem áudio, H.264 compatível com todos os navegadores
ffmpeg -y -ss "$START" -t "$DUR" -i "$SRC" \
  -vf "scale=960:-2:flags=lanczos,fps=30" \
  -an -c:v libx264 -preset veryfast -crf 26 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/preview.mp4"

# Capa: um frame do meio do trecho, 1600px, WebP
MID=$(awk "BEGIN { print $START + $DUR / 2 }")
ffmpeg -y -ss "$MID" -i "$SRC" -frames:v 1 \
  -vf "scale=1600:-2:flags=lanczos" -c:v libwebp -quality 82 \
  "$OUT/cover.webp"

echo ""
echo "Pronto! Arquivos em $OUT/"
ls -lh "$OUT"
echo ""
echo "Agora adicione ao projeto \"$SLUG\" em js/data.js:"
echo "  cover: \"$OUT/cover.webp\","
echo "  preview: \"$OUT/preview.mp4\","
