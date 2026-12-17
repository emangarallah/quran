import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Sun,
  Moon,
  Sparkles,
  Award,
  Layers,
  Search,
  Bookmark,
  ArrowLeft,
  CircleDot,
  Play,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { SURAHS_LIST, toArabicNumerals } from '../data/quranMeta';
import { ADHKAR_CATEGORIES } from '../data/adhkar';
import { DUAS_LIST } from '../data/duas';
import { PWAInstallButton } from '../components/common/PWAInstallButton';
import { DhikrReaderModal } from '../components/adhkar/DhikrReaderModal';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { lastRead, khatma, adhkarProgress } = useApp();
  const { playAyah } = useAudio();

  const [selectedDhikrCategory, setSelectedDhikrCategory] = useState<any | null>(null);

  // Computed Khatma Progress
  const khatmaPercent = khatma
    ? Math.round((khatma.readPages.length / 604) * 100)
    : 0;

  // Quick Daily Adhkar completion
  const morningCategory = ADHKAR_CATEGORIES[0];
  const eveningCategory = ADHKAR_CATEGORIES[1];

  const morningDone = morningCategory.items.filter(
    (i) => (adhkarProgress[i.id] || 0) >= i.count
  ).length;
  const eveningDone = eveningCategory.items.filter(
    (i) => (adhkarProgress[i.id] || 0) >= i.count
  ).length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-10 space-y-8">
      {/* Hero Welcome & Identity Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white p-6 sm:p-10 shadow-xl border border-emerald-700/40 hero-glow">
        {/* Subtle Islamic Geometry Watermark in background */}
        <div className="absolute -left-12 -bottom-12 w-64 h-64 rounded-full bg-emerald-600/15 blur-2xl pointer-events-none hero-float" />
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-amber-500/10 blur-2xl pointer-events-none hero-float" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-emerald-200 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>السلام عليكم ورحمة الله وبركاته</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-calligraphy text-white hero-title-enter">
              نور الإيمان للمصحف الشريف
            </h1>

            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl leading-relaxed">
              تطبيقك الإسلامي المتكامل لتلاوة القرآن الكريم بالرسم العثماني، والاستماع للتلاوات العذبة، وتدبر التفاسير، وملازمة الأذكار والأدعية اليومية.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => navigate(`/page/${lastRead.page}`)}
              className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 button-glow tap-pop"
            >
              <BookOpen className="w-5 h-5 text-stone-950" />
              <span>متابعة القراءة (ص {toArabicNumerals(lastRead.page)})</span>
            </button>

            <button
              onClick={() => navigate('/khatma')}
              className="px-5 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all border border-white/20"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>برنامج الختمة</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Last Read & Khatma Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-grid">
        {/* Last Read Position Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs flex flex-col justify-between space-y-4 card-hover">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                آخر موضع قراءة
              </span>
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                سورة {lastRead.surahName}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                الصفحة رقم {toArabicNumerals(lastRead.page)} من ٦٠٤
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-calligraphy text-xl font-bold">
              {toArabicNumerals(lastRead.surahId)}
            </div>
          </div>

          <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
            <button
              onClick={() => playAyah(lastRead.surahId, 1)}
              className="text-xs font-semibold text-stone-600 dark:text-stone-300 hover:text-emerald-600 flex items-center gap-1.5 transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>استماع للسورة</span>
            </button>

            <button
              onClick={() => navigate(`/page/${lastRead.page}`)}
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>فتح المصحف الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Khatma Progress Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs flex flex-col justify-between space-y-4 card-hover">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                ختمة القرآن الكريم
              </span>
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {khatma ? khatma.title : 'لم تبدأ ختمة بعد'}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {khatma
                  ? `أنجزت ${toArabicNumerals(khatma.readPages.length)} صفحة من ٦٠٤ (${toArabicNumerals(khatmaPercent)}%)`
                  : 'ابدأ خطة أسبوعية أو شهرية لختم كتاب الله'}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold text-sm font-mono">
              {khatma ? `${toArabicNumerals(khatmaPercent)}%` : '—'}
            </div>
          </div>

          {/* Progress Bar */}
          {khatma ? (
            <div className="w-full h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                style={{ width: `${khatmaPercent}%` }}
              />
            </div>
          ) : null}

          <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
            <span className="text-xs text-stone-400">
              {khatma ? `المتبقي: ${toArabicNumerals(604 - khatma.readPages.length)} صفحة` : 'تتبع يومي دقيق'}
            </span>
            <button
              onClick={() => navigate('/khatma')}
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>{khatma ? 'إدارة الختمة' : 'بدء ختمة جديدة'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Fast Shortcuts Bar: Morning / Evening Adhkar & Tasbeeh */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 stagger-grid">
        {/* Morning Adhkar Card */}
        <div
          onClick={() => setSelectedDhikrCategory(morningCategory)}
          className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 hover:border-amber-500/40 cursor-pointer transition-all space-y-3 group card-hover tap-pop"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-400 flex items-center justify-center">
              <Sun className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-stone-500">
              {toArabicNumerals(morningDone)} / {toArabicNumerals(morningCategory.items.length)}
            </span>
          </div>
          <div>
            <h4 className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-800 dark:group-hover:text-amber-300">
              أذكار الصباح
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              حصن يومك بذكر الله من بعد الفجر
            </p>
          </div>
        </div>

        {/* Evening Adhkar Card */}
        <div
          onClick={() => setSelectedDhikrCategory(eveningCategory)}
          className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 hover:border-indigo-500/40 cursor-pointer transition-all space-y-3 group card-hover tap-pop"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-800 dark:text-indigo-400 flex items-center justify-center">
              <Moon className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-stone-500">
              {toArabicNumerals(eveningDone)} / {toArabicNumerals(eveningCategory.items.length)}
            </span>
          </div>
          <div>
            <h4 className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-indigo-800 dark:group-hover:text-indigo-300">
              أذكار المساء
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              سكينة النفس وحفظ الليل من بعد العصر
            </p>
          </div>
        </div>

        {/* Digital Tasbeeh Card */}
        <div
          onClick={() => navigate('/tasbeeh')}
          className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-500/40 cursor-pointer transition-all space-y-3 group card-hover tap-pop"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-800 dark:text-emerald-400 flex items-center justify-center">
              <CircleDot className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              تسبيح سريع
            </span>
          </div>
          <div>
            <h4 className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-800 dark:group-hover:text-emerald-300">
              المسبحة الإلكترونية
            </h4>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              سبحان الله · الحمد لله · الله أكبر
            </p>
          </div>
        </div>
      </div>

      {/* Surahs Quick Catalog Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-600" />
            <span>سور القرآن الكريم</span>
          </h2>
          <button
            onClick={() => navigate('/page/1')}
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            فتح المصحف كاملاً ←
          </button>
        </div>

        {/* 6 Featured Surahs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 stagger-grid">
          {[1, 2, 18, 36, 55, 67].map((num) => {
            const surah = SURAHS_LIST.find((s) => s.number === num)!;
            return (
              <div
                key={surah.id}
                onClick={() => navigate(`/page/${surah.startPage}`)}
                className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 hover:shadow-xs transition-all cursor-pointer text-center space-y-2 group card-hover tap-pop"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center justify-center mx-auto">
                  {toArabicNumerals(surah.number)}
                </div>
                <div className="text-sm font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                  {surah.name}
                </div>
                <div className="text-[11px] text-stone-400">
                  ص {toArabicNumerals(surah.startPage)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Adhkar Reader Modal on demand */}
      <DhikrReaderModal
        category={selectedDhikrCategory}
        onClose={() => setSelectedDhikrCategory(null)}
      />
    </div>
  );
};
