# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Personal Portfolio — Bagas Adi Rency Saputra

**Product Type:** Personal Portfolio Website  
**Platform:** Responsive Web Application  
**Language:** Bahasa Indonesia  
**Frontend:** React + Tailwind CSS  
**UI Library:** Antislop UI  
**Design Direction:** Minimalist Professional / Editorial  
**Version:** 1.0

---

# 1. Project Overview

## 1.1 Deskripsi Produk

Membangun website portofolio pribadi untuk menampilkan identitas profesional, latar belakang pendidikan, kemampuan teknis dan nonteknis, pengalaman kerja, sertifikasi, serta proyek yang pernah dikerjakan.

Website ditujukan untuk memperkenalkan kompetensi dan pengalaman kepada recruiter, HRD, perusahaan, maupun calon rekan kolaborasi.

Portofolio tidak berfokus pada satu bidang pekerjaan saja, melainkan menampilkan kombinasi kompetensi dalam:

- Software Development.
- Data Management.
- Administration.
- Operational Support.
- Workflow Automation.
- Technology Integration.

## 1.2 Tujuan Website

1. Menampilkan profil profesional secara terstruktur dan menarik.
2. Memperlihatkan kemampuan teknis dan nonteknis.
3. Mendokumentasikan pengalaman kerja dan proyek.
4. Menyediakan akses terhadap sertifikat dan dokumentasi proyek.
5. Mempermudah recruiter mengunduh CV dan menghubungi pemilik portofolio.
6. Menjadi representasi profesional yang dapat digunakan untuk berbagai kebutuhan lamaran pekerjaan.

## 1.3 Target Pengguna

- Recruiter dan HRD.
- Hiring Manager.
- Perusahaan teknologi.
- Perusahaan non-teknologi.
- Calon rekan kerja atau kolaborator.

---

# 2. Design Direction

## 2.1 Konsep Visual

Menggunakan konsep **Minimalist Professional dengan pendekatan Editorial Design**.

Karakter desain:

- Clean dan minimalis.
- Elegan dan profesional.
- Tidak terlalu banyak dekorasi.
- Mengutamakan keterbacaan informasi.
- Memiliki whitespace yang cukup.
- Menggunakan animasi yang halus dan natural.
- Tidak terlihat seperti template portofolio developer generik.

## 2.2 Color Palette

Gunakan warna berikut secara konsisten.

| Elemen | Warna | Hex |
|---|---|---|
| Primary Background | Cream | #FAF8F3 |
| Secondary Background | Sand | #F0EDE5 |
| Primary Text | Charcoal | #242424 |
| Secondary Text | Gray | #77736C |
| Accent | Muted Gold | #A68A64 |
| Card Background | Off White | #FFFFFF |
| Border | Soft Beige | #DED8CC |

Ketentuan:

- Background utama menggunakan Cream.
- Section tertentu dapat menggunakan Sand untuk menciptakan pemisahan visual.
- Judul menggunakan Charcoal.
- Accent digunakan secara terbatas.
- Hindari penggunaan warna yang terlalu mencolok.
- Pastikan kontras teks tetap memenuhi standar aksesibilitas.

## 2.3 Typography

Gunakan kombinasi:

- **Plus Jakarta Sans:** Heading, body text, navigasi, dan elemen UI.
- **Playfair Display:** Aksen editorial pada heading tertentu.

Jangan menggunakan terlalu banyak variasi font weight.

## 2.4 Visual Components

- Rounded corners moderat.
- Border tipis dengan warna beige.
- Shadow lembut.
- Button dengan transisi halus.
- Card menggunakan background putih atau cream yang sedikit berbeda.
- Icon menggunakan Lucide React.

---

# 3. Technology Stack

Gunakan project React dan Tailwind CSS yang sudah tersedia.

| Teknologi | Fungsi |
|---|---|
| React | Frontend framework |
| Tailwind CSS | Styling |
| Antislop UI | Komponen UI |
| Motion for React | Animasi dan interaksi |
| Lucide React | Icon |
| React PDF / PDF.js | Rendering dan preview PDF |
| Vite | Development dan build |

Catatan implementasi:

1. Jangan menginisialisasi project React baru.
2. Jangan mengganti konfigurasi project yang sudah berjalan tanpa kebutuhan.
3. Periksa terlebih dahulu dependensi yang sudah terinstal.
4. Gunakan komponen Antislop UI jika relevan.
5. Hindari membuat komponen UI yang duplikatif.
6. Pastikan semua fitur berjalan tanpa backend.

Website menggunakan pendekatan static frontend. Tidak diperlukan database atau API untuk versi pertama.

---

# 4. Website Structure

Website menggunakan konsep **Single Page Portfolio**.

Urutan section:

1. Hero / Home
2. About Me
3. Education
4. Skills
5. Experience
6. Certificates
7. Projects
8. Contact Me
9. Footer

Navigasi menggunakan anchor scrolling menuju masing-masing section.

---

# 5. Functional Requirements

## 5.1 Navbar

Navbar harus selalu tersedia ketika pengguna melakukan scrolling.

