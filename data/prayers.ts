export interface Prayer {
  id: number;
  name: string;
  arabic: string;
  translation: string;
}

export const prayers: Prayer[] = [
  {
    id: 1,
    name: "Doa Sebelum Makan",
    arabic: "اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    translation: "Ya Allah, berkahilah kami dalam rezeki yang Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka."
  },
  {
    id: 2,
    name: "Doa Sesudah Makan", 
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِيْنَ",
    translation: "Segala puji bagi Allah yang telah memberi makan dan minum kepada kami serta menjadikan kami termasuk orang-orang muslim."
  },
  {
    id: 3,
    name: "Doa Sebelum Tidur",
    arabic: "اَللّٰهُمَّ بِاسْمِكَ اَمُوْتُ وَاَحْيَا",
    translation: "Ya Allah, dengan nama-Mu aku mati dan aku hidup."
  },
  {
    id: 4,
    name: "Doa Bangun Tidur",
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَحْيَانَا بَعْدَ مَا اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ",
    translation: "Segala puji bagi Allah yang telah menghidupkan kami sesudah kami mati (tidur) dan kepada-Nya kami akan dibangkitkan."
  },
  {
    id: 5,
    name: "Doa Masuk Kamar Mandi",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَآئِثِ",
    translation: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan."
  },
  {
    id: 6,
    name: "Doa Keluar Kamar Mandi",
    arabic: "غُفْرَانَكَ الْحَمْدُ لِلّٰهِ الَّذِيْ اَذْهَبَ عَنِّي الْاَذٰى وَعَافَانِيْ",
    translation: "Aku mohon ampunan-Mu. Segala puji bagi Allah yang telah membuang gangguan dariku dan telah memberiku kesehatan."
  },
  {
    id: 7,
    name: "Doa Keluar Rumah",
    arabic: "بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ وَلَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ",
    translation: "Dengan nama Allah, aku bertawakal kepada Allah, dan tidak ada daya upaya kecuali dengan pertolongan Allah."
  },
  {
    id: 8,
    name: "Doa Masuk Rumah",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَسْاَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللّٰهِ وَلَجْنَا وَبِسْمِ اللّٰهِ خَرَجْنَا وَعَلَى اللّٰهِ رَبِّنَا تَوَكَّلْنَا",
    translation: "Ya Allah, sesungguhnya aku mohon kepada-Mu kebaikan tempat masuk dan kebaikan tempat keluar dengan nama Allah kami masuk, dan dengan nama Allah kami keluar dan kepada Allah Tuhan kami, kami bertawakal."
  },
  {
    id: 9,
    name: "Doa Naik Kendaraan",
    arabic: "سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهٗ مُقْرِنِيْنَ وَاِنَّآ اِلٰى رَبِّنَا لَمُنْقَلِبُوْنَ",
    translation: "Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami."
  },
  {
    id: 10,
    name: "Doa Belajar",
    arabic: "رَبِّ اشْرَحْ لِيْ صَدْرِيْ وَيَسِّرْ لِيْ اَمْرِيْ وَاحْلُلْ عُقْدَةً مِّنْ لِّسَانِيْ يَفْقَهُوْا قَوْلِيْ",
    translation: "Ya Tuhanku, lapangkanlah untukku dadaku, dan mudahkanlah untukku urusanku, dan lepaskanlah kekakuan dari lidahku supaya mereka mengerti perkataanku."
  },
  {
    id: 11,
    name: "Doa Setelah Belajar",
    arabic: "اَللّٰهُمَّ اِنِّيْ اَسْتَوْدِعُكَ مَا قَرَأْتُ وَمَا حَفِظْتُ وَمَا تَعَلَّمْتُ فَرُدَّهٗ اِلَيَّ عِنْدَ حَاجَتِيْ اِلَيْهِ اِنَّكَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
    translation: "Ya Allah, sesungguhnya aku menitipkan kepada Engkau ilmu yang telah aku baca, aku hafal, dan aku pelajari. Maka kembalikanlah kepadaku disaat aku membutuhkannya. Sesungguhnya Engkau Maha Kuasa atas segala sesuatu."
  },
  {
    id: 12,
    name: "Doa Ketika Hujan",
    arabic: "اَللّٰهُمَّ صَيِّبًا نَافِعًا",
    translation: "Ya Allah, jadikanlah hujan yang bermanfaat."
  },
  {
    id: 13,
    name: "Doa Setelah Hujan",
    arabic: "مُطِرْنَا بِفَضْلِ اللّٰهِ وَرَحْمَتِهٖ",
    translation: "Kami diberi hujan berkat karunia Allah dan rahmat-Nya."
  },
  {
    id: 14,
    name: "Doa Mohon Ampun",
    arabic: "اَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ الَّذِيْ لَآ اِلٰهَ اِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ وَاَتُوْبُ اِلَيْهِ",
    translation: "Aku mohon ampun kepada Allah Yang Maha Agung, yang tidak ada Tuhan selain Dia, Yang Maha Hidup, Yang Berdiri Sendiri, dan aku bertaubat kepada-Nya."
  }
];