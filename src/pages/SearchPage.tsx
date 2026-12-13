import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, Sparkles, BookMarked, ArrowLeft, RefreshCw, X } from 'lucide-react';
import { SURAHS_LIST, toArabicNumerals } from '../data/quranMeta';
import { ADHKAR_CATEGORIES } from '../data/adhkar';
import { DUAS_LIST } from '../data/duas';

interface AyahSearchResult {
  number: number;
  text: string;
  surah: {
    number: number;
    name: string;
    englishName: string;
  };
  numberInSurah: number;
}

export const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'surahs' | 'ayahs' | 'adhkar' | 'duas'>('all');

  const [ayahResults, setAyahResults] = useState<AyahSearchResult[]>([]);
  const [isSearchingAyahs, setIsSearchingAyahs] = useState(false);

  // Search local datasets
  const cleanQ = query.trim().toLowerCase();

  const matchedSurahs = SURAHS_LIST.filter((s) => {
    if (!cleanQ) return false;
    return (
      s.name.includes(cleanQ) ||
      s.fullName.includes(cleanQ) ||
      s.englishName.toLowerCase().includes(cleanQ) ||
      String(s.number) === cleanQ
    );
  });

  const matchedAdhkar = ADHKAR_CATEGORIES.flatMap((c) =>
    c.items.map((item) => ({ ...item, categoryTitle: c.title }))
  ).filter((i) => {
    if (!cleanQ) return false;
    return i.text.includes(cleanQ) || i.source.includes(cleanQ) || (i.virtue && i.virtue.includes(cleanQ));
  });

  const matchedDuas = DUAS_LIST.filter((d) => {
    if (!cleanQ) return false;
    return d.text.includes(cleanQ) || d.source.includes(cleanQ) || d.categoryName.includes(cleanQ);
  });

  // Search Quran Ayahs via API when user types at least 2 chars
  useEffect(() => {
    if (cleanQ.length < 2) {
      setAyahResults([]);
      setIsSearchingAyahs(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearchingAyahs(true);
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(cleanQ)}/all/quran-simple`);
        if (res.ok) {
          const json = await res.json();
          if (json?.data?.matches) {
            setAyahResults(json.data.matches.slice(0, 30));
          } else {
            setAyahResults([]);
          }
        } else {
          setAyahResults([]);
        }
      } catch {
        setAyahResults([]);
      } finally {
        setIsSearchingAyahs(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [cleanQ]);

  const handleNavigateToSurah = (startPage: number) => {
    navigate(`/page/${startPage}`);
  };

  const handleNavigateToAyah = async (surahNumber: number, ayahNumberInSurah: number) => {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surahNumber}:${ayahNumberInSurah}/quran-uthmani`);
      if (res.ok) {
        const json = await res.json();
        const page = json?.data?.page;
        if (page) {
          navigate(`/page/${page}`);
          return;
        }
      }
    } catch {
      // fallback
    }
    const surah = SURAHS_LIST.find((s) => s.number === surahNumber);
    navigate(`/page/${surah?.startPage || 1}`);
  };

  const totalResults =
    (filterType === 'all' || filterType === 'surahs' ? matchedSurahs.length : 0) +
    (filterType === 'all' || filterType === 'ayahs' ? ayahResults.length : 0) +
    (filterType === 'all' || filterType === 'adhkar' ? matchedAdhkar.length : 0) +
    (filterType === 'all' || filterType === 'duas' ? matchedDuas.length : 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Title */}
      <div className="pb-4 border-b border-stone-200 dark:border-stone-800">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2.5">
          <Search className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
          <span>محرك البحث الشامل</span>
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          ابحث في سور المصحف وآياته، وكلمات القرآن، وأذكار حصن المسلم، والأدعية المأثورة
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-stone-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="اكتب كلمة للبحث (مثال: الصبر، النور، يس، الصباح، الرزق)..."
          className="w-full pr-12 pl-10 py-3.5 text-base bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 shadow-xs"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: 'all', label: 'الكل' },
          { id: 'surahs', label: `السور (${toArabicNumerals(matchedSurahs.length)})` },
          { id: 'ayahs', label: `الآيات (${toArabicNumerals(ayahResults.length)})` },
          { id: 'adhkar', label: `الأذكار (${toArabicNumerals(matchedAdhkar.length)})` },
          { id: 'duas', label: `الأدعية (${toArabicNumerals(matchedDuas.length)})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id as any)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
              filterType === tab.id
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Status & Spinner */}
      {isSearchingAyahs && (
        <div className="flex items-center gap-2 text-xs text-stone-500 py-1">
          <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-600" />
          <span>جاري البحث في آيات القرآن الكريم...</span>
        </div>
      )}

      {/* Results List */}
      {!query.trim() ? (
        <div className="text-center py-16 text-stone-400 space-y-2">
          <Search className="w-10 h-10 mx-auto text-stone-300 dark:text-stone-700" />
          <p className="text-sm font-medium">ابدأ بكتابة كلمة للبحث في كافة أقسام التطبيق</p>
        </div>
      ) : totalResults === 0 && !isSearchingAyahs ? (
        <div className="text-center py-16 text-stone-400 text-sm">
          لم يتم العثور على نتائج تطابق: "{query}"
        </div>
      ) : (
        <div className="space-y-4">
          {/* 1. Surahs Matches */}
          {(filterType === 'all' || filterType === 'surahs') && matchedSurahs.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-stone-500 dark:text-stone-400 px-1">
                السور المطابقة ({toArabicNumerals(matchedSurahs.length)})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {matchedSurahs.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => handleNavigateToSurah(s.startPage)}
                    className="p-3.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 flex items-center justify-between cursor-pointer group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {toArabicNumerals(s.number)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                          سورة {s.name}
                        </div>
                        <div className="text-xs text-stone-400">
                          {s.revelationArabic} · {toArabicNumerals(s.ayahsCount)} آية
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-stone-500 bg-stone-100 dark:bg-stone-800 px-2 py-1 rounded-md">
                      ص {toArabicNumerals(s.startPage)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Ayahs Matches */}
          {(filterType === 'all' || filterType === 'ayahs') && ayahResults.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-stone-500 dark:text-stone-400 px-1">
                الآيات القرآنية المطابقة ({toArabicNumerals(ayahResults.length)})
              </h3>
              <div className="space-y-2.5">
                {ayahResults.map((ayah, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleNavigateToAyah(ayah.surah.number, ayah.numberInSurah)}
                    className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 cursor-pointer transition-all space-y-2 group"
                  >
                    <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      <span>
                        {ayah.surah.name} · الآية {toArabicNumerals(ayah.numberInSurah)}
                      </span>
                      <span className="text-stone-400 group-hover:text-emerald-600 flex items-center gap-1">
                        الانتقال للآية
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <p className="font-quran text-base sm:text-lg leading-relaxed text-stone-900 dark:text-stone-100 text-right">
                      ﴿ {ayah.text} ﴾
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Adhkar Matches */}
          {(filterType === 'all' || filterType === 'adhkar') && matchedAdhkar.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-stone-500 dark:text-stone-400 px-1">
                الأذكار المطابقة ({toArabicNumerals(matchedAdhkar.length)})
              </h3>
              <div className="space-y-2.5">
                {matchedAdhkar.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-stone-400">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {item.categoryTitle}
                      </span>
                      <span>{item.source}</span>
                    </div>
                    <p className="font-calligraphy text-base leading-relaxed text-stone-900 dark:text-stone-100">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Duas Matches */}
          {(filterType === 'all' || filterType === 'duas') && matchedDuas.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-stone-500 dark:text-stone-400 px-1">
                الأدعية المطابقة ({toArabicNumerals(matchedDuas.length)})
              </h3>
              <div className="space-y-2.5">
                {matchedDuas.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-stone-400">
                      <span className="font-semibold text-amber-700 dark:text-amber-400">
                        {item.categoryName}
                      </span>
                      <span>{item.source}</span>
                    </div>
                    <p className="font-calligraphy text-base leading-relaxed text-stone-900 dark:text-stone-100">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