### Tampilan

- Logo atau nama singkat: Bagas Adi.
- Menu navigasi:
  - Home
  - About
  - Education
  - Skills
  - Experience
  - Certificates
  - Projects
  - Contact

### Interaksi

1. Navbar menggunakan sticky positioning.
2. Pada posisi paling atas, navbar menyatu dengan background.
3. Ketika pengguna melakukan scrolling, navbar berubah menjadi background solid.
4. Tambahkan shadow tipis ketika navbar berada dalam kondisi sticky.
5. Gunakan smooth scrolling ketika menu diklik.
6. Menu aktif mengikuti section yang sedang terlihat menggunakan Intersection Observer.
7. Pada mobile, navigasi berubah menjadi hamburger menu.
8. Menu mobile dapat dibuka dan ditutup dengan animasi.
9. Navigasi harus dapat digunakan menggunakan keyboard.

## 5.2 Hero Section

### Layout

Menggunakan layout dua kolom:

**Kolom kiri:**
- Greeting.
- Nama lengkap.
- Professional headline.
- Ringkasan profil.
- CTA buttons.

**Kolom kanan:**
- Foto personal.

### Konten

Nama:

**Bagas Adi Rency Saputra**

Headline:

**Informatics Graduate | Technology, Data & Administration**

Ringkasan profil:

"Lulusan Teknik Informatika dengan pengalaman dan ketertarikan dalam pengembangan perangkat lunak, pengolahan data, serta administrasi dan operasional. Adaptif, cepat mempelajari hal baru, dan terbiasa bekerja secara teliti serta kolaboratif dengan memanfaatkan teknologi untuk mendukung efektivitas pekerjaan."

### Foto

Gunakan:

`src/assets/Pribadi/Non Formal.png`

Ketentuan:
- Foto berada di sebelah kanan.
- Gunakan object-fit yang sesuai.
- Jangan mengubah proporsi foto.
- Berikan tampilan yang clean dan profesional.

### CTA

**1. Download CV**

- Mengunduh file CV PDF.
- Gunakan file dari folder assets.
- Jika file belum tersedia, siapkan konfigurasi path agar mudah ditambahkan kemudian.

**2. Hubungi Saya**

- Mengarah ke WhatsApp.
- Gunakan format URL WhatsApp dengan pesan awal:
  "Halo, saya tertarik untuk menghubungi Anda terkait kesempatan kerja atau kolaborasi."

Nomor WhatsApp menggunakan placeholder yang harus diganti.

### Animasi

- Greeting muncul dengan fade-in.
- Nama muncul dengan slide-up.
- Deskripsi muncul secara bertahap.
- CTA memiliki sedikit delay.
- Foto muncul dengan fade dan scale yang halus.

## 5.3 About Me

### Tujuan

Menjelaskan latar belakang profesional, kompetensi, pengalaman, dan minat karier.

### Konten

Gunakan narasi berikut:

"Saya merupakan lulusan S1 Teknik Informatika Universitas Islam Lamongan yang memiliki ketertarikan pada pengembangan teknologi, pengolahan data, dan administrasi operasional.

Selama menempuh pendidikan, saya mempelajari berbagai aspek teknologi informasi, termasuk analisis sistem, pengembangan perangkat lunak, manajemen basis data, dan pengolahan data.

Saya memiliki pengalaman mengikuti Coding Camp Powered by DBS Foundation 2025 pada jalur Front-End dan Back-End Development selama enam bulan. Program tersebut memberikan pengalaman dalam pengembangan aplikasi berbasis web, integrasi REST API, pengelolaan basis data, serta kolaborasi dalam pengerjaan proyek tim.

Selain itu, saya memiliki pengalaman sebagai Freelance Teknisi Interactive Flat Panel (IFP), yang mencakup instalasi perangkat, pemeriksaan fungsi, konfigurasi, serta pengelolaan dokumen administrasi BAPP.

Saya terbiasa bekerja secara teliti, terstruktur, adaptif, dan kolaboratif. Saya juga memiliki ketertarikan untuk terus mengembangkan kemampuan serta memanfaatkan teknologi dalam mendukung efektivitas pekerjaan dan penyelesaian masalah."

### Layout

Buat dua kolom atau layout editorial:

- Kolom utama: narasi profil.
- Kolom pendukung: highlight kompetensi.

Highlight:

- Software Development.
- Data Management.
- Administrative Documentation.
- Workflow Automation.

Jangan menampilkan seluruh narasi dalam satu blok teks panjang. Gunakan pemisahan paragraf dan hierarki tipografi yang jelas.

## 5.4 Education Section

### Data Pendidikan

**Universitas Islam Lamongan**

Program Studi: Teknik Informatika  
Periode: 2022–2026  
IPK: 3,89 / 4,00

### Deskripsi

"Selama menempuh pendidikan, mempelajari berbagai bidang teknologi informasi melalui mata kuliah yang relevan, seperti Analisis dan Pengembangan Sistem, Basis Data, Pemrograman Web, serta Data Mining."

### Foto

Gunakan:

