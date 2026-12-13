import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Bed,
  Sunrise,
  Compass,
  Home,
  Building,
  Utensils,
  Droplet,
  Plane,
  HeartHandshake,
  Sparkles,
  CircleDot,
  Award,
  BookMarked,
  CheckCircle2,
} from 'lucide-react';
import { ADHKAR_CATEGORIES, DhikrCategory } from '../data/adhkar';
import { DhikrReaderModal } from '../components/adhkar/DhikrReaderModal';
import { useApp } from '../context/AppContext';
import { toArabicNumerals } from '../data/quranMeta';

const ICONS_MAP: Record<string, React.ElementType> = {
  Sun,
  Moon,
  Bed,
  Sunrise,
  Compass,
  Home,
  Building,
  Utensils,
  Droplet,
  Plane,
  HeartHandshake,
  Sparkles,
  CircleDot,
  Award,
};

export const AdhkarPage: React.FC = () => {
  const { adhkarProgress } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<DhikrCategory | null>(null);

  // Quick stats
  const totalCategories = ADHKAR_CATEGORIES.length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Page Title & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2.5">
            <BookMarked className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
            <span>أذكار المسلم اليومية</span>
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
            أذكار اليوم والليلة من كتاب حصن المسلم والمصادر الحديثية الصحيحة
          </p>
        </div>

        {/* Quick Morning & Evening Shortcuts */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedCategory(ADHKAR_CATEGORIES[0])}
            className="flex-1 sm:flex-initial flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 hover:bg-amber-100/60 transition-colors text-xs font-bold"
          >
            <Sun className="w-4 h-4 text-amber-600" />
            <span>أذكار الصباح</span>
          </button>
          <button
            onClick={() => setSelectedCategory(ADHKAR_CATEGORIES[1])}
            className="flex-1 sm:flex-initial flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-800/50 text-indigo-800 dark:text-indigo-300 hover:bg-indigo-100/60 transition-colors text-xs font-bold"
          >
            <Moon className="w-4 h-4 text-indigo-500" />
            <span>أذكار المساء</span>
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ADHKAR_CATEGORIES.map((cat) => {
          const IconComp = ICONS_MAP[cat.iconName] || BookMarked;

          // Calculate completed in this category
          const completedCount = cat.items.filter((item) => {
            const count = adhkarProgress[item.id] || 0;
            return count >= item.count;
          }).length;
          const isAllCompleted = completedCount === cat.items.length && cat.items.length > 0;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(cat)}
              className="group relative p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-emerald-500/50 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  {isAllCompleted ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      مكتملة
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-stone-400">
                      {toArabicNumerals(cat.items.length)} أذكار
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Progress bottom indicator */}
              <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/60 flex items-center justify-between text-xs">
                <span className="text-stone-500 font-medium">
                  الإنجاز: {toArabicNumerals(completedCount)} / {toArabicNumerals(cat.items.length)}
                </span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  فتح الأذكار ←
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reader Modal */}
      <DhikrReaderModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
};
