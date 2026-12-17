import { useEffect } from 'react';
import type { FC } from 'react';
import { useApp } from '../../context/AppContext';

const SENT_REMINDER_KEY = 'app_daily_reminder_last_sent';

/**
 * Browser-only reminder scheduler.
 *
 * Important: a static PWA cannot guarantee a reminder while it is completely
 * closed without a Web Push server. This scheduler runs while the app is open
 * and catches up once the user opens it after the configured time.
 */
export const DailyReminderScheduler: FC = () => {
  const { settings } = useApp();

  useEffect(() => {
    if (
      !settings.dailyReminderEnabled ||
      typeof window === 'undefined' ||
      typeof Notification === 'undefined' ||
      Notification.permission !== 'granted'
    ) {
      return;
    }

    let isDisposed = false;

    const checkReminder = async () => {
      if (isDisposed) return;

      const now = new Date();
      const [hours, minutes] = settings.reminderTime.split(':').map(Number);
      if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return;

      const reminderHasPassed =
        now.getHours() > hours ||
        (now.getHours() === hours && now.getMinutes() >= minutes);

      if (!reminderHasPassed) return;

      const dateKey = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0'),
      ].join('-');

      try {
        if (window.localStorage.getItem(SENT_REMINDER_KEY) === dateKey) return;

        // Set first to prevent duplicate notifications across rerenders/tabs.
        window.localStorage.setItem(SENT_REMINDER_KEY, dateKey);

        const options: NotificationOptions = {
          body: 'حان وقت وردك اليومي وأذكارك. افتح نور الهدى وتابع قراءتك.',
          icon: '/icon.svg',
          tag: 'noor-alhuda-daily-reminder',
          renotify: false,
        };

        if ('serviceWorker' in navigator) {
          const registration = await navigator.serviceWorker.getRegistration();
          if (registration) {
            await registration.showNotification('تذكير من نور الهدى', options);
            return;
          }
        }

        new Notification('تذكير من نور الهدى', options);
      } catch (error) {
        console.warn('Could not show daily reminder:', error);
      }
    };

    void checkReminder();
    const intervalId = window.setInterval(() => {
      void checkReminder();
    }, 30_000);

    return () => {
      isDisposed = true;
      window.clearInterval(intervalId);
    };
  }, [settings.dailyReminderEnabled, settings.reminderTime]);

  return null;
};
