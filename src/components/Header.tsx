import React, { useState } from 'react';
import { 
  Heart, 
  Plus, 
  Gift, 
  Palette, 
  Download, 
  Upload, 
  Sparkles, 
  Coffee,
  RotateCcw,
  Menu,
  X
} from 'lucide-react';
import { ThemeType } from '../types';
import { THEMES, ThemeConfig } from '../utils/theme';

interface HeaderProps {
  currentTheme: ThemeConfig;
  onSelectTheme: (theme: ThemeType) => void;
  onOpenAddModal: () => void;
  onOpenLoveLetter: () => void;
  onExportData: () => void;
  onImportData: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetData: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTheme,
  onSelectTheme,
  onOpenAddModal,
  onOpenLoveLetter,
  onExportData,
  onImportData,
  onResetData
}) => {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D1D9C5] transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
        {/* Left Brand Identity with Warm Organic typography */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#5A6E4B]/10 border border-[#D1D9C5] text-[#5A6E4B] flex items-center justify-center shrink-0 shadow-2xs">
            <span className="text-base sm:text-xl">☕</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap leading-tight">
              <h1 className="text-lg sm:text-2xl font-serif italic text-[#5A6E4B] leading-none tracking-tight">
                Eca's
              </h1>
              <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#8C9B7E] font-semibold truncate">
                Food Diary
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-[#8C9B7E] font-medium truncate hidden xs:block sm:block">
              A Warm Journal of Our Culinary Journey
            </p>
          </div>
        </div>

        {/* Right Desktop Nav Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Palette Switcher */}
          <div className="relative">
            <button
              id="theme-menu-btn"
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="px-3.5 py-2 rounded-full bg-[#F1F3ED] hover:bg-[#E5EADF] text-[#2C3327] text-xs font-semibold flex items-center gap-2 border border-[#D1D9C5] transition-colors cursor-pointer shadow-xs"
              title="Ganti Tema Warna Favorit Eca"
            >
              <Palette size={14} className="text-[#5A6E4B]" />
              <span>{currentTheme.name}</span>
            </button>

            {showThemeMenu && (
              <div
                className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-[#D1D9C5] p-2 z-50 space-y-1"
                onClick={() => setShowThemeMenu(false)}
              >
                <div className="text-[10px] font-bold text-[#8C9B7E] uppercase tracking-widest px-2.5 py-1">
                  Palet Warna Alami
                </div>
                {Object.values(THEMES).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onSelectTheme(t.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between cursor-pointer transition-colors ${
                      currentTheme.id === t.id
                        ? 'bg-[#5A6E4B]/10 text-[#5A6E4B] font-bold border border-[#D1D9C5]'
                        : 'hover:bg-[#F1F3ED] text-[#2C3327]'
                    }`}
                  >
                    <span>{t.name}</span>
                    {currentTheme.id === t.id && <Heart size={12} className="fill-[#5A6E4B] text-[#5A6E4B]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Surprise Love Letter button */}
          <button
            id="header-love-letter-btn"
            onClick={onOpenLoveLetter}
            className="px-4 py-2 rounded-full bg-[#5A6E4B]/10 hover:bg-[#5A6E4B]/20 border border-[#D1D9C5] text-[#5A6E4B] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs hover:scale-102"
          >
            <Gift size={14} className="text-[#5A6E4B]" />
            <span>Surat Cinta Eca 💌</span>
          </button>

          {/* Backup / Export Menu */}
          <div className="relative">
            <button
              onClick={() => setShowSettingsMenu(!showSettingsMenu)}
              className="p-2.5 rounded-full hover:bg-[#F1F3ED] border border-[#D1D9C5] text-[#8C9B7E] hover:text-[#2C3327] transition-colors cursor-pointer"
              title="Cadangan & Pengaturan Data"
            >
              <Download size={15} />
            </button>

            {showSettingsMenu && (
              <div
                className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#D1D9C5] p-2 z-50 space-y-1"
                onClick={() => setShowSettingsMenu(false)}
              >
                <button
                  onClick={onExportData}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#2C3327] hover:bg-[#F1F3ED] flex items-center gap-2 cursor-pointer"
                >
                  <Download size={14} className="text-[#8C9B7E]" />
                  <span>Download Backup (JSON)</span>
                </button>

                <label className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#2C3327] hover:bg-[#F1F3ED] flex items-center gap-2 cursor-pointer">
                  <Upload size={14} className="text-[#8C9B7E]" />
                  <span>Pulihkan Data (JSON)</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={onImportData}
                    className="hidden"
                  />
                </label>

                <button
                  onClick={onResetData}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#9E5A63] hover:bg-[#F7F1F0] flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw size={14} />
                  <span>Kembalikan Contoh Awal</span>
                </button>
              </div>
            )}
          </div>

          {/* Add New Entry CTA button */}
          <button
            id="header-add-entry-btn"
            onClick={onOpenAddModal}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer ${currentTheme.buttonPrimary}`}
          >
            <Plus size={15} />
            <span>+ New Memory</span>
          </button>
        </div>

        {/* Mobile Action Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenLoveLetter}
            className="p-2 rounded-full bg-[#5A6E4B]/10 text-[#5A6E4B] border border-[#D1D9C5]"
            title="Surat Cinta Eca"
          >
            <Gift size={16} />
          </button>
          <button
            onClick={onOpenAddModal}
            className={`p-2 rounded-full text-white shadow-xs ${currentTheme.buttonPrimary}`}
            title="Tambah Memori"
          >
            <Plus size={16} />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full hover:bg-[#F1F3ED] border border-[#D1D9C5] text-[#2C3327]"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D1D9C5] bg-white/95 backdrop-blur-md px-4 py-4 space-y-4">
          <div>
            <span className="text-[10px] font-bold text-[#8C9B7E] uppercase tracking-widest block mb-2">
              Pilih Tema Warna Alami
            </span>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(THEMES).map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onSelectTheme(t.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-2.5 rounded-xl text-xs font-medium text-center border cursor-pointer ${
                    currentTheme.id === t.id
                      ? 'bg-[#5A6E4B]/15 border-[#5A6E4B] text-[#5A6E4B] font-bold'
                      : 'bg-[#F1F3ED] border-[#D1D9C5] text-[#2C3327]'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#D1D9C5] flex items-center justify-between">
            <button
              onClick={() => {
                onExportData();
                setMobileMenuOpen(false);
              }}
              className="text-xs font-medium text-[#2C3327] flex items-center gap-1.5"
            >
              <Download size={14} className="text-[#8C9B7E]" />
              <span>Backup Data JSON</span>
            </button>

            <button
              onClick={() => {
                onResetData();
                setMobileMenuOpen(false);
              }}
              className="text-xs font-medium text-[#9E5A63] flex items-center gap-1.5"
            >
              <RotateCcw size={14} />
              <span>Reset Data Contoh</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
