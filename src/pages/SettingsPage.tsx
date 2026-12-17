import React, { useState } from 'react';
import {
  Moon,
  Sun,
  User,
  Sliders,
  Bell,
  Trash2,
  Info,
  ShieldCheck,
  Download,
  CheckCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAudio } from '../context/AudioContext';
import { RECITERS_LIST } from '../data/reciters';
import { downloadAllQuranPages } from '../services/quranService';
import { PWAInstallButton } from '../components/common/PWAInstallButton';
import { toArabicNumerals } from '../data/quranMeta';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, settings, updateSettings, clearAllData } = useApp();
  const { setReciter } = useAudio();
  const [notificationPermission, setNotificationPermission] = useState<string>(() => {
    return typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
  });
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadFailures, setDownloadFailures] = useState<number[]>([]);
  const [reciterSearch, setReciterSearch] = useState('');

  const filteredReciters = RECITERS_LIST.filter((reciter) =>
    `${reciter.name} ${reciter.englishName} ${reciter.bitrate} ${reciter.style || ''}`
      .toLocaleLowerCase()
      .includes(reciterSearch.trim().toLocaleLowerCase()),
  );
  const selectedReciter =
    RECITERS_LIST.find((reciter) => reciter.id === settings.reciterId) || RECITERS_LIST[0];

  const requestNotificationPermission = async () => {
    if (typeof Notification === 'undefined') {
      setNotificationPermission('unsupported');
      updateSettings({ dailyReminderEnabled: false });
      return;
    }

    try {
      const perm = await Notification.requestPermission();
      setNotificationPermission(perm);
      updateSettings({ dailyReminderEnabled: perm === 'granted' });
    } catch (err) {
      console.warn('Notification permission error:', err);
      updateSettings({ dailyReminderEnabled: false });
    }
  };

  const handleDownloadOfflineQuran = async () => {
    if (isDownloading) return;

    setIsDownloading(true);
    setDownloadProgress(0);
    setDownloadFailures([]);

    try {
      const failures = await downloadAllQuranPages((completed) => {
        setDownloadProgress(completed);
      });
      setDownloadFailures(failures);
    } catch (error) {
      console.error('Offline Quran download failed:', error);
      setDownloadProgress(604);
      setDownloadFailures(Array.from({ length: 604 }, (_, index) => index + 1));
    } finally {
      setIsDownloading(false);
    }
  };

  const handleClearData = () => {
    if (window.confirm('هل أنت متأكد تماماً من رغبتك في مسح كافة البيانات المحلية والإشارات المرجعية والتقدم؟ هذا الإجراء لا يمكن التراجع عنه.')) {
      clearAllData();
      alert('تم مسح البيانات المحلية بنجاح.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Title */}
      <div className="pb-4 border-b border-stone-200 dark:border-stone-800">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2.5">
          <Sliders className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
          <span>الإعدادات والتخصيص</span>
        </h1>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          تخصيص مظهر التطبيق، الخطوط القرآنية، القارئ المفضل، والتخزين المحلي
        </p>
      </div>

      {/* PWA Install Card */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
            تثبيت التطبيق على جهازك (PWA)
          </h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
            ثبّت التطبيق للوصول السريع. الصفحات التي تم تحميلها مسبقاً يمكن أن تبقى متاحة دون اتصال.
          </p>
        </div>
        <PWAInstallButton />
      </div>

      {/* Download Quran text pages for reliable offline reading */}
      <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
        <div>
          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100">
            تنزيل المصحف للقراءة دون إنترنت
          </h3>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            تنزيل صفحات النص القرآني الـ604 وحفظها على هذا الجهاز. يحتاج التنزيل الأول إلى اتصال بالإنترنت ومساحة تخزين كافية.
          </p>
        </div>
        <button
          onClick={handleDownloadOfflineQuran}
          disabled={isDownloading}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold transition-colors"
        >
          {isDownloading ? `جاري التنزيل: ${toArabicNumerals(downloadProgress)} / ٦٠٤` : 'تنزيل صفحات المصحف كاملة'}
        </button>
        {(isDownloading || downloadProgress > 0) && (
          <div className="space-y-1">
            <div className="h-2 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all"
                style={{ width: `${(downloadProgress / 604) * 100}%` }}
              />
            </div>
            <p className="text-xs text-stone-500">
              {toArabicNumerals(downloadProgress)} من ٦٠٤ صفحة
            </p>
          </div>
        )}
        {!isDownloading && downloadProgress === 604 && (
          <p className={`text-xs ${downloadFailures.length ? 'text-amber-600' : 'text-emerald-700 dark:text-emerald-400'}`}>
            {downloadFailures.length === 0
              ? 'اكتمل تنزيل صفحات النص القرآني بنجاح على هذا الجهاز.'
              : `اكتمل التنزيل مع تعذر تحميل ${toArabicNumerals(downloadFailures.length)} صفحة. تحقق من الاتصال وأعد المحاولة.`}
          </p>
        )}
        <p className="text-[11px] text-stone-400">
          هذا التنزيل يشمل نص المصحف فقط؛ التفسير والصوت لا يُنزّلان كاملاً تلقائياً.
        </p>
      </div>

      {/* Section 1: Appearance & Display */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-5">
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
          {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
          <span>المظهر والعرض</span>
        </h2>

        {/* Theme Toggle */}
        <div className="flex items-center justify-between py-2 border-b border-stone-100 dark:border-stone-800">
          <div>
            <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              الوضع الليلي (الداكن)
            </div>
            <div className="text-xs text-stone-500">مريح للعين أثناء القراءة الليلية</div>
          </div>
          <button
            onClick={toggleTheme}
            className={`w-13 h-7 rounded-full p-1 transition-colors flex items-center ${
              theme === 'dark' ? 'bg-emerald-600 justify-end' : 'bg-stone-300 dark:bg-stone-700 justify-start'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-white shadow-sm" />
          </button>
        </div>

        {/* Font Size Slider */}
        <div className="py-2 border-b border-stone-100 dark:border-stone-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              حجم خط المصحف الشريف
            </span>
            <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
              {toArabicNumerals(settings.fontSize)} بكسل
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={38}
            step={1}
            value={settings.fontSize}
            onChange={(e) => updateSettings({ fontSize: parseInt(e.target.value, 10) })}
            className="w-full h-2 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
          {/* Sample preview text */}
          <div className="p-3 bg-stone-50 dark:bg-stone-950 rounded-xl text-center font-quran text-stone-800 dark:text-stone-200" style={{ fontSize: `${settings.fontSize}px` }}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
        </div>

        {/* Reading View Mode */}
        <div className="flex items-center justify-between py-2">
          <div>
            <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              طريقة العرض الافتراضية للمصحف
            </div>
            <div className="text-xs text-stone-500">اختر بين النص التفاعلي أو صفحات مصحف المدينة المصورة</div>
          </div>
          <select
            value={settings.viewMode}
            onChange={(e) => updateSettings({ viewMode: e.target.value as any })}
            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200"
          >
            <option value="interactive">المصحف التفاعلي (رسم عثماني)</option>
            <option value="scan">المصحف المصور (طبعة مجمع الملك فهد)</option>
          </select>
        </div>
      </div>

      {/* Section 2: Audio Settings */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-5">
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <User className="w-5 h-5 text-emerald-600" />
          <span>إعدادات التلاوات والقراء</span>
        </h2>

        {/* Clear and searchable reciter picker */}
        <div className="space-y-3">
          <div>
            <label htmlFor="reciter-search" className="text-sm font-bold text-stone-900 dark:text-stone-100 block">
              اختر القارئ الذي تريد الاستماع إليه
            </label>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              ابحث بالاسم العربي أو الإنجليزي. القائمة تضم {toArabicNumerals(RECITERS_LIST.length)} خياراً، وتظهر جودة التسجيل ونمط التلاوة.
            </p>
          </div>

          <input
            id="reciter-search"
            type="search"
            value={reciterSearch}
            onChange={(event) => setReciterSearch(event.target.value)}
            placeholder="اكتب اسم القارئ للبحث..."
            aria-label="البحث عن اسم قارئ"
            className="w-full px-4 py-3 text-sm rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <select
            value={filteredReciters.some((reciter) => reciter.id === selectedReciter.id)
              ? selectedReciter.id
              : ''}
            onChange={(event) => {
              updateSettings({ reciterId: event.target.value });
              setReciter(event.target.value);
            }}
            aria-label="اختيار القارئ من نتائج البحث"
            className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-stone-950 border border-emerald-300 dark:border-emerald-800 text-stone-900 dark:text-stone-100 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="" disabled>
              اختر قارئاً من نتائج البحث
            </option>
            {filteredReciters.map((reciter) => (
              <option key={reciter.id} value={reciter.id}>
                {reciter.name} — {reciter.bitrate}{reciter.style ? ` — ${reciter.style}` : ''}
              </option>
            ))}
          </select>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 px-4 py-3">
            <div className="min-w-0">
              <span className="block text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                القارئ المحدد حالياً
              </span>
              <span className="block text-sm font-bold text-emerald-900 dark:text-emerald-200 truncate">
                {selectedReciter.name}
              </span>
              <span className="block text-[11px] text-emerald-700/80 dark:text-emerald-400/80" dir="ltr">
                {selectedReciter.englishName} · {selectedReciter.bitrate}
              </span>
            </div>
            <span className="shrink-0 rounded-lg bg-white/80 dark:bg-stone-900 px-2.5 py-1.5 text-[11px] text-emerald-800 dark:text-emerald-300 font-bold">
              {selectedReciter.style || 'مرتل'}
            </span>
          </div>

          {filteredReciters.length === 0 && (
            <p className="text-xs text-amber-700 dark:text-amber-400">
              لا يوجد قارئ بهذا الاسم. جرّب كتابة جزء من الاسم.
            </p>
          )}

          <p className="text-[11px] text-stone-400 leading-relaxed">
            سيتم حفظ اختيارك تلقائياً، وسيُستخدم في التلاوة التالية. عند تغيير القارئ أثناء التشغيل، يعاد تشغيل الآية الحالية بصوت القارئ الجديد.
          </p>
          <p className="text-[11px] text-stone-400 leading-relaxed">
            مصدر التسجيلات: EveryAyah. يتم بث الصوت من المصدر مباشرة، لذلك يحتاج التشغيل إلى اتصال بالإنترنت، وتختلف جودة التسجيل بحسب القارئ والإصدار المختار.
          </p>
        </div>
      </div>

      {/* Section 3: Reminders & Notifications */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <Bell className="w-5 h-5 text-amber-500" />
          <span>التذكيرات اليومية</span>
        </h2>

        <div className="flex items-center justify-between gap-3 py-2 border-b border-stone-100 dark:border-stone-800">
          <div>
            <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              تذكير الورد والأذكار
            </div>
            <div className="text-xs text-stone-500">
              {notificationPermission === 'granted'
                ? 'إذن الإشعارات ممنوح'
                : notificationPermission === 'unsupported'
                  ? 'هذا المتصفح لا يدعم إشعارات الويب'
                  : 'يحتاج إلى إذن من المتصفح'}
            </div>
          </div>
          <button
            onClick={settings.dailyReminderEnabled
              ? () => updateSettings({ dailyReminderEnabled: false })
              : requestNotificationPermission}
            disabled={notificationPermission === 'unsupported'}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors disabled:opacity-50 ${
              settings.dailyReminderEnabled
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {settings.dailyReminderEnabled ? 'إيقاف التذكير' : 'تفعيل التذكير'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 py-2">
          <label htmlFor="daily-reminder-time" className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            وقت التذكير اليومي
          </label>
          <input
            id="daily-reminder-time"
            type="time"
            value={settings.reminderTime}
            onChange={(event) => updateSettings({ reminderTime: event.target.value })}
            className="px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
          />
        </div>

        <p className="text-[11px] leading-relaxed text-stone-400">
          يعمل التذكير عندما يكون التطبيق مفتوحاً، أو عند فتحه بعد الموعد. إرسال إشعار أثناء إغلاق التطبيق بالكامل يحتاج إلى خدمة Web Push وخادم مجدول، وهي غير مهيأة حالياً.
        </p>
      </div>

      {/* Section 4: Data & Storage */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 text-red-600">
          <Trash2 className="w-5 h-5" />
          <span>إدارة التخزين والبيانات</span>
        </h2>
        <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
          يتم حفظ تقدم القراءة والختمة والإشارات المرجعية والأذكار محلياً في متصفحك (LocalStorage & IndexedDB) دون الحاجة إلى إنشاء حساب أو إرسال بياناتك لخوادم خارجية.
        </p>

        <button
          onClick={handleClearData}
          className="px-4 py-2 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 hover:bg-red-100 text-xs font-bold transition-colors"
        >
          مسح جميع البيانات المحلية وإعادة ضبط المصنع
        </button>
      </div>

      {/* Section 5: About & Verified Sources */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>المصادر المعتمدة والتوثيق الشرعي</span>
        </h2>
        <div className="text-xs text-stone-600 dark:text-stone-400 space-y-2 leading-relaxed">
          <p>
            • <strong>النص القرآني:</strong> بالرسم العثماني المعتمد وفق مصحف المدينة النبوية (مجمع الملك فهد لطباعة المصحف الشريف ومشروع تنزيل Tanzil).
          </p>
          <p>
            • <strong>التفاسير:</strong> التفسير الميسر الصادر عن نخبة من العلماء بإشراف مجمع الملك فهد، وتفسير الجلالين.
          </p>
          <p>
            • <strong>التلاوات الصوتية:</strong> تسجيلات مرخصة من منصة EveryAyah وشبكة القرآن الكريم.
          </p>
          <p>
            • <strong>الأذكار والأدعية:</strong> كتاب «حصن المسلم من أذكار الكتاب والسنة» للشيخ سعيد بن علي بن وهف القحطاني رحمه الله مع التخريج من الصحيحين والسنن.
          </p>
        </div>
      </div>
    </div>
  );
};
