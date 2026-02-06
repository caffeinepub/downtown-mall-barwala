import { useState } from 'react';
import { X, ImageOff } from 'lucide-react';
import { mallGalleryConfig, type GalleryCategory } from '../gallery/mallGalleryConfig';

export function MallPhotoGallery() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleImageError = (src: string) => {
    setFailedImages((prev) => new Set(prev).add(src));
  };

  return (
    <div className="space-y-16">
      {mallGalleryConfig.map((category: GalleryCategory) => (
        <div key={category.id} className="space-y-6">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">
            {category.title}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.images.map((image, index) => {
              const hasFailed = failedImages.has(image.src);
              
              return (
                <button
                  key={index}
                  onClick={() => !hasFailed && setSelectedImage(image)}
                  disabled={hasFailed}
                  className="group relative aspect-video overflow-hidden rounded-lg border border-border bg-muted transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {hasFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                      <ImageOff className="h-8 w-8" />
                      <span className="text-sm">Image unavailable</span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={image.src}
                        alt={image.alt}
                        onError={() => handleImageError(image.src)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Lightbox */}
      {selectedImage && !failedImages.has(selectedImage.src) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="max-h-[90vh] max-w-[90vw]">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="h-full w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}
