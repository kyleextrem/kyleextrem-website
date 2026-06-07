import Image from "next/image";
import { getPhotoFilenames, getPhotoSrc } from "@/lib/photos";

type PhotoGridProps = {
  limit?: number;
};

export function PhotoGrid({ limit }: PhotoGridProps) {
  const filenames = getPhotoFilenames();
  const photos = limit ? filenames.slice(0, limit) : filenames;

  if (photos.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
      {photos.map((filename) => (
        <div
          key={filename}
          className="group relative aspect-square overflow-hidden"
        >
          <Image
            src={getPhotoSrc(filename)}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, 200px"
            className="object-cover"
          />
          <div
            className="photo-overlay absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}
