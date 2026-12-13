import React, { useState } from 'react';
import { Search, X, BookOpen, Layers } from 'lucide-react';
import { SURAHS_LIST, JUZ_LIST, toArabicNumerals } from '../../data/quranMeta';

interface SurahIndexModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPage: (pageNumber: number) => void;
}

export const SurahIndexModal: React.FC<SurahIndexModalProps> = ({
  isOpen,
  onClose,
  onSelectPage,
}) => {
  const [activeTab, setActiveTab] = useState<'surahs' | 'juz'>('surahs');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredSurahs = SURAHS_LIST.filter((s) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      s.name.includes(q) ||
      s.fullName.includes(q) ||
      s.englishName.toLowerCase().includes(q) ||
      String(s.number) === q ||
      String(s.startPage) === q
    );
  });

  const filteredJuz = JUZ_LIST.filter((j) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      j.name.includes(q) ||
      j.startAyah.includes(q) ||
      String(j.id) === q ||
      String(j.startPage) === q
    );
  });

  const handleSelect = (pageNumber: number) => {
    onSelectPage(pageNumber);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4">
      <div
        className="w-full max-w-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">فهرس المصحف الشريف</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab & Search */}
        <div className="p-4 border-b border-stone-100 dark:border-stone-800 space-y-3 bg-stone-50/50 dark:bg-stone-950/40">
          <div className="flex items-center gap-1 p-1 bg-stone-200/70 dark:bg-stone-800 rounded-lg">
            <button
              onClick={() => setActiveTab('surahs')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'surahs'
                  ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>فهرس السور (١١٤ سورة)</span>
            </button>
            <button
              onClick={() => setActiveTab('juz')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'juz'
                  ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>فهرس الأجزاء (٣٠ جزءاً)</span>
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'surahs' ? 'ابحث باسم السورة أو رقمها أو رقم الصفحة...' : 'ابحث برقم الجزء أو اسم السورة...'}
              className="w-full pr-10 pl-4 py-2 text-sm bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 dark:text-stone-100 placeholder:text-stone-400"
            />
          </div>
        </div>

        {/* List Content */}
        <div className="overflow-y-auto p-2 flex-1 divide-y divide-stone-100 dark:divide-stone-800/60">
          {activeTab === 'surahs' ? (
            filteredSurahs.length > 0 ? (
              filteredSurahs.map((surah) => (
                <button
                  key={surah.id}
                  onClick={() => handleSelect(surah.startPage)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800/60 transition-colors text-right group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/40 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                      {toArabicNumerals(surah.number)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        سورة {surah.name}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-stone-400 flex items-center gap-2">
                        <span>{surah.revelationArabic}</span>
                        <span>·</span>
                        <span>{toArabicNumerals(surah.ayahsCount)} آية</span>
                        <span>·</span>
                        <span className="font-sans text-[11px] text-stone-400">{surah.englishName}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-left shrink-0">
                    <span className="text-xs font-semibold text-stone-600 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 px-2 py-1 rounded-md">
                      ص {toArabicNumerals(surah.startPage)}
                    </span>
                  </div>
                </button>
              ))
            ) : (
              <div className="text-center py-12 text-sm text-stone-400">
                لا توجد سورة تطابق بحثك
              </div>
            )
          ) : filteredJuz.length > 0 ? (
            filteredJuz.map((juz) => (
              <button
                key={juz.id}
                onClick={() => handleSelect(juz.startPage)}
                className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800/60 transition-colors text-right group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200/50 dark:border-amber-800/40 text-amber-700 dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                    {toArabicNumerals(juz.id)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                      {juz.name}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      يبدأ من: {juz.startAyah}
                    </div>
                  </div>
                </div>

                <div className="text-left shrink-0">
                  <span className="text-xs font-semibold text-stone-600 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 px-2 py-1 rounded-md">
                    ص {toArabicNumerals(juz.startPage)}
                  </span>
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-12 text-sm text-stone-400">
              لا يوجد جزء يطابق بحثك
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
