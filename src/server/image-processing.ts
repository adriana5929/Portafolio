import sharp from "sharp";

export async function optimizeImage(bytes: Buffer) {
  return sharp(bytes, { limitInputPixels: 25_000_000, failOn: "error" })
    .rotate()
    .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();
}