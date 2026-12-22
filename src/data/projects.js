// Watercast assets
import watercastDashboard from '../assets/Website/Watercast/Halaman Dashboard.webp';
import watercastLogin from '../assets/Website/Watercast/Halaman Login.webp';
import watercastPrediction from '../assets/Website/Watercast/Halaman Prediksi.webp';

// Hematin assets
import hematinHome from '../assets/Website/Hematin/Home Page.webp';
import hematinAbout from '../assets/Website/Hematin/About Page.webp';
import hematinOverview from '../assets/Website/Hematin/Overview Page.webp';
import hematinQuestion from '../assets/Website/Hematin/Question Page.webp';
import hematinResult from '../assets/Website/Hematin/Result Page.webp';
import hematinFaq from '../assets/Website/Hematin/FAQ Page.webp';

// Excel Dashboard assets
import excelCover from '../assets/Excel/Sampul_Portofolio_Excel.webp';

const HEMATIN_MANUAL_BOOK_URL =
  'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/projects/hematin/Manual%20Book%20Hematin.pdf';
const EXCEL_WORKBOOK_URL =
  'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/projects/excel/Portofolio.xlsx';

// n8n Job Tracker assets
import n8nCover from '../assets/n8n/Job Tracker/Halaman Sampul.webp';
import n8nFilter from '../assets/n8n/Job Tracker/Mencari List Lowongan dengan Filter.webp';
import n8nAddJob from '../assets/n8n/Job Tracker/Menambahkan Lowongan.webp';
import n8nUpdateStatus from '../assets/n8n/Job Tracker/Memperbarui Status Lowongan.webp';
import n8nDailyReport from '../assets/n8n/Job Tracker/Laporan Harian.webp';
import n8nExcelView from '../assets/n8n/Job Tracker/Excel Job Tracker.webp';

