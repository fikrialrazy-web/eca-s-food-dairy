import React from 'react';
import { Heart, MapPin, Calendar, Utensils, Image as ImageIcon, Sparkles, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CafeEntry } from '../types';
import { RatingStars } from './RatingStars';
import { ThemeConfig } from '../utils/theme';

interface CafeCardProps {
  entry: CafeEntry;
  theme: ThemeConfig;
  onOpenDetail: (entry: CafeEntry) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onEdit: (entry: CafeEntry, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onOpenPhotoLightbox: (photos: string[], index: number, title: string, e: React.MouseEvent) => void;
}

export const CafeCard: React.FC<CafeCardProps> = ({
  entry,
  theme,
  onOpenDetail,
  onToggleFavorite,
  onEdit,
  onDelete,
  onOpenPhotoLightbox
}) => {
  const [showMenu, setShowMenu] = React.useState(false);

  const formattedDate = new Date(entry.date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const ecaFavorites = entry.menuItems?.filter((m) => m.isEcaFavorite) || [];
  const primaryPhoto = entry.photos?.[0] || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => onOpenDetail(entry)}
      className="group relative bg-white rounded-[32px] p-4 border border-[#D1D9C5] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
    >
      {/* Top Image & Badge Container */}
      <div>
        <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-[#F1F3ED] mb-3.5 shadow-2xs">
          <img
            src={primaryPhoto}
            alt={entry.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />

          {/* Gradient Overlay for badges */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 pointer-events-none" />

          {/* Category Badge Top Left */}
          <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#2C3327] text-[10px] font-bold px-3 py-1 rounded-full shadow-xs border border-[#D1D9C5]">
            {entry.category}
          </span>

          {/* Actions Top Right: Favorite & Quick Menu */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <button
              id={`fav-btn-${entry.id}`}
              onClick={(e) => onToggleFavorite(entry.id, e)}
              className={`p-2 rounded-full backdrop-blur-md transition-transform hover:scale-110 cursor-pointer shadow-xs ${
                entry.isFavorite
                  ? 'bg-[#5A6E4B] text-white'
                  : 'bg-white/90 text-[#2C3327] hover:text-[#5A6E4B] border border-[#D1D9C5]'
              }`}
              title={entry.isFavorite ? 'Hapus dari favorit' : 'Tandai tempat favorit Eca'}
              aria-label="Toggle Favorite"
            >
              <Heart
                size={14}
                className={entry.isFavorite ? 'fill-white text-white' : 'text-[#2C3327] hover:text-[#5A6E4B]'}
              />
            </button>

            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(!showMenu);
                }}
                className="p-2 rounded-full bg-white/90 text-[#2C3327] hover:bg-white border border-[#D1D9C5] transition-colors cursor-pointer shadow-xs"
                title="Pilihan lainnya"
              >
                <MoreVertical size={14} />
              </button>

              {showMenu && (
                <div
                  className="absolute right-0 top-full mt-1.5 w-36 bg-white rounded-2xl shadow-xl border border-[#D1D9C5] p-1.5 z-20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenu(false);
                      onEdit(entry, e);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-[#2C3327] hover:bg-[#F1F3ED] rounded-xl flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <Edit2 size={12} className="text-[#8C9B7E]" />
                    <span>Edit Catatan</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMenu(false);
                      onDelete(entry.id, e);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-[#9E5A63] hover:bg-[#F7F1F0] rounded-xl flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <Trash2 size={12} />
                    <span>Hapus</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Photo Count badge bottom right */}
          {entry.photos?.length > 1 && (
            <button
              onClick={(e) => onOpenPhotoLightbox(entry.photos, 0, entry.name, e)}
              className="absolute bottom-3 right-3 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
            >
              <ImageIcon size={11} />
              <span>+{entry.photos.length} foto</span>
            </button>
          )}

          {/* Atmosphere tag bottom left */}
          {entry.atmosphere && (
            <span className="absolute bottom-3 left-3 text-[10px] text-white/95 font-medium px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-xs">
              {entry.atmosphere}
            </span>
          )}
        </div>

        {/* Content Body */}
        <div className="space-y-2 px-1">
          {/* Title & Rating */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-[#2C3327] text-base font-serif group-hover:text-[#5A6E4B] transition-colors line-clamp-1">
              {entry.name}
            </h3>
            <RatingStars
              rating={entry.rating}
              iconType={entry.ratingIcon}
              size={13}
              className="shrink-0 pt-1"
            />
          </div>

          {/* Date & Location */}
          <div className="flex items-center gap-3 text-[11px] text-[#8C9B7E] font-medium">
            <div className="flex items-center gap-1">
              <Calendar size={12} className="text-[#8C9B7E]" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1 truncate">
              <MapPin size={12} className="text-[#8C9B7E] shrink-0" />
              <span className="truncate">{entry.location}</span>
            </div>
          </div>

          {/* Eca's Favorite Dishes Pill if any */}
          {ecaFavorites.length > 0 && (
            <div className="pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5A6E4B]/10 border border-[#D1D9C5] text-[11px] text-[#5A6E4B] font-semibold">
                <Sparkles size={12} className="text-[#5A6E4B] fill-[#5A6E4B] shrink-0" />
                <span className="truncate">
                  Favorit Eca: {ecaFavorites.map((m) => m.name).join(', ')}
                </span>
              </div>
            </div>
          )}

          {/* Memory Note Snippet */}
          <p className="text-xs text-[#2C3327]/85 line-clamp-2 leading-relaxed italic pt-1 font-serif">
            "{entry.memoryNote}"
          </p>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-3 pt-3 border-t border-[#D1D9C5]/60 flex items-center justify-between text-[11px] text-[#8C9B7E] px-1">
        <div className="flex items-center gap-1">
          <Utensils size={12} />
          <span>{entry.menuItems?.length || 0} menu dicicipi</span>
        </div>
        <span className="text-[#5A6E4B] font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
          Lihat Memori →
        </span>
      </div>
    </motion.div>
  );
};
