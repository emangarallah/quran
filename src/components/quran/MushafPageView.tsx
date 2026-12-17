import React, { useMemo } from 'react';
import { Bookmark, Sparkles, RefreshCw, ZoomIn, ZoomOut } from 'lucide-react';
import { QuranPageData, AyahData } from '../../types';
import { getSurahByPage, getJuzByPage, getHizbByPage, toArabicNumerals } from '../../data/quranMeta';
import { useAudio } from '../../context/AudioContext';
import { getScanPageImageUrl } from '../../services/quranService';

interface MushafPageViewProps {
  pageNumber: number;
  pageData: QuranPageData | null;
  isLoading: boolean;
  onSelectAyah: (ayah: AyahData) => void;
  onToggleBookmark: () => void;
  isBookmarked: boolean;
  viewMode: 'interactive' | 'scan';
  onToggleViewMode: () => void;
  fontSize: number;
}

export const MushafPageView: React.FC<MushafPageViewProps> = ({
  pageNumber,
  pageData,
  isLoading,
  onSelectAyah,
  onToggleBookmark,
  isBookmarked,
  viewMode,
  onToggleViewMode,
  fontSize,
}) => {
  const { currentSurah, currentAyah, isPlaying } = useAudio();

  const currentSurahMeta = useMemo(() => getSurahByPage(pageNumber), [pageNumber]);
  const juzNumber = useMemo(() => getJuzByPage(pageNumber), [pageNumber]);
  const hizbNumber = useMemo(() => getHizbByPage(pageNumber), [pageNumber]);

  // Group ayahs by surah in this page
  const surahBlocks = useMemo(() => {
    if (!pageData || !pageData.ayahs) return [];
    const blocks: { surahNumber: number; surahName: string; isStartOfSurah: boolean; ayahs: AyahData[] }[] = [];

    pageData.ayahs.forEach((ayah) => {
      const lastBlock = blocks[blocks.length - 1];
      if (!lastBlock || lastBlock.surahNumber !== ayah.surah.number) {
        blocks.push({
          surahNumber: ayah.surah.number,
          surahName: ayah.surah.name,
          isStartOfSurah: ayah.numberInSurah === 1,
          ayahs: [ayah],
        });
      } else {
        lastBlock.ayahs.push(ayah);
      }
    });

    return blocks;
  }, [pageData]);

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-2 sm:py-4">
      {/* Outer Mushaf Border & Frame */}
      <div className="relative rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-amber-600/30 dark:border-amber-500/20 shadow-xl overflow-hidden bg-[#fdfbf7] dark:bg-[#111714] text-stone-900 dark:text-stone-100 transition-colors">
        {/* Subtle Decorative Golden Corner Ornaments */}
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-600/50 dark:border-amber-400/40 pointer-events-none" />
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-600/50 dark:border-amber-400/40 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-600/50 dark:border-amber-400/40 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-600/50 dark:border-amber-400/40 pointer-events-none" />

        {/* Top Page Header (Surah name, Juz & Hizb, Bookmark) */}
        <div className="flex items-center justify-between px-4 sm:px-8 py-3 sm:py-4 border-b border-amber-600/20 dark:border-amber-500/15 text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-300">
          <div className="flex items-center gap-2">
            <span className="font-calligraphy text-base sm:text-lg text-emerald-800 dark:text-emerald-400">
              سورة {currentSurahMeta.name}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-xs font-medium text-stone-500 dark:text-stone-400">
            <span>الجزء {toArabicNumerals(juzNumber)}</span>
            <span>·</span>
            <span>الحزب {toArabicNumerals(hizbNumber)}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onToggleViewMode}
              className="px-2.5 py-1 rounded-lg border border-amber-600/30 dark:border-amber-500/20 text-xs font-medium hover:bg-amber-500/10 transition-colors flex items-center gap-1"
              title="تبديل طريقة العرض (نص تفاعلي / مصحف مصور)"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span className="hidden sm:inline">
                {viewMode === 'interactive' ? 'المصحف المصور' : 'النص التفاعلي'}
              </span>
            </button>

            <button
              onClick={onToggleBookmark}
              className={`p-1.5 rounded-lg border transition-colors ${
                isBookmarked
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-amber-600/30 dark:border-amber-500/20 text-stone-600 dark:text-stone-300 hover:bg-amber-500/10'
              }`}
              title={isBookmarked ? 'إزالة الفاصل' : 'وضع فاصل في هذه الصفحة'}
              aria-label="حفظ الصفحة"
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Page Main Content */}
        <div className="p-4 sm:p-8 min-h-[540px] sm:min-h-[680px] flex flex-col justify-between">
          {isLoading && !pageData ? (
            <div className="flex flex-col items-center justify-center py-32 text-stone-400 gap-3">
              <RefreshCw className="w-8 h-8 animate-spin text-emerald-600" />
              <p className="text-sm font-medium">جاري تحميل صفحة المصحف الشريف...</p>
            </div>
          ) : !pageData ? (
            <div className="flex flex-col items-center justify-center py-24 px-4 text-center text-stone-500 dark:text-stone-400 gap-3">
              <p className="font-bold text-base text-stone-700 dark:text-stone-200">
                تعذر تحميل صفحة المصحف
              </p>
              <p className="text-sm leading-relaxed max-w-md">
                تحقق من اتصال الإنترنت، أو نزّل صفحات المصحف من الإعدادات قبل استخدام التطبيق دون اتصال.
              </p>
            </div>
          ) : viewMode === 'scan' ? (
            /* Mode 2: Official King Fahd Scan Page */
            <div className="flex items-center justify-center overflow-hidden py-2">
              <img
                src={getScanPageImageUrl(pageNumber)}
                alt={`مصحف المدينة المنورة - صفحة ${pageNumber}`}
                className="max-w-full h-auto max-h-[82vh] object-contain rounded-lg shadow-sm"
                loading="eager"
              />
            </div>
          ) : (
            /* Mode 1: Interactive Uthmanic Text Mushaf */
            <div className="space-y-6 sm:space-y-8 select-text">
              {surahBlocks.map((block) => (
                <div key={block.surahNumber} className="space-y-4">
                  {/* Ornate Surah Header Banner if surah starts on this page */}
                  {block.isStartOfSurah && (
                    <div className="text-center my-4 sm:my-6">
                      <div className="relative inline-block w-full max-w-md mx-auto py-2.5 px-6 rounded-xl border-2 border-amber-600/40 dark:border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 dark:from-amber-950/40 dark:via-amber-900/30 dark:to-amber-950/40 shadow-xs">
                        <div className="text-lg sm:text-xl font-bold font-calligraphy text-amber-900 dark:text-amber-300">
                          {block.surahName}
                        </div>
                      </div>

                      {/* Basmalah (unless Surah At-Tawbah or Surah Al-Fatiha which starts with Basmalah) */}
                      {block.surahNumber !== 9 && block.surahNumber !== 1 && (
                        <div className="mt-4 text-center font-quran text-xl sm:text-2xl text-emerald-900 dark:text-emerald-400 font-medium">
                          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                        </div>
                      )}
                    </div>
                  )}

                  {/* Flowing Verses with decorative ayah markers */}
                  <div
                    className="font-quran leading-[2.5] sm:leading-[2.8] text-justify text-stone-900 dark:text-stone-100"
                    style={{ fontSize: `${fontSize}px` }}
                  >
                    {block.ayahs.map((ayah) => {
                      const isAyahActive =
                        isPlaying &&
                        currentSurah === ayah.surah.number &&
                        currentAyah === ayah.numberInSurah;

                      return (
                        <span
                          key={`${ayah.surah.number}:${ayah.numberInSurah}`}
                          onClick={() => onSelectAyah(ayah)}
                          className={`cursor-pointer transition-all duration-150 inline rounded-lg px-1 py-0.5 ${
                            isAyahActive
                              ? 'bg-amber-400/30 dark:bg-amber-500/30 text-amber-950 dark:text-amber-100 ring-2 ring-amber-500 shadow-xs'
                              : 'hover:bg-amber-100/60 dark:hover:bg-amber-950/40'
                          }`}
                          title={`الآية ${ayah.numberInSurah} من سورة ${ayah.surah.name} (اضغط للخيارات والتفسير)`}
                        >
                          <span>{ayah.text}</span>
                          {/* Ayah End Ornamental Marker */}
                          <span
                            className={`inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 mx-1 text-xs sm:text-sm font-bold border rounded-full align-middle select-none transition-transform hover:scale-110 ${
                              isAyahActive
                                ? 'bg-amber-600 text-white border-amber-600'
                                : 'bg-amber-50 dark:bg-stone-900 border-amber-600/40 dark:border-amber-500/30 text-amber-800 dark:text-amber-400'
                            }`}
                          >
                            {toArabicNumerals(ayah.numberInSurah)}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Page Footer (Page number) */}
          <div className="pt-6 sm:pt-8 mt-6 border-t border-amber-600/20 dark:border-amber-500/15 flex items-center justify-between text-xs sm:text-sm font-semibold text-stone-600 dark:text-stone-400">
            <span className="text-[11px] sm:text-xs">
              {pageNumber % 2 === 0 ? 'مصحف المدينة المنورة' : 'الرسم العثماني'}
            </span>

            {/* Page number centered with ornament */}
            <div className="flex items-center gap-2">
              <span className="text-amber-600/60">﴾</span>
              <span className="font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100 px-2">
                {toArabicNumerals(pageNumber)}
              </span>
              <span className="text-amber-600/60">﴿</span>
            </div>

            <span className="text-[11px] sm:text-xs text-stone-400">
              {toArabicNumerals(pageNumber)} / {toArabicNumerals(604)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
