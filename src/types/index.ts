export interface AyahData {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil?: number;
  page: number;
  ruku?: number;
  hizbQuarter: number;
  sajda: boolean | object;
  surah: {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation?: string;
    numberOfAyahs?: number;
    revelationType?: string;
  };
}

export interface QuranPageData {
  number: number;
  ayahs: AyahData[];
}

export interface AyahBookmark {
  id: string;
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  text: string;
  pageNumber: number;
  note?: string;
  createdAt: number;
}

export interface PageBookmark {
  pageNumber: number;
  surahName: string;
  juzNumber: number;
  createdAt: number;
}

export interface KhatmaPlan {
  id: string;
  title: string;
  targetDays: number;
  startDate: string; // ISO
  currentPage: number;
  readPages: number[];
  isCompleted: boolean;
  completedAt?: string;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  reciterId: string;
  playbackSpeed: number;
  fontSize: number; // in px e.g. 26
  viewMode: 'interactive' | 'scan' | 'both';
  dailyReminderEnabled: boolean;
  reminderTime: string; // e.g. "07:00"
  tasbeehVibration: boolean;
}