`src/assets/Pribadi/Foto Wisuda.png`

### Layout

- Foto wisuda sebagai visual utama.
- Informasi universitas.
- Program studi.
- Tahun pendidikan.
- IPK.
- Mata kuliah relevan dalam bentuk tags.

Gunakan layout editorial dua kolom dengan komposisi gambar dan teks yang seimbang.

## 5.5 Skills Section

Bagi skills menjadi dua kategori utama.

### A. Technical Skills

Tampilkan logo teknologi dalam bentuk grid.

**Frontend Development**
- React.js
- JavaScript
- Bootstrap
- Tailwind CSS

**Backend Development**
- Express.js
- Laravel
- PHP

**Database**
- MySQL
- Supabase

**Development Tools**
- Git
- GitHub
- Postman

**Productivity & Design Tools**
- Microsoft Excel
- Microsoft Word
- Canva

Gunakan logo asli dari sumber yang sesuai dan konsisten.

Logo dapat menggunakan Simple Icons atau Devicon. Untuk produk yang tidak tersedia, gunakan icon alternatif yang relevan.

Ketentuan:
- Logo harus proporsional.
- Nama teknologi wajib ditampilkan.
- Gunakan card sederhana.
- Tambahkan hover effect ringan.
- Jangan memberikan persentase kemampuan.
- Jangan membuat progress bar seperti React 90% atau Excel 80%.

### B. Professional Skills

Tampilkan dalam bentuk tags atau chips.

- Problem Solving
- Teamwork
- Collaboration
- Project Management
- Attention to Detail
- Time Management
- Adaptability
- Fast Learning

Jangan mengulang skill yang sama.

---

# 6. Experience Section

Gunakan timeline vertikal dengan tiga kategori.

## 6.1 Work Experience

**Teknisi Interactive Flat Panel – Freelance / On Call**

Periode: November 2026 – Sekarang

Deskripsi:

- Melaksanakan perakitan dan instalasi perangkat Interactive Flat Panel (IFP) sesuai standar operasional dan target waktu berdasarkan Service Level Agreement (SLA), serta memastikan perangkat berfungsi dengan baik di lokasi pengguna.
- Melakukan pemeriksaan fungsi, konfigurasi, dan kelengkapan perangkat untuk memastikan seluruh komponen berfungsi dengan baik sebelum proses serah terima.
- Menyusun, mengisi, dan memastikan kelengkapan dokumen administrasi berupa Berita Acara Pemeriksaan Penerimaan Barang (BAPP) sebagai bagian dari proses dokumentasi dan serah terima perangkat.

## 6.2 Project Experience

### Proyek Skripsi – Watercast

- Merancang dan mengembangkan aplikasi untuk pengelolaan data penjualan serta prediksi, mulai dari analisis kebutuhan, perancangan sistem, hingga implementasi.
- Melakukan pengelolaan basis data, pengolahan informasi, serta dokumentasi proses dan hasil pengembangan sistem.

### Capstone Project – Hematin App

- Berkolaborasi dengan anggota tim dalam perencanaan dan pelaksanaan proyek, termasuk koordinasi pekerjaan serta pembagian tugas berdasarkan tanggung jawab masing-masing.
- Menyusun dan mengelola dokumen proyek, meliputi kebutuhan sistem, perencanaan timeline, pembagian tugas, dan dokumentasi progres pengembangan.
- Berhasil menyelesaikan proyek capstone melalui tahapan perencanaan, pengembangan, dan pengujian sesuai timeline serta target yang telah ditetapkan.

## 6.3 Training & Certification

**Coding Camp Powered by DBS Foundation 2025**

Periode: Februari 2025 – Juli 2025

Learning Path: Front-End and Back-End Developer

- Menyelesaikan 10+ kelas pembelajaran pengembangan web dan backend bersertifikat dari Dicoding secara tepat waktu, mencakup materi dasar hingga praktik pengembangan aplikasi berbasis proyek.
- Berkolaborasi dengan tim lintas bidang dalam pengerjaan proyek capstone, mulai dari perencanaan, pembagian tugas, pengembangan fitur, hingga integrasi aplikasi serta pemantauan pencapaian milestone proyek.
- Lulus program Coding Camp 2025 dengan memperoleh rata-rata nilai 90.0 (Grade A).

---

# 7. Certificates Section

## 7.1 Tujuan

Menampilkan sertifikat dan pelatihan yang pernah diselesaikan dalam bentuk galeri dokumen.

Sumber file:

`src/assets/Sertifikat/`

Folder tersebut berisi banyak file PDF.

## 7.2 Tampilan

Gunakan grid card yang responsif.

Setiap card memiliki:

1. Preview halaman pertama PDF.
2. Nama sertifikat.
3. Nama penyelenggara jika tersedia.
4. Tombol View PDF.
5. Tombol Download PDF.

## 7.3 PDF Preview

Gunakan React PDF atau PDF.js.

Ketentuan implementasi:

