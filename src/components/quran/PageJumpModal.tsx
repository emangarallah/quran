import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { toArabicNumerals } from '../../data/quranMeta';

interface PageJumpModalProps {
  isOpen: boolean;
  currentPage: number;
  onClose: () => void;
  onJumpToPage: (pageNumber: number) => void;
}

export const PageJumpModal: React.FC<PageJumpModalProps> = ({
  isOpen,
  currentPage,
  onClose,
  onJumpToPage,
}) => {
  const [targetPage, setTargetPage] = useState<number>(currentPage);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (targetPage >= 1 && targetPage <= 604) {
      onJumpToPage(targetPage);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div
        className="w-full max-w-sm bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-2xl p-5 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
          <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">الانتقال إلى صفحة</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-500 dark:text-stone-400 mb-1.5">
              رقم الصفحة (من ١ إلى ٦٠٤)
            </label>
            <div className="relative">
              <input
                type="number"
                min={1}
                max={604}
                value={targetPage || ''}
                onChange={(e) => setTargetPage(parseInt(e.target.value, 10) || 1)}
                className="w-full px-4 py-2.5 text-center text-lg font-bold bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 dark:text-stone-100"
                autoFocus
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-stone-400">
                من ٦٠٤
              </span>
            </div>
          </div>

          {/* Quick presets */}
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {[1, 50, 106, 208, 305, 418, 502, 582].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setTargetPage(p)}
                className="py-1.5 text-xs font-medium rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                ص {toArabicNumerals(p)}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <span>انتقل الآن</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
