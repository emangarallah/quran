// Canonical Quran metadata
export interface SurahMeta {
  id: number;
  number: number;
  name: string;
  fullName: string;
  englishName: string;
  englishTranslation: string;
  ayahsCount: number;
  revelationType: string;
  revelationArabic: string;
  startPage: number;
}

export interface JuzMeta {
  id: number;
  name: string;
  startPage: number;
  startAyah: string;
}

export const SURAHS_LIST: SurahMeta[] = [
  {
    "id": 1,
    "number": 1,
    "name": "الفاتحة",
    "fullName": "سُورَةُ ٱلْفَاتِحَةِ",
    "englishName": "Al-Faatiha",
    "englishTranslation": "The Opening",
    "ayahsCount": 7,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 1
  },
  {
    "id": 2,
    "number": 2,
    "name": "البقرة",
    "fullName": "سُورَةُ البَقَرَةِ",
    "englishName": "Al-Baqara",
    "englishTranslation": "The Cow",
    "ayahsCount": 286,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 2
  },
  {
    "id": 3,
    "number": 3,
    "name": "آل عمران",
    "fullName": "سُورَةُ آلِ عِمۡرَانَ",
    "englishName": "Aal-i-Imraan",
    "englishTranslation": "The Family of Imraan",
    "ayahsCount": 200,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 50
  },
  {
    "id": 4,
    "number": 4,
    "name": "النساء",
    "fullName": "سُورَةُ النِّسَاءِ",
    "englishName": "An-Nisaa",
    "englishTranslation": "The Women",
    "ayahsCount": 176,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 77
  },
  {
    "id": 5,
    "number": 5,
    "name": "المائدة",
    "fullName": "سُورَةُ المَائـِدَةِ",
    "englishName": "Al-Maaida",
    "englishTranslation": "The Table",
    "ayahsCount": 120,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 106
  },
  {
    "id": 6,
    "number": 6,
    "name": "الأنعام",
    "fullName": "سُورَةُ الأَنۡعَامِ",
    "englishName": "Al-An'aam",
    "englishTranslation": "The Cattle",
    "ayahsCount": 165,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 128
  },
  {
    "id": 7,
    "number": 7,
    "name": "الأعراف",
    "fullName": "سُورَةُ الأَعۡرَافِ",
    "englishName": "Al-A'raaf",
    "englishTranslation": "The Heights",
    "ayahsCount": 206,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 151
  },
  {
    "id": 8,
    "number": 8,
    "name": "الأنفال",
    "fullName": "سُورَةُ الأَنفَالِ",
    "englishName": "Al-Anfaal",
    "englishTranslation": "The Spoils of War",
    "ayahsCount": 75,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 177
  },
  {
    "id": 9,
    "number": 9,
    "name": "التوبة",
    "fullName": "سُورَةُ التَّوۡبَةِ",
    "englishName": "At-Tawba",
    "englishTranslation": "The Repentance",
    "ayahsCount": 129,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 187
  },
  {
    "id": 10,
    "number": 10,
    "name": "يونس",
    "fullName": "سُورَةُ يُونُسَ",
    "englishName": "Yunus",
    "englishTranslation": "Jonas",
    "ayahsCount": 109,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 208
  },
  {
    "id": 11,
    "number": 11,
    "name": "هود",
    "fullName": "سُورَةُ هُودٍ",
    "englishName": "Hud",
    "englishTranslation": "Hud",
    "ayahsCount": 123,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 221
  },
  {
    "id": 12,
    "number": 12,
    "name": "يوسف",
    "fullName": "سُورَةُ يُوسُفَ",
    "englishName": "Yusuf",
    "englishTranslation": "Joseph",
    "ayahsCount": 111,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 235
  },
  {
    "id": 13,
    "number": 13,
    "name": "الرعد",
    "fullName": "سُورَةُ الرَّعۡدِ",
    "englishName": "Ar-Ra'd",
    "englishTranslation": "The Thunder",
    "ayahsCount": 43,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 249
  },
  {
    "id": 14,
    "number": 14,
    "name": "إبراهيم",
    "fullName": "سُورَةُ إِبۡرَاهِيمَ",
    "englishName": "Ibrahim",
    "englishTranslation": "Abraham",
    "ayahsCount": 52,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 255
  },
  {
    "id": 15,
    "number": 15,
    "name": "الحجر",
    "fullName": "سُورَةُ الحِجۡرِ",
    "englishName": "Al-Hijr",
    "englishTranslation": "The Rock",
    "ayahsCount": 99,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 262
  },
  {
    "id": 16,
    "number": 16,
    "name": "النحل",
    "fullName": "سُورَةُ النَّحۡلِ",
    "englishName": "An-Nahl",
    "englishTranslation": "The Bee",
    "ayahsCount": 128,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 267
  },
  {
    "id": 17,
    "number": 17,
    "name": "الإسراء",
    "fullName": "سُورَةُ الإِسۡرَاءِ",
    "englishName": "Al-Israa",
    "englishTranslation": "The Night Journey",
    "ayahsCount": 111,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 282
  },
  {
    "id": 18,
    "number": 18,
    "name": "الكهف",
    "fullName": "سُورَةُ الكَهۡفِ",
    "englishName": "Al-Kahf",
    "englishTranslation": "The Cave",
    "ayahsCount": 110,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 293
  },
  {
    "id": 19,
    "number": 19,
    "name": "مريم",
    "fullName": "سُورَةُ مَرۡيَمَ",
    "englishName": "Maryam",
    "englishTranslation": "Mary",
    "ayahsCount": 98,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 305
  },
  {
    "id": 20,
    "number": 20,
    "name": "طه",
    "fullName": "سُورَةُ طه",
    "englishName": "Taa-Haa",
    "englishTranslation": "Taa-Haa",
    "ayahsCount": 135,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 312
  },
  {
    "id": 21,
    "number": 21,
    "name": "الأنبياء",
    "fullName": "سُورَةُ الأَنبِيَاءِ",
    "englishName": "Al-Anbiyaa",
    "englishTranslation": "The Prophets",
    "ayahsCount": 112,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 322
  },
  {
    "id": 22,
    "number": 22,
    "name": "الحج",
    "fullName": "سُورَةُ الحَجِّ",
    "englishName": "Al-Hajj",
    "englishTranslation": "The Pilgrimage",
    "ayahsCount": 78,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 332
  },
  {
    "id": 23,
    "number": 23,
    "name": "المؤمنون",
    "fullName": "سُورَةُ المُؤۡمِنُونَ",
    "englishName": "Al-Muminoon",
    "englishTranslation": "The Believers",
    "ayahsCount": 118,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 342
  },
  {
    "id": 24,
    "number": 24,
    "name": "النور",
    "fullName": "سُورَةُ النُّورِ",
    "englishName": "An-Noor",
    "englishTranslation": "The Light",
    "ayahsCount": 64,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 350
  },
  {
    "id": 25,
    "number": 25,
    "name": "الفرقان",
    "fullName": "سُورَةُ الفُرۡقَانِ",
    "englishName": "Al-Furqaan",
    "englishTranslation": "The Criterion",
    "ayahsCount": 77,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 359
  },
  {
    "id": 26,
    "number": 26,
    "name": "الشعراء",
    "fullName": "سُورَةُ الشُّعَرَاءِ",
    "englishName": "Ash-Shu'araa",
    "englishTranslation": "The Poets",
    "ayahsCount": 227,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 367
  },
  {
    "id": 27,
    "number": 27,
    "name": "النمل",
    "fullName": "سُورَةُ النَّمۡلِ",
    "englishName": "An-Naml",
    "englishTranslation": "The Ant",
    "ayahsCount": 93,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 377
  },
  {
    "id": 28,
    "number": 28,
    "name": "القصص",
    "fullName": "سُورَةُ القَصَصِ",
    "englishName": "Al-Qasas",
    "englishTranslation": "The Stories",
    "ayahsCount": 88,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 385
  },
  {
    "id": 29,
    "number": 29,
    "name": "العنكبوت",
    "fullName": "سُورَةُ العَنكَبُوتِ",
    "englishName": "Al-Ankaboot",
    "englishTranslation": "The Spider",
    "ayahsCount": 69,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 396
  },
  {
    "id": 30,
    "number": 30,
    "name": "الروم",
    "fullName": "سُورَةُ الرُّومِ",
    "englishName": "Ar-Room",
    "englishTranslation": "The Romans",
    "ayahsCount": 60,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 404
  },
  {
    "id": 31,
    "number": 31,
    "name": "لقمان",
    "fullName": "سُورَةُ لُقۡمَانَ",
    "englishName": "Luqman",
    "englishTranslation": "Luqman",
    "ayahsCount": 34,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 411
  },
  {
    "id": 32,
    "number": 32,
    "name": "السجدة",
    "fullName": "سُورَةُ السَّجۡدَةِ",
    "englishName": "As-Sajda",
    "englishTranslation": "The Prostration",
    "ayahsCount": 30,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 415
  },
  {
    "id": 33,
    "number": 33,
    "name": "الأحزاب",
    "fullName": "سُورَةُ الأَحۡزَابِ",
    "englishName": "Al-Ahzaab",
    "englishTranslation": "The Clans",
    "ayahsCount": 73,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 418
  },
  {
    "id": 34,
    "number": 34,
    "name": "سبأ",
    "fullName": "سُورَةُ سَبَإٍ",
    "englishName": "Saba",
    "englishTranslation": "Sheba",
    "ayahsCount": 54,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 428
  },
  {
    "id": 35,
    "number": 35,
    "name": "فاطر",
    "fullName": "سُورَةُ فَاطِرٍ",
    "englishName": "Faatir",
    "englishTranslation": "The Originator",
    "ayahsCount": 45,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 434
  },
  {
    "id": 36,
    "number": 36,
    "name": "يس",
    "fullName": "سُورَةُ يسٓ",
    "englishName": "Yaseen",
    "englishTranslation": "Yaseen",
    "ayahsCount": 83,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 440
  },
  {
    "id": 37,
    "number": 37,
    "name": "الصافات",
    "fullName": "سُورَةُ الصَّافَّاتِ",
    "englishName": "As-Saaffaat",
    "englishTranslation": "Those drawn up in Ranks",
    "ayahsCount": 182,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 446
  },
  {
    "id": 38,
    "number": 38,
    "name": "ص",
    "fullName": "سُورَةُ صٓ",
    "englishName": "Saad",
    "englishTranslation": "The letter Saad",
    "ayahsCount": 88,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 453
  },
  {
    "id": 39,
    "number": 39,
    "name": "الزمر",
    "fullName": "سُورَةُ الزُّمَرِ",
    "englishName": "Az-Zumar",
    "englishTranslation": "The Groups",
    "ayahsCount": 75,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 458
  },
  {
    "id": 40,
    "number": 40,
    "name": "غافر",
    "fullName": "سُورَةُ غَافِرٍ",
    "englishName": "Ghafir",
    "englishTranslation": "The Forgiver",
    "ayahsCount": 85,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 467
  },
  {
    "id": 41,
    "number": 41,
    "name": "فصلت",
    "fullName": "سُورَةُ فُصِّلَتۡ",
    "englishName": "Fussilat",
    "englishTranslation": "Explained in detail",
    "ayahsCount": 54,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 477
  },
  {
    "id": 42,
    "number": 42,
    "name": "الشورى",
    "fullName": "سُورَةُ الشُّورَىٰ",
    "englishName": "Ash-Shura",
    "englishTranslation": "Consultation",
    "ayahsCount": 53,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 483
  },
  {
    "id": 43,
    "number": 43,
    "name": "الزخرف",
    "fullName": "سُورَةُ الزُّخۡرُفِ",
    "englishName": "Az-Zukhruf",
    "englishTranslation": "Ornaments of gold",
    "ayahsCount": 89,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 489
  },
  {
    "id": 44,
    "number": 44,
    "name": "الدخان",
    "fullName": "سُورَةُ الدُّخَانِ",
    "englishName": "Ad-Dukhaan",
    "englishTranslation": "The Smoke",
    "ayahsCount": 59,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 496
  },
  {
    "id": 45,
    "number": 45,
    "name": "الجاثية",
    "fullName": "سُورَةُ الجَاثِيَةِ",
    "englishName": "Al-Jaathiya",
    "englishTranslation": "Crouching",
    "ayahsCount": 37,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 499
  },
  {
    "id": 46,
    "number": 46,
    "name": "الأحقاف",
    "fullName": "سُورَةُ الأَحۡقَافِ",
    "englishName": "Al-Ahqaf",
    "englishTranslation": "The Dunes",
    "ayahsCount": 35,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 502
  },
  {
    "id": 47,
    "number": 47,
    "name": "محمد",
    "fullName": "سُورَةُ مُحَمَّدٍ",
    "englishName": "Muhammad",
    "englishTranslation": "Muhammad",
    "ayahsCount": 38,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 507
  },
  {
    "id": 48,
    "number": 48,
    "name": "الفتح",
    "fullName": "سُورَةُ الفَتۡحِ",
    "englishName": "Al-Fath",
    "englishTranslation": "The Victory",
    "ayahsCount": 29,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 511
  },
  {
    "id": 49,
    "number": 49,
    "name": "الحجرات",
    "fullName": "سُورَةُ الحُجُرَاتِ",
    "englishName": "Al-Hujuraat",
    "englishTranslation": "The Inner Apartments",
    "ayahsCount": 18,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 515
  },
  {
    "id": 50,
    "number": 50,
    "name": "ق",
    "fullName": "سُورَةُ قٓ",
    "englishName": "Qaaf",
    "englishTranslation": "The letter Qaaf",
    "ayahsCount": 45,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 518
  },
  {
    "id": 51,
    "number": 51,
    "name": "الذاريات",
    "fullName": "سُورَةُ الذَّارِيَاتِ",
    "englishName": "Adh-Dhaariyat",
    "englishTranslation": "The Winnowing Winds",
    "ayahsCount": 60,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 520
  },
  {
    "id": 52,
    "number": 52,
    "name": "الطور",
    "fullName": "سُورَةُ الطُّورِ",
    "englishName": "At-Tur",
    "englishTranslation": "The Mount",
    "ayahsCount": 49,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 523
  },
  {
    "id": 53,
    "number": 53,
    "name": "النجم",
    "fullName": "سُورَةُ النَّجۡمِ",
    "englishName": "An-Najm",
    "englishTranslation": "The Star",
    "ayahsCount": 62,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 526
  },
  {
    "id": 54,
    "number": 54,
    "name": "القمر",
    "fullName": "سُورَةُ القَمَرِ",
    "englishName": "Al-Qamar",
    "englishTranslation": "The Moon",
    "ayahsCount": 55,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 528
  },
  {
    "id": 55,
    "number": 55,
    "name": "الرحمن",
    "fullName": "سُورَةُ الرَّحۡمَٰن",
    "englishName": "Ar-Rahmaan",
    "englishTranslation": "The Beneficent",
    "ayahsCount": 78,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 531
  },
  {
    "id": 56,
    "number": 56,
    "name": "الواقعة",
    "fullName": "سُورَةُ الوَاقِعَةِ",
    "englishName": "Al-Waaqia",
    "englishTranslation": "The Inevitable",
    "ayahsCount": 96,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 534
  },
  {
    "id": 57,
    "number": 57,
    "name": "الحديد",
    "fullName": "سُورَةُ الحَدِيدِ",
    "englishName": "Al-Hadid",
    "englishTranslation": "The Iron",
    "ayahsCount": 29,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 537
  },
  {
    "id": 58,
    "number": 58,
    "name": "المجادلة",
    "fullName": "سُورَةُ المُجَادلَةِ",
    "englishName": "Al-Mujaadila",
    "englishTranslation": "The Pleading Woman",
    "ayahsCount": 22,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 542
  },
  {
    "id": 59,
    "number": 59,
    "name": "الحشر",
    "fullName": "سُورَةُ الحَشۡرِ",
    "englishName": "Al-Hashr",
    "englishTranslation": "The Exile",
    "ayahsCount": 24,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 545
  },
  {
    "id": 60,
    "number": 60,
    "name": "الممتحنة",
    "fullName": "سُورَةُ المُمۡتَحنَةِ",
    "englishName": "Al-Mumtahana",
    "englishTranslation": "She that is to be examined",
    "ayahsCount": 13,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 549
  },
  {
    "id": 61,
    "number": 61,
    "name": "الصف",
    "fullName": "سُورَةُ الصَّفِّ",
    "englishName": "As-Saff",
    "englishTranslation": "The Ranks",
    "ayahsCount": 14,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 551
  },
  {
    "id": 62,
    "number": 62,
    "name": "الجمعة",
    "fullName": "سُورَةُ الجُمُعَةِ",
    "englishName": "Al-Jumu'a",
    "englishTranslation": "Friday",
    "ayahsCount": 11,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 553
  },
  {
    "id": 63,
    "number": 63,
    "name": "المنافقون",
    "fullName": "سُورَةُ المُنَافِقُونَ",
    "englishName": "Al-Munaafiqoon",
    "englishTranslation": "The Hypocrites",
    "ayahsCount": 11,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 554
  },
  {
    "id": 64,
    "number": 64,
    "name": "التغابن",
    "fullName": "سُورَةُ التَّغَابُنِ",
    "englishName": "At-Taghaabun",
    "englishTranslation": "Mutual Disillusion",
    "ayahsCount": 18,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 556
  },
  {
    "id": 65,
    "number": 65,
    "name": "الطلاق",
    "fullName": "سُورَةُ الطَّلَاقِ",
    "englishName": "At-Talaaq",
    "englishTranslation": "Divorce",
    "ayahsCount": 12,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 558
  },
  {
    "id": 66,
    "number": 66,
    "name": "التحريم",
    "fullName": "سُورَةُ التَّحۡرِيمِ",
    "englishName": "At-Tahrim",
    "englishTranslation": "The Prohibition",
    "ayahsCount": 12,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 560
  },
  {
    "id": 67,
    "number": 67,
    "name": "الملك",
    "fullName": "سُورَةُ المُلۡكِ",
    "englishName": "Al-Mulk",
    "englishTranslation": "The Sovereignty",
    "ayahsCount": 30,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 562
  },
  {
    "id": 68,
    "number": 68,
    "name": "القلم",
    "fullName": "سُورَةُ القَلَمِ",
    "englishName": "Al-Qalam",
    "englishTranslation": "The Pen",
    "ayahsCount": 52,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 564
  },
  {
    "id": 69,
    "number": 69,
    "name": "الحاقة",
    "fullName": "سُورَةُ الحَاقَّةِ",
    "englishName": "Al-Haaqqa",
    "englishTranslation": "The Reality",
    "ayahsCount": 52,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 566
  },
  {
    "id": 70,
    "number": 70,
    "name": "المعارج",
    "fullName": "سُورَةُ المَعَارِجِ",
    "englishName": "Al-Ma'aarij",
    "englishTranslation": "The Ascending Stairways",
    "ayahsCount": 44,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 568
  },
  {
    "id": 71,
    "number": 71,
    "name": "نوح",
    "fullName": "سُورَةُ نُوحٍ",
    "englishName": "Nooh",
    "englishTranslation": "Noah",
    "ayahsCount": 28,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 570
  },
  {
    "id": 72,
    "number": 72,
    "name": "الجن",
    "fullName": "سُورَةُ الجِنِّ",
    "englishName": "Al-Jinn",
    "englishTranslation": "The Jinn",
    "ayahsCount": 28,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 572
  },
  {
    "id": 73,
    "number": 73,
    "name": "المزمل",
    "fullName": "سُورَةُ المُزَّمِّلِ",
    "englishName": "Al-Muzzammil",
    "englishTranslation": "The Enshrouded One",
    "ayahsCount": 20,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 574
  },
  {
    "id": 74,
    "number": 74,
    "name": "المدثر",
    "fullName": "سُورَةُ المُدَّثِّرِ",
    "englishName": "Al-Muddaththir",
    "englishTranslation": "The Cloaked One",
    "ayahsCount": 56,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 575
  },
  {
    "id": 75,
    "number": 75,
    "name": "القيامة",
    "fullName": "سُورَةُ القِيَامَةِ",
    "englishName": "Al-Qiyaama",
    "englishTranslation": "The Resurrection",
    "ayahsCount": 40,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 577
  },
  {
    "id": 76,
    "number": 76,
    "name": "الإنسان",
    "fullName": "سُورَةُ الإِنسَانِ",
    "englishName": "Al-Insaan",
    "englishTranslation": "Man",
    "ayahsCount": 31,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 578
  },
  {
    "id": 77,
    "number": 77,
    "name": "المرسلات",
    "fullName": "سُورَةُ المُرۡسَلَاتِ",
    "englishName": "Al-Mursalaat",
    "englishTranslation": "The Emissaries",
    "ayahsCount": 50,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 580
  },
  {
    "id": 78,
    "number": 78,
    "name": "النبأ",
    "fullName": "سُورَةُ النَّبَإِ",
    "englishName": "An-Naba",
    "englishTranslation": "The Announcement",
    "ayahsCount": 40,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 582
  },
  {
    "id": 79,
    "number": 79,
    "name": "النازعات",
    "fullName": "سُورَةُ النَّازِعَاتِ",
    "englishName": "An-Naazi'aat",
    "englishTranslation": "Those who drag forth",
    "ayahsCount": 46,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 583
  },
  {
    "id": 80,
    "number": 80,
    "name": "عبس",
    "fullName": "سُورَةُ عَبَسَ",
    "englishName": "Abasa",
    "englishTranslation": "He frowned",
    "ayahsCount": 42,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 585
  },
  {
    "id": 81,
    "number": 81,
    "name": "التكوير",
    "fullName": "سُورَةُ التَّكۡوِيرِ",
    "englishName": "At-Takwir",
    "englishTranslation": "The Overthrowing",
    "ayahsCount": 29,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 586
  },
  {
    "id": 82,
    "number": 82,
    "name": "الانفطار",
    "fullName": "سُورَةُ الانفِطَارِ",
    "englishName": "Al-Infitaar",
    "englishTranslation": "The Cleaving",
    "ayahsCount": 19,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 587
  },
  {
    "id": 83,
    "number": 83,
    "name": "المطففين",
    "fullName": "سُورَةُ المُطَفِّفِينَ",
    "englishName": "Al-Mutaffifin",
    "englishTranslation": "Defrauding",
    "ayahsCount": 36,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 587
  },
  {
    "id": 84,
    "number": 84,
    "name": "الانشقاق",
    "fullName": "سُورَةُ الانشِقَاقِ",
    "englishName": "Al-Inshiqaaq",
    "englishTranslation": "The Splitting Open",
    "ayahsCount": 25,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 589
  },
  {
    "id": 85,
    "number": 85,
    "name": "البروج",
    "fullName": "سُورَةُ البُرُوجِ",
    "englishName": "Al-Burooj",
    "englishTranslation": "The Constellations",
    "ayahsCount": 22,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 590
  },
  {
    "id": 86,
    "number": 86,
    "name": "الطارق",
    "fullName": "سُورَةُ الطَّارِقِ",
    "englishName": "At-Taariq",
    "englishTranslation": "The Morning Star",
    "ayahsCount": 17,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 591
  },
  {
    "id": 87,
    "number": 87,
    "name": "الأعلى",
    "fullName": "سُورَةُ الأَعۡلَىٰ",
    "englishName": "Al-A'laa",
    "englishTranslation": "The Most High",
    "ayahsCount": 19,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 591
  },
  {
    "id": 88,
    "number": 88,
    "name": "الغاشية",
    "fullName": "سُورَةُ الغَاشِيَةِ",
    "englishName": "Al-Ghaashiya",
    "englishTranslation": "The Overwhelming",
    "ayahsCount": 26,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 592
  },
  {
    "id": 89,
    "number": 89,
    "name": "الفجر",
    "fullName": "سُورَةُ الفَجۡرِ",
    "englishName": "Al-Fajr",
    "englishTranslation": "The Dawn",
    "ayahsCount": 30,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 593
  },
  {
    "id": 90,
    "number": 90,
    "name": "البلد",
    "fullName": "سُورَةُ البَلَدِ",
    "englishName": "Al-Balad",
    "englishTranslation": "The City",
    "ayahsCount": 20,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 594
  },
  {
    "id": 91,
    "number": 91,
    "name": "الشمس",
    "fullName": "سُورَةُ الشَّمۡسِ",
    "englishName": "Ash-Shams",
    "englishTranslation": "The Sun",
    "ayahsCount": 15,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 595
  },
  {
    "id": 92,
    "number": 92,
    "name": "الليل",
    "fullName": "سُورَةُ اللَّيۡلِ",
    "englishName": "Al-Lail",
    "englishTranslation": "The Night",
    "ayahsCount": 21,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 595
  },
  {
    "id": 93,
    "number": 93,
    "name": "الضحى",
    "fullName": "سُورَةُ الضُّحَىٰ",
    "englishName": "Ad-Dhuhaa",
    "englishTranslation": "The Morning Hours",
    "ayahsCount": 11,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 596
  },
  {
    "id": 94,
    "number": 94,
    "name": "الشرح",
    "fullName": "سُورَةُ الشَّرۡحِ",
    "englishName": "Ash-Sharh",
    "englishTranslation": "The Consolation",
    "ayahsCount": 8,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 596
  },
  {
    "id": 95,
    "number": 95,
    "name": "التين",
    "fullName": "سُورَةُ التِّينِ",
    "englishName": "At-Tin",
    "englishTranslation": "The Fig",
    "ayahsCount": 8,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 597
  },
  {
    "id": 96,
    "number": 96,
    "name": "العلق",
    "fullName": "سُورَةُ العَلَقِ",
    "englishName": "Al-Alaq",
    "englishTranslation": "The Clot",
    "ayahsCount": 19,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 597
  },
  {
    "id": 97,
    "number": 97,
    "name": "القدر",
    "fullName": "سُورَةُ القَدۡرِ",
    "englishName": "Al-Qadr",
    "englishTranslation": "The Power, Fate",
    "ayahsCount": 5,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 598
  },
  {
    "id": 98,
    "number": 98,
    "name": "البينة",
    "fullName": "سُورَةُ البَيِّنَةِ",
    "englishName": "Al-Bayyina",
    "englishTranslation": "The Evidence",
    "ayahsCount": 8,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 598
  },
  {
    "id": 99,
    "number": 99,
    "name": "الزلزلة",
    "fullName": "سُورَةُ الزَّلۡزَلَةِ",
    "englishName": "Az-Zalzala",
    "englishTranslation": "The Earthquake",
    "ayahsCount": 8,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 599
  },
  {
    "id": 100,
    "number": 100,
    "name": "العاديات",
    "fullName": "سُورَةُ العَادِيَاتِ",
    "englishName": "Al-Aadiyaat",
    "englishTranslation": "The Chargers",
    "ayahsCount": 11,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 599
  },
  {
    "id": 101,
    "number": 101,
    "name": "القارعة",
    "fullName": "سُورَةُ القَارِعَةِ",
    "englishName": "Al-Qaari'a",
    "englishTranslation": "The Calamity",
    "ayahsCount": 11,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 600
  },
  {
    "id": 102,
    "number": 102,
    "name": "التكاثر",
    "fullName": "سُورَةُ التَّكَاثُرِ",
    "englishName": "At-Takaathur",
    "englishTranslation": "Competition",
    "ayahsCount": 8,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 600
  },
  {
    "id": 103,
    "number": 103,
    "name": "العصر",
    "fullName": "سُورَةُ العَصۡرِ",
    "englishName": "Al-Asr",
    "englishTranslation": "The Declining Day, Epoch",
    "ayahsCount": 3,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 601
  },
  {
    "id": 104,
    "number": 104,
    "name": "الهمزة",
    "fullName": "سُورَةُ الهُمَزَةِ",
    "englishName": "Al-Humaza",
    "englishTranslation": "The Traducer",
    "ayahsCount": 9,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 601
  },
  {
    "id": 105,
    "number": 105,
    "name": "الفيل",
    "fullName": "سُورَةُ الفِيلِ",
    "englishName": "Al-Fil",
    "englishTranslation": "The Elephant",
    "ayahsCount": 5,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 601
  },
  {
    "id": 106,
    "number": 106,
    "name": "قريش",
    "fullName": "سُورَةُ قُرَيۡشٍ",
    "englishName": "Quraish",
    "englishTranslation": "Quraysh",
    "ayahsCount": 4,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 602
  },
  {
    "id": 107,
    "number": 107,
    "name": "الماعون",
    "fullName": "سُورَةُ المَاعُونِ",
    "englishName": "Al-Maa'un",
    "englishTranslation": "Almsgiving",
    "ayahsCount": 7,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 602
  },
  {
    "id": 108,
    "number": 108,
    "name": "الكوثر",
    "fullName": "سُورَةُ الكَوۡثَرِ",
    "englishName": "Al-Kawthar",
    "englishTranslation": "Abundance",
    "ayahsCount": 3,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 602
  },
  {
    "id": 109,
    "number": 109,
    "name": "الكافرون",
    "fullName": "سُورَةُ الكَافِرُونَ",
    "englishName": "Al-Kaafiroon",
    "englishTranslation": "The Disbelievers",
    "ayahsCount": 6,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 603
  },
  {
    "id": 110,
    "number": 110,
    "name": "النصر",
    "fullName": "سُورَةُ النَّصۡرِ",
    "englishName": "An-Nasr",
    "englishTranslation": "Divine Support",
    "ayahsCount": 3,
    "revelationType": "Medinan",
    "revelationArabic": "مدنية",
    "startPage": 603
  },
  {
    "id": 111,
    "number": 111,
    "name": "المسد",
    "fullName": "سُورَةُ المَسَدِ",
    "englishName": "Al-Masad",
    "englishTranslation": "The Palm Fibre",
    "ayahsCount": 5,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 603
  },
  {
    "id": 112,
    "number": 112,
    "name": "الإخلاص",
    "fullName": "سُورَةُ الإِخۡلَاصِ",
    "englishName": "Al-Ikhlaas",
    "englishTranslation": "Sincerity",
    "ayahsCount": 4,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 604
  },
  {
    "id": 113,
    "number": 113,
    "name": "الفلق",
    "fullName": "سُورَةُ الفَلَقِ",
    "englishName": "Al-Falaq",
    "englishTranslation": "The Dawn",
    "ayahsCount": 5,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 604
  },
  {
    "id": 114,
    "number": 114,
    "name": "الناس",
    "fullName": "سُورَةُ النَّاسِ",
    "englishName": "An-Naas",
    "englishTranslation": "Mankind",
    "ayahsCount": 6,
    "revelationType": "Meccan",
    "revelationArabic": "مكية",
    "startPage": 604
  }
];

