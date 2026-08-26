import React, { useState } from 'react';
import { Plus, CheckCircle2, Circle, MapPin, Trash2, Sparkles, Coffee } from 'lucide-react';
import { WishlistItem } from '../types';
import { ThemeConfig } from '../utils/theme';

interface WishlistSectionProps {
  wishlists: WishlistItem[];
  theme: ThemeConfig;
  onAddWishlist: (item: Omit<WishlistItem, 'id' | 'isVisited'>) => void;
  onToggleVisited: (id: string) => void;
  onDeleteWishlist: (id: string) => void;
  onTurnIntoEntry?: (item: WishlistItem) => void;
}

export const WishlistSection: React.FC<WishlistSectionProps> = ({
  wishlists,
  theme,
  onAddWishlist,
  onToggleVisited,
  onDeleteWishlist,
  onTurnIntoEntry
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddWishlist({
      name: name.trim(),
      location: location.trim() || 'Lokasi menyusul',
      reason: reason.trim() || 'Tempat lucu yang pengen dikunjungi bareng Eca'
    });
    setName('');
    setLocation('');
    setReason('');
    setShowAddForm(false);
  };

  const pendingCount = wishlists.filter((w) => !w.isVisited).length;

  return (
    <div id="wishlist-section" className="bg-white border border-[#D1D9C5] rounded-[32px] p-6 md:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-[#2C3327] font-serif">
              Next Date Wishlist 🗺️
            </h3>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#5A6E4B]/15 text-[#5A6E4B] border border-[#D1D9C5]">
              {pendingCount} rencana kencan
            </span>
          </div>
          <p className="text-xs text-[#8C9B7E] mt-1">
            Daftar kafe & tempat makan impian yang pengen dicoba bareng Eca selanjutnya!
          </p>
        </div>

        <button
          id="toggle-add-wishlist-btn"
          onClick={() => setShowAddForm(!showAddForm)}
          className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto border border-[#D1D9C5] ${
            showAddForm ? 'bg-[#F1F3ED] text-[#2C3327]' : theme.buttonSecondary
          }`}
        >
          {showAddForm ? 'Tutup Form' : <><Plus size={14} /> <span>Tambah Rencana</span></>}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-5 rounded-[24px] bg-[#F1F3ED] border border-[#D1D9C5] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#2C3327] mb-1">Nama Tempat / Kafe *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Misal: Scarlett's House Senopati"
                className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C3327] mb-1">Kota / Lokasi</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Misal: Blok M, Jakarta Selatan"
                className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#2C3327] mb-1">Alasan / Menu yang Pengen Dicoba</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Misal: Pengen nyoba tiramisu viral sambil foto di photobooth"
              className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
            />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-xs text-[#8C9B7E] hover:text-[#2C3327] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className={`px-5 py-2 rounded-full text-xs font-semibold text-white shadow-xs cursor-pointer ${theme.buttonPrimary}`}
            >
              Simpan ke Wishlist
            </button>
          </div>
        </form>
      )}

      {wishlists.length === 0 ? (
        <div className="text-center py-8 text-[#8C9B7E] text-xs">
          <Coffee size={32} className="mx-auto mb-2 opacity-40 text-[#5A6E4B]" />
          <p>Belum ada rencana kencan di wishlist. Yuk tulis kafe impian berdua!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {wishlists.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                item.isVisited
                  ? 'bg-[#F1F3ED]/70 border-[#D1D9C5] opacity-60'
                  : 'bg-white border-[#D1D9C5] shadow-xs hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleVisited(item.id)}
                      className="text-[#8C9B7E] hover:text-[#5A6E4B] transition-colors cursor-pointer"
                      title={item.isVisited ? 'Tandai belum dikunjungi' : 'Tandai sudah dikunjungi'}
                    >
                      {item.isVisited ? (
                        <CheckCircle2 size={18} className="text-[#5A6E4B] fill-[#5A6E4B]/20" />
                      ) : (
                        <Circle size={18} />
                      )}
                    </button>
                    <h4
                      className={`text-sm font-semibold text-[#2C3327] ${
                        item.isVisited ? 'line-through text-[#8C9B7E]' : ''
                      }`}
                    >
                      {item.name}
                    </h4>
                  </div>

                  <button
                    onClick={() => onDeleteWishlist(item.id)}
                    className="text-[#8C9B7E] hover:text-[#9E5A63] p-1 transition-colors cursor-pointer"
                    title="Hapus dari wishlist"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-[#8C9B7E] mt-1 pl-6">
                  <MapPin size={11} />
                  <span>{item.location}</span>
                </div>

                <p className="text-xs text-[#2C3327]/80 mt-2 pl-6 italic">
                  "{item.reason}"
                </p>
              </div>

              {!item.isVisited && onTurnIntoEntry && (
                <div className="mt-3 pt-2.5 border-t border-[#D1D9C5]/50 flex justify-end pl-6">
                  <button
                    onClick={() => onTurnIntoEntry(item)}
                    className="text-[11px] font-semibold text-[#5A6E4B] hover:text-[#4A5A3E] flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles size={12} />
                    <span>Sudah ke sini? Jadikan Catatan</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
