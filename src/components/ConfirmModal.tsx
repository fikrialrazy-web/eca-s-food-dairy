import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDanger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmText = 'Hapus',
  cancelText = 'Batal',
  isDanger = true,
  onConfirm,
  onClose
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-sm bg-white rounded-[28px] border border-[#D1D9C5] shadow-2xl p-6 z-10 overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-[#8C9B7E] hover:text-[#2C3327] hover:bg-[#F1F3ED] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            {/* Icon */}
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
              isDanger ? 'bg-rose-50 text-[#9E5A63] border border-rose-100' : 'bg-[#5A6E4B]/10 text-[#5A6E4B] border border-[#5A6E4B]/20'
            }`}>
              {isDanger ? <Trash2 size={22} /> : <AlertTriangle size={22} />}
            </div>

            {/* Content */}
            <h3 className="text-lg font-bold text-[#2C3327] font-serif mb-2">
              {title}
            </h3>
            <p className="text-xs text-[#8C9B7E] leading-relaxed mb-6">
              {message}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-full text-xs font-bold text-[#2C3327] bg-[#F1F3ED] hover:bg-stone-200 border border-[#D1D9C5] transition-colors cursor-pointer"
              >
                {cancelText}
              </button>
              <button
                type="button"
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className={`flex-1 py-2.5 px-4 rounded-full text-xs font-bold text-white transition-all shadow-xs cursor-pointer ${
                  isDanger
                    ? 'bg-[#9E5A63] hover:bg-[#85474F]'
                    : 'bg-[#5A6E4B] hover:bg-[#4A5A3E]'
                }`}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
