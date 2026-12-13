import React, { useState } from 'react';
import { Search, Heart, Copy, Share2, Check, BookOpen, Sparkles } from 'lucide-react';
import { DUAS_LIST, DuaItem } from '../data/duas';
import { useApp } from '../context/AppContext';

export const DuasPage: React.FC = () => {
  const { favoriteDuas, toggleFavoriteDua } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'جميع الأدعية' },
    { id: 'quranic', name: 'أدعية قرآنية' },
    { id: 'sunnah', name: 'أدعية من السنة' },
    { id: 'rizq', name: 'أدعية الرزق' },
    { id: 'parents', name: 'أدعية الوالدين' },
    { id: 'shifaa', name: 'أدعية الشفاء' },
    { id: 'karb', name: 'تفريج الكرب والهم' },
    { id: 'tawfeeq', name: 'التوفيق والنجاح' },
  ];

  const filteredDuas = DUAS_LIST.filter((item) => {
    const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchSearch =
      !searchQuery.trim() ||
      item.text.includes(searchQuery.trim()) ||
      item.source.includes(searchQuery.trim());
    return matchCategory && matchSearch;
  });

  const handleCopy = async (item: DuaItem) => {
    try {
      await navigator.clipboard.writeText(`${item.text}\n[${item.source}]`);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleShare = async (item: DuaItem) => {
    const text = `${item.text}\n[${item.source}]`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.categoryName,
          text,
        });
      } catch {
        // ignore
      }
    } else {
      handleCopy(item);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Title */}
      <div className="pb-4 border-b border-stone-200 dark:border-stone-800">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2.5">
          <Sparkles className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
          <span>الأدعية المأثورة والقرآنية</span>
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          أدعية مستجابة من القرآن العظيم والسنة النبوية الشريفة
        </p>
      </div>

      {/* Category Pills & Search */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في نصوص الأدعية أو المصادر..."
            className="w-full pr-10 pl-4 py-2.5 text-sm bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 shadow-xs"
          />
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                selectedCategory === c.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Duas List */}
      <div className="space-y-4">
        {filteredDuas.length > 0 ? (
          filteredDuas.map((item) => {
            const isFav = favoriteDuas.includes(item.id);
            const isCopied = copiedId === item.id;

            return (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-500/40 shadow-xs transition-all space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-semibold px-2.5 py-0.5 rounded-md text-[11px] ${
                      item.type === 'quran'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40'
                        : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800/40'
                    }`}
                  >
                    {item.type === 'quran' ? 'دعاء قرآني' : 'دعاء نبوي من السنة'}
                  </span>
                  <span className="text-stone-500 dark:text-stone-400 font-medium">{item.source}</span>
                </div>

                <p className="font-calligraphy text-lg sm:text-xl leading-loose text-stone-900 dark:text-stone-100 text-right">
                  {item.text}
                </p>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100 dark:border-stone-800/60 text-xs">
                  <button
                    onClick={() => toggleFavoriteDua(item.id)}
                    className={`p-2 rounded-lg transition-colors flex items-center gap-1 ${
                      isFav
                        ? 'text-rose-600 bg-rose-50 dark:bg-rose-950/40'
                        : 'text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
                    }`}
                    title="حفظ في المفضلة"
                  >
                    <Heart className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                    <span className="text-[11px]">{isFav ? 'مفضلة' : 'حفظ'}</span>
                  </button>

                  <button
                    onClick={() => handleCopy(item)}
                    className="p-2 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors flex items-center gap-1"
                    title="نسخ الدعاء"
                  >
                    {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span className="text-[11px]">{isCopied ? 'تم النسخ' : 'نسخ'}</span>
                  </button>

                  <button
                    onClick={() => handleShare(item)}
                    className="p-2 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors flex items-center gap-1"
                    title="مشاركة الدعاء"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="text-[11px]">مشاركة</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-sm text-stone-400">
            لا توجد أدعية تطابق معايير البحث
          </div>
        )}
      </div>
    </div>
  );
};
