import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  Upload, 
  Image as ImageIcon, 
  Heart, 
  MapPin, 
  Calendar, 
  Utensils, 
  Sparkles, 
  DollarSign,
  Coffee,
  Star,
  CakeSlice,
  Check,
  Navigation,
  Crosshair,
  Compass,
  Loader2,
  Search,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CafeEntry, CategoryType, MenuItem, RatingIconType } from '../types';
import { RatingStars } from './RatingStars';
import { compressImage } from '../utils/storage';
import { ThemeConfig } from '../utils/theme';
import { resolveCoordinates, reverseGeocodeCoords, searchAddressGeocode, getDirectionsUrl } from '../utils/geoUtils';

interface EntryFormModalProps {
  isOpen: boolean;
  theme: ThemeConfig;
  initialEntry?: CafeEntry | null;
  onSave: (entry: CafeEntry) => void;
  onClose: () => void;
}

const CATEGORIES: CategoryType[] = [
  'Cafe & Coffee',
  'Dessert & Bakery',
  'Brunch & Dining',
  'Romantic Dinner',
  'Street Food',
  'Cozy Chill'
];

const PHOTO_PRESETS = [
  { label: 'Pastry & Croissant', url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80' },
  { label: 'Matcha Latte', url: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80' },
  { label: 'Cozy Coffee Corner', url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80' },
  { label: 'Romantic Dinner', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80' },
  { label: 'Ramen & Noodles', url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80' },
  { label: 'Sweet Dessert Cake', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80' }
];

export const EntryFormModal: React.FC<EntryFormModalProps> = ({
  isOpen,
  theme,
  initialEntry,
  onSave,
  onClose
}) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<CategoryType>('Cafe & Coffee');
  const [rating, setRating] = useState(5);
  const [ratingIcon, setRatingIcon] = useState<RatingIconType>('heart');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: '1', name: '', price: '', isEcaFavorite: false, notes: '' }
  ]);
  const [memoryNote, setMemoryNote] = useState('');
  const [ecaReaction, setEcaReaction] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [spendEstimate, setSpendEstimate] = useState('');
  const [atmosphere, setAtmosphere] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const [showPresetPicker, setShowPresetPicker] = useState(false);
  const [customCoords, setCustomCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocatingGps, setIsLocatingGps] = useState(false);
  const [isSearchingGeocode, setIsSearchingGeocode] = useState(false);
  const [gpsStatusMessage, setGpsStatusMessage] = useState<string | null>(null);
  const [manualCoordsInput, setManualCoordsInput] = useState('');
  const [showManualCoords, setShowManualCoords] = useState(false);

  useEffect(() => {
    if (initialEntry) {
      setName(initialEntry.name || '');
      setDate(initialEntry.date || new Date().toISOString().slice(0, 10));
      setLocation(initialEntry.location || '');
      setCategory(initialEntry.category || 'Cafe & Coffee');
      setRating(initialEntry.rating || 5);
      setRatingIcon(initialEntry.ratingIcon || 'heart');
      setMenuItems(
        initialEntry.menuItems?.length
          ? initialEntry.menuItems
          : [{ id: '1', name: '', price: '', isEcaFavorite: false }]
      );
      setMemoryNote(initialEntry.memoryNote || '');
      setEcaReaction(initialEntry.ecaReaction || '');
      setPhotos(initialEntry.photos || []);
      setIsFavorite(initialEntry.isFavorite || false);
      setSpendEstimate(initialEntry.spendEstimate || '');
      setAtmosphere(initialEntry.atmosphere || '');
      setCustomCoords(initialEntry.coordinates || null);
      setGpsStatusMessage(initialEntry.coordinates ? `📍 Koordinat tersimpan (${initialEntry.coordinates.lat.toFixed(4)}, ${initialEntry.coordinates.lng.toFixed(4)})` : null);
    } else {
      // Reset form
      setName('');
      setDate(new Date().toISOString().slice(0, 10));
      setLocation('');
      setCategory('Cafe & Coffee');
      setRating(5);
      setRatingIcon('heart');
      setMenuItems([{ id: '1', name: '', price: '', isEcaFavorite: false, notes: '' }]);
      setMemoryNote('');
      setEcaReaction('');
      setPhotos([]);
      setIsFavorite(false);
      setSpendEstimate('');
      setAtmosphere('');
      setCustomCoords(null);
      setGpsStatusMessage(null);
    }
  }, [initialEntry, isOpen]);

  const handleDetectGPS = () => {
    if (!navigator.geolocation) {
      setGpsStatusMessage('⚠️ GPS / Geolocation tidak didukung di browser ini.');
      return;
    }

    setIsLocatingGps(true);
    setGpsStatusMessage('🛰️ Sedang mencari sinyal GPS presisi...');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const accuracy = Math.round(pos.coords.accuracy || 0);

        setCustomCoords({ lat, lng });
        setManualCoordsInput(`${lat.toFixed(6)}, ${lng.toFixed(6)}`);
        setIsLocatingGps(false);

        // Try reverse geocoding to auto-fill address if location is blank
        try {
          const detectedAddr = await reverseGeocodeCoords(lat, lng);
          if (!location || location === 'Lokasi tidak disebutkan') {
            setLocation(detectedAddr);
          }
          setGpsStatusMessage(`✅ GPS Terkunci (${lat.toFixed(4)}, ${lng.toFixed(4)}) • Akurasi ±${accuracy}m`);
        } catch {
          setGpsStatusMessage(`✅ GPS Terkunci (${lat.toFixed(4)}, ${lng.toFixed(4)}) • Akurasi ±${accuracy}m`);
        }
      },
      (err) => {
        setIsLocatingGps(false);
        console.warn('GPS Error:', err);
        if (err.code === 1) {
          setGpsStatusMessage('⚠️ Izin akses lokasi ditolak. Aktifkan izin lokasi pada browser.');
        } else {
          setGpsStatusMessage('⚠️ Gagal mengambil sinyal GPS. Silakan gunakan tombol Cari Alamat.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  const handleSearchAddressCoords = async () => {
    const query = (name + ' ' + location).trim();
    if (!query) {
      setGpsStatusMessage('⚠️ Tulis nama kafe atau alamat terlebih dahulu.');
      return;
    }

    setIsSearchingGeocode(true);
    setGpsStatusMessage('🔍 Mencari titik koordinat peta online...');

    // Try specific first (Name + Location), then Location only
    let found = await searchAddressGeocode(query);
    if (!found && location.trim()) {
      found = await searchAddressGeocode(location.trim());
    }

    setIsSearchingGeocode(false);

    if (found) {
      setCustomCoords(found);
      setManualCoordsInput(`${found.lat.toFixed(6)}, ${found.lng.toFixed(6)}`);
      setGpsStatusMessage(`✅ Titik Peta Ditemukan! (${found.lat.toFixed(4)}, ${found.lng.toFixed(4)})`);
    } else {
      // Fallback to local dictionary
      const localFound = resolveCoordinates(location, name);
      setCustomCoords(localFound);
      setManualCoordsInput(`${localFound.lat.toFixed(6)}, ${localFound.lng.toFixed(6)}`);
      setGpsStatusMessage(`📍 Menggunakan perkiraan wilayah (${localFound.lat.toFixed(4)}, ${localFound.lng.toFixed(4)})`);
    }
  };

  const handleApplyManualCoords = () => {
    if (!manualCoordsInput.trim()) return;
    const parts = manualCoordsInput.split(',').map((p) => parseFloat(p.trim()));
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      setCustomCoords({ lat: parts[0], lng: parts[1] });
      setGpsStatusMessage(`✅ Koordinat manual diterapkan (${parts[0].toFixed(4)}, ${parts[1].toFixed(4)})`);
    } else {
      setGpsStatusMessage('⚠️ Format koordinat salah. Contoh: -7.3274, 108.2207');
    }
  };

  const handleAddMenuItem = () => {
    setMenuItems([
      ...menuItems,
      { id: Date.now().toString(), name: '', price: '', isEcaFavorite: false, notes: '' }
    ]);
  };

  const handleUpdateMenuItem = (id: string, field: keyof MenuItem, value: any) => {
    setMenuItems(
      menuItems.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveMenuItem = (id: string) => {
    if (menuItems.length <= 1) {
      setMenuItems([{ id: '1', name: '', price: '', isEcaFavorite: false }]);
      return;
    }
    setMenuItems(menuItems.filter((item) => item.id !== id));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      const fileList = Array.from(files) as File[];
      const newPhotoPromises = fileList.map((file) => compressImage(file));
      const compressedPhotos = await Promise.all(newPhotoPromises);
      setPhotos((prev) => [...prev, ...compressedPhotos]);
    } catch (err) {
      console.error('Error compressing uploaded photos', err);
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleAddPresetPhoto = (url: string) => {
    if (!photos.includes(url)) {
      setPhotos([...photos, url]);
    }
  };

  const handleAddCustomUrl = () => {
    if (customPhotoUrl.trim() && !photos.includes(customPhotoUrl.trim())) {
      setPhotos([...photos, customPhotoUrl.trim()]);
      setCustomPhotoUrl('');
    }
  };

  const handleRemovePhoto = (indexToRemove: number) => {
    setPhotos(photos.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const validMenuItems = menuItems.filter((m) => m.name.trim() !== '');
    const cleanLocation = location.trim() || 'Lokasi tidak disebutkan';
    const cleanName = name.trim();

    const newEntry: CafeEntry = {
      id: initialEntry?.id || `entry-${Date.now()}`,
      name: cleanName,
      date,
      location: cleanLocation,
      category,
      rating,
      ratingIcon,
      menuItems: validMenuItems.length ? validMenuItems : [{ id: '1', name: 'Menu Santai', isEcaFavorite: true }],
      memoryNote: memoryNote.trim() || 'Momen manis bersama Eca.',
      ecaReaction: ecaReaction.trim(),
      photos: photos.length ? photos : ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'],
      isFavorite,
      spendEstimate: spendEstimate.trim(),
      atmosphere: atmosphere.trim(),
      coordinates: customCoords || initialEntry?.coordinates || resolveCoordinates(cleanLocation, cleanName),
      createdAt: initialEntry?.createdAt || Date.now()
    };

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f43f5e', '#ec4899', '#f59e0b']
      });
    } catch {
      // safe fallback
    }

    onSave(newEntry);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="entry-form-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-4 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#D1D9C5] flex items-center justify-between bg-[#F1F3ED] shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#5A6E4B]/15 text-[#5A6E4B] border border-[#D1D9C5] flex items-center justify-center">
                <Utensils size={16} />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#2C3327] font-serif">
                  {initialEntry ? 'Edit Catatan Kencan ✏️' : 'Tambah Kunjungan Baru Bersama Eca ☕'}
                </h3>
                <p className="text-[11px] text-[#8C9B7E]">
                  Simpan memori rasa, obrolan manis, dan foto berdua
                </p>
              </div>
            </div>
            <button
              id="entry-form-close-btn"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white text-[#8C9B7E] hover:text-[#2C3327] border border-transparent hover:border-[#D1D9C5] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Form Body (Scrollable) */}
          <form onSubmit={handleSubmit} className="overflow-y-auto p-6 md:p-8 space-y-6 text-[#2C3327]">
            {/* Section 1: Basic Info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5A6E4B] font-serif">
                  1. Informasi Tempat & Tanggal
                </span>
                <label className="flex items-center gap-1.5 text-xs text-[#2C3327] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isFavorite}
                    onChange={(e) => setIsFavorite(e.target.checked)}
                    className="accent-[#5A6E4B] rounded-sm"
                  />
                  <Heart
                    size={14}
                    className={isFavorite ? 'text-[#5A6E4B] fill-[#5A6E4B]' : 'text-[#8C9B7E]'}
                  />
                  <span className="font-semibold">Tandai Favorit Spesial Eca</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2C3327] mb-1">
                    Nama Kafe / Restoran *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Misal: Kopi Nako Senja / Monsieur Spoon"
                    className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-[#F1F3ED]/60 focus:bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C3327] mb-1">
                    Tanggal Kunjungan *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-[#F1F3ED]/60 focus:bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-[#2C3327]">
                        Lokasi / Alamat / Kota
                      </label>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleSearchAddressCoords}
                          disabled={isSearchingGeocode}
                          className="text-[11px] font-bold text-[#5A6E4B] hover:text-[#2C3327] flex items-center gap-1 cursor-pointer transition-colors bg-white px-2 py-0.5 rounded-full border border-[#D1D9C5]"
                          title="Cari koordinat online berdasarkan nama kafe & alamat"
                        >
                          {isSearchingGeocode ? (
                            <Loader2 size={11} className="animate-spin text-[#5A6E4B]" />
                          ) : (
                            <Search size={11} />
                          )}
                          <span>{isSearchingGeocode ? 'Mencari...' : 'Cari di Peta'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDetectGPS}
                          disabled={isLocatingGps}
                          className="text-[11px] font-bold text-[#5A6E4B] hover:text-[#2C3327] flex items-center gap-1 cursor-pointer transition-colors bg-white px-2 py-0.5 rounded-full border border-[#D1D9C5]"
                          title="Gunakan sinyal GPS perangkat saat sedang di lokasi"
                        >
                          {isLocatingGps ? (
                            <Loader2 size={11} className="animate-spin text-[#5A6E4B]" />
                          ) : (
                            <Crosshair size={11} />
                          )}
                          <span>{isLocatingGps ? 'GPS...' : 'GPS Saat Ini'}</span>
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <MapPin size={14} className="absolute left-3.5 top-3 text-[#8C9B7E]" />
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        onBlur={() => {
                          if (location.trim() && !customCoords) {
                            handleSearchAddressCoords();
                          }
                        }}
                        placeholder="Misal: Jl. Tarumanagara No. 38, Tasikmalaya"
                        className="w-full text-xs p-2.5 pl-9 rounded-full border border-[#D1D9C5] bg-[#F1F3ED]/60 focus:bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C3327] mb-1">
                      Kategori Tempat
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CategoryType)}
                      className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-[#F1F3ED]/60 focus:bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* GPS Status & Precise Location Helper Bar */}
                <div className="p-3 rounded-2xl bg-[#F1F3ED] border border-[#D1D9C5] text-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#2C3327] font-medium">
                      <span className="text-emerald-600">🎯</span>
                      <span>
                        {customCoords ? (
                          <>
                            Koordinat Peta: <strong className="font-mono text-[#5A6E4B]">{customCoords.lat.toFixed(5)}, {customCoords.lng.toFixed(5)}</strong>
                          </>
                        ) : (
                          <>
                            Koordinat Otomatis: <span className="text-[#8C9B7E] font-mono">mengikuti alamat & nama</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px]">
                      {customCoords && (
                        <a
                          href={getDirectionsUrl(name || 'Kafe', customCoords.lat, customCoords.lng)}
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-[#5A6E4B] hover:text-[#4A5A3E] flex items-center gap-1 underline underline-offset-2"
                          title="Cek posisi titik ini langsung di Google Maps"
                        >
                          <span>Tes di Google Maps</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowManualCoords(!showManualCoords)}
                        className="font-bold text-[#8C9B7E] hover:text-[#2C3327] cursor-pointer"
                      >
                        {showManualCoords ? 'Tutup Input Manual' : 'Ubah Manual'}
                      </button>
                    </div>
                  </div>

                  {gpsStatusMessage && (
                    <div className="text-[10px] text-[#5A6E4B] font-semibold bg-white p-1.5 px-2.5 rounded-lg border border-[#D1D9C5]/80 flex items-center justify-between">
                      <span className="truncate">{gpsStatusMessage}</span>
                      {customCoords && (
                        <button
                          type="button"
                          onClick={() => {
                            setCustomCoords(null);
                            setGpsStatusMessage(null);
                            setManualCoordsInput('');
                          }}
                          className="ml-2 text-[#8C9B7E] hover:text-[#9E5A63] font-bold"
                          title="Reset ke otomatis"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  )}

                  {showManualCoords && (
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        value={manualCoordsInput}
                        onChange={(e) => setManualCoordsInput(e.target.value)}
                        placeholder="Contoh: -7.3274, 108.2207 (Latitude, Longitude)"
                        className="flex-1 text-[11px] p-2 rounded-xl bg-white border border-[#D1D9C5] text-[#2C3327] font-mono"
                      />
                      <button
                        type="button"
                        onClick={handleApplyManualCoords}
                        className="px-3 py-2 rounded-xl bg-[#5A6E4B] text-white text-[11px] font-bold cursor-pointer hover:bg-[#4A5A3E]"
                      >
                        Terapkan
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Section 2: Rating with adorable icon choice */}
            <div className="p-5 rounded-[24px] bg-[#F1F3ED] border border-[#D1D9C5] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[#2C3327]">
                    Sistem Rating & Simbol Lucu
                  </span>
                  <p className="text-[11px] text-[#8C9B7E]">
                    Beri nilai 1-5 dan pilih ikon favorit Eca!
                  </p>
                </div>

                {/* Rating Icon Type Switcher */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-full border border-[#D1D9C5] shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setRatingIcon('heart')}
                    className={`p-1.5 rounded-full text-xs flex items-center gap-1 transition-all cursor-pointer ${
                      ratingIcon === 'heart' ? 'bg-[#5A6E4B] text-white font-bold' : 'text-[#8C9B7E] hover:text-[#2C3327]'
                    }`}
                    title="Ikon Hati"
                  >
                    <Heart size={14} className={ratingIcon === 'heart' ? 'fill-white text-white' : ''} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRatingIcon('coffee')}
                    className={`p-1.5 rounded-full text-xs flex items-center gap-1 transition-all cursor-pointer ${
                      ratingIcon === 'coffee' ? 'bg-[#96623E] text-white font-bold' : 'text-[#8C9B7E] hover:text-[#2C3327]'
                    }`}
                    title="Ikon Cangkir Kopi"
                  >
                    <Coffee size={14} className={ratingIcon === 'coffee' ? 'fill-white text-white' : ''} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRatingIcon('star')}
                    className={`p-1.5 rounded-full text-xs flex items-center gap-1 transition-all cursor-pointer ${
                      ratingIcon === 'star' ? 'bg-amber-500 text-white font-bold' : 'text-[#8C9B7E] hover:text-[#2C3327]'
                    }`}
                    title="Ikon Bintang"
                  >
                    <Star size={14} className={ratingIcon === 'star' ? 'fill-white text-white' : ''} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRatingIcon('cake')}
                    className={`p-1.5 rounded-full text-xs flex items-center gap-1 transition-all cursor-pointer ${
                      ratingIcon === 'cake' ? 'bg-[#9E5A63] text-white font-bold' : 'text-[#8C9B7E] hover:text-[#2C3327]'
                    }`}
                    title="Ikon Kue/Dessert"
                  >
                    <CakeSlice size={14} className={ratingIcon === 'cake' ? 'fill-white text-white' : ''} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <RatingStars
                  rating={rating}
                  iconType={ratingIcon}
                  size={22}
                  interactive={true}
                  onRatingChange={(newR) => setRating(newR)}
                />
                <span className="text-xs font-bold text-[#2C3327] bg-white px-3 py-1 rounded-full border border-[#D1D9C5]">
                  {rating} / 5
                </span>
                <span className="text-xs text-[#8C9B7E] italic">
                  {rating === 5 && 'Sempurna banget! Momen tak terlupakan ✨'}
                  {rating === 4 && 'Enak & seru, wajib balik lagi! 👍'}
                  {rating === 3 && 'Cukup oke buat santai'}
                  {rating <= 2 && 'Biasa aja, tapi obrolannya tetep seru'}
                </span>
              </div>
            </div>

            {/* Section 3: Ordered Menu Items */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5A6E4B] font-serif">
                  2. Menu yang Dipesan & Kesukaan Eca
                </span>
                <button
                  type="button"
                  onClick={handleAddMenuItem}
                  className="text-xs font-semibold text-[#5A6E4B] hover:text-[#4A5A3E] flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Tambah Menu</span>
                </button>
              </div>

              <div className="space-y-2">
                {menuItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl border border-[#D1D9C5] bg-[#F1F3ED]/50 flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleUpdateMenuItem(item.id, 'name', e.target.value)}
                        placeholder={`Nama Menu ${idx + 1} (mis: Matcha Latte / Tiramisu)`}
                        className="flex-1 text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-white text-[#2C3327] focus:ring-1 focus:ring-[#5A6E4B]"
                      />
                      <input
                        type="text"
                        value={item.price || ''}
                        onChange={(e) => handleUpdateMenuItem(item.id, 'price', e.target.value)}
                        placeholder="Harga (opsional)"
                        className="w-32 text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-white text-[#2C3327] focus:ring-1 focus:ring-[#5A6E4B]"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveMenuItem(item.id)}
                        className="text-[#8C9B7E] hover:text-[#9E5A63] p-1.5 cursor-pointer"
                        title="Hapus menu ini"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-1">
                      <input
                        type="text"
                        value={item.notes || ''}
                        onChange={(e) => handleUpdateMenuItem(item.id, 'notes', e.target.value)}
                        placeholder="Catatan rasa (mis: Manisnya pas, Eca suka toppingnya)"
                        className="flex-1 text-[11px] p-2 rounded-full border border-dashed border-[#D1D9C5] bg-white text-[#2C3327]"
                      />
                      <label className="flex items-center gap-1 text-[11px] font-semibold text-[#5A6E4B] cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          checked={item.isEcaFavorite || false}
                          onChange={(e) =>
                            handleUpdateMenuItem(item.id, 'isEcaFavorite', e.target.checked)
                          }
                          className="accent-[#5A6E4B] rounded-sm"
                        />
                        <span>Favorit Eca 🌿</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Memory Note & Eca's Reaction */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5A6E4B] font-serif">
                3. Catatan Memori & Cerita Lucu
              </span>

              <div>
                <label className="block text-xs font-bold text-[#2C3327] mb-1">
                  Catatan Memori / Hal Berkesan
                </label>
                <textarea
                  rows={3}
                  value={memoryNote}
                  onChange={(e) => setMemoryNote(e.target.value)}
                  placeholder="Ceritakan momen seru, obrolan mendalam, atau hal lucu yang terjadi saat kencan ini..."
                  className="w-full text-xs p-3.5 rounded-2xl border border-[#D1D9C5] bg-[#F1F3ED]/60 focus:bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40 leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C3327] mb-1">
                  Reaksi Manis Eca (Opsional)
                </label>
                <input
                  type="text"
                  value={ecaReaction}
                  onChange={(e) => setEcaReaction(e.target.value)}
                  placeholder="Misal: Ketawa gemas waktu remahannya nempel / Matanya langsung berbinar!"
                  className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-[#F1F3ED]/60 focus:bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2C3327] mb-1">
                    Estimasi Total Biaya / Spending (Opsional)
                  </label>
                  <input
                    type="text"
                    value={spendEstimate}
                    onChange={(e) => setSpendEstimate(e.target.value)}
                    placeholder="Misal: Rp 150.000 (2 Pax)"
                    className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-[#F1F3ED]/60 text-[#2C3327]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#2C3327] mb-1">
                    Vibes & Atmosfer (Opsional)
                  </label>
                  <input
                    type="text"
                    value={atmosphere}
                    onChange={(e) => setAtmosphere(e.target.value)}
                    placeholder="Misal: 🌿 Cozy Garden / 🏮 Warm & Intimate"
                    className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-[#F1F3ED]/60 text-[#2C3327]"
                  />
                </div>
              </div>
            </div>

            {/* Section 5: Photos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5A6E4B] font-serif">
                  4. Galeri Foto Makanan & Foto Berdua
                </span>
                <span className="text-[11px] text-[#8C9B7E]">
                  {photos.length} foto terpilih
                </span>
              </div>

              {/* Upload & Preset triggers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="border-2 border-dashed border-[#BCC8AD] hover:border-[#5A6E4B] bg-[#F1F3ED]/60 hover:bg-[#F1F3ED] p-3 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors text-xs font-bold text-[#5A6E4B]">
                  <Upload size={15} />
                  <span>{isUploading ? 'Mengompres foto...' : 'Upload Foto dari HP / Laptop'}</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isUploading}
                  />
                </label>

                <button
                  type="button"
                  onClick={() => setShowPresetPicker(!showPresetPicker)}
                  className="border border-[#D1D9C5] hover:border-[#BCC8AD] bg-white hover:bg-[#F1F3ED] p-3 rounded-full flex items-center justify-center gap-2 text-xs font-bold text-[#2C3327] cursor-pointer transition-colors"
                >
                  <ImageIcon size={15} className="text-[#8C9B7E]" />
                  <span>{showPresetPicker ? 'Tutup Preset Foto' : 'Pilih Foto Estetik Kafe'}</span>
                </button>
              </div>

              {/* Preset selection drawer */}
              {showPresetPicker && (
                <div className="p-4 bg-[#F1F3ED] rounded-[24px] border border-[#D1D9C5] space-y-2">
                  <p className="text-[11px] font-semibold text-[#8C9B7E]">
                    Klik foto di bawah untuk langsung menambahkan ke entri:
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {PHOTO_PRESETS.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAddPresetPhoto(p.url)}
                        className="group relative rounded-2xl overflow-hidden aspect-square border border-[#D1D9C5] hover:ring-2 hover:ring-[#5A6E4B] cursor-pointer"
                        title={p.label}
                      >
                        <img
                          src={p.url}
                          alt={p.label}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[9px] truncate px-1 py-0.5 text-center">
                          {p.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Direct URL input */}
                  <div className="pt-2 flex gap-2">
                    <input
                      type="url"
                      value={customPhotoUrl}
                      onChange={(e) => setCustomPhotoUrl(e.target.value)}
                      placeholder="Atau tempel URL gambar web di sini..."
                      className="flex-1 text-[11px] p-2 rounded-full border border-[#D1D9C5] bg-white text-[#2C3327]"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomUrl}
                      className="px-4 py-2 text-xs font-semibold bg-[#2C3327] text-white rounded-full hover:bg-black cursor-pointer"
                    >
                      Tambah URL
                    </button>
                  </div>
                </div>
              )}

              {/* Photos Preview Grid */}
              {photos.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-1">
                  {photos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="relative rounded-2xl overflow-hidden aspect-square group border border-[#D1D9C5] shadow-2xs"
                    >
                      <img
                        src={photo}
                        alt={`Foto ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#9E5A63] cursor-pointer"
                        title="Hapus foto ini"
                      >
                        <X size={12} />
                      </button>
                      {idx === 0 && (
                        <span className="absolute bottom-1 left-1 bg-[#5A6E4B] text-white text-[9px] px-2 py-0.5 rounded-full font-bold">
                          Foto Utama
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#D1D9C5] flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#8C9B7E] hover:text-[#2C3327] transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className={`px-6 py-2.5 rounded-full text-xs font-bold shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer ${theme.buttonPrimary}`}
              >
                <Check size={16} />
                <span>{initialEntry ? 'Perbarui Memori' : 'Simpan Kenangan Indah'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
