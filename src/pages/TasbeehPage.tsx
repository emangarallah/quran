import React, { useState, useEffect } from 'react';
import { RotateCcw, Volume2, Sparkles, Check, ChevronDown, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TASBEEH_PHRASES, TasbeehPhrase } from '../data/tasbeeh';
import { toArabicNumerals } from '../data/quranMeta';

export const TasbeehPage: React.FC = () => {
  const [selectedPhrase, setSelectedPhrase] = useState<TasbeehPhrase>(TASBEEH_PHRASES[0]);
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem('app_tasbeeh_count');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [target, setTarget] = useState<number>(33);
  const [totalLifetime, setTotalLifetime] = useState<number>(() => {
    const saved = localStorage.getItem('app_tasbeeh_lifetime');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [showPhraseDropdown, setShowPhraseDropdown] = useState(false);
  const [vibrateEnabled, setVibrateEnabled] = useState(true);

  useEffect(() => {
    localStorage.setItem('app_tasbeeh_count', count.toString());
  }, [count]);

  useEffect(() => {
    localStorage.setItem('app_tasbeeh_lifetime', totalLifetime.toString());
  }, [totalLifetime]);

  const handleTap = () => {
    if (vibrateEnabled && navigator.vibrate) {
      navigator.vibrate(35);
    }

    const nextCount = count + 1;
    setCount(nextCount);
    setTotalLifetime((prev) => prev + 1);

    if (target > 0 && nextCount % target === 0) {
      if (vibrateEnabled && navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#059669', '#10b981', '#f59e0b', '#d97706'],
        });
      } catch {
        // ignore
      }
    }
  };

  const handleReset = () => {
    if (window.confirm('هل أنت متأكد من تصفير العداد الحالي؟')) {
      setCount(0);
    }
  };

  const progressPercent = target > 0 ? Math.min(100, ((count % target) / target) * 100) : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Title */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
          المسبحة الإلكترونية
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
          ألا بذكر الله تطمئن القلوب · اذكر الله في كل حين
        </p>
      </div>

      {/* Phrase Selector Dropdown */}
      <div className="relative">
        <button
          onClick={() => setShowPhraseDropdown(!showPhraseDropdown)}
          className="w-full p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between text-right shadow-sm hover:border-emerald-500/50 transition-all"
        >
          <div>
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold block mb-0.5">
              نوع التسبيح المختار
            </span>
            <span className="font-calligraphy text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
              {selectedPhrase.arabic}
            </span>
          </div>
          <ChevronDown className="w-5 h-5 text-stone-400" />
        </button>

        {showPhraseDropdown && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl p-2 z-30 max-h-64 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-800">
            {TASBEEH_PHRASES.map((phrase) => (
              <button
                key={phrase.id}
                onClick={() => {
                  setSelectedPhrase(phrase);
                  setShowPhraseDropdown(false);
                }}
                className={`w-full p-3 rounded-xl text-right transition-colors ${
                  selectedPhrase.id === phrase.id
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-bold'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                <div className="font-calligraphy text-base">{phrase.arabic}</div>
                {phrase.virtue && (
                  <div className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">{phrase.virtue}</div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Virtue Card if available */}
      {selectedPhrase.virtue && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-800/40 text-amber-800 dark:text-amber-300 text-xs text-center justify-center">
          <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{selectedPhrase.virtue}</span>
        </div>
      )}

      {/* Main Big Circular Tasbeeh Button */}
      <div className="flex flex-col items-center justify-center py-6 sm:py-8">
        <div className="relative">
          {/* Subtle Outer Glow Ring */}
          <div
            className="w-64 h-64 sm:w-72 sm:h-72 rounded-full border-8 border-emerald-100 dark:border-emerald-950 flex items-center justify-center relative p-2 shadow-inner"
            style={{
              background: `conic-gradient(#059669 ${progressPercent}%, transparent 0%)`,
            }}
          >
            {/* Inner Tap Button */}
            <button
              onClick={handleTap}
              className="w-full h-full rounded-full bg-gradient-to-b from-emerald-600 to-emerald-800 dark:from-emerald-700 dark:to-emerald-900 text-white shadow-2xl flex flex-col items-center justify-center select-none active:scale-95 transition-transform duration-100 focus:outline-none group"
              aria-label="تسبيح"
            >
              <span className="text-xs font-semibold text-emerald-200 uppercase tracking-widest mb-1">
                اضغط للتسبيح
              </span>
              <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight">
                {toArabicNumerals(count)}
              </span>
              <span className="text-xs text-emerald-200 mt-2 font-medium">
                الهدف: {toArabicNumerals(target)}
              </span>
            </button>
          </div>
        </div>

        {/* Target Buttons */}
        <div className="flex items-center gap-2 mt-6">
          {[33, 100, 1000].map((t) => (
            <button
              key={t}
              onClick={() => setTarget(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                target === t
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              هدف {toArabicNumerals(t)}
            </button>
          ))}
          <button
            onClick={() => setTarget(0)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              target === 0
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
            }`}
          >
            حر (بلا هدف)
          </button>
        </div>
      </div>

      {/* Footer Controls & Lifetime Stats */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-stone-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>تصفير العداد</span>
          </button>
          <button
            onClick={() => setVibrateEnabled(!vibrateEnabled)}
            className={`px-3 py-1.5 rounded-xl transition-colors ${
              vibrateEnabled ? 'text-emerald-600 font-semibold' : 'text-stone-400'
            }`}
          >
            الاهتزاز: {vibrateEnabled ? 'مفعل' : 'معطل'}
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-stone-500 font-medium">
          <Award className="w-4 h-4 text-amber-500" />
          <span>مجموع التسبيحات:</span>
          <span className="font-bold text-stone-900 dark:text-stone-100 font-mono">
            {toArabicNumerals(totalLifetime)}
          </span>
        </div>
      </div>
    </div>
  );
};
