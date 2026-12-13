import React, { useEffect, useState } from 'react';
import { Volume2, BookOpen, Copy, Share2, Bookmark, Check, X } from 'lucide-react';
import { AyahData } from '../../types';
import { useApp } from '../../context/AppContext';
import { useAudio } from '../../context/AudioContext';
import { fetchTafsir } from '../../services/tafsirService';
import { toArabicNumerals } from '../../data/quranMeta';

interface AyahActionModalProps {
  ayah: AyahData | null;
  onClose: () => void;
}

export const AyahActionModal: React.FC<AyahActionModalProps> = ({ ayah, onClose }) => {
  const { toggleAyahBookmark, isAyahBookmarked } = useApp();
  const { playAyah } = useAudio();

  const [activeTab, setActiveTab] = useState<'actions' | 'tafsir'>('actions');
  const [tafsirEdition, setTafsirEdition] = useState<'ar.muyassar' | 'ar.jalalayn'>('ar.muyassar');
  const [tafsirText, setTafsirText] = useState<string>('');
  const [isLoadingTafsir, setIsLoadingTafsir] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!ayah) return;
    setActiveTab('actions');
    setTafsirText('');
  }, [ayah]);

  useEffect(() => {
    if (!ayah || activeTab !== 'tafsir') return;

    let isMounted = true;
    setIsLoadingTafsir(true);
    fetchTafsir(ayah.surah.number, ayah.numberInSurah, tafsirEdition)
      .then((text) => {
        if (isMounted) {
          setTafsirText(text);
          setIsLoadingTafsir(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setTafsirText('تعذر تحميل التفسير حالياً.');
          setIsLoadingTafsir(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [ayah, activeTab, tafsirEdition]);

  if (!ayah) return null;

  const isBookmarked = isAyahBookmarked(ayah.surah.number, ayah.numberInSurah);

  const handlePlay = () => {
    playAyah(ayah.surah.number, ayah.numberInSurah);
    onClose();
  };

  const handleCopy = async () => {
    const textToCopy = `﴿${ayah.text}﴾ [${ayah.surah.name}: ${ayah.numberInSurah}]`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard error
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `${ayah.surah.name} - آية ${ayah.numberInSurah}`,
      text: `﴿${ayah.text}﴾ [${ayah.surah.name}: ${ayah.numberInSurah}]`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user dismissed
      }
    } else {
      handleCopy();
    }
  };

  const handleBookmark = () => {
    toggleAyahBookmark({
      surahNumber: ayah.surah.number,
      ayahNumber: ayah.numberInSurah,
      surahName: ayah.surah.name,
      text: ayah.text,
      pageNumber: ayah.page,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4">
      <div
        className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100 dark:border-stone-800">
          <div>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {ayah.surah.name}
            </span>
            <span className="mx-2 text-stone-300 dark:text-stone-700">·</span>
            <span className="text-xs text-stone-500 dark:text-stone-400">
              الآية {toArabicNumerals(ayah.numberInSurah)}
            </span>
            <span className="mx-2 text-stone-300 dark:text-stone-700">·</span>
            <span className="text-xs text-stone-500 dark:text-stone-400">
              صفحة {toArabicNumerals(ayah.page)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ayah Text Card */}
        <div className="p-5 bg-stone-50 dark:bg-stone-950/60 border-b border-stone-100 dark:border-stone-800 overflow-y-auto max-h-44">
          <p className="font-quran text-xl sm:text-2xl text-stone-900 dark:text-stone-100 text-center leading-loose">
            ﴿ {ayah.text} ﴾
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-stone-200 dark:border-stone-800">
          <button
            onClick={() => setActiveTab('actions')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'actions'
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
                : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            الخيارات والخدمات
          </button>
          <button
            onClick={() => setActiveTab('tafsir')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'tafsir'
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
                : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
            }`}
          >
            التفسير المعتمد
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 overflow-y-auto flex-1">
          {activeTab === 'actions' ? (
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handlePlay}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-stone-800 dark:text-stone-200 transition-all text-right group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">استماع للآية</div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">بصوت القارئ المختار</div>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('tafsir')}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-stone-800 dark:text-stone-200 transition-all text-right group"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold">عرض التفسير</div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">الميسر والجلالين</div>
                </div>
              </button>

              <button
                onClick={handleBookmark}
                className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all text-right group ${
                  isBookmarked
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                    : 'border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-stone-800 dark:text-stone-200'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                    isBookmarked
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                  }`}
                >
                  <Bookmark className="w-5 h-5" fill={isBookmarked ? 'currentColor' : 'none'} />
                </div>
                <div>
                  <div className="text-sm font-semibold">
                    {isBookmarked ? 'محفوظة في المفضلة' : 'حفظ في المفضلة'}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">للرجوع السريع إليها</div>
                </div>
              </button>

              <button
                onClick={handleCopy}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-stone-800 dark:text-stone-200 transition-all text-right group"
              >
                <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-sm font-semibold">{copied ? 'تم النسخ!' : 'نسخ الآية'}</div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">مع التشكيل والمصدر</div>
                </div>
              </button>

              <button
                onClick={handleShare}
                className="col-span-2 flex items-center justify-center gap-2 p-3 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition-colors text-sm font-medium"
              >
                <Share2 className="w-4 h-4" />
                <span>مشاركة الآية الكريمة</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Tafsir Edition Selector */}
              <div className="flex items-center gap-2 p-1 bg-stone-100 dark:bg-stone-800 rounded-lg">
                <button
                  onClick={() => setTafsirEdition('ar.muyassar')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    tafsirEdition === 'ar.muyassar'
                      ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  التفسير الميسر (مجمع الملك فهد)
                </button>
                <button
                  onClick={() => setTafsirEdition('ar.jalalayn')}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    tafsirEdition === 'ar.jalalayn'
                      ? 'bg-white dark:bg-stone-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  تفسير الجلالين
                </button>
              </div>

              {/* Tafsir Body */}
              <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800 min-h-[160px] max-h-72 overflow-y-auto leading-relaxed text-stone-800 dark:text-stone-200 text-sm">
                {isLoadingTafsir ? (
                  <div className="flex items-center justify-center py-12 text-stone-400">
                    <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin ml-2"></div>
                    جاري تحميل التفسير...
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{tafsirText}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
