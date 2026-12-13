export type TravelCategory = 'alam' | 'keluarga' | 'menginap' | 'kuliner';

export interface HeroSlide {
  id: string;
  number: string;
  category: TravelCategory;
  image: string;
  titleTop: string;
  titleBottom: string;
  columns: {
    title: string;
    description: string;
  }[];
}

export interface DestinationCard {
  id: string;
  rank: string;
  name: string;
  region: string;
  category: TravelCategory;
  categoryLabel: string;
  image: string;
  highlightMeta: string;
  bestTimeOrPrice: string;
  facilities: string;
  description: string;
}

export const navCategories: { id: TravelCategory; label: string }[] = [
  { id: 'alam', label: 'wisata alam' },
  { id: 'keluarga', label: 'keluarga' },
  { id: 'menginap', label: 'hotel & villa' },
  { id: 'kuliner', label: 'resto & kafe' },
];

export const filterTabs: { id: 'semua' | TravelCategory; label: string }[] = [
  { id: 'semua', label: 'Pilihan Utama' },
  { id: 'keluarga', label: 'Wisata Keluarga' },
  { id: 'menginap', label: 'Hotel & Villa' },
  { id: 'kuliner', label: 'Resto & Kuliner' },
  { id: 'alam', label: 'Wisata Alam' },
];

export const heroSlides: HeroSlide[] = [
  {
    id: 'alam-gunung',
    number: '03',
    category: 'alam',
    image: '/images/hero-papandayan.jpg',
    titleTop: 'VISIT',
    titleBottom: 'JAWA BARAT',
    columns: [
      {
        title: 'Gunung Papandayan',
        description:
          'Kawah belerang aktif, hutan mati eksotis, dan padang edelweiss Tegal Alun di Kabupaten Garut.',
      },
      {
        title: 'Kawah Putih Ciwidey',
        description:
          'Danau kawah vulkanik di Bandung Selatan dengan air putih kehijauan yang ikonik di ketinggian 2.434 mdpl.',
      },
      {
        title: 'Pantai Pangandaran',
        description:
          'Pesona pesisir selatan yang memadukan tebing karang megah, ombak Samudra Hindia, dan Cagar Alam Pananjung.',
      },
    ],
  },
  {
    id: 'keluarga-ciater',
    number: '04',
    category: 'keluarga',
    image: '/images/hero-dcastello-uhd.jpg',
    titleTop: 'VISIT',
    titleBottom: 'JAWA BARAT',
    columns: [
      {
        title: "Florawisata D'Castello",
        description:
          'Kastil megah bergaya negeri dongeng dengan taman bunga warna-warni dan wahana keluarga di Ciater, Subang.',
      },
      {
        title: 'Dusun Bambu Lembang',
        description:
          'Taman rekreasi keluarga di kaki Gunung Burangrang dengan danau, perahu sampan, dan arena bermain anak.',
      },
      {
        title: 'Taman Safari Bogor',
        description:
          'Wisata edukasi satwa kelas dunia di Cisarua Puncak dengan pengalaman safari malam hingga pertunjukan tematik.',
      },
    ],
  },
  {
    id: 'alam-pesisir',
    number: '05',
    category: 'alam',
    image: '/images/hero-pangandaran.jpg',
    titleTop: 'VISIT',
    titleBottom: 'JAWA BARAT',
    columns: [
      {
        title: 'Green Canyon Cukang Taneuh',
        description:
          'Ngarai sungai berwarna zamrud di Pangandaran yang diapit tebing batu kapur berlumut serta gua stalaktit.',
      },
      {
        title: 'Terasering Panyaweuyan',
        description:
          'Gugusan bukit hijau berundak di lereng Gunung Ciremai, Majalengka, dengan panorama fajar Tanah Pasundan.',
      },
      {
        title: 'Curug Cikaso Sukabumi',
        description:
          'Tiga aliran air terjun megah yang jatuh bersamaan ke kolam biru jernih di kawasan Geopark Ciletuh.',
      },
    ],
  },
  {
    id: 'menginap-resort',
    number: '06',
    category: 'menginap',
    image: '/images/card-padma-real.jpg',
    titleTop: 'VISIT',
    titleBottom: 'JAWA BARAT',
    columns: [
      {
        title: 'Padma Hotel Bandung',
        description:
          'Resor mewah di tebing hijau Ciumbuleuit dengan infinity pool air hangat menghadap lembah hutan Bandung.',
      },
      {
        title: 'Villa Air Natural Resort',
        description:
          'Villa kayu bernuansa Jepang di Lembang yang tenang, lengkap dengan kolam koi dan udara sejuk pegunungan.',
      },
      {
        title: 'Glamping Lakeside Rancabali',
        description:
          'Penginapan tenda mewah tepat di tepi Situ Patenggang dengan pemandangan perkebunan teh berkabut.',
      },
    ],
  },
  {
    id: 'kuliner-pasundan',
    number: '07',
    category: 'kuliner',
    image: '/images/pinisi-resto-uhd.jpg',
    titleTop: 'VISIT',
    titleBottom: 'JAWA BARAT',
    columns: [
      {
        title: 'Pinisi Resto Rancabali',
        description:
          'Restoran berbentuk kapal pinisi raksasa di atas tebing Situ Patenggang dengan sajian hangat khas Priangan.',
      },
      {
        title: 'Kampung Daun Gallery',
        description:
          'Saung bambu romantis beratap ijuk di lembah berbatu Lembang dengan gemericik sungai dan lentera malam.',
      },
      {
        title: 'Bumi Aki Heritage',
        description:
          'Kuliner Sunda autentik dari Puncak hingga Bandung dengan nasi liwet, gurame cobek, dan arsitektur modern.',
      },
    ],
  },
];

