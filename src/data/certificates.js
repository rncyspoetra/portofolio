const certificateImageModules = import.meta.glob(
  '../assets/Sertifikat/Foto Sertifikat/*.webp',
  {
    eager: true,
    import: 'default',
  }
);

const imageByFilename = Object.fromEntries(
  Object.entries(certificateImageModules).map(([path, url]) => [
    path.split('/').pop(),
    url,
  ])
);

const certificateRecords = [
  {
    id: 'certificate-of-completion-coding-camp',
    name: 'Coding Camp 2025 Final Transcript',
    issuer: 'Dicoding & DBS Foundation',
    imageFile: 'Certificate of Completion Coding Camp.webp',
    downloadName: 'Certificate of Completion Coding Camp.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Certificate%20of%20Completion%20Coding%20Camp.pdf',
  },
  {
    id: 'belajar-pengembangan-web-intermediate',
    name: 'Belajar Pengembangan Web Intermediate',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Belajar Pengembangan Web Intermediate.webp',
    downloadName: 'Belajar Pengembangan Web Intermediate.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Belajar%20Pengembangan%20Web%20Intermediate.pdf',
  },
  {
    id: 'belajar-fundamental-front-end-web-development',
    name: 'Belajar Fundamental Front-End Web Development',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Belajar Fundamental Front-End Web Development.webp',
    downloadName: 'Belajar Fundamental Front-End Web Development.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Belajar%20Fundamental%20Front-End%20Web%20Development.pdf',
  },
  {
    id: 'belajar-fundamental-back-end-dengan-javascript',
    name: 'Belajar Fundamental Back-End dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Belajart Fundamental Back-End dengan Javascript.webp',
    downloadName: 'Belajart Fundamental Back-End dengan Javascript.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Belajart%20Fundamental%20Back-End%20dengan%20Javascript.pdf',
  },
  {
    id: 'belajar-dasar-ai',
    name: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Belajar Dasar AI.webp',
    downloadName: 'Belajar Dasar AI.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Belajar%20Dasar%20AI.pdf',
  },
  {
    id: 'prompt-engineering-untuk-software-developer',
    name: 'Prompt Engineering untuk Software Developer',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Prompt Engineering untuk Software Developer.webp',
    downloadName: 'Prompt Engineering untuk Software Developer.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Prompt%20Engineering%20untuk%20Software%20Developer.pdf',
  },
  {
    id: 'belajar-dasar-git-dengan-github',
    name: 'Belajar Dasar Git dengan GitHub',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Belajar Dasar Git dengan GitHub.webp',
    downloadName: 'Belajar Dasar Git dengan GitHub.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Belajar%20Dasar%20Git%20dengan%20GitHub.pdf',
  },
  {
    id: 'memulai-pemrograman-dengan-python',
    name: 'Memulai Pemrograman dengan Python',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Memulai Pemrograman dengan Python.webp',
    downloadName: 'Memulai Pemrograman dengan Python.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Memulai%20Pemrograman%20dengan%20Python.pdf',
  },
  {
    id: 'programming-logic-101',
    name: 'Programming Logic 101',
    issuer: 'Dicoding Indonesia',
    imageFile: 'Programming Logic 101.webp',
    downloadName: 'Programming Logic 101.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Programming%20Logic%20101.pdf',
  },
  {
    id: 'microsoft-excel-intermediate',
    name: 'Microsoft Excel Intermediate',
    issuer: 'Sertifikasi Pelatihan Excel',
    imageFile: 'Microsoft Excel Intermediate.webp',
    downloadName: 'Microsoft Excel Intermediate.pdf',
    fileUrl:
      'https://nxpqbsfhhnrumojkkmuy.supabase.co/storage/v1/object/public/portfolio-assets/certificates/Microsoft%20Excel%20Intermediate.pdf',
  },
];

export const certificates = certificateRecords.map((cert) => ({
  ...cert,
  previewImageUrl: imageByFilename[cert.imageFile] || null,
}));
