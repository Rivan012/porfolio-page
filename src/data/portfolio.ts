import type { PortfolioConfig } from '../types/portfolio';

/**
 * Pusat konfigurasi profil portofolio Rivan Alfatoni berdasarkan data CV.
 */
export const PORTFOLIO_CONFIG: PortfolioConfig = {
  personName: 'Rivan Alfatoni',
  roleHeadline: 'MAHASISWA S1 SISTEM INFORMASI & PENGEMBANG WEB',
  heroTitle:
    'Halo, saya Rivan Alfatoni. Saya membangun aplikasi web berbasis PHP, Laravel, Java, dan MySQL.',
  heroLead:
    'Menempuh studi S1 Sistem Informasi di Universitas Bengkulu (IPK 3.67) dan bertugas sebagai Asisten Praktikum di Lab SI UNIB. Berpengalaman mengembangkan sistem informasi web, antarmuka responsif, dan desain media organisasi.',
  location: 'Musi Rawas & Bengkulu, Indonesia',
  educationBadge: 'S1 Sistem Informasi, UNIB (IPK 3.67)',
  focusArea: 'Java (OOP), PHP, Laravel, MySQL, HTML & CSS',
  portraitImage: '/profile-rivan.jpg',
  portraitAlt: 'Foto profil Rivan Alfatoni mengenakan jas almamater biru',
  aboutHeading: 'Pendidikan, penghargaan, dan latar belakang kerja',
  aboutParagraphs: [
    'Saya sedang menempuh pendidikan program studi S1 Sistem Informasi di Universitas Bengkulu sejak Agustus 2024 dengan IPK 3.67. Di luar perkuliahan, saya mendampingi mahasiswa sebagai Asisten Praktikum Lab SI UNIB pada mata kuliah pemrograman, basis data, dan sistem operasi.',
    'Dalam pengembangan aplikasi, saya bekerja pada alur perancangan kebutuhan, pemodelan basis data relasional MySQL, logika server-side menggunakan PHP dan Laravel (MVC), pemrograman berorientasi objek dengan Java, hingga penyusunan antarmuka HTML, CSS, dan Bootstrap.',
  ],
  education: {
    institution: 'Universitas Bengkulu',
    program: 'S1 Sistem Informasi',
    period: 'Agustus 2024 - Sekarang',
    note: 'Sedang menempuh pendidikan di program studi S1 Sistem Informasi Universitas Bengkulu, IPK: 3.67.',
  },
  awards: [
    {
      title: 'Juara 3 LKS Web Technologies Tingkat Prov. Sumatera Selatan, 2024',
      detail: 'Kompetisi Lomba Kompetensi Siswa bidang Web Technologies tingkat provinsi.',
    },
    {
      title: 'Outstanding Project, Capstone Project Sistem Informasi, UNIB 2026',
      detail: 'Penghargaan proyek terbaik pada Capstone Project Program Studi Sistem Informasi UNIB.',
    },
  ],
  experiences: [
    {
      period: 'Agustus 2026 - Desember 2026',
      role: 'Asisten Praktikum',
      organization: 'Lab SI, UNIB',
      note: 'Asisten Praktikum Mata Kuliah Sistem Operasi dan Pemrograman Berorientasi Objek.',
    },
    {
      period: 'Februari 2026 - Juni 2026',
      role: 'Asisten Praktikum',
      organization: 'Lab SI, UNIB',
      note: 'Asisten Praktikum Mata Kuliah Konsep Basis Data.',
    },
    {
      period: 'Agustus 2025 - Desember 2025',
      role: 'Asisten Praktikum',
      organization: 'Lab SI, UNIB',
      note: 'Asisten Terbaik Semester Ganjil 2025/2026. Asisten Praktikum Mata Kuliah Komputer dan Pemrograman serta Algoritma dan Struktur Data.',
    },
    {
      period: 'April 2025 - Desember 2025',
      role: 'Staff Dinas Media dan Informasi',
      organization: 'BEM FT KBM UNIB',
      note: 'Membuat desain dan poster.',
    },
    {
      period: 'Maret 2025 - Desember 2025',
      role: 'Staff Divisi Syiar',
      organization: 'Mostaneer, UNIB',
      note: 'Membuat desain pamflet organisasi.',
    },
    {
      period: 'Maret 2023 - Juli 2023',
      role: 'Staff Bidang Umum dan Kepegawaian',
      organization: 'BKPSDM Musi Rawas',
      note: 'Mengelola surat-menyurat di BKPSDM Musi Rawas.',
    },
  ],
  capabilities: [
    {
      title: 'Bahasa Pemrograman',
      items: [
        'Java: OOP (class, object, inheritance, encapsulation, polymorphism)',
        'PHP: aplikasi web dinamis server-side, logika bisnis, integrasi database',
        'HTML & CSS: antarmuka web terstruktur, responsif, dan konsisten',
      ],
    },
    {
      title: 'Framework & Library',
      items: [
        'Laravel: arsitektur MVC, routing, middleware, Eloquent ORM, autentikasi, validasi, CRUD',
        'Bootstrap: komponen UI, grid system, dan utility classes responsif',
      ],
    },
    {
      title: 'Database & Pengembangan Aplikasi',
      items: [
        'MySQL: desain skema, normalisasi, relasi antartabel, CRUD, query SQL, View, Stored Procedure',
        'Alur pengembangan web end-to-end, debugging, pemeliharaan, dan pengembangan fitur',
      ],
    },
  ],
  contactEmail: 'alfatonirivan965@gmail.com',
  contactAddress: 'Dusun VI Desa Dwijaya, Kecamatan Tugumulyo, Musi Rawas 31662',
  contactEmailNote:
    'Terbuka untuk diskusi proyek pengembangan aplikasi web maupun kolaborasi akademik dan teknis.',
  socialSlots: [
    {
      label: 'GitHub',
      url: 'https://github.com/Rivan012',
      placeholderNote: 'github.com/Rivan012',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rivanalfatoni',
      placeholderNote: 'linkedin.com/in/rivanalfatoni',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/rv.alf',
      placeholderNote: 'instagram.com/rv.alf',
    },
  ],
  footerNote: 'Portofolio pribadi Rivan Alfatoni (dibangun dengan React dan TypeScript).',
};
