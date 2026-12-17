import React, { createContext, useContext, useEffect, useState } from 'react';
import { AyahBookmark, PageBookmark, KhatmaPlan, UserSettings } from '../types';

interface LastReadInfo {
  page: number;
  surahId: number;
  surahName: string;
  ayahNumber: number;
  timestamp: number;
}

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  lastRead: LastReadInfo;
  setLastRead: (page: number, surahId: number, surahName: string, ayahNumber?: number) => void;
  ayahBookmarks: AyahBookmark[];
  pageBookmarks: PageBookmark[];
  toggleAyahBookmark: (item: { surahNumber: number; ayahNumber: number; surahName: string; text: string; pageNumber: number }) => void;
  togglePageBookmark: (pageNumber: number, surahName: string, juzNumber: number) => void;
  isAyahBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
  isPageBookmarked: (pageNumber: number) => boolean;
  khatma: KhatmaPlan | null;
  createKhatma: (targetDays: number, title?: string) => void;
  markPageAsReadInKhatma: (pageNumber: number) => void;
  resetKhatma: () => void;
  adhkarProgress: Record<string, number>;
  incrementDhikr: (id: string, maxCount: number) => { isCompleted: boolean; newCount: number };
  resetDhikr: (id: string) => void;
  resetCategoryAdhkar: (categoryItemIds: string[]) => void;
  favoriteAdhkar: string[];
  toggleFavoriteDhikr: (id: string) => void;
  favoriteDuas: string[];
  toggleFavoriteDua: (id: string) => void;
  settings: UserSettings;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  clearAllData: () => void;
}

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  reciterId: 'alafasy',
  playbackSpeed: 1,
  fontSize: 26,
  viewMode: 'interactive',
  dailyReminderEnabled: false,
  reminderTime: '06:00',
  tasbeehVibration: true,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('app_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Settings state
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('app_settings');
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  });

  // Last read state
  const [lastRead, setLastReadState] = useState<LastReadInfo>(() => {
    const saved = localStorage.getItem('app_last_read');
    return saved
      ? JSON.parse(saved)
      : { page: 1, surahId: 1, surahName: 'الفاتحة', ayahNumber: 1, timestamp: Date.now() };
  });

  // Bookmarks
  const [ayahBookmarks, setAyahBookmarks] = useState<AyahBookmark[]>(() => {
    const saved = localStorage.getItem('app_ayah_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [pageBookmarks, setPageBookmarks] = useState<PageBookmark[]>(() => {
    const saved = localStorage.getItem('app_page_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // Khatma
  const [khatma, setKhatma] = useState<KhatmaPlan | null>(() => {
    const saved = localStorage.getItem('app_khatma');
    return saved ? JSON.parse(saved) : null;
  });

  // Adhkar progress
  const [adhkarProgress, setAdhkarProgress] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('app_adhkar_progress');
    return saved ? JSON.parse(saved) : {};
  });

  // Favorites
  const [favoriteAdhkar, setFavoriteAdhkar] = useState<string[]>(() => {
    const saved = localStorage.getItem('app_favorite_adhkar');
    return saved ? JSON.parse(saved) : [];
  });

  const [favoriteDuas, setFavoriteDuas] = useState<string[]>(() => {
    const saved = localStorage.getItem('app_favorite_duas');
    return saved ? JSON.parse(saved) : [];
  });

  // Apply theme class to document
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  // Persist states
  useEffect(() => {
    localStorage.setItem('app_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('app_last_read', JSON.stringify(lastRead));
  }, [lastRead]);

  useEffect(() => {
    localStorage.setItem('app_ayah_bookmarks', JSON.stringify(ayahBookmarks));
  }, [ayahBookmarks]);

  useEffect(() => {
    localStorage.setItem('app_page_bookmarks', JSON.stringify(pageBookmarks));
  }, [pageBookmarks]);

  useEffect(() => {
    if (khatma) {
      localStorage.setItem('app_khatma', JSON.stringify(khatma));
    } else {
      localStorage.removeItem('app_khatma');
    }
  }, [khatma]);

  useEffect(() => {
    localStorage.setItem('app_adhkar_progress', JSON.stringify(adhkarProgress));
  }, [adhkarProgress]);

  useEffect(() => {
    localStorage.setItem('app_favorite_adhkar', JSON.stringify(favoriteAdhkar));
  }, [favoriteAdhkar]);

  useEffect(() => {
    localStorage.setItem('app_favorite_duas', JSON.stringify(favoriteDuas));
  }, [favoriteDuas]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const setLastRead = (page: number, surahId: number, surahName: string, ayahNumber: number = 1) => {
    setLastReadState({
      page,
      surahId,
      surahName,
      ayahNumber,
      timestamp: Date.now(),
    });
  };

  const toggleAyahBookmark = (item: { surahNumber: number; ayahNumber: number; surahName: string; text: string; pageNumber: number }) => {
    const id = `${item.surahNumber}:${item.ayahNumber}`;
    setAyahBookmarks((prev) => {
      const exists = prev.some((b) => b.id === id);
      if (exists) {
        return prev.filter((b) => b.id !== id);
      } else {
        return [
          {
            id,
            surahNumber: item.surahNumber,
            ayahNumber: item.ayahNumber,
            surahName: item.surahName,
            text: item.text,
            pageNumber: item.pageNumber,
            createdAt: Date.now(),
          },
          ...prev,
        ];
      }
    });
  };

  const togglePageBookmark = (pageNumber: number, surahName: string, juzNumber: number) => {
    setPageBookmarks((prev) => {
      const exists = prev.some((b) => b.pageNumber === pageNumber);
      if (exists) {
        return prev.filter((b) => b.pageNumber !== pageNumber);
      } else {
        return [
          {
            pageNumber,
            surahName,
            juzNumber,
            createdAt: Date.now(),
          },
          ...prev,
        ];
      }
    });
  };

  const isAyahBookmarked = (surahNumber: number, ayahNumber: number) => {
    const id = `${surahNumber}:${ayahNumber}`;
    return ayahBookmarks.some((b) => b.id === id);
  };

  const isPageBookmarked = (pageNumber: number) => {
    return pageBookmarks.some((b) => b.pageNumber === pageNumber);
  };

  // Khatma methods
  const createKhatma = (targetDays: number, title?: string) => {
    const defaultTitle = `ختمة ${targetDays} يوم`;
    const newKhatma: KhatmaPlan = {
      id: 'khatma_' + Date.now(),
      title: title || defaultTitle,
      targetDays,
      startDate: new Date().toISOString(),
      currentPage: 1,
      readPages: [],
      isCompleted: false,
    };
    setKhatma(newKhatma);
  };

  const markPageAsReadInKhatma = (pageNumber: number) => {
    if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 604 || !khatma) return;

    setKhatma((prev) => {
      if (!prev) return null;

      const readPages = Array.from(new Set([...prev.readPages, pageNumber])).sort((a, b) => a - b);
      const isCompleted = readPages.length === 604;
      const nextUnreadPage = Array.from({ length: 604 }, (_, index) => index + 1)
        .find((page) => !readPages.includes(page));

      return {
        ...prev,
        currentPage: nextUnreadPage ?? 604,
        readPages,
        isCompleted,
        completedAt: isCompleted ? prev.completedAt ?? new Date().toISOString() : undefined,
      };
    });
  };

  const resetKhatma = () => {
    setKhatma(null);
  };

  // Adhkar progress methods
  const incrementDhikr = (id: string, maxCount: number) => {
    const current = adhkarProgress[id] || 0;
    const newCount = Math.min(current + 1, maxCount);
    setAdhkarProgress((prev) => ({ ...prev, [id]: newCount }));
    return {
      isCompleted: newCount >= maxCount,
      newCount,
    };
  };

  const resetDhikr = (id: string) => {
    setAdhkarProgress((prev) => ({ ...prev, [id]: 0 }));
  };

  const resetCategoryAdhkar = (categoryItemIds: string[]) => {
    setAdhkarProgress((prev) => {
      const next = { ...prev };
      categoryItemIds.forEach((id) => {
        next[id] = 0;
      });
      return next;
    });
  };

  const toggleFavoriteDhikr = (id: string) => {
    setFavoriteAdhkar((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const toggleFavoriteDua = (id: string) => {
    setFavoriteDuas((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const clearAllData = () => {
    localStorage.clear();
    setAyahBookmarks([]);
    setPageBookmarks([]);
    setKhatma(null);
    setAdhkarProgress({});
    setFavoriteAdhkar([]);
    setFavoriteDuas([]);
    setSettings(DEFAULT_SETTINGS);
    setLastReadState({ page: 1, surahId: 1, surahName: 'الفاتحة', ayahNumber: 1, timestamp: Date.now() });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        lastRead,
        setLastRead,
        ayahBookmarks,
        pageBookmarks,
        toggleAyahBookmark,
        togglePageBookmark,
        isAyahBookmarked,
        isPageBookmarked,
        khatma,
        createKhatma,
        markPageAsReadInKhatma,
        resetKhatma,
        adhkarProgress,
        incrementDhikr,
        resetDhikr,
        resetCategoryAdhkar,
        favoriteAdhkar,
        toggleFavoriteDhikr,
        favoriteDuas,
        toggleFavoriteDua,
        settings,
        updateSettings,
        clearAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
