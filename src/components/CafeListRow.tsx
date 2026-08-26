import React from 'react';
import { Heart, MapPin, Calendar, Utensils, Sparkles, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { CafeEntry } from '../types';
import { RatingStars } from './RatingStars';
import { ThemeConfig } from '../utils/theme';

interface CafeListRowProps {
  entry: CafeEntry;
  theme: ThemeConfig;
  onOpenDetail: (entry: CafeEntry) => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onEdit: (entry: CafeEntry, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onOpenPhotoLightbox: (photos: string[], index: number, title: string, e: React.MouseEvent) => void;
}

export const CafeListRow: React.FC<CafeListRowProps> = ({
  entry,
  theme,
  onOpenDetail,
  onToggleFavorite,
  onEdit,
  onDelete,
  onOpenPhotoLightbox
}) => {
  const formattedDate = new Date(entry.date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const ecaFavorites = entry.menuItems?.filter((m) => m.isEcaFavorite) || [];
  const primaryPhoto = entry.photos?.[0] || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80';

  return (
    <div
      onClick={() => onOpenDetail(entry)}
      className="group bg-white rounded-[24px] p-4 border border-[#D1D9C5] shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer"
    >
      {/* Left Thumbnail & Info */}
      <div className="flex items-center gap-4 min-w-0 flex-1">
        <div
          className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#F1F3ED] shrink-0 border border-[#D1D9C5]"
          onClick={(e) => {
            if (entry.photos?.length) {
              e.stopPropagation();
              onOpenPhotoLightbox(entry.photos, 0, entry.name, e);
            }
          }}
        >
          <img
            src={primaryPhoto}
            alt={entry.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
          {entry.photos?.length > 1 && (
            <span className="absolute bottom-1 right-1 bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded-full font-medium">
              +{entry.photos.length}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#F1F3ED] text-[#5A6E4B] border border-[#D1D9C5]">
              {entry.category}
            </span>
            <h3 className="font-bold text-[#2C3327] text-sm sm:text-base font-serif group-hover:text-[#5A6E4B] transition-colors truncate">
              {entry.name}
            </h3>
            {entry.isFavorite && (
              <Heart size={13} className="text-[#5A6E4B] fill-[#5A6E4B] shrink-0" />
            )}
          </div>

          <div className="flex items-center gap-3 text-[11px] text-[#8C9B7E]">
            <div className="flex items-center gap-1">
              <Calendar size={11} className="text-[#8C9B7E]" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-1 truncate">
              <MapPin size={11} className="text-[#8C9B7E] shrink-0" />
              <span className="truncate">{entry.location}</span>
            </div>
          </div>

          {/* Quick favorite dish or quote */}
          {ecaFavorites.length > 0 ? (
            <p className="text-xs text-[#5A6E4B] font-medium truncate flex items-center gap-1">
              <Sparkles size={11} className="fill-[#5A6E4B]" />
              <span>Favorit Eca: {ecaFavorites.map((m) => m.name).join(', ')}</span>
            </p>
          ) : (
            <p className="text-xs text-[#2C3327]/80 italic truncate font-serif">
              "{entry.memoryNote}"
            </p>
          )}
        </div>
      </div>

      {/* Right side: Rating & Controls */}
      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#D1D9C5]/50">
        <RatingStars
          rating={entry.rating}
          iconType={entry.ratingIcon}
          size={14}
        />

        <div className="flex items-center gap-1">
          <button
            onClick={(e) => onToggleFavorite(entry.id, e)}
            className={`p-2 rounded-full text-xs transition-colors cursor-pointer ${
              entry.isFavorite ? 'text-[#5A6E4B] bg-[#5A6E4B]/10' : 'text-[#8C9B7E] hover:text-[#5A6E4B] hover:bg-[#F1F3ED]'
            }`}
            title="Favorit"
          >
            <Heart size={15} className={entry.isFavorite ? 'fill-[#5A6E4B]' : ''} />
          </button>
          <button
            onClick={(e) => onEdit(entry, e)}
            className="p-2 rounded-full text-[#8C9B7E] hover:text-[#2C3327] hover:bg-[#F1F3ED] transition-colors cursor-pointer"
            title="Edit"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={(e) => onDelete(entry.id, e)}
            className="p-2 rounded-full text-[#8C9B7E] hover:text-[#9E5A63] hover:bg-[#F7F1F0] transition-colors cursor-pointer"
            title="Hapus"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
