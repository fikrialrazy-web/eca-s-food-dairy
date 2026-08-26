import React, { useState } from 'react';
import { X, Heart, Sparkles, Edit3, Check, Gift, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { ThemeConfig } from '../utils/theme';

interface LoveLetterModalProps {
  isOpen: boolean;
  theme: ThemeConfig;
  initialNote: {
    title: string;
    message: string;
    sender: string;
  };
  onSaveNote: (note: { title: string; message: string; sender: string }) => void;
  onClose: () => void;
}

export const LoveLetterModal: React.FC<LoveLetterModalProps> = ({
  isOpen,
  theme,
  initialNote,
  onSaveNote,
  onClose
}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(initialNote);

  React.useEffect(() => {
    setFormData(initialNote);
  }, [initialNote]);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#5A6E4B', '#8C9B7E', '#D1D9C5', '#96623E', '#9E5A63']
      });
    } catch {
      // safe fallback
    }
  };

  const handleOpenEnvelope = () => {
    setIsOpened(true);
    triggerConfetti();
  };

  const handleSave = () => {
    onSaveNote(formData);
    setIsEditing(false);
    triggerConfetti();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="love-letter-modal"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg bg-white rounded-[36px] shadow-2xl border border-[#D1D9C5] overflow-hidden my-6"
        >
          {/* Top Banner decoration */}
          <div className="h-28 bg-[#D1D9C5] relative flex items-center justify-center overflow-hidden border-b border-[#BCC8AD]">
            <button
              id="love-letter-close-btn"
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#2C3327] border border-[#D1D9C5] shadow-xs cursor-pointer transition-transform hover:scale-105"
              aria-label="Tutup surat"
            >
              <X size={16} />
            </button>
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-white border border-[#D1D9C5] shadow-sm flex items-center justify-center text-[#5A6E4B] transform -rotate-3 text-xl">
                💌
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            {!isOpened ? (
              <div className="text-center py-6 flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="w-36 h-28 bg-[#F1F3ED] border-2 border-[#D1D9C5] rounded-2xl shadow-sm flex items-center justify-center relative overflow-hidden group hover:scale-105 transition-transform">
                    <div className="absolute -top-12 border-l-[72px] border-l-transparent border-r-[72px] border-r-transparent border-t-[50px] border-t-[#D1D9C5]"></div>
                    <Heart className="text-[#5A6E4B] fill-[#5A6E4B] animate-pulse drop-shadow-xs" size={36} />
                  </div>
                  <span className="absolute -bottom-2 right-2 bg-[#5A6E4B] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs">
                    Khusus Eca 🌿
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#2C3327] mb-2 font-serif italic">
                  Ada Surat Rahasia untuk Eca ✨
                </h3>
                <p className="text-[#8C9B7E] text-xs max-w-sm mb-6 leading-relaxed">
                  Buka amplop ini untuk membaca pesan cinta & apresiasi spesial tentang perjalanan kuliner kita.
                </p>

                <button
                  id="open-letter-btn"
                  onClick={handleOpenEnvelope}
                  className={`px-6 py-3 rounded-full text-xs font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer ${theme.buttonPrimary}`}
                >
                  <Sparkles size={16} />
                  <span>Buka Surat Romantis</span>
                  <Heart size={14} className="fill-current" />
                </button>
              </div>
            ) : (
              <div>
                {/* Note card container */}
                <div className="relative bg-[#F1F3ED] border border-[#D1D9C5] rounded-[24px] p-6 md:p-7 shadow-xs">
                  {/* Stamp & Ribbon */}
                  <div className="absolute -top-3 -right-2 bg-[#5A6E4B] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-xs flex items-center gap-1 transform rotate-2">
                    <Heart size={11} className="fill-white" />
                    <span>Untuk Eca</span>
                  </div>

                  {!isEditing ? (
                    <>
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-[#2C3327] font-serif italic flex items-center gap-2">
                          <span>{formData.title}</span>
                          <Sparkles size={16} className="text-amber-500" />
                        </h3>
                        <button
                          id="edit-love-letter-btn"
                          onClick={() => setIsEditing(true)}
                          className="text-[#8C9B7E] hover:text-[#2C3327] p-1.5 rounded-full hover:bg-white transition-colors text-xs flex items-center gap-1 cursor-pointer border border-[#D1D9C5]"
                          title="Edit kata-kata surat"
                        >
                          <Edit3 size={12} />
                          <span>Edit</span>
                        </button>
                      </div>

                      <p className="text-[#2C3327] text-sm md:text-base leading-relaxed whitespace-pre-line italic font-serif">
                        "{formData.message}"
                      </p>

                      <div className="mt-6 pt-4 border-t border-[#D1D9C5] flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-[#8C9B7E]">
                          <Music size={14} className="text-[#5A6E4B]" />
                          <span>Our Culinary Memories</span>
                        </div>
                        <p className="text-xs font-bold text-[#5A6E4B] font-serif text-right">
                          {formData.sender} 🌿
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-[#2C3327] mb-1">
                          Judul Surat
                        </label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="w-full text-xs font-semibold p-2.5 rounded-full border border-[#D1D9C5] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40 bg-white text-[#2C3327]"
                          placeholder="Misal: Untuk Eca Tersayang ✨"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#2C3327] mb-1">
                          Pesan Romantis
                        </label>
                        <textarea
                          rows={6}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full text-xs p-3.5 rounded-2xl border border-[#D1D9C5] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40 bg-white text-[#2C3327] leading-relaxed"
                          placeholder="Tulis pesan manis dan penuh kenangan untuk Eca..."
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#2C3327] mb-1">
                          Nama Pengirim / Penutup
                        </label>
                        <input
                          type="text"
                          value={formData.sender}
                          onChange={(e) => setFormData({ ...formData, sender: e.target.value })}
                          className="w-full text-xs p-2.5 rounded-full border border-[#D1D9C5] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40 bg-white text-[#2C3327]"
                          placeholder="Misal: Dengan segenap cinta"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setFormData(initialNote);
                            setIsEditing(false);
                          }}
                          className="px-4 py-2 text-xs font-medium text-[#8C9B7E] hover:text-[#2C3327] rounded-full cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={handleSave}
                          className={`px-5 py-2 text-xs font-semibold text-white rounded-full flex items-center gap-1.5 shadow-sm cursor-pointer ${theme.buttonPrimary}`}
                        >
                          <Check size={14} />
                          <span>Simpan Surat</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    onClick={onClose}
                    className="text-[#8C9B7E] hover:text-[#2C3327] text-xs font-medium underline underline-offset-4 cursor-pointer"
                  >
                    Tutup dan Lanjut Jelajah Memori
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
