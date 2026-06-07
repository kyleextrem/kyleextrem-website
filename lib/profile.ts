import fs from "fs";
import path from "path";

const PROFILE_CANDIDATES = [
  "public/kyle.jpg",
  "public/kyle.jpeg",
  "public/photos/kyle.jpg",
  "public/photos/kyle.jpeg",
] as const;

export function getProfilePhotoSrc(): string | null {
  for (const relativePath of PROFILE_CANDIDATES) {
    const fullPath = path.join(process.cwd(), relativePath);
    if (fs.existsSync(fullPath)) {
      return `/${relativePath.replace(/^public\//, "")}`;
    }
  }
  return null;
}

export function getProfilePhotoFilename(): string | null {
  const src = getProfilePhotoSrc();
  if (!src) return null;
  return path.basename(src);
}
