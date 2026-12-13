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
import { RECITERS_LIST } from '../data/reciters';
import { PWAInstallButton } from '../components/common/PWAInstallButton';
import { toArabicNumerals } from '../data/quranMeta';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, settings, updateSettings, clearAllData } = useApp();
  const [notificationPermission, setNotificationPermission] = useState<string>(() => {
    return typeof Notification !== 'undefined' ? Notification.permission : 'default';
  });

  const requestNotificationPermission = async () => {
    if (typeof Notification !== 'undefined') {
      try {
        const perm = await Notification.requestPermission();
        setNotificationPermission(perm);
        if (perm === 'granted') {
          updateSettings({ dailyReminderEnabled: true });
          new Notification('تطبيق نور الهدى', {
            body: 'تم تفعيل التذكيرات اليومية بنجاح!',
            icon: '/icon.svg',
          });
        }
      } catch (err) {
        console.warn('Notification permission error:', err);
      }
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
            ثبّت التطبيق للوصول السريع بدون شريط المتصفح وتصفح القرآن الكريم دون إنترنت
          </p>
        </div>
        <PWAInstallButton />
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

        {/* Default Reciter */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-stone-900 dark:text-stone-100 block">
            القارئ الافتراضي للتلاوة
          </label>
          <select
            value={settings.reciterId}
            onChange={(e) => updateSettings({ reciterId: e.target.value })}
            className="w-full px-4 py-2.5 text-sm rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {RECITERS_LIST.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} ({r.englishName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Section 3: Reminders & Notifications */}
      <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
        <h2 className="text-base font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <Bell className="w-5 h-5 text-amber-500" />
          <span>التذكيرات اليومية</span>
        </h2>

        <div className="flex items-center justify-between py-2 border-b border-stone-100 dark:border-stone-800">
          <div>
            <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              تذكيرات أذكار الصباح والمساء والورد
            </div>
            <div className="text-xs text-stone-500">
              حالة إذن الإشعارات: {notificationPermission === 'granted' ? 'مفعلة' : 'تحتاج إذن المتصفح'}
            </div>
          </div>
          <button
            onClick={requestNotificationPermission}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
              notificationPermission === 'granted'
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {notificationPermission === 'granted' ? 'مفعلة ✓' : 'طلب الإذن والتفعيل'}
          </button>
        </div>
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