- Render hanya halaman pertama PDF untuk thumbnail.
- Jangan menampilkan seluruh halaman PDF di dalam card.
- Gunakan loading placeholder ketika PDF sedang diproses.
- Berikan fallback apabila dokumen gagal dirender.
- Pastikan thumbnail tidak terdistorsi.

## 7.4 View PDF

Ketika tombol View PDF diklik:

- Buka modal PDF viewer.
- Tampilkan dokumen secara penuh.
- Sediakan navigasi halaman.
- Sediakan zoom in dan zoom out.
- Sediakan tombol download.
- Sediakan tombol close.
- Modal dapat ditutup menggunakan Escape.

Untuk dokumen panjang, gunakan scrolling di dalam viewer.

## 7.5 Download PDF

Tombol Download PDF mengunduh file asli, bukan gambar preview.

## 7.6 Pengelolaan Data Sertifikat

Gunakan konfigurasi data terpusat agar sertifikat mudah ditambah atau dihapus.

Setiap sertifikat minimal memiliki:

- ID.
- Nama.
- Penyelenggara.
- File PDF.
- Nama file unduhan.

Jangan menuliskan setiap sertifikat secara manual dalam komponen terpisah.

Gunakan pendekatan asset discovery yang sesuai dengan Vite, misalnya `import.meta.glob`, jika memungkinkan.

---

# 8. Projects Section

## 8.1 Project Gallery

Tampilkan empat proyek utama dalam bentuk card.

Setiap card memiliki:

- Project cover.
- Nomor proyek.
- Nama proyek.
- Kategori.
- Deskripsi singkat.
- Technology tags.
- Tombol Lihat Detail.

Urutan proyek:

1. Watercast.
2. Hematin App.
3. Excel Dashboard.
4. n8n Automation – Personal Job Tracker.

Tidak perlu menyediakan tombol Live Demo atau GitHub karena saat ini belum tersedia link publik.

## 8.2 Project Detail Modal

Seluruh tombol Lihat Detail membuka modal besar.

### Spesifikasi modal

- Lebar maksimal sekitar 1000–1100px pada desktop.
- Tinggi maksimal sekitar 90vh.
- Background sesuai tema website.
- Rounded corners.
- Header dengan nama proyek.
- Tombol close.
- Konten modal dapat di-scroll.
- Background halaman tidak dapat di-scroll selama modal terbuka.
- Modal dapat ditutup dengan Escape.
- Modal dapat ditutup melalui tombol close.
- Klik overlay dapat menutup modal.
- Klik di dalam konten modal tidak boleh menutup modal.
- Gunakan animasi fade dan scale.
- Pada mobile, modal menjadi hampir full-screen.

### Struktur konten modal

1. Project Header.
2. Project Overview.
3. Problem & Objective jika relevan.
4. Key Features.
5. Technology Stack.
6. Project Gallery.
7. Results / Implementation.
8. Supporting Documents jika tersedia.

Setiap proyek boleh memiliki variasi layout berdasarkan jenis proyeknya.

---

# 9. Project Details

## 9.1 Project 01 – Watercast

**Nama:** Watercast  
**Kategori:** Web Development  
**Jenis:** Final Project / Skripsi

### Cover

Gunakan:

`src/assets/Website/Watercast/Halaman Dashboard.jpeg`

### Deskripsi

"Watercast merupakan aplikasi berbasis web untuk membantu pengelolaan data penjualan air minum galon. Aplikasi ini menggunakan metode Single Exponential Smoothing untuk memprediksi penjualan periode berikutnya berdasarkan data historis, sehingga membantu mendukung perencanaan stok dan pengambilan keputusan."

### Fitur Utama

1. Pencatatan dan pemantauan data penjualan galon.
2. Prediksi penjualan menggunakan metode Single Exponential Smoothing.
3. Dashboard laporan penjualan dan visualisasi data.
4. Manajemen pengguna dengan hak akses Admin dan Karyawan.

### Hasil Pengembangan

- Antarmuka web berhasil diintegrasikan dengan backend dan database untuk mendukung pengelolaan data penjualan.
- REST API berhasil dikembangkan dengan 20+ endpoint untuk mendukung komunikasi dan pengolahan data aplikasi.
- Mengimplementasikan Role-Based Access Control (RBAC) untuk membatasi akses fitur berdasarkan peran Admin dan Karyawan.

### Project Gallery

Gunakan aset:

- `src/assets/Website/Watercast/Halaman Dashboard.jpeg`
- `src/assets/Website/Watercast/Halaman Login.png`
- `src/assets/Website/Watercast/Halaman Prediksi.jpeg`

Tampilkan gallery dengan gambar besar dan caption.

Ketika gambar diklik, tampilkan image lightbox agar screenshot dapat dilihat lebih jelas.

Jangan membuat screenshot baru atau mengganti screenshot asli dengan gambar ilustrasi.

---

## 9.2 Project 02 – Hematin App

**Nama:** Hematin App  
**Kategori:** Full-stack Development & Machine Learning  
**Jenis:** Capstone Project Coding Camp

### Cover

Gunakan:

`src/assets/Website/Hematin/Result Page.png`

### Deskripsi

