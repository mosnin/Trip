"use client";

import { Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GeneratedImage {
  id: string;
  prompt: string;
  imageData: string;
  timestamp: number;
}

interface ImageGalleryProps {
  images: GeneratedImage[];
  onDelete?: (id: string) => void;
}

export function ImageGallery({ images, onDelete }: ImageGalleryProps) {
  const handleDownload = (image: GeneratedImage) => {
    const link = document.createElement('a');
    link.href = image.imageData;
    link.download = `pydream-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (images.length === 0) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
          Generation Gallery
        </h2>
        <div className="text-center py-12 border-2 border-dashed border-gray-700 rounded-lg">
          <p className="text-gray-500">No images yet. Generate your first masterpiece!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
        Generation Gallery
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image) => (
          <div
            key={image.id}
            className="group relative aspect-square rounded-lg overflow-hidden border-2 border-gray-700 hover:border-cyan-500 transition-colors bg-gray-900"
          >
            {/* Image */}
            <img
              src={image.imageData}
              alt={image.prompt}
              className="w-full h-full object-cover"
            />

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white text-sm mb-3 line-clamp-2">
                  {image.prompt}
                </p>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="flex-1"
                    onClick={() => handleDownload(image)}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>

                  {onDelete && (
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onDelete(image.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors" />
            <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-cyan-500/0 group-hover:border-cyan-500/100 transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
}
