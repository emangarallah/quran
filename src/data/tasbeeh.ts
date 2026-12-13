export interface TasbeehPhrase {
  id: string;
  arabic: string;
  virtue?: string;
}

export const TASBEEH_PHRASES: TasbeehPhrase[] = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    virtue: 'تُغرس له بها شجرة في الجنة',
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    virtue: 'تملأ الميزان بالخيرات والحسنات',
  },
  {
    id: 'allahuakbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    virtue: 'أعظم ما يثقل به ميزان العبد',
  },
  {
    id: 'lailahaillallah',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
    virtue: 'خير ما قلت أنا والنبيون من قبلي',
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    virtue: 'يجعل الله له من كل هم فرجاً ومن كل ضيق مخرجاً',
  },
  {
    id: 'subhan-wa-bihamdihi',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    virtue: 'كلمتان خفيفتان على اللسان، ثقيلتان في الميزان',
  },
  {
    id: 'lahawla',
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    virtue: 'كنز من تحت عرش الرحمن في الجنة',
  },
  {
    id: 'salat-ala-nabi',
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    virtue: 'من صلى عليَّ صلاة صلى الله عليه بها عشراً',
  },
  {
    id: 'hasbiyallah',
    arabic: 'حَسْبِيَ اللَّهُ وَنِعْمَ الْوَكِيلُ',
    virtue: 'أمان من كل خوف، ووقاية من كل سوء',
  },
  {
    id: 'yunus',
    arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    virtue: 'دعوة ذي النون ما دعا بها مكروب إلا فرج الله عنه',
  },
];

export interface TasbeehRecord {
  id: string;
  phrase: string;
  count: number;
  target: number;
  date: string;
}
