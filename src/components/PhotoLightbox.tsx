import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PhotoLightboxProps {
  isOpen: boolean;
  photos: string[];
  initialIndex?: number;
  title?: string;
  onClose: () => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  isOpen,
  photos,
  initialIndex = 0,
  title,
  onClose
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);

  React.useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && photos.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, photos.length, onClose]);

  if (!isOpen || photos.length === 0) return null;

  return (
    <AnimatePresence>
      <div
        id="photo-lightbox-modal"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
        onClick={onClose}
      >
        <div
          className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar */}
          <div className="w-full flex items-center justify-between text-white/90 mb-3 px-2">
            <div>
              {title && <h4 className="font-medium text-base text-stone-100">{title}</h4>}
              <p className="text-xs text-stone-400">
                Foto {currentIndex + 1} dari {photos.length}
              </p>
            </div>
            <button
              id="lightbox-close-btn"
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Tutup foto"
            >
              <X size={20} />
            </button>
          </div>

          {/* Main Photo View */}
          <div className="relative w-full flex items-center justify-center max-h-[70vh] overflow-hidden rounded-2xl bg-black/40">
            <motion.img
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              src={photos[currentIndex]}
              alt={`Foto kenangan ${currentIndex + 1}`}
              className="max-h-[70vh] max-w-full object-contain select-none"
              referrerPolicy="no-referrer"
            />

            {/* Nav arrows */}
            {photos.length > 1 && (
              <>
                <button
                  id="lightbox-prev-btn"
                  onClick={() => setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all backdrop-blur-xs cursor-pointer shadow-lg hover:scale-105"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  id="lightbox-next-btn"
                  onClick={() => setCurrentIndex((prev) => (prev + 1) % photos.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all backdrop-blur-xs cursor-pointer shadow-lg hover:scale-105"
                  aria-label="Foto selanjutnya"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails strip */}
          {photos.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto max-w-full py-1 px-2">
              {photos.map((url, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    idx === currentIndex
                      ? 'border-[#5A6E4B] scale-105 shadow-md ring-2 ring-[#5A6E4B]/50'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={url}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </AnimatePresence>
  );
};
