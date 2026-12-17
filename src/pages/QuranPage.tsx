import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  List,
  Search,
  Bookmark,
  CheckCircle2,
  Sliders,
  Sparkles,
  Layers,
  ArrowRight,
  Plus,
  Minus,
  User,
  ChevronDown,
  X,
} from 'lucide-react';
import { fetchQuranPage, preloadAdjacentPages } from '../services/quranService';
import { QuranPageData, AyahData } from '../types';
import { MushafPageView } from '../components/quran/MushafPageView';
import { AyahActionModal } from '../components/quran/AyahActionModal';
import { SurahIndexModal } from '../components/quran/SurahIndexModal';
import { PageJumpModal } from '../components/quran/PageJumpModal';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { getSurahByPage, getJuzByPage, toArabicNumerals } from '../data/quranMeta';
import { RECITERS_LIST } from '../data/reciters';

export const QuranPage: React.FC = () => {
  const { pageNumber: paramPage } = useParams<{ pageNumber?: string }>();
  const navigate = useNavigate();
  const {
    lastRead,
    setLastRead,
    togglePageBookmark,
    isPageBookmarked,
    settings,
    updateSettings,
    markPageAsReadInKhatma,
    khatma,
  } = useApp();

  const { isPlaying, currentSurah, currentAyah, currentReciter, playAyah, setReciter } = useAudio();

  // Active page number
  const parsedPage = paramPage ? parseInt(paramPage, 10) : lastRead.page || 1;
  const currentPage = isNaN(parsedPage) || parsedPage < 1 ? 1 : Math.min(604, parsedPage);

  const [pageData, setPageData] = useState<QuranPageData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedAyah, setSelectedAyah] = useState<AyahData | null>(null);
  const [showIndexModal, setShowIndexModal] = useState<boolean>(false);
  const [showJumpModal, setShowJumpModal] = useState<boolean>(false);
  const [showReciterPicker, setShowReciterPicker] = useState<boolean>(false);
  const [reciterSearch, setReciterSearch] = useState<string>('');

  const containerRef = useRef<HTMLDivElement>(null);

  // Load page data
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setPageData(null);

    fetchQuranPage(currentPage)
      .then((data) => {
        if (isMounted) {
          setPageData(data);
          setIsLoading(false);
          // Preload adjacent pages into cache
          preloadAdjacentPages(currentPage);

          // Update last read & khatma
          const surahMeta = getSurahByPage(currentPage);
          setLastRead(currentPage, surahMeta.number, surahMeta.name, 1);
        }
      })
      .catch(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [currentPage]);

  // Sync page if audio reaches a verse from another page
  useEffect(() => {
    if (!isPlaying || !pageData) return;
    const isCurrentAyahOnPage = pageData.ayahs.some(
      (a) => a.surah.number === currentSurah && a.numberInSurah === currentAyah
    );
    // If not on this page, look up page of current ayah
    if (!isCurrentAyahOnPage) {
      fetch(`https://api.alquran.cloud/v1/ayah/${currentSurah}:${currentAyah}/quran-uthmani`)
        .then((res) => res.json())
        .then((json) => {
          const ayahPage = json?.data?.page;
          if (ayahPage && ayahPage !== currentPage) {
            navigate(`/page/${ayahPage}`);
          }
        })
        .catch(() => {});
    }
  }, [currentSurah, currentAyah, isPlaying]);

  // Keyboard navigation (Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowLeft') {
        goToNextPage();
      } else if (e.key === 'ArrowRight') {
        goToPrevPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage]);

  const goToNextPage = () => {
    if (currentPage < 604) {
      navigate(`/page/${currentPage + 1}`);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      navigate(`/page/${currentPage - 1}`);
    }
  };

  const surahMeta = getSurahByPage(currentPage);
  const selectedReciter = RECITERS_LIST.find((reciter) => reciter.id === currentReciter) || RECITERS_LIST[0];
  const normalizedReciterSearch = reciterSearch.trim().toLocaleLowerCase();
  const filteredReciters = RECITERS_LIST.filter((reciter) =>
    `${reciter.name} ${reciter.englishName} ${reciter.bitrate} ${reciter.style || ''}`
      .toLocaleLowerCase()
      .includes(normalizedReciterSearch),
  );
  const isBookmarked = isPageBookmarked(currentPage);
  const isCurrentPageRead = Boolean(khatma?.readPages.includes(currentPage));

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col pb-28 sm:pb-24">
      {/* Top Reader Sticky Toolbar */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 shadow-xs">
        {/* Left Slot: Surah Name / Index Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setShowIndexModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors text-xs font-bold"
          >
            <List className="w-4 h-4 text-emerald-600" />
            <span className="font-calligraphy text-sm sm:text-base">سورة {surahMeta.name}</span>
          </button>

          {/* Reciter picker: shares the same 47 profiles as the player and settings. */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowReciterPicker((visible) => !visible)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 transition-colors text-xs font-bold"
              aria-label={`اختيار القارئ: ${selectedReciter.name}`}
              aria-expanded={showReciterPicker}
            >
              <User className="w-4 h-4 shrink-0" />
              <span>القارئ</span>
              <span className="hidden sm:inline max-w-28 truncate font-semibold">{selectedReciter.name}</span>
              <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform ${showReciterPicker ? 'rotate-180' : ''}`} />
            </button>

            {showReciterPicker && (
              <div className="absolute top-full right-0 mt-2 w-[min(20rem,calc(100vw-1.5rem))] max-h-[65vh] bg-white dark:bg-stone-900 border border-emerald-200 dark:border-emerald-900 rounded-2xl shadow-2xl p-3 z-[70] flex flex-col">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-100 dark:border-stone-800">
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-sm text-stone-900 dark:text-stone-100">اختر القارئ</h3>
                    <p className="text-[11px] text-stone-500 mt-0.5 truncate">المحدد: {selectedReciter.name} · {toArabicNumerals(RECITERS_LIST.length)} خيارًا</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowReciterPicker(false)}
                    className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500"
                    aria-label="إغلاق قائمة القراء"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <input
                  type="search"
                  value={reciterSearch}
                  onChange={(event) => setReciterSearch(event.target.value)}
                  placeholder="ابحث باسم القارئ أو الجودة..."
                  aria-label="البحث عن قارئ"
                  className="w-full mt-3 px-3 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-sm text-stone-800 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <div className="mt-2 min-h-0 overflow-y-auto space-y-1">
                  {filteredReciters.length === 0 ? (
                    <p className="py-5 text-center text-sm text-stone-500">لا توجد نتائج مطابقة.</p>
                  ) : (
                    filteredReciters.map((reciter) => (
                      <button
                        key={reciter.id}
                        type="button"
                        onClick={() => {
                          setReciter(reciter.id);
                          setShowReciterPicker(false);
                          setReciterSearch('');
                        }}
                        className={`w-full min-h-11 py-2.5 px-3 rounded-xl text-right transition-colors ${
                          currentReciter === reciter.id
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-extrabold ring-1 ring-emerald-500/40'
                            : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                        }`}
                      >
                        <span className="block text-sm font-semibold">{reciter.name}</span>
                        <span className="block mt-0.5 text-[10px] opacity-70" dir="ltr">
                          {reciter.englishName} · {reciter.bitrate}{reciter.style ? ` · ${reciter.style}` : ''}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowJumpModal(true)}
            className="px-2.5 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 text-xs font-semibold"
            title="الانتقال لصفحة"
          >
            ص {toArabicNumerals(currentPage)}
          </button>
        </div>

        {/* Center Slot: Juz & Quick Navigation */}
        <div className="hidden md:flex items-center gap-3 text-xs font-medium text-stone-500">
          <span>الجزء {toArabicNumerals(getJuzByPage(currentPage))}</span>
          <span>·</span>
          <span>صفحة {toArabicNumerals(currentPage)} من ٦٠٤</span>
        </div>

        {/* Right Slot: Font Size, Search, & Bookmark */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Font Size Adjusters */}
          {settings.viewMode === 'interactive' && (
            <div className="flex items-center bg-stone-100 dark:bg-stone-800 rounded-lg p-0.5">
              <button
                onClick={() => updateSettings({ fontSize: Math.max(18, settings.fontSize - 2) })}
                className="p-1 rounded text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                title="تصغير الخط"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono px-1 font-semibold text-stone-600 dark:text-stone-300">
                {toArabicNumerals(settings.fontSize)}
              </span>
              <button
                onClick={() => updateSettings({ fontSize: Math.min(38, settings.fontSize + 2) })}
                className="p-1 rounded text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                title="تكبير الخط"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <button
            onClick={() => navigate('/search')}
            className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            title="البحث"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={() =>
              togglePageBookmark(currentPage, surahMeta.name, getJuzByPage(currentPage))
            }
            className={`p-2 rounded-xl transition-colors ${
              isBookmarked
                ? 'bg-emerald-600 text-white'
                : 'text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
            title="حفظ فاصل في هذه الصفحة"
            aria-label="حفظ الصفحة"
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
          {khatma && (
            <button
              onClick={() => markPageAsReadInKhatma(currentPage)}
              disabled={isCurrentPageRead}
              className={`p-2 rounded-xl transition-colors ${
                isCurrentPageRead
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                  : 'text-stone-500 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
              title={isCurrentPageRead ? 'تم تسجيل قراءة هذه الصفحة' : 'تسجيل الصفحة كمقروءة في الختمة'}
              aria-label="تسجيل الصفحة كمقروءة"
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Main Mushaf Page Container */}
      <main className="flex-1 flex flex-col justify-center relative py-2">
        <MushafPageView
          pageNumber={currentPage}
          pageData={pageData}
          isLoading={isLoading}
          onSelectAyah={(ayah) => setSelectedAyah(ayah)}
          onToggleBookmark={() =>
            togglePageBookmark(currentPage, surahMeta.name, getJuzByPage(currentPage))
          }
          isBookmarked={isBookmarked}
          viewMode={settings.viewMode === 'scan' ? 'scan' : 'interactive'}
          onToggleViewMode={() =>
            updateSettings({
              viewMode: settings.viewMode === 'scan' ? 'interactive' : 'scan',
            })
          }
          fontSize={settings.fontSize}
        />

        {/* Floating Desktop Page Navigators (Left & Right) */}
        <div className="hidden lg:flex items-center justify-between pointer-events-none fixed inset-x-4 top-1/2 -translate-y-1/2 z-20">
          <button
            onClick={goToNextPage}
            disabled={currentPage >= 604}
            className="pointer-events-auto p-3.5 rounded-2xl bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border border-stone-200/80 dark:border-stone-800 shadow-xl text-stone-700 dark:text-stone-200 hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-20 disabled:pointer-events-none group"
            title="الصفحة التالية"
            aria-label="الصفحة التالية"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={goToPrevPage}
            disabled={currentPage <= 1}
            className="pointer-events-auto p-3.5 rounded-2xl bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border border-stone-200/80 dark:border-stone-800 shadow-xl text-stone-700 dark:text-stone-200 hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-20 disabled:pointer-events-none group"
            title="الصفحة السابقة"
            aria-label="الصفحة السابقة"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Page Turn Buttons Bar */}
        <div className="flex lg:hidden items-center justify-between px-4 py-3 max-w-md mx-auto w-full gap-3">
          <button
            onClick={goToPrevPage}
            disabled={currentPage <= 1}
            className="flex-1 py-2.5 px-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-200 text-xs font-bold flex items-center justify-center gap-1 shadow-xs disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
            <span>السابقة</span>
          </button>

          <button
            onClick={() => setShowJumpModal(true)}
            className="py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-stone-600 dark:text-stone-300"
          >
            {toArabicNumerals(currentPage)} / {toArabicNumerals(604)}
          </button>

          <button
            onClick={goToNextPage}
            disabled={currentPage >= 604}
            className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-xs disabled:opacity-40"
          >
            <span>التالية</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </main>

      {/* Ayah Actions Modal */}
      <AyahActionModal
        ayah={selectedAyah}
        onClose={() => setSelectedAyah(null)}
      />

      {/* Surah Index Modal */}
      <SurahIndexModal
        isOpen={showIndexModal}
        onClose={() => setShowIndexModal(false)}
        onSelectPage={(pageNum) => {
          const targetSurah = getSurahByPage(pageNum);

          // If recitation is active, switch immediately to the selected surah
          // from its first ayah, keeping the currently selected reciter.
          if (isPlaying && targetSurah.number !== currentSurah) {
            playAyah(targetSurah.number, 1);
          }

          setShowIndexModal(false);
          navigate(`/page/${pageNum}`);
        }}
      />

      {/* Direct Page Jump Modal */}
      <PageJumpModal
        isOpen={showJumpModal}
        currentPage={currentPage}
        onClose={() => setShowJumpModal(false)}
        onJumpToPage={(pageNum) => navigate(`/page/${pageNum}`)}
      />
    </div>
  );
};
