import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Calendar, CheckCircle2, Award, Clock, ArrowRight, RotateCcw, Plus } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { toArabicNumerals } from '../data/quranMeta';

export const KhatmaPage: React.FC = () => {
  const navigate = useNavigate();
  const { khatma, createKhatma, resetKhatma, markPageAsReadInKhatma } = useApp();

  const [customDays, setCustomDays] = useState<number>(30);
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);

  // If no khatma active, show plan creation
  if (!khatma) {
    const presetPlans = [
      { days: 7, title: 'ختمة أسبوعية (٧ أيام)', pagesPerDay: 86, desc: 'حوالي ١٧ صفحة بعد كل صلاة مكتوبة' },
      { days: 15, title: 'ختمة نصف شهرية (١٥ يوماً)', pagesPerDay: 40, desc: 'حوالي ٨ صفحات بعد كل صلاة مكتوبة' },
      { days: 30, title: 'ختمة شهرية (٣٠ يوماً)', pagesPerDay: 20, desc: 'جزء كامل يومياً (٤ صفحات بعد كل صلاة)' },
      { days: 60, title: 'ختمة شهرين (٦٠ يوماً)', pagesPerDay: 10, desc: 'نصف جزء يومياً (صفحتان بعد كل صلاة)' },
    ];

    return (
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 mx-auto flex items-center justify-center">
            <BookOpen className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
            برنامج ختم القرآن الكريم
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
            حدد خطتك اليومية لمتابعة تلاوتك وختم كتاب الله العزيز، مع تقسيم الورد اليومي بدقة على الصلوات الخمس
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          {presetPlans.map((plan) => (
            <div
              key={plan.days}
              className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs hover:border-emerald-500/50 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full">
                    {toArabicNumerals(plan.pagesPerDay)} صفحة / يوم
                  </span>
                  <span className="text-xs text-stone-400">{toArabicNumerals(plan.days)} يوماً</span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">{plan.title}</h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
                  {plan.desc}
                </p>
              </div>

              <button
                onClick={() => createKhatma(plan.days, plan.title)}
                className="mt-6 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <span>بدء هذه الختمة</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </div>
          ))}
        </div>

        {/* Custom Khatma Trigger */}
        <div className="text-center pt-4">
          <button
            onClick={() => setShowCustomModal(true)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <Plus className="w-4 h-4" />
            <span>تخصيص خطة بعدد أيام محدد</span>
          </button>
        </div>

        {/* Custom Modal */}
        {showCustomModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-5 shadow-2xl space-y-4">
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                خطة ختمة مخصصة
              </h3>
              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">
                  كم يوماً تريد لإنهاء الختمة؟
                </label>
                <input
                  type="number"
                  min={3}
                  max={365}
                  value={customDays}
                  onChange={(e) => setCustomDays(parseInt(e.target.value, 10) || 30)}
                  className="w-full px-4 py-2 text-center text-lg font-bold bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 rounded-xl"
                />
                <p className="text-[11px] text-stone-400 text-center mt-1">
                  الورد اليومي المطلوب: {Math.ceil(604 / (customDays || 1))} صفحة يومياً
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowCustomModal(false)}
                  className="flex-1 py-2 text-xs font-medium rounded-xl border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300"
                >
                  إلغاء
                </button>
                <button
                  onClick={() => {
                    createKhatma(customDays, `ختمة ${customDays} يوم`);
                    setShowCustomModal(false);
                  }}
                  className="flex-1 py-2 text-xs font-medium rounded-xl bg-emerald-600 text-white"
                >
                  تأكيد وبدء
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Active Khatma stats calculation
  const totalReadCount = khatma.readPages.length;
  const progressPercent = Math.min(100, Math.round((totalReadCount / 604) * 100));
  const remainingPages = Math.max(0, 604 - totalReadCount);
  const pagesPerDay = Math.ceil(604 / khatma.targetDays);
  const pagesPerPrayer = Math.max(1, Math.round(pagesPerDay / 5));

  const startDate = new Date(khatma.startDate);
  const now = new Date();
  const elapsedDays = Math.max(1, Math.ceil((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
  const daysRemaining = Math.max(0, khatma.targetDays - elapsedDays);

  const handleMarkPageDone = () => {
    markPageAsReadInKhatma(khatma.currentPage);
    if (khatma.currentPage < 604) {
      markPageAsReadInKhatma(khatma.currentPage + 1);
    } else {
      confetti({ particleCount: 100, spread: 80 });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Title & Reset Button */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Award className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
            <span>متابعة {khatma.title}</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
            بدأت في {startDate.toLocaleDateString('ar-EG')} · متبقي {toArabicNumerals(daysRemaining)} يوماً
          </p>
        </div>

        <button
          onClick={() => {
            if (window.confirm('هل أنت متأكد من إلغاء هذه الختمة والبدء من جديد؟')) {
              resetKhatma();
            }
          }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-stone-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-semibold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>إلغاء أو إعادة</span>
        </button>
      </div>

      {/* Main Progress Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-emerald-200 block mb-1">
                نسبة إنجاز الختمة
              </span>
              <div className="text-4xl sm:text-5xl font-bold font-mono">
                {toArabicNumerals(progressPercent)}%
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl text-center">
                <span className="text-[11px] text-emerald-200 block">الصفحات المنجزة</span>
                <span className="text-xl font-bold font-mono">{toArabicNumerals(totalReadCount)}</span>
                <span className="text-[10px] text-emerald-200"> / ٦٠٤</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl text-center">
                <span className="text-[11px] text-emerald-200 block">المتبقي</span>
                <span className="text-xl font-bold font-mono">{toArabicNumerals(remainingPages)}</span>
                <span className="text-[10px] text-emerald-200"> صفحة</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Action to read current wird */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="text-xs text-emerald-100 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-300" />
              <span>موضعك الحالي: الصفحة {toArabicNumerals(khatma.currentPage)}</span>
            </div>

            <button
              onClick={() => navigate(`/page/${khatma.currentPage}`)}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <span>متابعة قراءة الورد الآن</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </div>
        </div>
      </div>

      {/* Daily Wird & Prayer Split Section */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
        <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-600" />
          <span>توزيع الورد اليومي على الصلوات الخمس</span>
        </h3>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          المعدل المطلوب: {toArabicNumerals(pagesPerDay)} صفحة يومياً، لتيسير القراءة نقترح قراءة:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          {['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'].map((prayer) => (
            <div
              key={prayer}
              className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200/60 dark:border-stone-800/60 text-center space-y-1"
            >
              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 block">
                بعد {prayer}
              </span>
              <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                {toArabicNumerals(pagesPerPrayer)}
              </span>
              <span className="text-[11px] text-stone-400 block">صفحات</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
