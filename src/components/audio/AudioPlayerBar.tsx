import React, { useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Square,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  User,
  Gauge,
  X,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import { SURAHS_LIST, toArabicNumerals } from '../../data/quranMeta';
import { RECITERS_LIST } from '../../data/reciters';

export const AudioPlayerBar: React.FC = () => {
  const {
    isPlaying,
    isLoading,
    currentSurah,
    currentAyah,
    currentReciter,
    playbackSpeed,
    repeatMode,
    currentTime,
    duration,
    volume,
    error,
    togglePlayPause,
    stopAudio,
    nextAyah,
    prevAyah,
    setReciter,
    setSpeed,
    setRepeatMode,
    seek,
    setVolume,
  } = useAudio();

  const [isExpanded, setIsExpanded] = useState(false);
  const [showReciterList, setShowReciterList] = useState(false);
  const [reciterSearch, setReciterSearch] = useState('');
  const [showSpeedList, setShowSpeedList] = useState(false);

  // If no audio has been initiated yet, don't show the bar
  if (!isPlaying && !isLoading && currentTime === 0 && duration === 0) {
    return null;
  }

  const surahMeta = SURAHS_LIST.find((s) => s.number === currentSurah);
  const reciterMeta = RECITERS_LIST.find((r) => r.id === currentReciter) || RECITERS_LIST[0];

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(parseFloat(e.target.value));
  };

  const cycleRepeat = () => {
    if (repeatMode === 'none') setRepeatMode('ayah');
    else if (repeatMode === 'ayah') setRepeatMode('surah');
    else setRepeatMode('none');
  };

  const speeds = [0.75, 1, 1.25, 1.5];
  const normalizedReciterSearch = reciterSearch.trim().toLocaleLowerCase();
  const filteredReciters = RECITERS_LIST.filter((reciter) =>
    `${reciter.name} ${reciter.englishName} ${reciter.bitrate} ${reciter.style || ''}`
      .toLocaleLowerCase()
      .includes(normalizedReciterSearch),
  );

  return (
    <div className="fixed bottom-16 sm:bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border-t border-stone-200 dark:border-stone-800 shadow-2xl transition-all duration-200 player-enter">
      {/* Mini Scrubber on top edge */}
      <div className="relative w-full h-1 bg-stone-200 dark:bg-stone-800 cursor-pointer group">
        <div
          className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-150"
          style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration || 1}
          step={0.1}
          value={currentTime}
          onChange={handleSeek}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-3 py-2 sm:px-4 sm:py-3">
        {/* Mobile-first reciter control */}
        <div className="sm:hidden relative mb-2">
          <button
            onClick={() => setShowReciterList(!showReciterList)}
            className="w-full min-h-12 px-3 py-2.5 rounded-2xl border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 flex items-center gap-3 text-right shadow-sm active:scale-[0.99] transition-all"
            aria-label="تغيير القارئ"
            aria-expanded={showReciterList}
          >
            <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">القارئ الحالي · اضغط للتغيير</span>
              <span className="block text-sm font-extrabold truncate">{reciterMeta.name}</span>
            </span>
            <span className="shrink-0 rounded-xl bg-emerald-600 text-white px-3 py-2 text-xs font-bold">تغيير القارئ</span>
            <ChevronUp className={`w-4 h-4 shrink-0 transition-transform ${showReciterList ? 'rotate-180' : ''}`} />
          </button>

          {showReciterList && (
            <div className="fixed bottom-[8.5rem] left-3 right-3 max-h-[62vh] bg-white dark:bg-stone-900 border border-emerald-200 dark:border-emerald-800 rounded-2xl shadow-2xl p-3 z-[60] flex flex-col">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-100 dark:border-stone-800">
                <div>
                  <div className="font-extrabold text-base text-stone-900 dark:text-stone-100">اختر القارئ</div>
                  <p className="text-xs text-stone-500 mt-0.5">القارئ الحالي: {reciterMeta.name}</p>
                </div>
                <button onClick={() => setShowReciterList(false)} className="p-2 rounded-full bg-stone-100 dark:bg-stone-800" aria-label="إغلاق قائمة القراء">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="search"
                value={reciterSearch}
                onChange={(event) => setReciterSearch(event.target.value)}
                placeholder="ابحث باسم القارئ أو الجودة..."
                aria-label="البحث عن قارئ"
                className="w-full mt-3 px-3 py-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-sm text-stone-800 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <div className="mt-2 min-h-0 overflow-y-auto space-y-1">
                {filteredReciters.length === 0 ? (
                  <p className="py-5 text-center text-sm text-stone-500">لا توجد نتائج مطابقة.</p>
                ) : filteredReciters.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => {
                      setReciter(r.id);
                      setShowReciterList(false);
                      setReciterSearch('');
                    }}
                    className={`w-full min-h-12 py-2.5 px-3 rounded-xl text-right transition-colors ${
                      currentReciter === r.id
                        ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-extrabold ring-1 ring-emerald-500/40'
                        : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{r.name}</span>
                    <span className="block mt-0.5 text-[11px] opacity-70" dir="ltr">
                      {r.englishName} · {r.bitrate}{r.style ? ` · ${r.style}` : ''}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Error message banner if any */}
        {error && (
          <div className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-1 rounded-md mb-2 text-center">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between gap-2 sm:gap-6">
          {/* Left Info Zone: Surah, Ayah & Reciter */}
          <div className="flex items-center gap-3 min-w-0 flex-1 sm:flex-initial">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 font-calligraphy text-lg font-bold">
              {toArabicNumerals(currentAyah)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
                  سورة {surahMeta?.name || 'الفاتحة'}
                </span>
                <span className="text-xs text-stone-400">·</span>
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                  آية {toArabicNumerals(currentAyah)}
                </span>
              </div>
              <div className="text-xs text-stone-500 dark:text-stone-400 truncate flex items-center gap-1.5 mt-0.5">
                <User className="w-3 h-3 text-stone-400 shrink-0" />
                <span className="truncate">{reciterMeta.name}</span>
                <span className="shrink-0 text-[10px] text-stone-400">
                  {reciterMeta.bitrate}
                </span>
              </div>
            </div>
          </div>

          {/* Center Playback Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Previous Ayah */}
            <button
              onClick={prevAyah}
              className="p-2 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="الآية السابقة"
              aria-label="الآية السابقة"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={togglePlayPause}
              disabled={isLoading}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white flex items-center justify-center shadow-md transition-all disabled:opacity-50 tap-pop ${isPlaying ? 'playing-pulse' : ''}`}
              title={isPlaying ? 'إيقاف مؤقت' : 'استكمال التشغيل'}
              aria-label={isPlaying ? 'إيقاف مؤقت' : 'استكمال التشغيل'}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            {/* Next Ayah */}
            <button
              onClick={nextAyah}
              className="p-2 rounded-full text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="الآية التالية"
              aria-label="الآية التالية"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            {/* Stop Button */}
            <button
              onClick={stopAudio}
              className="hidden sm:inline-flex p-2 rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="إيقاف المقطع"
              aria-label="إيقاف"
            >
              <Square className="w-4 h-4" />
            </button>
          </div>

          {/* Right Tools & Extras */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Time Indicator (Desktop) */}
            <div className="hidden md:flex items-center gap-1 text-xs text-stone-500 font-mono">
              <span>{formatTime(currentTime)}</span>
              <span>/</span>
              <span>{formatTime(duration)}</span>
            </div>

            {/* Repeat Mode Toggle */}
            <button
              onClick={cycleRepeat}
              className={`p-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${
                repeatMode !== 'none'
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-bold'
                  : 'text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
              title={
                repeatMode === 'none'
                  ? 'التكرار: متوقف'
                  : repeatMode === 'ayah'
                  ? 'تكرار الآية الحالية'
                  : 'تكرار السورة كاملة'
              }
            >
              {repeatMode === 'ayah' ? (
                <Repeat1 className="w-4 h-4" />
              ) : (
                <Repeat className="w-4 h-4" />
              )}
              <span className="hidden lg:inline">
                {repeatMode === 'ayah' ? 'الآية' : repeatMode === 'surah' ? 'السورة' : ''}
              </span>
            </button>

            {/* Speed Selector */}
            <div className="relative">
              <button
                onClick={() => setShowSpeedList(!showSpeedList)}
                className="px-2 py-1.5 rounded-lg text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors flex items-center gap-1"
                title="سرعة التشغيل"
              >
                <Gauge className="w-3.5 h-3.5" />
                <span>{playbackSpeed}x</span>
              </button>

              {showSpeedList && (
                <div className="absolute bottom-full left-0 mb-2 w-24 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-lg p-1 z-50 text-xs">
                  {speeds.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setSpeed(s);
                        setShowSpeedList(false);
                      }}
                      className={`w-full py-1.5 px-2 rounded-lg text-right font-medium transition-colors ${
                        playbackSpeed === s
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-bold'
                          : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Reciter Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setShowReciterList(!showReciterList)}
                className="px-2.5 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-950/60 transition-colors text-xs font-bold flex items-center gap-1.5"
                title="اختيار اسم القارئ"
                aria-label="اختيار اسم القارئ"
                aria-expanded={showReciterList}
              >
                <User className="w-4 h-4" />
                <span>القارئ</span>
                <ChevronUp className={`w-3 h-3 transition-transform ${showReciterList ? 'rotate-180' : ''}`} />
              </button>

              {showReciterList && (
                <div className="absolute bottom-full left-0 mb-2 w-72 max-w-[calc(100vw-2rem)] bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-2xl p-2 z-50 text-xs">
                  <div className="px-2 py-2 border-b border-stone-100 dark:border-stone-800 mb-2">
                    <div className="font-bold text-sm text-stone-900 dark:text-stone-100">
                      اختر اسم القارئ
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">
                      القارئ الحالي: {reciterMeta.name}
                    </p>
                  </div>
                  <input
                    type="search"
                    value={reciterSearch}
                    onChange={(event) => setReciterSearch(event.target.value)}
                    placeholder="ابحث باسم القارئ أو الجودة..."
                    aria-label="البحث عن قارئ"
                    className="w-full px-3 py-2.5 mb-2 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-100 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="max-h-72 overflow-y-auto space-y-1">
                    {filteredReciters.length === 0 ? (
                      <p className="py-5 text-center text-stone-500">لا توجد نتائج مطابقة.</p>
                    ) : (
                      filteredReciters.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => {
                            setReciter(r.id);
                            setShowReciterList(false);
                            setReciterSearch('');
                          }}
                          className={`w-full py-2.5 px-3 rounded-xl text-right transition-colors ${
                            currentReciter === r.id
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-bold'
                              : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                          }`}
                        >
                          <span className="block font-semibold">{r.name}</span>
                          <span className="block mt-0.5 text-[10px] opacity-70" dir="ltr">
                            {r.englishName} · {r.bitrate}{r.style ? ` · ${r.style}` : ''}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Close / Dismiss */}
            <button
              onClick={stopAudio}
              className="p-1.5 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              title="إغلاق المشغل"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
