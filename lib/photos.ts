import fs from "fs";
import path from "path";
import { getProfilePhotoFilename } from "@/lib/profile";

const photosDirectory = path.join(process.cwd(), "public/photos");

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".avif",
]);

export function getPhotoFilenames(): string[] {
  if (!fs.existsSync(photosDirectory)) {
    return [];
  }

  const profileFilename = getProfilePhotoFilename();

  return fs
    .readdirSync(photosDirectory)
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      if (!IMAGE_EXTENSIONS.has(ext) || file.startsWith(".")) {
        return false;
      }
      if (profileFilename && file === profileFilename) {
        return false;
      }
      return true;
    })
    .sort();
}

export function getPhotoSrc(filename: string): string {
  return `/photos/${filename}`;
}
