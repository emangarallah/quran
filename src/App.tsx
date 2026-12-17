/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AudioProvider } from './context/AudioContext';
import { Navbar } from './components/layout/Navbar';
import { BottomTabBar } from './components/layout/BottomTabBar';
import { AudioPlayerBar } from './components/audio/AudioPlayerBar';
import { OfflineIndicator } from './components/common/OfflineIndicator';
import { DailyReminderScheduler } from './components/common/DailyReminderScheduler';

import { HomePage } from './pages/HomePage';
import { QuranPage } from './pages/QuranPage';
import { AdhkarPage } from './pages/AdhkarPage';
import { TasbeehPage } from './pages/TasbeehPage';
import { DuasPage } from './pages/DuasPage';
import { KhatmaPage } from './pages/KhatmaPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { SearchPage } from './pages/SearchPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <AppProvider>
      <AudioProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased selection:bg-emerald-600 selection:text-white transition-colors duration-200">
            {/* Offline Connectivity Notification */}
            <DailyReminderScheduler />
            <OfflineIndicator />

            {/* Desktop Navbar */}
            <Navbar />

            {/* Main Application Routes */}
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/page/:pageNumber" element={<QuranPage />} />
                <Route path="/page" element={<QuranPage />} />
                <Route path="/adhkar" element={<AdhkarPage />} />
                <Route path="/tasbeeh" element={<TasbeehPage />} />
                <Route path="/duas" element={<DuasPage />} />
                <Route path="/khatma" element={<KhatmaPage />} />
                <Route path="/bookmarks" element={<BookmarksPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>

            {/* Global Sticky Recitation Audio Player */}
            <AudioPlayerBar />

            {/* Mobile Bottom Tab Bar */}
            <BottomTabBar />
          </div>
        </BrowserRouter>
      </AudioProvider>
    </AppProvider>
  );
}
