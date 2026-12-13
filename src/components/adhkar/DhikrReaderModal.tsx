import React, { useState, useEffect } from 'react';
import { X, ChevronRight, ChevronLeft, RotateCcw, Copy, Share2, Bookmark, Check, Sparkles, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DhikrCategory, DhikrItem } from '../../data/adhkar';
import { useApp } from '../../context/AppContext';
import { toArabicNumerals } from '../../data/quranMeta';

interface DhikrReaderModalProps {
  category: DhikrCategory | null;
  onClose: () => void;
}

export const DhikrReaderModal: React.FC<DhikrReaderModalProps> = ({ category, onClose }) => {
  const { adhkarProgress, incrementDhikr, resetDhikr, favoriteAdhkar, toggleFavoriteDhikr } = useApp();

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
  }, [category]);

  if (!category || category.items.length === 0) return null;

  const currentItem: DhikrItem = category.items[currentIndex];
  const completedCount = adhkarProgress[currentItem.id] || 0;
  const targetCount = currentItem.count;
  const remainingCount = Math.max(0, targetCount - completedCount);
  const isFinished = remainingCount === 0;
  const isFavorite = favoriteAdhkar.includes(currentItem.id);

  const handleTap = () => {
    if (isFinished) return;

    if (navigator.vibrate) {
      navigator.vibrate(40);
    }

    const res = incrementDhikr(currentItem.id, targetCount);
    if (res.isCompleted) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#059669', '#10b981', '#f59e0b', '#d97706'],
        });
      } catch {
        // ignore
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < category.items.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${currentItem.text}\n[${currentItem.source}]`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    const text = `${currentItem.text}\n[${currentItem.source}]`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: category.title,
          text,
        });
      } catch {
        // ignore
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4">
      <div
        className="w-full max-w-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100">
              {category.title}
            </span>
            <span className="text-xs text-stone-400">·</span>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {toArabicNumerals(currentIndex + 1)} من {toArabicNumerals(category.items.length)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggleFavoriteDhikr(currentItem.id)}
              className={`p-2 rounded-xl transition-colors ${
                isFavorite
                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                  : 'text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
              title="إضافة للمفضلة"
            >
              <Bookmark className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} />
            </button>

            <button
              onClick={handleCopy}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="نسخ الذكر"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="مشاركة"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category progress bar */}
        <div className="w-full h-1 bg-stone-100 dark:bg-stone-800">
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / category.items.length) * 100}%` }}
          />
        </div>

        {/* Dhikr Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-4">
          {/* Main Dhikr Text with Tashkeel */}
          <div className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-950/70 border border-stone-200/80 dark:border-stone-800/80 text-center">
            <p className="font-calligraphy text-xl sm:text-2xl leading-loose text-stone-900 dark:text-stone-100 selection:bg-emerald-500/30">
              {currentItem.text}
            </p>
          </div>

          {/* Source & Virtue */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 px-2 text-xs text-stone-500 dark:text-stone-400">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">المصدر:</span>
              <span>{currentItem.source}</span>
            </div>
            {currentItem.virtue && (
              <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{currentItem.virtue}</span>
              </div>
            )}
          </div>
        </div>

        {/* Counter Action Zone */}
        <div className="p-5 bg-stone-50 dark:bg-stone-950/90 border-t border-stone-100 dark:border-stone-800 flex flex-col items-center gap-4">
          {/* Main Tap Counter Button */}
          <button
            onClick={handleTap}
            disabled={isFinished}
            className={`w-full max-w-sm py-4 px-6 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-between shadow-lg transition-all active:scale-[0.98] ${
              isFinished
                ? 'bg-emerald-600/20 text-emerald-700 dark:text-emerald-400 border border-emerald-600/30 cursor-default'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-700/20'
            }`}
          >
            <div className="text-right">
              <div className="text-xs font-normal opacity-90">
                {isFinished ? 'تم إكمال الذكر' : 'اضغط للتسبيح'}
              </div>
              <div className="text-lg font-bold font-mono">
                {isFinished ? 'اكتملت القراءة ✓' : `المتبقي: ${toArabicNumerals(remainingCount)}`}
              </div>
            </div>

            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-xl font-bold font-mono shrink-0">
              {toArabicNumerals(completedCount)} / {toArabicNumerals(targetCount)}
            </div>
          </button>

          {/* Navigation & Reset Controls */}
          <div className="flex items-center justify-between w-full max-w-sm px-2 text-xs font-semibold text-stone-600 dark:text-stone-300">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="flex items-center gap-1 p-2 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            <button
              onClick={() => resetDhikr(currentItem.id)}
              className="flex items-center gap-1 p-2 rounded-lg text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors"
              title="إعادة تصفير عداد هذا الذكر"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة العداد</span>
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex === category.items.length - 1}
              className="flex items-center gap-1 p-2 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