"Hematin App merupakan aplikasi berbasis web yang membantu pengguna mengelola keuangan pribadi dengan memberikan prediksi pengeluaran bulan berikutnya dan rekomendasi penghematan berdasarkan kondisi finansial pengguna.

Sistem memanfaatkan Machine Learning untuk analisis data keuangan serta REST API untuk integrasi antara frontend dan backend."

### Fitur Utama

1. Prediksi pengeluaran bulan berikutnya.
2. Rekomendasi saran berhemat berdasarkan profil keuangan pengguna.
3. Dashboard insight keuangan dengan visualisasi chart interaktif.

### Hasil Pengembangan

- Antarmuka web berhasil terintegrasi dengan REST API.
- Dashboard visualisasi data keuangan berhasil diimplementasikan untuk menyajikan informasi pengeluaran pengguna.
- Alur komunikasi antara Front-End, Back-End, dan Machine Learning berjalan sesuai kebutuhan berdasarkan hasil pengujian integrasi.

### Project Gallery

Gunakan screenshot:

- About Page
- FAQ Page
- Home Page
- Overview Page
- Question Page
- Result Page

Semua screenshot berada di:

`src/assets/Website/Hematin/`

Gunakan gallery responsif dengan caption sesuai nama halaman.

### Manual Book

File:

`src/assets/Website/Hematin/Manual Book Hematin.pdf`

Sediakan dua aksi:

- View Manual Book.
- Download Manual Book.

View Manual Book membuka PDF viewer yang sama dengan fitur sertifikat.

Download Manual Book mengunduh file PDF asli.

---

## 9.3 Project 03 – Excel Dashboard

**Nama:** Excel Dashboard – Analisis Kinerja Penjualan dan Profitabilitas  
**Kategori:** Data Analysis & Microsoft Excel

### Cover

Gunakan:

`src/assets/Excel/Sampul_Portofolio_Excel.png`

### Deskripsi

"Dashboard analisis kinerja penjualan dan profitabilitas yang dikembangkan menggunakan Microsoft Excel untuk menyajikan informasi bisnis melalui pengolahan data dan visualisasi interaktif."

### Implementasi

- Pengolahan data menggunakan Pivot Table.
- Visualisasi data menggunakan Pivot Chart.
- Analisis kinerja penjualan.
- Analisis profitabilitas.

### Hasil

Menyajikan informasi penjualan dan profitabilitas dalam bentuk dashboard yang membantu pengguna memahami performa data secara lebih terstruktur.

### Preview

Gunakan cover sebagai gambar utama.

Apabila memungkinkan, sediakan preview tambahan dari dashboard Excel. Jangan menganggap cover sebagai screenshot dashboard apabila keduanya berbeda.

### File Excel

File:

`src/assets/Excel/Portofolio.xlsx`

Sediakan tombol:

**Download Excel File (.xlsx)**

Ketentuan:

- Mengunduh file asli.
- Tidak mengubah isi workbook.
- Tidak melakukan konversi format.
- Berikan informasi format file pada tombol.

Jangan menampilkan spreadsheet sebagai gambar yang diklaim interaktif.

---

## 9.4 Project 04 – n8n Automation Personal Job Tracker

**Nama:** AI-Powered Personal Job Tracker  
**Kategori:** Workflow Automation & AI Integration

### Cover

Gunakan:

`src/assets/n8n/Job Tracker/Halaman Sampul.png`

### Deskripsi

"Sistem otomasi pengelolaan lowongan pekerjaan yang mengintegrasikan Artificial Intelligence, n8n, Telegram, dan Google Sheets untuk mengotomatisasi proses pencatatan, klasifikasi informasi lowongan, pengelolaan status lamaran, serta penyusunan laporan harian sehingga proses pemantauan pencarian kerja menjadi lebih terstruktur dan efisien."

### Fitur Utama

**1. Job Information Extraction**

Mengekstrak informasi lowongan pekerjaan dari tautan yang dikirimkan pengguna.

**2. Job Classification**

Mengklasifikasikan jenis pekerjaan seperti Internship, Full Time, Part Time, dan Contract.

**3. Structured Data Processing**

Mengubah informasi hasil ekstraksi menjadi format JSON terstruktur agar dapat diproses dan disimpan secara konsisten.

**4. Natural Language Interaction**

Memahami instruksi pengguna melalui Telegram untuk melakukan operasi seperti:

- Menambahkan lowongan.
- Mencari daftar lowongan.
- Memperbarui status lamaran.
- Menampilkan informasi lowongan.

**5. Automated Reporting**

Menghasilkan laporan harian untuk membantu memantau aktivitas pencarian kerja.

**6. Spreadsheet Integration**

Mengintegrasikan data lowongan dengan Google Sheets sebagai media penyimpanan dan pengelolaan data.

### Project Gallery

Gunakan screenshot:

- `Halaman Sampul.png`
- `Mencari list Lowongan dengan Filter.png`
- `Menambahkan Lowongan Memperbarui Status Lowongan.png`
- `Laporan Harian.png`
- `Excel Job Tracker.png`

