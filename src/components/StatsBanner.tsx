import React from 'react';
import { Sparkles, Utensils, Heart, Calendar, Coffee, MapPin } from 'lucide-react';
import { CafeEntry } from '../types';
import { ThemeConfig } from '../utils/theme';

interface StatsBannerProps {
  entries: CafeEntry[];
  theme: ThemeConfig;
  onOpenLoveLetter: () => void;
}

export const StatsBanner: React.FC<StatsBannerProps> = ({
  entries,
  theme,
  onOpenLoveLetter
}) => {
  const totalPlaces = entries.length;
  const favoriteCount = entries.filter((e) => e.isFavorite).length;

  const allEcaFavoriteDishes = entries.flatMap((e) =>
    (e.menuItems || []).filter((m) => m.isEcaFavorite)
  );

  // Latest entry
  const latestEntry = entries.length > 0
    ? [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]
    : null;

  // Calculate earliest date
  const earliestDate = entries.length
    ? new Date(
        Math.min(...entries.map((e) => new Date(e.date || '2024-01-01').getTime()))
      )
    : new Date();

  const daysTogether = Math.max(
    1,
    Math.floor((Date.now() - earliestDate.getTime()) / (1000 * 60 * 60 * 24))
  );

  return (
    <div id="stats-banner" className="space-y-4 mb-8">
      {/* Featured Warm Organic Hero Card */}
      <div className="relative rounded-[28px] sm:rounded-[36px] md:rounded-[40px] overflow-hidden shadow-sm bg-[#D1D9C5] border border-[#BCC8AD] min-h-[210px] sm:min-h-[240px] md:min-h-[260px] flex flex-col justify-between p-4.5 sm:p-7 md:p-10">
        {/* Background Image with warm overlay if available */}
        {latestEntry?.photos?.[0] ? (
          <img
            src={latestEntry.photos[0]}
            alt={latestEntry.name}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : null}

        {/* Ambient Warm Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35 pointer-events-none" />

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest bg-white/25 backdrop-blur-md text-white font-bold px-3 py-1 rounded-full border border-white/30 inline-flex items-center gap-1.5 shadow-2xs">
            <Sparkles size={11} className="text-amber-300 shrink-0" />
            <span className="truncate">Latest Culinary Memory</span>
          </span>

          <button
            onClick={onOpenLoveLetter}
            className="w-9 h-9 sm:w-12 sm:h-12 rounded-full border border-white/40 bg-white/20 hover:bg-white/30 flex items-center justify-center backdrop-blur-md text-white text-base sm:text-lg transition-transform hover:scale-105 cursor-pointer shadow-xs shrink-0"
            title="Buka Surat Cinta untuk Eca"
          >
            ☕
          </button>
        </div>

        {/* Bottom Story & Title */}
        <div className="relative z-10 text-white mt-6 sm:mt-8 max-w-xl">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-amber-200 font-medium mb-1">
            <MapPin size={12} className="text-amber-300 shrink-0" />
            <span className="truncate">{latestEntry ? `${latestEntry.name}, ${latestEntry.location}` : 'Monsieur Spoon Garden, PIK'}</span>
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-serif italic mb-1 drop-shadow-sm text-white leading-tight">
            {latestEntry ? latestEntry.name : "Eca's Culinary Journey"}
          </h2>
          <p className="text-[11px] sm:text-sm text-white/90 italic font-serif leading-relaxed line-clamp-2">
            "{latestEntry?.memoryNote || 'The coffee, the laughter, and your sweetest smile—the perfect blend.'}"
          </p>
        </div>
      </div>

      {/* Memory Stats Bar */}
      <div className="bg-white rounded-[24px] sm:rounded-[28px] md:rounded-[32px] p-3.5 sm:p-5 border border-[#D1D9C5] shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#5A6E4B]/10 border border-[#D1D9C5] flex items-center justify-center text-[#5A6E4B] text-sm sm:text-base shrink-0">
            ✨
          </div>
          <div>
            <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#5A6E4B]">
              Memory Stats
            </h4>
            <p className="text-[11px] sm:text-xs text-[#8C9B7E] font-medium leading-tight">
              Terkumpul <span className="text-[#2C3327] font-bold">{totalPlaces} kafe kenangan</span> bersama Eca!
            </p>
          </div>
        </div>

        {/* Stat Pills */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <div className="bg-[#F1F3ED] px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-[#D1D9C5] text-center">
            <p className="text-sm sm:text-base font-bold text-[#2C3327] font-serif leading-none mb-0.5">{favoriteCount}</p>
            <p className="text-[9px] sm:text-[10px] text-[#8C9B7E] font-semibold uppercase tracking-wider truncate">Favorit Eca</p>
          </div>

          <div className="bg-[#F1F3ED] px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-[#D1D9C5] text-center">
            <p className="text-sm sm:text-base font-bold text-[#2C3327] font-serif leading-none mb-0.5">{allEcaFavoriteDishes.length}</p>
            <p className="text-[9px] sm:text-[10px] text-[#8C9B7E] font-semibold uppercase tracking-wider truncate">Menu Suka</p>
          </div>

          <div className="bg-[#F1F3ED] px-2 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-[#D1D9C5] text-center">
            <p className="text-sm sm:text-base font-bold text-[#2C3327] font-serif leading-none mb-0.5">{daysTogether}d</p>
            <p className="text-[9px] sm:text-[10px] text-[#8C9B7E] font-semibold uppercase tracking-wider truncate">Bersama</p>
          </div>
        </div>
      </div>
    </div>
  );
};
