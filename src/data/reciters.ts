export interface Reciter {
  id: string;
  name: string;
  englishName: string;
  subfolder: string;
  bitrate: string;
}

export const RECITERS_LIST: Reciter[] = [
  {
    id: 'alafasy',
    name: 'مشاري بن راشد العفاسي',
    englishName: 'Mishary Rashid Alafasy',
    subfolder: 'Alafasy_128kbps',
    bitrate: '128kbps',
  },
  {
    id: 'abdulbasit',
    name: 'عبد الباسط عبد الصمد (مرتل)',
    englishName: 'Abdul Basit (Murattal)',
    subfolder: 'Abdul_Basit_Murattal_192kbps',
    bitrate: '192kbps',
  },
  {
    id: 'minshawy',
    name: 'محمد صديق المنشاوي (مرتل)',
    englishName: 'Muhammad Siddiq Al-Minshawi',
    subfolder: 'Minshawy_Murattal_128kbps',
    bitrate: '128kbps',
  },
  {
    id: 'husary',
    name: 'محمود خليل الحصري',
    englishName: 'Mahmoud Khalil Al-Husary',
    subfolder: 'Husary_128kbps',
    bitrate: '128kbps',
  },
  {
    id: 'muaiqly',
    name: 'ماهر المعيقلي',
    englishName: 'Maher Al-Muaiqly',
    subfolder: 'MaherAlMuaiqly128kbps',
    bitrate: '128kbps',
  },
  {
    id: 'shuraym',
    name: 'سعود الشريم',
    englishName: 'Saood Ash-Shuraym',
    subfolder: 'Saood_ash-Shuraym_128kbps',
    bitrate: '128kbps',
  },
  {
    id: 'shaatree',
    name: 'أبو بكر الشاطري',
    englishName: 'Abu Bakr Al-Shatri',
    subfolder: 'Abu_Bakr_Ash-Shaatree_128kbps',
    bitrate: '128kbps',
  },
];

export function getAyahAudioUrl(reciterId: string, surahNumber: number, ayahNumber: number): string {
  const reciter = RECITERS_LIST.find((r) => r.id === reciterId) || RECITERS_LIST[0];
  const sStr = String(surahNumber).padStart(3, '0');
  const aStr = String(ayahNumber).padStart(3, '0');
  return `https://everyayah.com/data/${reciter.subfolder}/${sStr}${aStr}.mp3`;
}