export const JUZ_LIST: JuzMeta[] = [
  {
    "id": 1,
    "name": "الجزء الأول",
    "startPage": 1,
    "startAyah": "الفاتحة: 1"
  },
  {
    "id": 2,
    "name": "الجزء الثاني",
    "startPage": 22,
    "startAyah": "البقرة: 142"
  },
  {
    "id": 3,
    "name": "الجزء الثالث",
    "startPage": 42,
    "startAyah": "البقرة: 253"
  },
  {
    "id": 4,
    "name": "الجزء الرابع",
    "startPage": 62,
    "startAyah": "آل عمران: 93"
  },
  {
    "id": 5,
    "name": "الجزء الخامس",
    "startPage": 82,
    "startAyah": "النساء: 24"
  },
  {
    "id": 6,
    "name": "الجزء السادس",
    "startPage": 102,
    "startAyah": "النساء: 148"
  },
  {
    "id": 7,
    "name": "الجزء السابع",
    "startPage": 122,
    "startAyah": "المائدة: 82"
  },
  {
    "id": 8,
    "name": "الجزء الثامن",
    "startPage": 142,
    "startAyah": "الأنعام: 111"
  },
  {
    "id": 9,
    "name": "الجزء التاسع",
    "startPage": 162,
    "startAyah": "الأعراف: 88"
  },
  {
    "id": 10,
    "name": "الجزء العاشر",
    "startPage": 182,
    "startAyah": "الأنفال: 41"
  },
  {
    "id": 11,
    "name": "الجزء الحادي عشر",
    "startPage": 202,
    "startAyah": "التوبة: 93"
  },
  {
    "id": 12,
    "name": "الجزء الثاني عشر",
    "startPage": 222,
    "startAyah": "هود: 6"
  },
  {
    "id": 13,
    "name": "الجزء الثالث عشر",
    "startPage": 242,
    "startAyah": "يوسف: 53"
  },
  {
    "id": 14,
    "name": "الجزء الرابع عشر",
    "startPage": 262,
    "startAyah": "الحجر: 1"
  },
  {
    "id": 15,
    "name": "الجزء الخامس عشر",
    "startPage": 282,
    "startAyah": "الإسراء: 1"
  },
  {
    "id": 16,
    "name": "الجزء السادس عشر",
    "startPage": 302,
    "startAyah": "الكهف: 75"
  },
  {
    "id": 17,
    "name": "الجزء السابع عشر",
    "startPage": 322,
    "startAyah": "الأنبياء: 1"
  },
  {
    "id": 18,
    "name": "الجزء الثامن عشر",
    "startPage": 342,
    "startAyah": "المؤمنون: 1"
  },
  {
    "id": 19,
    "name": "الجزء التاسع عشر",
    "startPage": 362,
    "startAyah": "الفرقان: 21"
  },
  {
    "id": 20,
    "name": "الجزء العشرون",
    "startPage": 382,
    "startAyah": "النمل: 56"
  },
  {
    "id": 21,
    "name": "الجزء الحادي والعشرون",
    "startPage": 402,
    "startAyah": "العنكبوت: 46"
  },
  {
    "id": 22,
    "name": "الجزء الثاني والعشرون",
    "startPage": 422,
    "startAyah": "الأحزاب: 31"
  },
  {
    "id": 23,
    "name": "الجزء الثالث والعشرون",
    "startPage": 442,
    "startAyah": "يس: 28"
  },
  {
    "id": 24,
    "name": "الجزء الرابع والعشرون",
    "startPage": 462,
    "startAyah": "الزمر: 32"
  },
  {
    "id": 25,
    "name": "الجزء الخامس والعشرون",
    "startPage": 482,
    "startAyah": "فصلت: 47"
  },
  {
    "id": 26,
    "name": "الجزء السادس والعشرون",
    "startPage": 502,
    "startAyah": "الأحقاف: 1"
  },
  {
    "id": 27,
    "name": "الجزء السابع والعشرون",
    "startPage": 522,
    "startAyah": "الذاريات: 31"
  },
  {
    "id": 28,
    "name": "الجزء الثامن والعشرون",
    "startPage": 542,
    "startAyah": "المجادلة: 1"
  },
  {
    "id": 29,
    "name": "الجزء التاسع والعشرون",
    "startPage": 562,
    "startAyah": "الملك: 1"
  },
  {
    "id": 30,
    "name": "الجزء الثلاثون",
    "startPage": 582,
    "startAyah": "النبأ: 1"
  }
];

