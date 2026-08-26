/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, 
  Heart, 
  Sparkles, 
  Utensils, 
  Compass, 
  Coffee, 
  MapPin, 
  Calendar, 
  Search,
  BookOpen,
  HelpCircle,
  FolderHeart,
  Map as MapIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

import { CafeEntry, WishlistItem, ThemeType } from './types';
import { 
  getStoredEntries, 
  saveEntries, 
  getStoredWishlists, 
  saveWishlists, 
  getStoredTheme, 
  saveTheme,
  getStoredLoveNote,
  saveLoveNote,
  exportDataAsJSON,
  importDataFromJSON
} from './utils/storage';
import { THEMES, ThemeConfig } from './utils/theme';
import { INITIAL_ENTRIES, INITIAL_WISHLISTS, DEFAULT_LOVE_NOTE } from './data/initialEntries';

import { Header } from './components/Header';
import { StatsBanner } from './components/StatsBanner';
import { FilterBar } from './components/FilterBar';
import { CafeCard } from './components/CafeCard';
import { CafeListRow } from './components/CafeListRow';
import { CafeModal } from './components/CafeModal';
import { EntryFormModal } from './components/EntryFormModal';
import { LoveLetterModal } from './components/LoveLetterModal';
import { WishlistSection } from './components/WishlistSection';
import { PhotoLightbox } from './components/PhotoLightbox';
import { CafeMap } from './components/CafeMap';
import { ConfirmModal } from './components/ConfirmModal';

