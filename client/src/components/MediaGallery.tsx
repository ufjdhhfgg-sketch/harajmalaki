import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

interface Media {
  id: number;
  type: "image" | "video";
  url: string;
  thumbnail?: string;
}

interface MediaGalleryProps {
  media: Media[];
}

export default function MediaGallery({ media }: MediaGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentMedia = media[selectedIndex];

  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? media.length - 1 : prev - 1));
    setIsPlaying(false);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === media.length - 1 ? 0 : prev + 1));
    setIsPlaying(false);
  };

  if (media.length === 0) {
    return (
      <Card className="w-full h-96 bg-slate-200 flex items-center justify-center">
        <p className="text-slate-600">لا توجد صور أو فيديوهات</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Display */}
      <Card className="relative overflow-hidden bg-slate-100 h-96">
        {currentMedia.type === "image" ? (
          <img
            src={currentMedia.url}
            alt="Product"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="relative w-full h-full">
            <video
              src={currentMedia.url}
              className="w-full h-full object-cover"
              controls={isPlaying}
            />
            {!isPlaying && (
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition"
              >
                <Play className="w-16 h-16 text-white fill-white" />
              </button>
            )}
          </div>
        )}

        {/* Navigation Arrows */}
        {media.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Counter */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {selectedIndex + 1} / {media.length}
        </div>
      </Card>

      {/* Thumbnails */}
      {media.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {media.map((item, index) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedIndex(index);
                setIsPlaying(false);
              }}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                index === selectedIndex
                  ? "border-amber-700"
                  : "border-slate-300 hover:border-slate-400"
              }`}
            >
              {item.type === "image" ? (
                <img
                  src={item.url}
                  alt={`Thumbnail ${index}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-slate-300 flex items-center justify-center">
                  <Play className="w-6 h-6 text-slate-600 fill-slate-600" />
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