Semua file berada di:

`src/assets/n8n/Job Tracker/`

### Visualisasi Workflow

Sediakan bagian khusus yang menjelaskan alur sistem.

Gunakan diagram workflow yang mudah dipahami, dengan alur konseptual:

1. User mengirimkan link atau perintah melalui Telegram.
2. n8n menerima dan memproses pesan.
3. AI melakukan ekstraksi, klasifikasi, normalisasi data, atau interpretasi instruksi.
4. Sistem menjalankan operasi sesuai kebutuhan.
5. Data disimpan atau diperbarui di Google Sheets.
6. Telegram mengirimkan respons atau laporan kepada pengguna.

Diagram harus merepresentasikan implementasi sebenarnya. Jangan menambahkan node atau integrasi yang belum digunakan.

### Hasil

Sistem membantu mengotomatisasi proses pengelolaan lowongan, mulai dari pengambilan informasi, pengolahan data, hingga pemantauan dan pelaporan lamaran pekerjaan.

---

# 10. Contact Me Section

## 10.1 Tujuan

Memberikan akses komunikasi langsung kepada recruiter dan pengunjung website.

### Headline

**Let's Work Together**

### Deskripsi

"Terbuka untuk kesempatan kerja, kolaborasi, dan pengalaman baru. Jangan ragu untuk menghubungi saya."

### Contact Information

Sediakan tiga pilihan:

**WhatsApp**
- Icon WhatsApp.
- Nomor atau label kontak.
- Membuka percakapan WhatsApp.

**LinkedIn**
- Icon LinkedIn.
- Membuka profil LinkedIn.

**Email**
- Icon Mail.
- Membuka aplikasi email melalui mailto.

Gunakan placeholder konfigurasi untuk:

- Nomor WhatsApp.
- URL LinkedIn.
- Alamat email.

Jangan membuat informasi kontak fiktif.

---

# 11. Footer

Footer sederhana dan profesional.

Konten:

- Nama Bagas Adi Rency Saputra.
- Navigasi singkat.
- Social media links.
- Copyright.

Contoh:

"© 2026 Bagas Adi Rency Saputra. All Rights Reserved."

---

# 12. Motion & Interaction Requirements

Gunakan Motion for React.

Semua animasi harus memiliki karakter natural, ringan, dan konsisten.

## 12.1 Scroll Reveal

Setiap section menggunakan animasi ketika masuk ke viewport.

Contoh:
- Fade in.
- Slide up.
- Stagger children.

Jangan menggunakan animasi yang terlalu jauh atau terlalu lambat.

## 12.2 Hero Animation

- Greeting fade-in.
- Heading slide-up.
- Description fade-in.
- CTA muncul secara bertahap.
- Foto menggunakan scale dan opacity.

## 12.3 Navbar

- Transisi background.
- Transisi shadow.
- Smooth scrolling.
- Active navigation state.

## 12.4 Card Hover

- Sedikit translateY.
- Shadow meningkat secara halus.
- Image zoom ringan.
- Transition duration sekitar 200–300ms.

## 12.5 Project Modal

- AnimatePresence.
- Overlay fade.
- Modal scale-in.
- Modal fade-out ketika ditutup.

## 12.6 Image Lightbox

- Fade transition.
- Zoom ringan.
- Tombol navigasi gambar jika relevan.
- Keyboard Escape untuk menutup.

## 12.7 Reduced Motion

Hormati preferensi `prefers-reduced-motion`.

Ketika pengguna mengaktifkan pengurangan animasi, kurangi atau hilangkan animasi dekoratif yang tidak diperlukan.

---

# 13. Responsive Design

Website harus berfungsi dengan baik di berbagai perangkat.

## Desktop

- Hero dua kolom.
- Grid proyek tiga atau dua kolom sesuai ruang.
- Skills menggunakan grid.
- Modal proyek berukuran besar.
- Navbar horizontal.

## Tablet

- Hero tetap seimbang.
- Grid menyesuaikan lebar layar.
- Spacing diperkecil.
- Navigasi tetap mudah digunakan.

## Mobile

- Hero menjadi satu kolom.
- Foto dapat ditempatkan setelah heading atau deskripsi.
- CTA tersusun dengan baik.
- Navbar menggunakan hamburger.
- Skills menggunakan grid dua kolom.
- Project cards satu kolom.
- Modal hampir full-screen.
- PDF viewer menyesuaikan ukuran layar.
- Tidak boleh ada horizontal overflow.

---

# 14. Asset Management

Gunakan aset asli yang telah disediakan.

Struktur aset yang diharapkan:

