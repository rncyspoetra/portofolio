import nonFormalPhoto from '../assets/Pribadi/Foto Non Formal.webp';
import graduationPhoto from '../assets/Pribadi/Foto Wisuda.webp';

const WHATSAPP_PLACEHOLDER_NUMBER = '6289644095587';
const WHATSAPP_MESSAGE =
  'Halo, saya tertarik untuk menghubungi Anda terkait kesempatan kerja atau kolaborasi.';

export const profile = {
  shortName: 'Bagas Adi',
  fullName: 'Bagas Adi Rency Saputra',
  greeting: 'Halo, saya',
  headline: 'Informatics Graduate | Technology, AI Automation, Data & Administration',
  summary:
    'Lulusan Teknik Informatika dengan pengalaman dan ketertarikan dalam pengembangan perangkat lunak, pengolahan data, serta administrasi dan operasional. Adaptif, cepat mempelajari hal baru, dan terbiasa bekerja secara teliti serta kolaboratif dengan memanfaatkan teknologi untuk mendukung efektivitas pekerjaan.',
  photos: {
    hero: nonFormalPhoto,
    heroAlt: 'Foto personal Bagas Adi Rency Saputra',
    graduation: graduationPhoto,
    graduationAlt: 'Foto wisuda Bagas Adi Rency Saputra di Universitas Islam Lamongan',
  },
  // Tambahkan file CV PDF ke src/assets/ lalu import atau isi path-nya di sini
  cv: {
    url: null,
    fileName: 'CV_Bagas_Adi_Rency_Saputra.pdf',
    statusNote: 'File CV PDF belum tersedia di folder assets (siap dihubungkan).',
  },
  contact: {
    whatsappNumber: `+6289644095587`,
    whatsappDisplay: '+62 896-4409-5587',
    whatsappMessage: WHATSAPP_MESSAGE,
    whatsappUrl: `https://wa.me/${WHATSAPP_PLACEHOLDER_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    linkedinUrl: 'https://www.linkedin.com/in/bagasadirency/',
    linkedinDisplay: 'Bagas Adi Rency Saputra',
    email: 'bagasadilmg123@gmail.com',
    isPlaceholder: true,
  },
  about: {
    paragraphs: [
      'Saya merupakan lulusan S1 Teknik Informatika Universitas Islam Lamongan yang memiliki ketertarikan pada pengembangan perangkat lunak, Otomatisasi AI, pengolahan data, serta administrasi dan operasional.',

      'Saya memiliki pengalaman mengikuti Coding Camp Powered by DBS Foundation 2025 selama enam bulan pada jalur Front-End dan Back-End Development, serta pengalaman sebagai Freelance Teknisi Interactive Flat Panel (IFP) yang mencakup instalasi perangkat, pemeriksaan fungsi, konfigurasi, dan pengelolaan dokumen BAPP.',

      'Memiliki kemampuan bekerja secara teliti, terstruktur, adaptif, dan kolaboratif, serta berkomitmen untuk terus mengembangkan kompetensi dan memanfaatkan teknologi dalam mendukung efektivitas pekerjaan.'
    ],
    highlights: [
      {
        title: 'Software Development',
        description: 'Pengembangan antarmuka web, REST API, serta pengelolaan basis data terstruktur.',
      },
      {
        title: 'Data Management',
        description: 'Pengolahan data historis, analisis kinerja, Pivot Table, dan visualisasi informasi.',
      },
      {
        title: 'Administrative Documentation',
        description: 'Penyusunan dokumen proyek, berita acara pemeriksaan (BAPP), dan pelaporan.',
      },
      {
        title: 'Workflow Automation',
        description: 'Integrasi n8n, AI, Telegram, dan Google Sheets untuk efisiensi alur kerja.',
      },
    ],
  },
  education: {
    institution: 'Universitas Islam Lamongan',
    degree: 'S1 Teknik Informatika',
    period: '2022 – 2026',
    gpa: '3,89 / 4,00',
    description:
      'Selama menempuh pendidikan, mempelajari berbagai bidang teknologi informasi melalui mata kuliah yang relevan, seperti Analisis dan Pengembangan Sistem, Basis Data, Pemrograman Web, serta Data Mining.',
    relevantCourses: [
      'Analisis dan Pengembangan Sistem',
      'Basis Data',
      'Pemrograman Web',
      'Data Mining',
    ],
  },
};

export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