export default function App() {
  // State
  const [entries, setEntries] = useState<CafeEntry[]>([]);
  const [wishlists, setWishlists] = useState<WishlistItem[]>([]);
  const [currentThemeType, setCurrentThemeType] = useState<ThemeType>('rose');
  const [loveNote, setLoveNote] = useState(DEFAULT_LOVE_NOTE);

  // Confirm Modal state
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    isDanger?: boolean;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'rating' | 'name'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Modals & Interactivity
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<CafeEntry | null>(null);
  const [selectedDetailEntry, setSelectedDetailEntry] = useState<CafeEntry | null>(null);
  const [isLoveLetterOpen, setIsLoveLetterOpen] = useState(false);
  
  // Lightbox State
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    photos: string[];
    index: number;
    title: string;
  }>({
    isOpen: false,
    photos: [],
    index: 0,
    title: ''
  });

  // Active Tab: Memories vs Map vs Wishlist
  const [activeMainTab, setActiveMainTab] = useState<'memories' | 'map' | 'wishlist'>('memories');

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Load Initial Data from LocalStorage on mount
  useEffect(() => {
    setEntries(getStoredEntries());
    setWishlists(getStoredWishlists());
    setCurrentThemeType(getStoredTheme());
    setLoveNote(getStoredLoveNote());
  }, []);

  const currentTheme: ThemeConfig = THEMES[currentThemeType] || THEMES.rose;

  // Handlers for Theme
  const handleSelectTheme = (newTheme: ThemeType) => {
    setCurrentThemeType(newTheme);
    saveTheme(newTheme);
    showToast(`Tema diubah ke ${THEMES[newTheme].name}! ✨`);
  };

  // Handlers for Entries
  const handleSaveEntry = (entryToSave: CafeEntry) => {
    let updatedEntries: CafeEntry[];
    const exists = entries.some((e) => e.id === entryToSave.id);

    if (exists) {
      updatedEntries = entries.map((e) => (e.id === entryToSave.id ? entryToSave : e));
      showToast(`Kenangan di "${entryToSave.name}" berhasil diperbarui! ✨`);
    } else {
      updatedEntries = [entryToSave, ...entries];
      showToast(`Kenangan baru di "${entryToSave.name}" berhasil disimpan! 💕`);
    }

    setEntries(updatedEntries);
    saveEntries(updatedEntries);
    if (selectedDetailEntry && selectedDetailEntry.id === entryToSave.id) {
      setSelectedDetailEntry(entryToSave);
    }
  };

  const handleDeleteEntry = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const toDelete = entries.find((en) => en.id === id);
    const name = toDelete?.name || 'tempat ini';

    setConfirmModal({
      isOpen: true,
      title: 'Hapus Kenangan?',
      message: `Apakah kamu yakin ingin menghapus catatan kenangan di "${name}"? Tindakan ini tidak dapat dibatalkan.`,
      confirmText: 'Ya, Hapus',
      cancelText: 'Batal',
      isDanger: true,
      onConfirm: () => {
        const updated = entries.filter((en) => en.id !== id);
        setEntries(updated);
        saveEntries(updated);
        if (selectedDetailEntry?.id === id) {
          setSelectedDetailEntry(null);
        }
        showToast(`Kenangan di "${name}" berhasil dihapus.`);
      }
    });
  };

  const handleToggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = entries.map((entry) => {
      if (entry.id === id) {
        const nextState = !entry.isFavorite;
        if (nextState) {
          try {
            confetti({
              particleCount: 35,
              spread: 50,
              origin: { y: 0.8 },
              colors: ['#f43f5e', '#fb7185', '#fda4af']
            });
          } catch {}
          showToast(`"${entry.name}" ditandai sebagai favorit Eca! 💕`);
        }
        return { ...entry, isFavorite: nextState };
      }
      return entry;
    });

    setEntries(updated);
    saveEntries(updated);

    if (selectedDetailEntry && selectedDetailEntry.id === id) {
      setSelectedDetailEntry({ ...selectedDetailEntry, isFavorite: !selectedDetailEntry.isFavorite });
    }
  };

  const handleEditEntry = (entry: CafeEntry, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setEditingEntry(entry);
    setIsAddEditModalOpen(true);
  };

  // Handlers for Wishlist
  const handleAddWishlist = (item: Omit<WishlistItem, 'id' | 'isVisited'>) => {
    const newItem: WishlistItem = {
      ...item,
      id: `wish-${Date.now()}`,
      isVisited: false
    };
    const updated = [newItem, ...wishlists];
    setWishlists(updated);
    saveWishlists(updated);
    showToast(`Rencana kencan ke "${item.name}" ditambahkan! 🗺️`);
  };

  const handleToggleWishlistVisited = (id: string) => {
    const updated = wishlists.map((w) =>
      w.id === id ? { ...w, isVisited: !w.isVisited } : w
    );
    setWishlists(updated);
    saveWishlists(updated);
  };

  const handleDeleteWishlist = (id: string) => {
    const item = wishlists.find((w) => w.id === id);
    const itemName = item?.name || 'rencana ini';
    setConfirmModal({
      isOpen: true,
      title: 'Hapus Rencana Kencan?',
      message: `Hapus wishlist kencan "${itemName}" dari daftar rencana?`,
      confirmText: 'Ya, Hapus',
      cancelText: 'Batal',
      isDanger: true,
      onConfirm: () => {
        const updated = wishlists.filter((w) => w.id !== id);
        setWishlists(updated);
        saveWishlists(updated);
        showToast('Rencana kencan dihapus dari wishlist.');
      }
    });
  };

  const handleTurnWishlistIntoEntry = (item: WishlistItem) => {
    // Open entry modal with prefilled data
    setEditingEntry({
      id: `entry-${Date.now()}`,
      name: item.name,
      location: item.location,
      date: new Date().toISOString().slice(0, 10),
      category: 'Cafe & Coffee',
      rating: 5,
      ratingIcon: 'heart',
      menuItems: [{ id: '1', name: '', price: '', isEcaFavorite: true }],
      memoryNote: `Akhirnya kesampaian pergi ke sini bareng Eca! ${item.reason}`,
      photos: [],
      isFavorite: true,
      createdAt: Date.now()
    });
    setIsAddEditModalOpen(true);
    // Mark wishlist as visited
    handleToggleWishlistVisited(item.id);
  };

  // Love Note Save
  const handleSaveLoveNote = (newNote: typeof DEFAULT_LOVE_NOTE) => {
    setLoveNote(newNote);
    saveLoveNote(newNote);
    showToast('Surat cinta untuk Eca berhasil disimpan! 💌');
  };

  // Import / Export / Reset
  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content && importDataFromJSON(content)) {
        setEntries(getStoredEntries());
        setWishlists(getStoredWishlists());
        setLoveNote(getStoredLoveNote());
        showToast('Data kenangan berhasil dipulihkan! 🎉');
      } else {
        showToast('Format file cadangan tidak sesuai. ⚠️');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetData = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Reset Data Kenangan?',
      message: 'Kembalikan semua data memori dan wishlist ke contoh awal untuk Eca? Catatan yang kamu buat sendiri akan tertimpa.',
      confirmText: 'Reset Data',
      cancelText: 'Batal',
      isDanger: true,
      onConfirm: () => {
        setEntries(INITIAL_ENTRIES);
        saveEntries(INITIAL_ENTRIES);
        setWishlists(INITIAL_WISHLISTS);
        saveWishlists(INITIAL_WISHLISTS);
        setLoveNote(DEFAULT_LOVE_NOTE);
        saveLoveNote(DEFAULT_LOVE_NOTE);
        showToast('Data contoh telah dikembalikan.');
      }
    });
  };

  // Filtered & Sorted Entries
  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchSearch =
        entry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.memoryNote.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (entry.menuItems || []).some((m) =>
          m.name.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchCategory =
        selectedCategory === 'Semua' || entry.category === selectedCategory;

      const matchFavorite = !onlyFavorites || entry.isFavorite;

      return matchSearch && matchCategory && matchFavorite;
    }).sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [entries, searchTerm, selectedCategory, onlyFavorites, sortBy]);

  return (
    <div className={`min-h-screen bg-gradient-to-b ${currentTheme.bgGradient} text-stone-800 flex flex-col font-sans transition-colors duration-500 selection:bg-rose-200 selection:text-rose-900`}>
      {/* App Header */}
      <Header
        currentTheme={currentTheme}
        onSelectTheme={handleSelectTheme}
        onOpenAddModal={() => {
          setEditingEntry(null);
          setIsAddEditModalOpen(true);
        }}
        onOpenLoveLetter={() => setIsLoveLetterOpen(true)}
        onExportData={exportDataAsJSON}
        onImportData={handleImportJSON}
        onResetData={handleResetData}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Welcome Stats Banner */}
        <StatsBanner
          entries={entries}
          theme={currentTheme}
          onOpenLoveLetter={() => setIsLoveLetterOpen(true)}
        />

        {/* Navigation Tabs between Diary, Map & Wishlist */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-2 border-b border-[#D1D9C5]">
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              id="tab-memories"
              onClick={() => setActiveMainTab('memories')}
              className={`px-3 sm:px-5 py-2.5 rounded-2xl sm:rounded-full text-xs sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer text-center ${
                activeMainTab === 'memories'
                  ? 'bg-[#2C3327] text-white shadow-xs'
                  : 'bg-[#F1F3ED] text-[#2C3327] hover:bg-white border border-[#D1D9C5]'
              }`}
            >
              <FolderHeart size={15} className={activeMainTab === 'memories' ? 'text-[#8C9B7E]' : ''} />
              <span className="truncate">Kunjungan ({entries.length})</span>
            </button>

            <button
              id="tab-map"
              onClick={() => setActiveMainTab('map')}
              className={`px-3 sm:px-5 py-2.5 rounded-2xl sm:rounded-full text-xs sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer text-center ${
                activeMainTab === 'map'
                  ? 'bg-[#2C3327] text-white shadow-xs'
                  : 'bg-[#F1F3ED] text-[#2C3327] hover:bg-white border border-[#D1D9C5]'
              }`}
            >
              <MapIcon size={15} className={activeMainTab === 'map' ? 'text-[#8C9B7E]' : ''} />
              <span className="truncate">Peta Petualangan</span>
            </button>

            <button
              id="tab-wishlist"
              onClick={() => setActiveMainTab('wishlist')}
              className={`px-3 sm:px-5 py-2.5 rounded-2xl sm:rounded-full text-xs sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all cursor-pointer text-center ${
                activeMainTab === 'wishlist'
                  ? 'bg-[#2C3327] text-white shadow-xs'
                  : 'bg-[#F1F3ED] text-[#2C3327] hover:bg-white border border-[#D1D9C5]'
              }`}
            >
              <Compass size={15} className={activeMainTab === 'wishlist' ? 'text-amber-400' : ''} />
              <span className="truncate">Wishlist ({wishlists.filter(w => !w.isVisited).length})</span>
            </button>
          </div>

          <span className="text-[11px] sm:text-xs text-[#8C9B7E] font-serif italic text-right sm:text-left hidden sm:inline-block">
            Created with love for Eca 🌿
          </span>
        </div>

        {/* Tab 1: Food Diary & Cafe Tracker */}
        {activeMainTab === 'memories' && (
          <div>
            {/* Search & Filter Bar */}
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onlyFavorites={onlyFavorites}
              onToggleFavorites={() => setOnlyFavorites(!onlyFavorites)}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onToggleViewMode={setViewMode}
              theme={currentTheme}
              totalResults={filteredEntries.length}
            />

            {/* List / Grid Display */}
            {filteredEntries.length === 0 ? (
              <div className="text-center py-16 px-6 bg-[#F1F3ED] rounded-[32px] border border-[#D1D9C5] max-w-md mx-auto my-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-white border border-[#D1D9C5] flex items-center justify-center text-[#5A6E4B] mb-4 shadow-2xs">
                  <Coffee size={28} />
                </div>
                <h3 className="text-base font-bold text-[#2C3327] font-serif mb-1">
                  Belum ada kenangan yang cocok
                </h3>
                <p className="text-xs text-[#8C9B7E] mb-6 leading-relaxed">
                  {searchTerm || selectedCategory !== 'Semua' || onlyFavorites
                    ? 'Coba ubah kata kunci pencarian atau reset filter untuk melihat semua tempat.'
                    : 'Mulai rekam petualangan kuliner manismu bersama Eca sekarang!'}
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('Semua');
                    setOnlyFavorites(false);
                    if (entries.length === 0) {
                      setEditingEntry(null);
                      setIsAddEditModalOpen(true);
                    }
                  }}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold shadow-xs cursor-pointer ${currentTheme.buttonPrimary}`}
                >
                  {entries.length === 0 ? 'Tambah Kunjungan Pertama' : 'Reset Filter'}
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEntries.map((entry) => (
                  <CafeCard
                    key={entry.id}
                    entry={entry}
                    theme={currentTheme}
                    onOpenDetail={(en) => setSelectedDetailEntry(en)}
                    onToggleFavorite={handleToggleFavorite}
                    onEdit={handleEditEntry}
                    onDelete={handleDeleteEntry}
                    onOpenPhotoLightbox={(photos, index, title, e) => {
                      e.stopPropagation();
                      setLightboxState({
                        isOpen: true,
                        photos,
                        index,
                        title
                      });
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEntries.map((entry) => (
                  <CafeListRow
                    key={entry.id}
                    entry={entry}
                    theme={currentTheme}
                    onOpenDetail={(en) => setSelectedDetailEntry(en)}
                    onToggleFavorite={handleToggleFavorite}
                    onEdit={handleEditEntry}
                    onDelete={handleDeleteEntry}
                    onOpenPhotoLightbox={(photos, index, title, e) => {
                      e.stopPropagation();
                      setLightboxState({
                        isOpen: true,
                        photos,
                        index,
                        title
                      });
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Leaflet Adventure Map */}
        {activeMainTab === 'map' && (
          <CafeMap
            entries={entries}
            wishlists={wishlists}
            theme={currentTheme}
            onSelectEntry={(en) => setSelectedDetailEntry(en)}
            onOpenAddModal={(presetLoc) => {
              setEditingEntry(null);
              setIsAddEditModalOpen(true);
            }}
          />
        )}

        {/* Tab 3: Wishlist Section */}
        {activeMainTab === 'wishlist' && (
          <WishlistSection
            wishlists={wishlists}
            theme={currentTheme}
            onAddWishlist={handleAddWishlist}
            onToggleVisited={handleToggleWishlistVisited}
            onDeleteWishlist={handleDeleteWishlist}
            onTurnIntoEntry={handleTurnWishlistIntoEntry}
          />
        )}
      </main>

      {/* Floating Add Button for Mobile */}
      <div className="fixed bottom-5 right-5 z-30 md:hidden">
        <button
          onClick={() => {
            setEditingEntry(null);
            setIsAddEditModalOpen(true);
          }}
          className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white cursor-pointer ${currentTheme.buttonPrimary}`}
          title="Tambah Memori Baru"
        >
          <Plus size={26} />
        </button>
      </div>

      {/* Toast Notification Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#2C3327]/95 text-white text-xs font-semibold px-5 py-3 rounded-full shadow-xl backdrop-blur-md flex items-center gap-2 border border-[#D1D9C5]/30"
          >
            <Sparkles size={14} className="text-amber-300" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      {/* 1. Add / Edit Entry Modal */}
      <EntryFormModal
        isOpen={isAddEditModalOpen}
        theme={currentTheme}
        initialEntry={editingEntry}
        onSave={handleSaveEntry}
        onClose={() => {
          setIsAddEditModalOpen(false);
          setEditingEntry(null);
        }}
      />

      {/* 2. Full Memory Detail Modal */}
      <CafeModal
        isOpen={!!selectedDetailEntry}
        entry={selectedDetailEntry}
        theme={currentTheme}
        onClose={() => setSelectedDetailEntry(null)}
        onViewOnMap={(en) => {
          setSelectedDetailEntry(null);
          setActiveMainTab('map');
        }}
        onEdit={(en) => {
          setSelectedDetailEntry(null);
          setEditingEntry(en);
          setIsAddEditModalOpen(true);
        }}
        onDelete={(id) => {
          handleDeleteEntry(id);
          setSelectedDetailEntry(null);
        }}
        onToggleFavorite={handleToggleFavorite}
        onOpenLightbox={(photos, index, title) => {
          setLightboxState({
            isOpen: true,
            photos,
            index,
            title
          });
        }}
      />

      {/* 3. Special Love Letter Modal */}
      <LoveLetterModal
        isOpen={isLoveLetterOpen}
        theme={currentTheme}
        initialNote={loveNote}
        onSaveNote={handleSaveLoveNote}
        onClose={() => setIsLoveLetterOpen(false)}
      />

      {/* 4. Fullscreen Photo Lightbox */}
      <PhotoLightbox
        isOpen={lightboxState.isOpen}
        photos={lightboxState.photos}
        initialIndex={lightboxState.index}
        title={lightboxState.title}
        onClose={() => setLightboxState({ ...lightboxState, isOpen: false })}
      />

      {/* 5. Custom In-App Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={confirmModal.confirmText}
        cancelText={confirmModal.cancelText}
        isDanger={confirmModal.isDanger}
        onConfirm={confirmModal.onConfirm}
        onClose={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-[#D1D9C5] text-center text-xs text-[#8C9B7E]">
        <p className="flex items-center justify-center gap-1.5 font-serif">
          <span>Dibuat dengan cinta untuk Eca</span>
          <Heart size={13} className="text-[#5A6E4B] fill-[#5A6E4B] inline" />
          <span>• Setiap cangkir kopi & cerita kita</span>
        </p>
      </footer>
    </div>
  );
}