export const allDestinations: DestinationCard[] = [
  // WISATA KELUARGA
  {
    id: 'dcastello',
    rank: '1st place',
    name: "Florawisata D'Castello",
    region: 'Ciater, Kab. Subang',
    category: 'keluarga',
    categoryLabel: 'Wisata Keluarga',
    image: '/images/card-dcastello-pin.png',
    highlightMeta: 'Kastil Dongeng · Taman Bunga & Wahana',
    bestTimeOrPrice: '08.00 – 17.00 WIB · Tiket mulai Rp30.000',
    facilities: 'Jembatan tangan raksasa, komidi putar, food court, spot foto kastil',
    description:
      'Destinasi liburan keluarga paling populer di Subang. Menggabungkan arsitektur kastil bergaya Rusia-Belanda dengan hamparan bunga tropis di kaki Gunung Tangkuban Parahu.',
  },
  {
    id: 'dusun-bambu',
    rank: '2nd place',
    name: 'Dusun Bambu Lembang',
    region: 'Cisarua, Bandung Barat',
    category: 'keluarga',
    categoryLabel: 'Wisata Keluarga',
    image: '/images/card-dusun-bambu.jpg',
    highlightMeta: 'Ekowisata Keluarga · Danau & Taman Bermain',
    bestTimeOrPrice: '09.00 – 20.00 WIB · Tiket mulai Rp25.000',
    facilities: 'Perahu sampan, playground anak, Path of Water, restoran tepi danau',
    description:
      'Kawasan rekreasi keluarga bernuansa alam Sunda yang ramah anak dan lansia. Pengunjung bisa naik sampan di danau buatan hingga bersantap di saung bambu tepi air.',
  },
  {
    id: 'taman-safari',
    rank: '3rd place',
    name: 'Taman Safari Indonesia',
    region: 'Cisarua, Kab. Bogor',
    category: 'keluarga',
    categoryLabel: 'Wisata Keluarga',
    image: '/images/card-taman-safari-pin.jpg',
    highlightMeta: 'Konservasi Satwa · Safari Siang & Malam',
    bestTimeOrPrice: '08.30 – 17.00 WIB · Tiket mulai Rp230.000',
    facilities: 'Safari journey, Istana Panda, wahana bermain, pertunjukan edukasi',
    description:
      'Taman konservasi satwa ikonik di kawasan Puncak Bogor. Keluarga dapat berinteraksi langsung dari dalam kendaraan melihat ratusan satwa dari berbagai benua.',
  },
  {
    id: 'great-asia-africa',
    rank: '4th place',
    name: 'The Great Asia Africa',
    region: 'Lembang, Bandung Barat',
    category: 'keluarga',
    categoryLabel: 'Wisata Keluarga',
    image: '/images/card-great-asia-africa-pin.jpg',
    highlightMeta: 'Taman Tematik · Arsitektur 7 Negara',
    bestTimeOrPrice: '09.00 – 18.00 WIB · Tiket mulai Rp50.000',
    facilities: 'Gondola lembah, penyewaan kostum tradisional, kuliner mancanegara',
    description:
      'Taman wisata edukasi dan foto keluarga yang menghadirkan replika desa tradisional dari Jepang, Korea, India, Timur Tengah, hingga Afrika dalam satu lembah hijau.',
  },

  // HOTEL & VILLA
  {
    id: 'padma-bandung',
    rank: '1st place',
    name: 'Padma Hotel Bandung',
    region: 'Ciumbuleuit, Kota Bandung',
    category: 'menginap',
    categoryLabel: 'Hotel & Resort',
    image: '/images/card-padma-real.jpg',
    highlightMeta: 'Resor Bintang 5 · Infinity Pool Lembah',
    bestTimeOrPrice: 'Check-in 15.00 WIB · Mulai Rp2.800.000/malam',
    facilities: 'Heated infinity pool, Adventure Park anak, afternoon tea gratis, spa',
    description:
      'Salah satu resor terbaik di Jawa Barat yang berdiri di tepi jurang hutan Ciumbuleuit. Menawarkan ketenangan alam lengkap dengan fasilitas ramah keluarga dan pemandangan lembah.',
  },
  {
    id: 'villa-air',
    rank: '2nd place',
    name: 'Villa Air Natural Resort',
    region: 'Lembang, Bandung Barat',
    category: 'menginap',
    categoryLabel: 'Villa & Resort',
    image: '/images/card-villa-air-real.jpg',
    highlightMeta: 'Villa Kayu · Arsitektur Jepang-Sunda',
    bestTimeOrPrice: 'Check-in 14.00 WIB · Mulai Rp1.900.000/malam',
    facilities: 'Villa 3 kamar tidur, kolam renang, kebun stroberi, spa tradisional',
    description:
      'Kompleks villa privat yang dikelilingi aliran air jernih dan taman pinus. Sangat ideal untuk staycation keluarga besar yang mencari suasana hening khas Lembang.',
  },
  {
    id: 'glamping-rancabali',
    rank: '3rd place',
    name: 'Glamping Lakeside Rancabali',
    region: 'Ciwidey, Kab. Bandung',
    category: 'menginap',
    categoryLabel: 'Glamping & Villa',
    image: '/images/card-glamping-real.jpg',
    highlightMeta: 'Tenda Mewah · Tepi Situ Patenggang',
    bestTimeOrPrice: 'Check-in 14.00 WIB · Mulai Rp1.600.000/malam',
    facilities: 'Tenda lakeside, perahu danau, jembatan gantung, akses Pinisi Resto',
    description:
      'Sensasi berkemah mewah di tepi danau berkabut Ciwidey. Bangun pagi langsung disambut udara dingin pegunungan dan hamparan kebun teh Rancabali.',
  },
  {
    id: 'amanuba-bogor',
    rank: '4th place',
    name: 'Amanuba Hotel & Resort',
    region: 'Rancamaya, Kab. Bogor',
    category: 'menginap',
    categoryLabel: 'Hotel & Resort',
    image: '/images/card-amanuba-real.jpg',
    highlightMeta: 'Resor Tropis · Panorama Gunung Salak',
    bestTimeOrPrice: 'Check-in 14.00 WIB · Mulai Rp1.100.000/malam',
    facilities: 'Kamar akses kolam renang, taman luas, restoran terbuka, area bermain',
    description:
      'Resor bernuansa tropis modern di selatan Bogor dengan latar Gunung Salak yang megah, cocok untuk liburan akhir pekan singkat tanpa macet menuju Puncak.',
  },

  // RESTO & KULINER
  {
    id: 'kampung-daun',
    rank: '1st place',
    name: 'Kampung Daun Culture Gallery',
    region: 'Parongpong, Bandung Barat',
    category: 'kuliner',
    categoryLabel: 'Resto & Kuliner',
    image: '/images/card-kampung-daun-real.jpg',
    highlightMeta: 'Saung Lembah · Kuliner Sunda & Nusantara',
    bestTimeOrPrice: '10.00 – 21.00 WIB · Kisaran Rp75.000 – Rp180.000/orang',
    facilities: 'Saung privat lesehan, air terjun alami, live akustik, area parkir luas',
    description:
      'Restoran legendaris di lembah berbatu Lembang. Bersantap di dalam saung bambu privat beratap ijuk sambil ditemani gemericik sungai dan lentera temaram saat malam.',
  },
  {
    id: 'pinisi-resto',
    rank: '2nd place',
    name: 'Pinisi Resto Rancabali',
    region: 'Ciwidey, Kab. Bandung',
    category: 'kuliner',
    categoryLabel: 'Resto & Kafe',
    image: '/images/pinisi-resto-uhd.jpg',
    highlightMeta: 'Ikon Kapal Kayu · View 360° Danau',
    bestTimeOrPrice: '08.00 – 19.00 WIB · Kisaran Rp60.000 – Rp150.000/orang',
    facilities: 'Dek kapal outdoor, menu Sunda & western, kopi hangat Ciwidey',
    description:
      'Restoran unik berbentuk kapal layar pinisi raksasa yang bertengger di tepi tebing Situ Patenggang, menawarkan pemandangan danau dan kebun teh dari anjungan kapal.',
  },
  {
    id: 'bumi-aki',
    rank: '3rd place',
    name: 'Bumi Aki Heritage',
    region: 'Ciloto, Puncak & Kota Bandung',
    category: 'kuliner',
    categoryLabel: 'Resto Keluarga',
    image: '/images/card-bumi-aki-real.jpg',
    highlightMeta: 'Sunda Modern · Sate Maranggi & Nasi Liwet',
    bestTimeOrPrice: '08.00 – 22.00 WIB · Kisaran Rp80.000 – Rp160.000/orang',
    facilities: 'Ruang makan VIP, playground anak, musala nyaman, pemandangan gunung',
    description:
      'Restoran keluarga favorit lintas generasi dengan sajian autentik Jawa Barat seperti Sate Maranggi, Nasi Liwet Kastrol, dan Sop Buntut dalam balutan interior hangat.',
  },
  {
    id: 'congo-dago',
    rank: '4th place',
    name: 'Congo Gallery & Cafe',
    region: 'Dago Pakar, Kota Bandung',
    category: 'kuliner',
    categoryLabel: 'Kafe & Galeri',
    image: '/images/card-congo-real.jpg',
    highlightMeta: 'Hutan Kota · Galeri Kayu & Kafe',
    bestTimeOrPrice: '09.00 – 22.00 WIB · Kisaran Rp65.000 – Rp150.000/orang',
    facilities: 'Teras hutan pinus, galeri seni kayu, menu panggang & kopi artisan',
    description:
      'Perpaduan galeri seni kayu dan kafe di perbukitan Dago Atas. Suasana rindang pepohonan dan pencahayaan hangat menjadikannya tempat bersantai favorit saat senja.',
  },

  // WISATA ALAM
  {
    id: 'kawah-putih',
    rank: '1st place',
    name: 'Kawah Putih, Ciwidey',
    region: 'Kabupaten Bandung',
    category: 'alam',
    categoryLabel: 'Wisata Alam',
    image: '/images/card-kawah-putih.jpg',
    highlightMeta: '2.434 mdpl · Danau Kawah Vulkanik',
    bestTimeOrPrice: '06.30 – 17.00 WIB · Tiket mulai Rp30.000',
    facilities: 'Shuttle ontang-anting, dermaga kayu, skywalk cantigi',
    description:
      'Danau kawah vulkanik paling ikonik di Jawa Barat. Airnya berwarna putih kehijauan yang kontras dengan pepohonan cantigi kering dan kabut dingin khas Pegunungan Patuha.',
  },
  {
    id: 'green-canyon',
    rank: '2nd place',
    name: 'Green Canyon, Pangandaran',
    region: 'Kabupaten Pangandaran',
    category: 'alam',
    categoryLabel: 'Wisata Alam',
    image: '/images/card-green-canyon-real.jpg',
    highlightMeta: 'Ngarai Sungai · Cukang Taneuh',
    bestTimeOrPrice: '08.00 – 16.00 WIB · Sewa perahu mulai Rp200.000',
    facilities: 'Perahu wisata, body rafting, pelampung keselamatan, pemandu lokal',
    description:
      'Susur sungai menggunakan perahu kayu menembus tebing batu kapur tinggi yang diselimuti lumut hijau dan tirai air terjun mini di muara Sungai Cijulang.',
  },
  {
    id: 'panyaweuyan',
    rank: '3rd place',
    name: 'Terasering Panyaweuyan',
    region: 'Kabupaten Majalengka',
    category: 'alam',
    categoryLabel: 'Wisata Alam',
    image: '/images/card-panyaweuyan.jpg',
    highlightMeta: '1.200 mdpl · Perbukitan Terasering',
    bestTimeOrPrice: '05.30 – 17.00 WIB · Tiket mulai Rp15.000',
    facilities: 'Gardu pandang sunrise, warung kopi lokal, jalur trekking ringan',
    description:
      'Lanskap terasering pertanian di lereng Gunung Ciremai yang membentuk garis kontur hijau menawan, terutama saat kabut pagi perlahan terangkat oleh sinar matahari.',
  },
  {
    id: 'curug-cikaso',
    rank: '4th place',
    name: 'Curug Cikaso, Sukabumi',
    region: 'Kabupaten Sukabumi',
    category: 'alam',
    categoryLabel: 'Wisata Alam',
    image: '/images/card-curug-cikaso-real.jpg',
    highlightMeta: 'Tinggi 80m · Geopark Ciletuh',
    bestTimeOrPrice: '08.00 – 16.30 WIB · Tiket mulai Rp15.000',
    facilities: 'Perahu penyebrangan sungai, gazebo istirahat, pemandu foto',
    description:
      'Tiga air terjun sejajar—Curug Asepan, Curug Meong, dan Curug Aki—yang bermuara ke kolam alami berwarna hijau kebiruan di selatan Sukabumi.',
  },
];

export const featuredMixIds = ['dcastello', 'padma-bandung', 'kampung-daun', 'kawah-putih'];
