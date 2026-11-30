// Turns an image path from the JSON (as named in original-images/) into the optimized web copies
// that `npm run images` writes to public/images/.
export function imageUrls(src: string) {
  const base = "/images/" + src.replace(/\.[^./]+$/, "");
  return { large: `${base}.jpg`, small: `${base}-sm.jpg` };
}
