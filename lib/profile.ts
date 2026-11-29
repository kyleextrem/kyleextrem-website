import fs from "fs";
import path from "path";

const PUBLIC_DIR = "public";

const PROFILE_CANDIDATES = [
  "kyle.jpg",
  "kyle.jpeg",
  "photos/kyle.jpg",
  "photos/kyle.jpeg",
] as const;

export function getProfilePhotoSrc(): string | null {
  for (const relativePath of PROFILE_CANDIDATES) {
    const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), PUBLIC_DIR, relativePath);
    if (fs.existsSync(fullPath)) {
      return `/${relativePath}`;
    }
  }
  return null;
}

export function getProfilePhotoFilename(): string | null {
  const src = getProfilePhotoSrc();
  if (!src) return null;
  return path.basename(src);
}
