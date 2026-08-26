import React from 'react';
import { Search, SlidersHorizontal, Heart, LayoutGrid, List, Sparkles } from 'lucide-react';
import { CategoryType } from '../types';
import { ThemeConfig } from '../utils/theme';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onlyFavorites: boolean;
  onToggleFavorites: () => void;
  sortBy: 'newest' | 'oldest' | 'rating' | 'name';
  onSortChange: (sort: 'newest' | 'oldest' | 'rating' | 'name') => void;
  viewMode: 'grid' | 'list';
  onToggleViewMode: (mode: 'grid' | 'list') => void;
  theme: ThemeConfig;
  totalResults: number;
}

const CATEGORIES: string[] = [
  'Semua',
  'Cafe & Coffee',
  'Dessert & Bakery',
  'Brunch & Dining',
  'Romantic Dinner',
  'Street Food',
  'Cozy Chill'
];

export const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onlyFavorites,
  onToggleFavorites,
  sortBy,
  onSortChange,
  viewMode,
  onToggleViewMode,
  theme,
  totalResults
}) => {
  return (
    <div id="filter-bar-container" className="space-y-4 mb-6">
      {/* Top Search & Action Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C9B7E]" />
          <input
            id="search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari kafe, menu kesukaan Eca, lokasi, atau momen..."
            className="w-full pl-10 pr-12 py-2.5 rounded-full bg-white border border-[#D1D9C5] text-xs text-[#2C3327] placeholder:text-[#8C9B7E] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40 focus:border-[#5A6E4B] shadow-xs transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-[#8C9B7E] hover:text-[#2C3327] bg-[#F1F3ED] border border-[#D1D9C5] rounded-full px-2 py-0.5 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Right side controls: Favorites, Sort, View */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {/* Favorite filter toggle */}
          <button
            id="filter-favorite-toggle"
            onClick={onToggleFavorites}
            className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border shadow-xs ${
              onlyFavorites
                ? `${theme.buttonPrimary} border-transparent`
                : 'bg-white text-[#2C3327] border-[#D1D9C5] hover:bg-[#F1F3ED]'
            }`}
          >
            <Heart size={14} className={onlyFavorites ? 'fill-white text-white' : 'text-[#5A6E4B]'} />
            <span className="whitespace-nowrap">Favorit Eca</span>
          </button>

          {/* Sort Dropdown */}
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as any)}
            className="px-3.5 py-2 rounded-full text-xs font-medium bg-white border border-[#D1D9C5] text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40 shadow-xs cursor-pointer"
          >
            <option value="newest">📅 Terbaru</option>
            <option value="oldest">🕰️ Terlama</option>
            <option value="rating">⭐ Rating Tertinggi</option>
            <option value="name">🔤 Nama (A-Z)</option>
          </select>

          {/* View Mode Switcher */}
          <div className="flex items-center bg-white p-1 rounded-full border border-[#D1D9C5] shadow-xs">
            <button
              onClick={() => onToggleViewMode('grid')}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === 'grid' ? 'bg-[#5A6E4B] text-white shadow-2xs' : 'text-[#8C9B7E] hover:text-[#2C3327]'
              }`}
              title="Tampilan Grid Polaroid"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => onToggleViewMode('list')}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === 'list' ? 'bg-[#5A6E4B] text-white shadow-2xs' : 'text-[#8C9B7E] hover:text-[#2C3327]'
              }`}
              title="Tampilan List Rinci"
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? `${theme.pillActive}`
                  : 'bg-white hover:bg-[#F1F3ED] text-[#2C3327] border border-[#D1D9C5] shadow-2xs'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};