export const projects = [
  {
    id: 'excel-dashboard',
    number: '01',
    name: 'Excel Dashboard – Analisis Kinerja Penjualan dan Profitabilitas',
    category: 'Data Analysis & Microsoft Excel',
    projectType: 'Data Management Portfolio',
    cover: excelCover,
    coverAlt: 'Sampul Portofolio Excel Dashboard Analisis Kinerja Penjualan dan Profitabilitas',
    shortDescription:
      'Dashboard analisis kinerja penjualan dan profitabilitas menggunakan Microsoft Excel dengan Pivot Table dan Pivot Chart.',
    overview:
      'Dashboard analisis kinerja penjualan dan profitabilitas yang dikembangkan menggunakan Microsoft Excel untuk menyajikan informasi bisnis melalui pengolahan data dan visualisasi interaktif.',
    problemObjective:
      'Menyederhanakan pembacaan data transaksi penjualan dan margin keuntungan menjadi laporan ringkas yang mudah dievaluasi.',
    features: [
      'Pengolahan data menggunakan Pivot Table.',
      'Visualisasi data menggunakan Pivot Chart.',
      'Analisis kinerja penjualan.',
      'Analisis profitabilitas.',
    ],
    techStack: ['Microsoft Excel', 'Pivot Table', 'Pivot Chart', 'Data Analysis'],
    results: [
      'Menyajikan informasi penjualan dan profitabilitas dalam bentuk dashboard yang membantu pengguna memahami performa data secara lebih terstruktur.',
    ],
    gallery: [
      {
        src: excelCover,
        caption: 'Sampul Portofolio Excel — Analisis Kinerja Penjualan dan Profitabilitas.',
        alt: 'Sampul Portofolio Excel Dashboard',
      },
    ],
    excelNotice:
      'File workbook asli (.xlsx) tersedia untuk diunduh agar struktur Pivot Table, rumus, dan visualisasi dapat diperiksa langsung di Microsoft Excel.',
    supportingDocuments: [
      {
        type: 'xlsx',
        title: 'Workbook Portofolio Excel',
        description: 'Unduh file workbook asli (.xlsx) tanpa perubahan isi maupun konversi format.',
        fileUrl: EXCEL_WORKBOOK_URL,
        downloadName: 'Portofolio.xlsx',
      },
    ],
  },
  {
    id: 'n8n-job-tracker',
    number: '02',
    name: 'AI-Powered Personal Job Tracker',
    category: 'Workflow Automation & AI Integration',
    projectType: 'Workflow Automation System',
    cover: n8nCover,
    coverAlt: 'Halaman Sampul AI-Powered Personal Job Tracker dengan n8n',
    shortDescription:
      'Sistem otomasi pengelolaan lowongan pekerjaan yang mengintegrasikan AI, n8n, Telegram, dan Google Sheets.',
    overview:
      'Sistem otomasi pengelolaan lowongan pekerjaan yang mengintegrasikan Artificial Intelligence, n8n, Telegram, dan Google Sheets untuk mengotomatisasi proses pencatatan, klasifikasi informasi lowongan, pengelolaan status lamaran, serta penyusunan laporan harian sehingga proses pemantauan pencarian kerja menjadi lebih terstruktur dan efisien.',
    problemObjective:
      'Mengurangi pencatatan manual saat melamar pekerjaan dengan menghadirkan asisten otomasi via Telegram yang langsung merapikan data lowongan ke Google Sheets.',
    features: [
      'Job Information Extraction: Mengekstrak informasi lowongan pekerjaan dari tautan yang dikirimkan pengguna.',
      'Job Classification: Mengklasifikasikan jenis pekerjaan seperti Internship, Full Time, Part Time, dan Contract.',
      'Structured Data Processing: Mengubah informasi hasil ekstraksi menjadi format JSON terstruktur agar dapat diproses dan disimpan secara konsisten.',
      'Natural Language Interaction: Memahami instruksi pengguna melalui Telegram untuk menambahkan lowongan, mencari daftar lowongan, memperbarui status lamaran, dan menampilkan informasi lowongan.',
      'Automated Reporting: Menghasilkan laporan harian untuk membantu memantau aktivitas pencarian kerja.',
      'Spreadsheet Integration: Mengintegrasikan data lowongan dengan Google Sheets sebagai media penyimpanan dan pengelolaan data.',
    ],
    techStack: ['n8n', 'Artificial Intelligence', 'Telegram Bot', 'Google Sheets', 'JSON'],
    workflowSteps: [
      {
        step: '01',
        actor: 'Telegram',
        description: 'User mengirimkan link lowongan atau perintah bahasa alami melalui Telegram.',
      },
      {
        step: '02',
        actor: 'n8n Webhook & Router',
        description: 'n8n menerima pesan masuk dan mengarahkan alur pemrosesan pesan.',
      },
      {
        step: '03',
        actor: 'AI Processing',
        description: 'AI melakukan ekstraksi, klasifikasi, normalisasi JSON, atau interpretasi instruksi.',
      },
      {
        step: '04',
        actor: 'Operation Execution',
        description: 'Sistem menjalankan operasi tambah data, filter pencarian, pembaruan status, atau laporan.',
      },
      {
        step: '05',
        actor: 'Google Sheets',
        description: 'Data lowongan dan status lamaran disimpan atau diperbarui di Google Sheets.',
      },
      {
        step: '06',
        actor: 'Telegram Response',
        description: 'Telegram mengirimkan konfirmasi hasil atau laporan harian kepada pengguna.',
      },
    ],
    results: [
      'Sistem membantu mengotomatisasi proses pengelolaan lowongan, mulai dari pengambilan informasi, pengolahan data, hingga pemantauan dan pelaporan lamaran pekerjaan.',
    ],
    gallery: [
      {
        src: n8nCover,
        caption: 'Halaman Sampul — Arsitektur AI-Powered Personal Job Tracker di n8n.',
        alt: 'Halaman Sampul n8n Job Tracker',
      },
      {
        src: n8nAddJob,
        caption: 'Menambahkan Lowongan — Ekstraksi informasi otomatis dari tautan yang dikirim.',
        alt: 'Workflow Menambahkan Lowongan di n8n',
      },
      {
        src: n8nUpdateStatus,
        caption: 'Memperbarui Status Lowongan — Pembaruan progres lamaran melalui instruksi Telegram.',
        alt: 'Workflow Memperbarui Status Lowongan di n8n',
      },
      {
        src: n8nFilter,
        caption: 'Mencari List Lowongan dengan Filter — Query data berdasarkan kategori atau status.',
        alt: 'Workflow Mencari List Lowongan dengan Filter',
      },
      {
        src: n8nDailyReport,
        caption: 'Laporan Harian — Rekapitulasi otomatis aktivitas lamaran pekerjaan.',
        alt: 'Workflow Laporan Harian n8n Job Tracker',
      },
      {
        src: n8nExcelView,
        caption: 'Google Sheets / Spreadsheet — Penyimpanan terstruktur seluruh data lowongan.',
        alt: 'Tampilan Spreadsheet Job Tracker',
      },
    ],
  },
  {
    id: 'watercast',
    number: '03',
    name: 'Watercast',
    category: 'Web Development',
    projectType: 'Final Project / Skripsi',
    cover: watercastDashboard,
    coverAlt: 'Tampilan Halaman Dashboard aplikasi Watercast',
    shortDescription:
      'Aplikasi web pengelolaan data penjualan air minum galon dengan prediksi penjualan menggunakan metode Single Exponential Smoothing.',
    overview:
      'Watercast merupakan aplikasi berbasis web untuk membantu pengelolaan data penjualan air minum galon. Aplikasi ini menggunakan metode Single Exponential Smoothing untuk memprediksi penjualan periode berikutnya berdasarkan data historis, sehingga membantu mendukung perencanaan stok dan pengambilan keputusan.',
    problemObjective:
      'Membantu usaha depot air minum galon mencatat transaksi secara terpusat serta memproyeksikan kebutuhan stok periode berikutnya berdasarkan pola data historis penjualan.',
    features: [
      'Pencatatan dan pemantauan data penjualan galon.',
      'Prediksi penjualan menggunakan metode Single Exponential Smoothing.',
      'Dashboard laporan penjualan dan visualisasi data.',
      'Manajemen pengguna dengan hak akses Admin dan Karyawan.',
    ],
    techStack: ['React.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'REST API'],
    results: [
      'Antarmuka web berhasil diintegrasikan dengan backend dan database untuk mendukung pengelolaan data penjualan.',
      'REST API berhasil dikembangkan dengan 20+ endpoint untuk mendukung komunikasi dan pengolahan data aplikasi.',
      'Mengimplementasikan Role-Based Access Control (RBAC) untuk membatasi akses fitur berdasarkan peran Admin dan Karyawan.',
    ],
    gallery: [
      {
        src: watercastDashboard,
        caption: 'Halaman Dashboard — Ringkasan data penjualan dan visualisasi grafik.',
        alt: 'Screenshot Halaman Dashboard Watercast',
      },
      {
        src: watercastLogin,
        caption: 'Halaman Login — Autentikasi pengguna berdasarkan peran Admin dan Karyawan.',
        alt: 'Screenshot Halaman Login Watercast',
      },
      {
        src: watercastPrediction,
        caption: 'Halaman Prediksi — Perhitungan peramalan penjualan Single Exponential Smoothing.',
        alt: 'Screenshot Halaman Prediksi Watercast',
      },
    ],
  },
  {
    id: 'hematin-app',
    number: '04',
    name: 'Hematin App',
    category: 'Full-stack Development & Machine Learning',
    projectType: 'Capstone Project Coding Camp',
    cover: hematinResult,
    coverAlt: 'Tampilan Result Page aplikasi Hematin App',
    shortDescription:
      'Aplikasi web pengelolaan keuangan pribadi dengan prediksi pengeluaran bulan berikutnya dan rekomendasi penghematan berbasis Machine Learning.',
    overview:
      'Hematin App merupakan aplikasi berbasis web yang membantu pengguna mengelola keuangan pribadi dengan memberikan prediksi pengeluaran bulan berikutnya dan rekomendasi penghematan berdasarkan kondisi finansial pengguna. Sistem memanfaatkan Machine Learning untuk analisis data keuangan serta REST API untuk integrasi antara frontend dan backend.',
    problemObjective:
      'Membantu pengguna memahami pola pengeluaran bulanan dan memperoleh estimasi anggaran serta saran penghematan yang relevan dengan profil finansial mereka.',
    features: [
      'Prediksi pengeluaran bulan berikutnya.',
      'Rekomendasi saran berhemat berdasarkan profil keuangan pengguna.',
      'Dashboard insight keuangan dengan visualisasi chart interaktif.',
    ],
    techStack: ['React.js', 'REST API', 'Machine Learning', 'Tailwind CSS'],
    results: [
      'Antarmuka web berhasil terintegrasi dengan REST API.',
      'Dashboard visualisasi data keuangan berhasil diimplementasikan untuk menyajikan informasi pengeluaran pengguna.',
      'Alur komunikasi antara Front-End, Back-End, dan Machine Learning berjalan sesuai kebutuhan berdasarkan hasil pengujian integrasi.',
    ],
    gallery: [
      {
        src: hematinHome,
        caption: 'Home Page',
        alt: 'Screenshot Home Page Hematin App',
      },
      {
        src: hematinAbout,
        caption: 'About Page',
        alt: 'Screenshot About Page Hematin App',
      },
      {
        src: hematinOverview,
        caption: 'Overview Page',
        alt: 'Screenshot Overview Page Hematin App',
      },
      {
        src: hematinQuestion,
        caption: 'Question Page',
        alt: 'Screenshot Question Page Hematin App',
      },
      {
        src: hematinResult,
        caption: 'Result Page',
        alt: 'Screenshot Result Page Hematin App',
      },
      {
        src: hematinFaq,
        caption: 'FAQ Page',
        alt: 'Screenshot FAQ Page Hematin App',
      },
    ],
    supportingDocuments: [
      {
        type: 'pdf',
        title: 'Manual Book Hematin App',
        description: 'Panduan penggunaan aplikasi Hematin App dalam format PDF.',
        fileUrl: HEMATIN_MANUAL_BOOK_URL,
        downloadName: 'Manual Book Hematin.pdf',
      },
    ],
  },

];