export function getSurahByPage(pageNumber: number): SurahMeta {
  for (let i = SURAHS_LIST.length - 1; i >= 0; i--) {
    if (pageNumber >= SURAHS_LIST[i].startPage) {
      return SURAHS_LIST[i];
    }
  }
  return SURAHS_LIST[0];
}

export function getJuzByPage(pageNumber: number): number {
  for (let i = JUZ_LIST.length - 1; i >= 0; i--) {
    if (pageNumber >= JUZ_LIST[i].startPage) {
      return JUZ_LIST[i].id;
    }
  }
  return 1;
}

export function getHizbByPage(pageNumber: number): number {
  const juz = getJuzByPage(pageNumber);
  const currentJuzStart = JUZ_LIST[juz - 1].startPage;
  const nextJuzStart = juz < 30 ? JUZ_LIST[juz].startPage : 605;
  const midPage = currentJuzStart + Math.floor((nextJuzStart - currentJuzStart) / 2);
  const baseHizb = (juz - 1) * 2 + 1;
  return pageNumber >= midPage ? baseHizb + 1 : baseHizb;
}

// Convert numbers to Eastern Arabic Numerals (١، ٢، ٣)
export function toArabicNumerals(num: number | string): string {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/\d/g, (d) => arabicDigits[parseInt(d, 10)]);
}