```text
src/
└── assets/
    ├── Pribadi/
    │   ├── Non Formal.png
    │   └── Foto Wisuda.png
    │
    ├── Sertifikat/
    │   └── *.pdf
    │
    ├── Website/
    │   ├── Watercast/
    │   │   ├── Halaman Dashboard.jpeg
    │   │   ├── Halaman Login.png
    │   │   └── Halaman Prediksi.jpeg
    │   │
    │   └── Hematin/
    │       ├── About Page.*
    │       ├── FAQ Page.*
    │       ├── Home Page.*
    │       ├── Overview Page.*
    │       ├── Question Page.*
    │       ├── Result Page.png
    │       └── Manual Book Hematin.pdf
    │
    ├── Excel/
    │   ├── Sampul_Portofolio_Excel.png
    │   └── Portofolio.xlsx
    │
    └── n8n/
        └── Job Tracker/
            ├── Halaman Sampul.png
            ├── Mencari list Lowongan dengan Filter.png
            ├── Menambahkan Lowongan Memperbarui Status Lowongan.png
            ├── Laporan Harian.png
            └── Excel Job Tracker.png
```

Catatan penting:

- Struktur di atas merupakan target struktur aset.
- Periksa struktur folder aktual sebelum implementasi.
- Khusus folder Pribadi, gunakan `src/assets/Pribadi/` sesuai lokasi yang telah disebutkan.
- Jangan memindahkan atau mengganti nama aset tanpa kebutuhan.
- Jangan membuat aset pengganti jika aset asli tersedia.
- Periksa ekstensi setiap file.
- Perhatikan spasi dan huruf besar-kecil nama file.
- Pastikan semua path valid saat build.

Untuk sertifikat, lakukan pemeriksaan isi folder terlebih dahulu dan jangan mengarang nama sertifikat.

---

# 15. Recommended Component Architecture

Gunakan struktur modular agar mudah dikembangkan.

Contoh struktur:

```text
src/
├── assets/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   │
│   ├── common/
│   │   ├── SectionHeading.jsx
│   │   ├── PrimaryButton.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SkillCard.jsx
│   │   └── ScrollReveal.jsx
│   │
│   ├── modals/
│   │   ├── ProjectModal.jsx
│   │   ├── ImageLightbox.jsx
│   │   └── PdfViewerModal.jsx
│   │
│   └── sections/
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Education.jsx
│       ├── Skills.jsx
│       ├── Experience.jsx
│       ├── Certificates.jsx
│       ├── Projects.jsx
│       └── Contact.jsx
│
├── data/
│   ├── profile.js
│   ├── skills.js
│   ├── experiences.js
│   ├── certificates.js
│   └── projects.js
│
├── hooks/
│   └── useActiveSection.js
│
├── lib/
│   └── utils.js
│
├── App.jsx
└── index.css
```

Struktur ini merupakan rekomendasi, bukan keharusan untuk membuat ulang seluruh project.

Sesuaikan dengan struktur yang sudah tersedia.

## Data-driven Architecture

Konten yang berulang harus menggunakan data terpusat.

Contohnya:
- Skills disimpan di `skills.js`.
- Sertifikat disimpan di `certificates.js`.
- Pengalaman disimpan di `experiences.js`.
- Proyek disimpan di `projects.js`.

Hindari menulis konten yang sama berulang kali dalam komponen.

---

# 16. Non-Functional Requirements

## Performance

- Optimalkan ukuran gambar.
- Gunakan lazy loading untuk gambar di luar viewport.
- Hindari rendering seluruh PDF secara bersamaan.
- Gunakan thumbnail PDF hanya pada halaman pertama.
- Hindari dependensi yang tidak diperlukan.
- Pastikan animasi tidak menyebabkan layout shift.
- Gunakan loading state untuk proses rendering PDF.

## Accessibility

- Semua gambar memiliki alt text.
- Semua button memiliki label yang jelas.
- Navigasi dapat diakses dengan keyboard.
- Modal memiliki pengelolaan fokus.
- Kontras warna harus memadai.
- Gunakan semantic HTML.
- Hormati reduced motion.

## SEO

Tambahkan:

- Page title.
- Meta description.
- Open Graph metadata.
- Favicon.
- Semantic heading hierarchy.

Title:

`Bagas Adi Rency Saputra | Personal Portfolio`

Meta description:

`Portofolio pribadi Bagas Adi Rency Saputra, lulusan Teknik Informatika yang memiliki pengalaman dalam Software Development, Data Management, Administration, dan Workflow Automation.`

## Browser Compatibility

Pastikan website berfungsi pada browser modern:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

---

# 17. Development Guidelines for Antigravity

Ikuti urutan pengerjaan berikut.

## Phase 1 — Project Inspection

1. Periksa struktur project yang sudah ada.
2. Periksa package.json.
3. Identifikasi versi React dan Tailwind CSS.
4. Periksa Antislop UI yang sudah terpasang.
5. Periksa seluruh folder assets.
6. Identifikasi semua gambar, PDF, dan file Excel.
7. Jangan langsung membuat komponen sebelum memahami struktur project.

## Phase 2 — Design System

1. Buat konfigurasi warna.
2. Tentukan typography.
3. Buat reusable button.
4. Buat reusable card.
5. Buat section heading.
6. Buat layout container.
7. Pastikan desain konsisten.

## Phase 3 — Main Layout

Implementasikan:

1. Navbar.
2. Hero.
3. About.
4. Education.
5. Skills.
6. Experience.
7. Certificates.
8. Projects.
9. Contact.
10. Footer.

