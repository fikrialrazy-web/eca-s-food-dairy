import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  MapPin, 
  Calendar, 
  Utensils, 
  Sparkles, 
  Edit3, 
  Trash2, 
  Image as ImageIcon,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Smile,
  Route,
  Crosshair,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CafeEntry } from '../types';
import { RatingStars } from './RatingStars';
import { ThemeConfig } from '../utils/theme';
import { getDirectionsUrl, resolveCoordinates } from '../utils/geoUtils';

interface CafeModalProps {
  entry: CafeEntry | null;
  theme: ThemeConfig;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (entry: CafeEntry) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onOpenLightbox: (photos: string[], index: number, title: string) => void;
  onViewOnMap?: (entry: CafeEntry) => void;
}

export const CafeModal: React.FC<CafeModalProps> = ({
  entry,
  theme,
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onToggleFavorite,
  onOpenLightbox,
  onViewOnMap
}) => {
  const [photoIndex, setPhotoIndex] = useState(0);

  React.useEffect(() => {
    setPhotoIndex(0);
  }, [entry?.id, isOpen]);

  if (!isOpen || !entry) return null;

  const formattedDate = new Date(entry.date).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const photos = entry.photos?.length ? entry.photos : ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80'];

  return (
    <AnimatePresence>
      <div
        id="cafe-detail-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white rounded-[36px] shadow-2xl border border-[#D1D9C5] overflow-hidden my-4 max-h-[92vh] flex flex-col"
        >
          {/* Top Gallery Area */}
          <div className="relative aspect-[16/9] sm:aspect-[2/1] bg-[#2C3327] shrink-0 overflow-hidden">
            <img
              src={photos[photoIndex]}
              alt={entry.name}
              className="w-full h-full object-cover cursor-pointer transition-transform duration-300 hover:scale-102"
              onClick={() => onOpenLightbox(photos, photoIndex, entry.name)}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none" />

            {/* Close Button Top Right */}
            <button
              id="cafe-detail-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#2C3327] border border-[#D1D9C5] backdrop-blur-xs transition-transform hover:scale-105 cursor-pointer z-10 shadow-xs"
              aria-label="Tutup"
            >
              <X size={16} />
            </button>

            {/* Favorite & Category Top Left */}
            <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
              <button
                onClick={() => onToggleFavorite(entry.id)}
                className={`p-2.5 rounded-full backdrop-blur-md transition-all cursor-pointer border border-[#D1D9C5]/40 ${
                  entry.isFavorite
                    ? 'bg-[#5A6E4B] text-white shadow-md'
                    : 'bg-black/40 hover:bg-black/60 text-white'
                }`}
                title={entry.isFavorite ? 'Tempat Favorit' : 'Tandai Favorit'}
              >
                <Heart size={15} className={entry.isFavorite ? 'fill-white' : ''} />
              </button>
              <span className="bg-[#F1F3ED] text-[#2C3327] border border-[#D1D9C5] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                {entry.category}
              </span>
            </div>

            {/* Photo nav if multiple */}
            {photos.length > 1 && (
              <>
                <button
                  onClick={() => setPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs cursor-pointer border border-white/20"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setPhotoIndex((prev) => (prev + 1) % photos.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-xs cursor-pointer border border-white/20"
                >
                  <ChevronRight size={16} />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/50 backdrop-blur-xs px-3 py-1 rounded-full text-white text-[11px] border border-white/20">
                  <ImageIcon size={12} />
                  <span>
                    {photoIndex + 1} / {photos.length}
                  </span>
                </div>
              </>
            )}

            {/* Title on the photo overlay */}
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between pointer-events-none">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif drop-shadow-md">
                  {entry.name}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-stone-200 text-xs mt-1 drop-shadow-xs">
                  <div className="flex items-center gap-1">
                    <MapPin size={13} className="text-[#8C9B7E]" />
                    <span>{entry.location}</span>
                  </div>
                  {entry.coordinates && (
                    <span className="bg-black/40 backdrop-blur-xs text-[10px] px-2 py-0.5 rounded-full border border-white/20 text-emerald-300 font-mono flex items-center gap-1">
                      <Crosshair size={10} />
                      <span>{entry.coordinates.lat.toFixed(4)}, {entry.coordinates.lng.toFixed(4)}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Modal Content Details */}
          <div className="overflow-y-auto p-6 md:p-8 space-y-6 text-[#2C3327]">
            {/* Header Rating & Date Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D1D9C5]">
              <div className="flex items-center gap-3">
                <RatingStars rating={entry.rating} iconType={entry.ratingIcon} size={20} />
                <span className="text-xs font-bold text-[#2C3327] bg-[#F1F3ED] border border-[#D1D9C5] px-3 py-1 rounded-full">
                  {entry.rating} / 5
                </span>
                {entry.atmosphere && (
                  <span className="text-xs text-[#5A6E4B] font-medium bg-[#5A6E4B]/10 px-3 py-1 rounded-full border border-[#D1D9C5]">
                    {entry.atmosphere}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#8C9B7E] font-medium">
                <Calendar size={14} className="text-[#5A6E4B]" />
                <span>{formattedDate}</span>
              </div>
            </div>

            {/* Romantic Memory Story Box */}
            <div className="p-5 rounded-[24px] bg-[#F1F3ED] border border-[#D1D9C5] relative">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={16} className="text-[#5A6E4B]" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A6E4B] font-serif">
                  Catatan Memori Bersama Eca
                </h4>
              </div>
              <p className="text-sm md:text-base text-[#2C3327] leading-relaxed italic font-serif">
                "{entry.memoryNote}"
              </p>

              {entry.ecaReaction && (
                <div className="mt-3 pt-3 border-t border-[#D1D9C5] flex items-start gap-2 text-xs text-[#2C3327] bg-white p-3 rounded-2xl border border-[#D1D9C5]">
                  <Smile size={16} className="text-[#5A6E4B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#5A6E4B]">Reaksi Eca:</span> {entry.ecaReaction}
                  </div>
                </div>
              )}
            </div>

            {/* Ordered Dishes & Menu Breakdown */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Utensils size={16} className="text-[#5A6E4B]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C3327] font-serif">
                    Menu yang Dipesan ({entry.menuItems?.length || 0})
                  </h4>
                </div>
                {entry.spendEstimate && (
                  <div className="flex items-center gap-1 text-xs text-[#8C9B7E] bg-[#F1F3ED] border border-[#D1D9C5] px-3 py-1 rounded-full">
                    <DollarSign size={13} />
                    <span>{entry.spendEstimate}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                {entry.menuItems?.map((menu, idx) => (
                  <div
                    key={menu.id || idx}
                    className={`p-3.5 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 ${
                      menu.isEcaFavorite
                        ? 'bg-[#5A6E4B]/10 border-[#BCC8AD]'
                        : 'bg-white border-[#D1D9C5]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#F1F3ED] border border-[#D1D9C5] text-[#5A6E4B] text-[11px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-[#2C3327]">
                            {menu.name}
                          </span>
                          {menu.isEcaFavorite && (
                            <span className="bg-[#5A6E4B] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                              <Heart size={10} className="fill-white" />
                              <span>Favorit Eca</span>
                            </span>
                          )}
                        </div>
                        {menu.notes && (
                          <p className="text-[11px] text-[#8C9B7E] mt-0.5 italic">
                            "{menu.notes}"
                          </p>
                        )}
                      </div>
                    </div>

                    {menu.price && (
                      <span className="text-xs font-medium text-[#8C9B7E] shrink-0 self-end sm:self-auto">
                        {menu.price}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Photo Strip if more than 1 photo */}
            {photos.length > 1 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2C3327] font-serif mb-2">
                  Galeri Foto Tempat Ini
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {photos.map((photoUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => onOpenLightbox(photos, idx, entry.name)}
                      className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer group ${
                        idx === photoIndex ? 'border-[#5A6E4B]' : 'border-[#D1D9C5] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photoUrl}
                        alt={`Foto ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Controls */}
          <div className="px-6 py-4 border-t border-[#D1D9C5] bg-[#F1F3ED] flex items-center justify-between shrink-0">
            <button
              onClick={() => onDelete(entry.id)}
              className="text-[#8C9B7E] hover:text-[#9E5A63] p-2 rounded-full hover:bg-white transition-colors text-xs font-medium flex items-center gap-1.5 cursor-pointer border border-transparent hover:border-[#D1D9C5]"
            >
              <Trash2 size={14} />
              <span>Hapus Entri</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {(() => {
                const targetCoords = resolveCoordinates(entry.location, entry.name, entry.coordinates);
                return (
                  <a
                    href={getDirectionsUrl(entry.name, targetCoords.lat, targetCoords.lng)}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white hover:bg-[#F1F3ED] border border-[#D1D9C5] text-[#2C3327] flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                    title="Buka rute navigasi di Google Maps"
                  >
                    <Route size={14} className="text-[#5A6E4B]" />
                    <span>Rute Maps</span>
                    <ExternalLink size={11} className="text-[#8C9B7E]" />
                  </a>
                );
              })()}

              {onViewOnMap && (
                <button
                  id="cafe-detail-view-map-btn"
                  onClick={() => {
                    onViewOnMap(entry);
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white hover:bg-[#F1F3ED] border border-[#D1D9C5] text-[#5A6E4B] flex items-center gap-1.5 shadow-2xs cursor-pointer"
                  title="Buka lokasi kafe ini di Peta Petualangan"
                >
                  <MapPin size={14} />
                  <span>Lihat di Peta</span>
                </button>
              )}
              <button
                onClick={() => onEdit(entry)}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-white hover:bg-[#F1F3ED] border border-[#D1D9C5] text-[#2C3327] flex items-center gap-1.5 shadow-2xs cursor-pointer"
              >
                <Edit3 size={14} />
                <span>Edit Kenangan</span>
              </button>
              <button
                onClick={onClose}
                className={`px-5 py-2 rounded-full text-xs font-semibold text-white shadow-xs cursor-pointer ${theme.buttonPrimary}`}
              >
                Selesai
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
