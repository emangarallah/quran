import { getCachedTafsir, setCachedTafsir } from './offlineCache';

export interface TafsirResponse {
  surah: number;
  ayah: number;
  tafsirMuyassar?: string;
  tafsirJalalayn?: string;
  tafsirName: string;
  text: string;
}

export async function fetchTafsir(
  surah: number,
  ayah: number,
  edition: 'ar.muyassar' | 'ar.jalalayn' = 'ar.muyassar'
): Promise<string> {
  // Check local cache first
  const cached = await getCachedTafsir(surah, ayah);
  if (cached) {
    return cached;
  }

  try {
    const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/${edition}`);
    if (!res.ok) {
      throw new Error(`Tafsir HTTP error: ${res.status}`);
    }
    const data = await res.json();
    const tafsirText = data?.data?.text || 'لا يتوفر تفسير حالياً.';
    await setCachedTafsir(surah, ayah, tafsirText);
    return tafsirText;
  } catch (err) {
    console.warn('Failed to load tafsir from network:', err);
    return 'تعذر تحميل التفسير، يرجى التأكد من الاتصال بالإنترنت.';
  }
}
