import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Sun, Moon, Search, Sliders, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme, lastRead } = useApp();

  const navLinks = [
    { to: '/', label: 'الرئيسية' },
    { to: `/page/${lastRead.page || 1}`, label: 'المصحف الشريف' },
    { to: '/adhkar', label: 'أذكار المسلم' },
    { to: '/tasbeeh', label: 'المسبحة' },
    { to: '/duas', label: 'الأدعية' },
    { to: '/khatma', label: 'الختمة' },
    { to: '/bookmarks', label: 'مكتبتي' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <NavLink
          to="/"
          className="flex items-center gap-2.5 text-lg sm:text-xl font-bold font-calligraphy text-emerald-800 dark:text-emerald-400 whitespace-nowrap shrink-0 group"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
            <BookOpen className="w-4 h-4" />
          </div>
          <span>نور الإيمان</span>
        </NavLink>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-stone-600 dark:text-stone-300">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition-colors whitespace-nowrap shrink-0 hover:text-emerald-700 dark:hover:text-emerald-400 ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400 font-bold border-b-2 border-emerald-600 pb-1'
                    : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Actions (Search, Theme, Settings) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => navigate('/search')}
            className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            title="البحث"
            aria-label="البحث"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            aria-label="تبديل المظهر"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-stone-600" />
            )}
          </button>

          <NavLink
            to="/settings"
            className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            title="الإعدادات"
            aria-label="الإعدادات"
          >
            <Sliders className="w-4 h-4" />
          </NavLink>
        </div>
      </div>
    </header>
  );
};
