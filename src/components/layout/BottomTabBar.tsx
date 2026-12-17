import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  BookOpen,
  BookMarked,
  CircleDot,
  MoreHorizontal,
  Sparkles,
  Award,
  Bookmark,
  Sliders,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomTabBar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { lastRead } = useApp();
  const [showMoreSheet, setShowMoreSheet] = useState(false);

  const quranPath = `/page/${lastRead.page || 1}`;

  const tabs = [
    { to: '/', label: 'الرئيسية', icon: Home },
    { to: quranPath, label: 'القرآن', icon: BookOpen, matchPrefix: '/page' },
    { to: '/adhkar', label: 'الأذكار', icon: BookMarked },
    { to: '/tasbeeh', label: 'المسبحة', icon: CircleDot },
  ];

  const moreItems = [
    { to: '/duas', label: 'الأدعية المأثورة', desc: 'أدعية قرآنية ونبوية', icon: Sparkles },
    { to: '/khatma', label: 'برنامج الختمة', desc: 'متابعة ورد التلاوة اليومي', icon: Award },
    { to: '/bookmarks', label: 'مكتبتي والمفضلة', desc: 'الآيات والصفحات المحفوظة', icon: Bookmark },
    { to: '/settings', label: 'الإعدادات', desc: 'الخطوط، المظهر، والقارئ', icon: Sliders },
  ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border-t border-stone-200 dark:border-stone-800 shadow-lg">
        <div className="grid grid-cols-5 h-16 items-center px-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.matchPrefix
              ? location.pathname.startsWith(tab.matchPrefix)
              : location.pathname === tab.to;

            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={`group flex flex-col items-center justify-center h-full transition-colors ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                    : 'text-stone-500 dark:text-stone-400 hover:text-stone-800'
                }`}
              >
                <Icon className={`w-5 h-5 mb-0.5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:-translate-y-0.5'}`} />
                <span className="text-[10px] tracking-tight">{tab.label}</span>
              </NavLink>
            );
          })}

          {/* More button */}
          <button
            onClick={() => setShowMoreSheet(true)}
            className={`flex flex-col items-center justify-center h-full transition-colors ${
              showMoreSheet || ['/duas', '/khatma', '/bookmarks', '/settings'].includes(location.pathname)
                ? 'text-emerald-700 dark:text-emerald-400 font-bold'
                : 'text-stone-500 dark:text-stone-400 hover:text-stone-800'
            }`}
          >
            <MoreHorizontal className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] tracking-tight">المزيد</span>
          </button>
        </div>
      </nav>

      {/* More Bottom Sheet */}
      {showMoreSheet && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-xs md:hidden"
          onClick={() => setShowMoreSheet(false)}
        >
          <div
            className="w-full bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 rounded-t-3xl p-5 shadow-2xl animate-in slide-in-from-bottom duration-200 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-stone-100 dark:border-stone-800">
              <span className="text-sm font-bold text-stone-900 dark:text-stone-100">
                المزيد من الخدمات الإسلامية
              </span>
              <button
                onClick={() => setShowMoreSheet(false)}
                className="p-1 rounded-full text-stone-400 hover:text-stone-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {moreItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.to}
                    onClick={() => {
                      navigate(item.to);
                      setShowMoreSheet(false);
                    }}
                    className="p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/60 dark:border-stone-700/50 text-right hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-900 dark:text-stone-100">
                        {item.label}
                      </div>
                      <div className="text-[10px] text-stone-400 truncate">{item.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
