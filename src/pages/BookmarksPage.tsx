import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, BookOpen, Trash2, Heart, ArrowLeft, Sun, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toArabicNumerals } from '../data/quranMeta';
import { ADHKAR_CATEGORIES } from '../data/adhkar';
import { DUAS_LIST } from '../data/duas';

export const BookmarksPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    ayahBookmarks,
    pageBookmarks,
    toggleAyahBookmark,
    togglePageBookmark,
    favoriteAdhkar,
    toggleFavoriteDhikr,
    favoriteDuas,
    toggleFavoriteDua,
    lastRead,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'ayahs' | 'pages' | 'adhkar' | 'duas'>('ayahs');

  // Lookup favorite adhkar items
  const favoriteDhikrItems = ADHKAR_CATEGORIES.flatMap((c) => c.items).filter((i) =>
    favoriteAdhkar.includes(i.id)
  );

  // Lookup favorite duas
  const favoriteDuaItems = DUAS_LIST.filter((d) => favoriteDuas.includes(d.id));

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Title */}
      <div className="pb-4 border-b border-stone-200 dark:border-stone-800">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2.5">
          <Bookmark className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
          <span>مكتبتي والإشارات المرجعية</span>
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          جميع مواضع القراءة المحفوظة والآيات والأذكار والأدعية المفضلة
        </p>
      </div>

      {/* Continue Reading Card */}
      {lastRead && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 block">
                متابعة القراءة من آخر موضع
              </span>
              <span className="text-base font-bold text-stone-900 dark:text-stone-100">
                سورة {lastRead.surahName} · صفحة {toArabicNumerals(lastRead.page)}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate(`/page/${lastRead.page}`)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs flex items-center gap-1.5 transition-colors shadow-xs shrink-0"
          >
            <span>استكمال</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-800 rounded-xl">
        <button
          onClick={() => setActiveTab('ayahs')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'ayahs'
              ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
          }`}
        >
          الآيات المحفوظة ({toArabicNumerals(ayahBookmarks.length)})
        </button>
        <button
          onClick={() => setActiveTab('pages')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'pages'
              ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
          }`}
        >
          فواصل الصفحات ({toArabicNumerals(pageBookmarks.length)})
        </button>
        <button
          onClick={() => setActiveTab('adhkar')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'adhkar'
              ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
          }`}
        >
          الأذكار المفضلة ({toArabicNumerals(favoriteDhikrItems.length)})
        </button>
        <button
          onClick={() => setActiveTab('duas')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'duas'
              ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
              : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
          }`}
        >
          الأدعية ({toArabicNumerals(favoriteDuaItems.length)})
        </button>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {activeTab === 'ayahs' && (
          ayahBookmarks.length > 0 ? (
            ayahBookmarks.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {item.surahName} · الآية {toArabicNumerals(item.ayahNumber)} · صفحة {toArabicNumerals(item.pageNumber)}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => navigate(`/page/${item.pageNumber}`)}
                      className="px-3 py-1 text-xs font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100"
                    >
                      انتقال للصفحة
                    </button>
                    <button
                      onClick={() =>
                        toggleAyahBookmark({
                          surahNumber: item.surahNumber,
                          ayahNumber: item.ayahNumber,
                          surahName: item.surahName,
                          text: item.text,
                          pageNumber: item.pageNumber,
                        })
                      }
                      className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                      title="حذف الإشارة"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="font-quran text-lg leading-loose text-stone-900 dark:text-stone-100 text-right">
                  ﴿ {item.text} ﴾
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-16 text-stone-400 text-sm">
              لا توجد آيات محفوظة في المفضلة حالياً
            </div>
          )
        )}

        {activeTab === 'pages' && (
          pageBookmarks.length > 0 ? (
            pageBookmarks.map((item) => (
              <div
                key={item.pageNumber}
                className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/40 text-amber-700 dark:text-amber-400 font-bold flex items-center justify-center font-mono">
                    {toArabicNumerals(item.pageNumber)}
                  </div>
                  <div>
                    <span className="text-sm font-bold text-stone-900 dark:text-stone-100 block">
                      صفحة {toArabicNumerals(item.pageNumber)}
                    </span>
                    <span className="text-xs text-stone-500">
                      سورة {item.surahName} · الجزء {toArabicNumerals(item.juzNumber)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/page/${item.pageNumber}`)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                  >
                    فتح الصفحة
                  </button>
                  <button
                    onClick={() => togglePageBookmark(item.pageNumber, item.surahName, item.juzNumber)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 text-stone-400 text-sm">
              لم تضع أي فاصل صفحات حتى الآن
            </div>
          )
        )}

        {activeTab === 'adhkar' && (
          favoriteDhikrItems.length > 0 ? (
            favoriteDhikrItems.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>{item.source}</span>
                  <button
                    onClick={() => toggleFavoriteDhikr(item.id)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-calligraphy text-lg leading-loose text-stone-900 dark:text-stone-100">
                  {item.text}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-16 text-stone-400 text-sm">
              لا توجد أذكار مفضلة محفوظة
            </div>
          )
        )}

        {activeTab === 'duas' && (
          favoriteDuaItems.length > 0 ? (
            favoriteDuaItems.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>{item.source}</span>
                  <button
                    onClick={() => toggleFavoriteDua(item.id)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-calligraphy text-lg leading-loose text-stone-900 dark:text-stone-100">
                  {item.text}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-16 text-stone-400 text-sm">
              لا توجد أدعية مفضلة محفوظة
            </div>
          )
        )}
      </div>
    </div>
  );
};
