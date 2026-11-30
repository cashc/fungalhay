#!/usr/bin/env bash
# Resize and compress the original photos in original-images/ into web-ready copies in public/images/.
#
#   npm run images
#
# For every photo in original-images/ (any subfolder), this writes two JPGs to public/images/,
# keeping the same folder and name but always ending in lowercase .jpg:
#   public/images/<name>.jpg     (max 1280px on the longest side, used for large views)
#   public/images/<name>-sm.jpg  (max 720px, used for cards and phones)
# HEIC, PNG, JPEG, and JPG are all accepted. Existing outputs are skipped unless the
# original is newer, so re-running is quick. Uses macOS's built-in `sips`.

set -euo pipefail

SRC="original-images"
OUT="public/images"
QUALITY=55

if ! command -v sips >/dev/null 2>&1; then
  echo "This script needs macOS (it uses the built-in 'sips' tool)." >&2
  exit 1
fi

count=0
while IFS= read -r -d '' file; do
  rel="${file#"$SRC"/}"
  base="${rel%.*}"
  large="$OUT/$base.jpg"
  small="$OUT/$base-sm.jpg"
  mkdir -p "$(dirname "$large")"

  for pair in "1280:$large" "720:$small"; do
    size="${pair%%:*}"
    dest="${pair#*:}"
    if [[ ! -f "$dest" || "$file" -nt "$dest" ]]; then
      sips -s format jpeg -s formatOptions "$QUALITY" -Z "$size" "$file" --out "$dest" >/dev/null
      count=$((count + 1))
    fi
  done
done < <(find "$SRC" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.heic' -o -iname '*.png' \) -print0)

echo "Wrote $count image file(s) to $OUT/"
