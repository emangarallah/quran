import { QuranPageData } from '../types';
import { getCachedPage, setCachedPage } from './offlineCache';

const pendingRequests = new Map<number, Promise<QuranPageData | null>>();

export async function fetchQuranPage(pageNumber: number): Promise<QuranPageData | null> {
  if (pageNumber < 1 || pageNumber > 604) return null;

  // 1. Check IndexedDB cache
  const cached = await getCachedPage(pageNumber);
  if (cached && cached.ayahs && cached.ayahs.length > 0) {
    return cached;
  }

  // 2. Prevent duplicate simultaneous network requests
  if (pendingRequests.has(pageNumber)) {
    return pendingRequests.get(pageNumber)!;
  }

  const reqPromise = (async () => {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/page/${pageNumber}/quran-uthmani`);
      if (!res.ok) {
        throw new Error(`Quran API page error: ${res.status}`);
      }
      const json = await res.json();
      if (json && json.data) {
        const pageData: QuranPageData = {
          number: json.data.number,
          ayahs: json.data.ayahs,
        };
        await setCachedPage(pageNumber, pageData);
        return pageData;
      }
      return null;
    } catch (err) {
      console.warn(`Failed to fetch page ${pageNumber} from network:`, err);
      return null;
    } finally {
      pendingRequests.delete(pageNumber);
    }
  })();

  pendingRequests.set(pageNumber, reqPromise);
  return reqPromise;
}

export function preloadAdjacentPages(currentPage: number) {
  if (currentPage > 1) {
    fetchQuranPage(currentPage - 1).catch(() => {});
  }
  if (currentPage < 604) {
    fetchQuranPage(currentPage + 1).catch(() => {});
  }
}

export function getScanPageImageUrl(pageNumber: number): string {
  const padded = String(pageNumber).padStart(3, '0');
  return `https://files.quran.app/hafs/madani/width_1260/page${padded}.png`;
}


/**
 * Downloads and stores all 604 Quran text pages in IndexedDB.
 * The callback can be used to render progress in the settings screen.
 * A small concurrency limit avoids overwhelming the public Quran API.
 */
export async function downloadAllQuranPages(
  onProgress?: (completed: number, total: number) => void,
): Promise<number[]> {
  const total = 604;
  const failures: number[] = [];
  let nextPage = 1;
  let completed = 0;

  const worker = async (): Promise<void> => {
    while (true) {
      const pageNumber = nextPage;
      nextPage += 1;
      if (pageNumber > total) return;

      try {
        const page = await fetchQuranPage(pageNumber);
        if (!page || page.ayahs.length === 0) failures.push(pageNumber);
      } catch {
        failures.push(pageNumber);
      } finally {
        completed += 1;
        onProgress?.(completed, total);
      }
    }
  };

  await Promise.all(Array.from({ length: 3 }, () => worker()));
  return failures.sort((a, b) => a - b);
}
