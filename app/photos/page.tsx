import Image from "next/image";
import { getPhotoFilenames, getPhotoSrc } from "@/lib/photos";

export default function PhotosPage() {
  const filenames = getPhotoFilenames();
  const hasPhotos = filenames.length > 0;

  return (
    <main className="mx-auto max-w-content px-6 pb-16 pt-12 md:px-0 md:pt-12">
      <h1 className="mb-8 font-heading text-[32px] font-bold">Photos</h1>
      <p className="mb-8 text-sm text-muted">Shot on Sony A6700</p>

      {hasPhotos ? (
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
          {filenames.map((filename) => (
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
                priority={false}
              />
              <div
                className="photo-overlay absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">Photos coming soon</p>
      )}
    </main>
  );
}