## Phase 4 — Interactions

Implementasikan:

1. Sticky navbar.
2. Scroll spy.
3. Smooth scrolling.
4. Scroll reveal.
5. Hover interactions.
6. Mobile navigation.
7. Project detail modal.
8. Image lightbox.
9. PDF viewer.
10. Download CV.
11. Download certificate.
12. Download Excel.
13. Download Manual Book.

## Phase 5 — Optimization

1. Periksa seluruh asset path.
2. Periksa responsivitas.
3. Periksa interaksi modal.
4. Periksa PDF rendering.
5. Periksa file download.
6. Periksa console errors.
7. Jalankan production build.
8. Perbaiki seluruh error sebelum dinyatakan selesai.

---

# 18. Acceptance Criteria

Website dianggap selesai apabila memenuhi kriteria berikut.

### General

- [ ] Semua section tersedia.
- [ ] Seluruh konten menggunakan Bahasa Indonesia.
- [ ] Desain menggunakan Cream & Charcoal.
- [ ] Tampilan konsisten dan profesional.
- [ ] Tidak terdapat horizontal overflow.
- [ ] Website responsif.

### Navigation

- [ ] Sticky navbar berfungsi.
- [ ] Smooth scrolling berjalan.
- [ ] Active navigation mengikuti section.
- [ ] Mobile navigation berfungsi.

### Hero & About

- [ ] Foto personal tampil.
- [ ] Nama dan ringkasan profil tampil.
- [ ] Download CV berfungsi ketika file tersedia.
- [ ] WhatsApp CTA menggunakan nomor yang benar.
- [ ] About Me menampilkan narasi lengkap.

### Education & Skills

- [ ] Foto wisuda tampil.
- [ ] Informasi pendidikan benar.
- [ ] Seluruh logo teknologi tampil.
- [ ] Professional skills ditampilkan dengan baik.

### Experience

- [ ] Pengalaman kerja tampil.
- [ ] Pengalaman proyek tampil.
- [ ] Coding Camp tampil.
- [ ] Timeline responsif.

### Certificates

- [ ] Seluruh PDF yang tersedia teridentifikasi.
- [ ] Thumbnail menampilkan halaman pertama.
- [ ] View PDF berfungsi.
- [ ] Download PDF berfungsi.
- [ ] PDF viewer memiliki navigasi dan zoom.

### Projects

- [ ] Empat proyek tampil.
- [ ] Cover menggunakan aset asli.
- [ ] Detail proyek terbuka dalam modal besar.
- [ ] Screenshot tampil sesuai proyek.
- [ ] Image lightbox berfungsi.
- [ ] Manual Book Hematin dapat dibuka dan diunduh.
- [ ] File Excel dapat diunduh.
- [ ] Detail n8n menjelaskan integrasi AI dan workflow.

### Contact

- [ ] WhatsApp berfungsi.
- [ ] LinkedIn mengarah ke profil yang benar.
- [ ] Email menggunakan mailto.
- [ ] Footer tampil.

### Quality

- [ ] Tidak ada broken image.
- [ ] Tidak ada broken asset path.
- [ ] Tidak ada error pada console.
- [ ] Production build berhasil.
- [ ] Motion tidak mengganggu kenyamanan pengguna.

---

# 19. Important Implementation Notes

1. Jangan menambahkan informasi pengalaman, teknologi, atau pencapaian yang tidak diberikan oleh pemilik portofolio.
2. Jangan mengarang nama sertifikat.
3. Jangan membuat angka pencapaian yang tidak memiliki dasar.
4. Jangan mengklaim proyek memiliki live demo atau repository GitHub.
5. Gunakan seluruh screenshot asli yang disediakan.
6. Jangan mengubah isi dokumen PDF maupun Excel.
7. Jangan mengganti desain dengan template generik.
8. Jangan membuat animasi berlebihan.
9. Jangan menambahkan backend yang tidak diperlukan.
10. Prioritaskan pengalaman pengguna, keterbacaan, dan konsistensi desain.
11. Jangan menghapus atau merusak konfigurasi project yang sudah ada.
12. Jika ada aset yang tidak ditemukan, laporkan nama file yang hilang dan jangan menggantinya dengan gambar fiktif.

---

# 20. Final Product Vision

Hasil akhir yang diharapkan adalah sebuah personal portfolio website yang:

- Merepresentasikan identitas profesional Bagas Adi Rency Saputra.
- Menggabungkan kompetensi teknologi, data, dan administrasi secara seimbang.
- Menampilkan pengalaman melalui dokumentasi proyek yang nyata.
- Memiliki desain minimalist professional yang elegan.
- Memiliki interaksi dan motion yang natural.
- Memberikan pengalaman navigasi yang nyaman.
- Memudahkan recruiter memahami kompetensi dan mengakses CV maupun sertifikat.
- Dapat dikembangkan lebih lanjut tanpa harus membangun ulang arsitektur.

**Prinsip utama:**

"Show the capability through real experience, present it with clarity, and make it easy to connect."

