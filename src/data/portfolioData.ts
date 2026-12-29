import { ProjectItem, SkillCategory, SocialLink } from '../types';

export const PERSONAL_INFO = {
  name: 'Danial Habib Abdillah',
  role: 'Informatics Student & Digital Creator',
  subRole: 'Video Editor (3+ Years CapCut Desktop)',
  institution: 'Universitas Ahmad Dahlan (UAD), Yogyakarta',
  major: 'Teknik Informatika',
  location: 'Yogyakarta, Indonesia',
  email: 'danialgobel26@gmail.com',
  availability: 'Open for Collaboration & Digital Projects',
  heroHeadline: 'Building digital products that transform raw ideas into functional, real-world experiences.',
  heroBio: 'Mahasiswa Teknik Informatika UAD yang menggabungkan software engineering, ekosistem multi-platform (Web, Android, iOS), otomasi, serta 3 tahun pengalaman video editing dengan CapCut Desktop.',
  aboutQuote: 'Bagi saya, teknologi bukan hanya tentang menghafal sintaks atau teori. Proses terbaik adalah mewujudkan ide menjadi karya digital nyata yang fungsional dan memberikan manfaat bagi penggunanya.',
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'tanabrew',
    title: 'Tanabrew Stock & Invoice',
    category: 'Mobile App',
    featured: true,
    tagline: 'Multi-platform Roastery Inventory & Invoice Platform (v3.31.2)',
    description: 'Platform operasional kopi dan roastery terintegrasi (Web App, Android APK, dan iOS IPA) dengan pencatatan stok green/roasted beans real-time, pembuatan invoice otomatis, manajemen status pembayaran, serta sinkronisasi Firestore.',
    detailedCaseStudy: {
      overview: 'Tanabrew Stock & Invoice dirancang sebagai solusi operasional roastery yang menyinkronkan produksi, gudang stok, dan kasir transaksi lintas perangkat.',
      challenge: 'Pengelolaan inventory roastery rentan selisih antara stok green beans dan roasted beans, ditambah pencatatan faktur manual dan kebutuhan akses mobile bagi staf.',
      solution: 'Membangun aplikasi terpadu React + TypeScript + Firebase Firestore beserta build Android (APK) dan iOS (IPA) serta keamanan Firestore rules.',
      keyFeatures: [
        'Real-time Inventory & Roasted Beans Stock Ledger',
        'Automated Invoice & Status Pembayaran (Lunas/Tempo)',
        'Build Multi-Platform (Web, Android APK & iOS IPA)',
        'Cloud Database Synchronization dengan Firestore Rules',
        'Audit Trail Arus Barang Masuk & Keluar'
      ],
      architecture: [
        'Frontend: React, TypeScript, Tailwind CSS',
        'Backend & DB: Firebase Auth & Cloud Firestore',
        'Mobile Builds: Android & iOS Client Packaging',
        'Hosting: Vercel'
      ]
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Firestore', 'Android', 'iOS'],
    statusText: 'v3.31.2 · Live Ecosystem',
    isPrivateClient: true,
    instagramUrl: 'https://www.instagram.com/tanabrew.tm/',
    imagePlaceholderText: 'Tanabrew Stock & Invoice (Web, Android & iOS)',
    imageSrc: '/images/tanabrew-preview.webp'
  },
  {
    id: 'glucoplan',
    title: 'GlucoPlan',
    category: 'Mobile App',
    featured: false,
    tagline: 'Native Android Diabetes Meal & Insulin Reminder App',
    description: 'Aplikasi Android native ringan dan offline-first untuk membantu pemantauan siklus menu diabetes 7 hari (35 waktu makan & nilai gizi) sekaligus pengingat tepat waktu untuk insulin 4x sehari, obat 10 menit setelah makan, dan istirahat malam.',
    detailedCaseStudy: {
      overview: 'Dibangun khusus sebagai aplikasi pendamping harian bebas stres yang sinkron otomatis dengan jam perangkat dan responsif untuk HP maupun Tablet Android.',
      challenge: 'Pasien dan keluarga membutuhkan pengingat insulin & obat yang tetap berbunyi tepat waktu meski layar mati, dengan tampilan kontras tinggi yang mudah dibaca.',
      solution: 'Mengembangkan aplikasi native Kotlin + Jetpack Compose bergaya Neobrutalism ramah mata, lengkap dengan AlarmManager exact alarm, boot receiver, dan penyimpanan offline.',
      keyFeatures: [
        'Siklus Menu Diabetes 7 Hari (35 Menu + Info Gizi)',
        'Exact Alarm Pengingat Insulin 4x/Hari & Obat 10 mnt Pasca Makan',
        'Sinkronisasi Otomatis Jam & Hari Sistem Perangkat',
        'Layout Adaptif untuk HP dan Tablet Android',
        'Offline-First dengan Desain Kontras Tinggi'
      ],
      architecture: [
        'Language & UI: Kotlin, Jetpack Compose, Material 3',
        'Scheduling: Android AlarmManager & BroadcastReceiver',
        'Storage: Local JSON Asset & DataStore Preferences'
      ]
    },
    technologies: ['Kotlin', 'Android'],
    statusText: 'Native Android App',
    isPrivateClient: true,
    downloadUrl: '/downloads/GlucoPlan.apk',
    downloadLabel: 'Download APK',
    imagePlaceholderText: 'GlucoPlan Android Meal & Insulin Reminder',
    imageSrc: '/images/glucoplan-preview.webp'
  },
  {
    id: 'tanabrew-finance',
    title: 'Tanabrew Finance',
    category: 'Web App',
    featured: false,
    tagline: 'Internal Cashflow, Expense & Report PWA with AI API',
    description: 'Progressive Web App keuangan internal untuk ekosistem Tanabrew. Mencatat arus kas masuk/keluar, export laporan PDF siap cetak, kontrol akses berbasis peran, dan didukung endpoint AI API terpisah di Vercel.',
    detailedCaseStudy: {
      overview: 'Melengkapi Tanabrew Stock & Invoice dengan pencatatan keuangan bisnis terpusat yang dapat dipasang langsung di perangkat sebagai PWA.',
      challenge: 'Rekap pemasukan, pengeluaran operasional, dan pembuatan laporan berkala sebelumnya tersebar dan memakan waktu saat evaluasi.',
      solution: 'Membangun PWA React + TypeScript + Firebase dengan service worker offline caching, modul export PDF, dan backend serverless Tanabrew AI API.',
      keyFeatures: [
        'Pencatatan Arus Kas Real-time & Role-Based Access',
        'Export Laporan Keuangan ke Format PDF',
        'Installable PWA dengan Service Worker Caching',
        'Integrasi Tanabrew AI API Serverless di Vercel'
      ],
      architecture: [
        'Frontend: React, TypeScript, Tailwind CSS, PWA SW',
        'Database & Auth: Firebase Firestore & Auth',
        'AI Backend: Serverless API (Vercel)'
      ]
    },
    technologies: ['React', 'TypeScript', 'Firebase', 'Firestore', 'Vite'],
    statusText: 'Internal PWA · v1.0.0',
    isPrivateClient: true,
    imagePlaceholderText: 'Tanabrew Finance PWA',
    imageSrc: '/images/tanabrew-finance-preview.webp'
  },
  {
    id: 'tanabrew-web',
    title: 'Tanabrew Web',
    category: 'Creative Web',
    featured: false,
    tagline: 'Official Roastery Storefront & Wholesale Platform',
    description: 'Website resmi Tanabrew Roastery untuk katalog kopi segar, panduan seduh, pemesanan wholesale B2B kafe, dan checkout langsung melalui WhatsApp dengan dukungan dwibahasa (ID/EN).',
    detailedCaseStudy: {
      overview: 'Wajah digital brand Tanabrew Roastery yang mengutamakan fotografi produk bersih, kemudahan cek stok, dan alur pemesanan tanpa friksi.',
      challenge: 'Menampilkan katalog produk beserta varian kemasan dan panduan seduh secara cepat di mobile sekaligus mengarahkan pelanggan B2B/retail ke WhatsApp.',
      solution: 'Frontend modern berbasis React + Vite + Tailwind CSS dengan optimasi gambar WebP, progressive image loading, dan animasi scroll ringan.',
      keyFeatures: [
        'Katalog Kopi Segar & Cek Stok Roastery',
        'Dukungan Bahasa Indonesia & Inggris (ID/EN)',
        'Halaman Wholesale B2B & Panduan Seduh',
        'Keranjang Pesanan Terhubung ke WhatsApp'
      ],
      architecture: [
        'Frontend: React, TypeScript, Tailwind CSS',
        'Media: Optimized WebP & Progressive Loading',
        'Build Tool: Vite'
      ]
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    statusText: 'Live Website',
    liveUrl: 'https://tanabrew-website.vercel.app/',
    githubUrl: 'https://github.com/danialgobel/tanabrew-web',
    instagramUrl: 'https://www.instagram.com/tanabrew.tm/',
    imagePlaceholderText: 'Tanabrew Roastery Official Website',
    imageSrc: '/images/tanabrew-web-preview.webp'
  },
  {
    id: 'khazna',
    title: 'Khazna',
    category: 'Web App',
    featured: false,
    tagline: 'Local-First Photo Expense PWA with MP4 Wrapped Export (v1.5.0)',
    description: 'Jurnal pengeluaran pribadi berbasis foto struk dengan penyimpanan IndexedDB (Dexie), arsitektur local-first PWA yang bisa dipakai offline, dan ekspor video Wrapped 1080×1920 MP4 langsung dari browser.',
    detailedCaseStudy: {
      overview: 'Khazna (خزنة) adalah aplikasi pencatatan pengeluaran harian berbasis foto struk yang dirancang agar tetap cepat, privat, dan bekerja penuh tanpa internet.',
      challenge: 'Banyak aplikasi keuangan butuh akun cloud dan koneksi stabil sehingga lambat dipakai untuk mencatat transaksi kecil harian.',
      solution: 'Membangun local-first PWA dengan React 19, IndexedDB via Dexie, mp4-muxer untuk ekspor video Wrapped 1080×1920, serta unit dan E2E test (Vitest + Playwright).',
      keyFeatures: [
        'Jurnal Pengeluaran Berbasis Foto Struk (Offline IndexedDB / Dexie)',
        'Ekspor Video Wrapped 1080×1920 MP4 via mp4-muxer',
        'Local-First PWA dengan Navigasi FAB Kamera Bulat',
        'Pengujian Otomatis Unit & E2E (Vitest & Playwright)'
      ],
      architecture: [
        'Frontend: React 19, TypeScript, Tailwind CSS, Motion',
        'Storage & Media: Dexie (IndexedDB), mp4-muxer, fflate',
        'Testing & Deploy: Vitest, Playwright, Vercel'
      ]
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    statusText: 'v1.5.0 · Live PWA',
    liveUrl: 'https://khazna-eight-red.vercel.app',
    githubUrl: 'https://github.com/danialgobel/Khazna-',
    imagePlaceholderText: 'Khazna Photo Expense Tracker PWA',
    imageSrc: '/images/khazna-preview.webp'
  },
  {
    id: 'bitchord',
    title: 'BitChord (Custom Fork)',
    category: 'Automation & AI',
    featured: false,
    tagline: 'Rust YouTube Music Client with Smart Lossless Disk Cache',
    description: 'Fork dan pengembangan lanjutan dari BitChord (klien YouTube Music berbasis Rust) dengan tambahan Smart Disk Cache khusus lossless, perbaikan refresh visitorData 403, optimasi streaming engine, dan kontrol cache di Settings.',
    detailedCaseStudy: {
      overview: 'Menyesuaikan klien musik desktop berbasis Rust agar pemutaran audio lossless lebih stabil dan hemat bandwidth melalui mekanisme caching lokal.',
      challenge: 'Error 403 pada visitorData, penguncian cache format opus, dan ketidakstabilan streaming saat memutar lagu berulang kali.',
      solution: 'Menambahkan kebijakan lossless-only caching, refresh visitorData otomatis saat 403, badge indikator kualitas yang lebih jelas, serta kontrol cache di UI Settings (hingga v2.0.5).',
      keyFeatures: [
        'Smart Disk Cache dengan Kebijakan Lossless-Only',
        'Auto-Refresh visitorData saat Error 403',
        'Optimasi Streaming Engine & Indikator Kualitas',
        'Kontrol Cache Terintegrasi di Menu Settings'
      ],
      architecture: [
        'Language: Rust',
        'Focus: Audio Streaming Pipeline & Local Disk Cache',
        'Base: Custom fork of BitChord (upstream credit preserved)'
      ]
    },
    technologies: ['Rust', 'Git', 'GitHub'],
    statusText: 'v2.0.5 · Open Source Fork',
    downloadUrl: 'https://github.com/danialgobel/BitChord/releases/download/v2.0.5/BitChord-Setup-2.0.5.exe',
    downloadLabel: 'Download .exe',
    githubUrl: 'https://github.com/danialgobel/BitChord',
    imagePlaceholderText: 'BitChord Custom Rust Audio Client',
    imageSrc: '/images/bitchord-preview.webp'
  },
  {
    id: 'portofolio-nando',
    title: 'Portofolio Nando',
    category: 'Creative Web',
    featured: false,
    tagline: 'Underwater Diving & Photography Storytelling Portfolio',
    description: 'Website portofolio bertema bawah laut untuk fotografi & ekspedisi menyelam. Menampilkan opening sinematik, indikator kedalaman interaktif, kontrol audio ambient, dan galeri dokumentasi visual.',
    detailedCaseStudy: {
      overview: 'Didesain untuk membawa pengunjung menyelami cerita fotografi bawah laut sejak detik pertama dengan atmosfer visual dan tipografi editorial.',
      challenge: 'Menyajikan foto bawah laut resolusi tinggi dan suasana imersif tanpa mengorbankan kecepatan muat halaman.',
      solution: 'Membangun halaman storytelling responsif dengan transisi halus, optimasi aset, dan deployment di Vercel.',
      keyFeatures: [
        'Hero Sinematik dengan Indikator Kedalaman',
        'Integrasi Kontrol Audio Ambient',
        'Galeri Dokumentasi & Storytelling Scroll'
      ],
      architecture: [
        'Frontend: HTML, CSS, JavaScript',
        'Deployment: Vercel'
      ]
    },
    technologies: ['JavaScript', 'Tailwind CSS', 'GitHub'],
    statusText: 'Live Website',
    liveUrl: 'https://portofolio-nando-eta.vercel.app',
    githubUrl: 'https://github.com/danialgobel/portofolio-nando',
    imagePlaceholderText: 'Portofolio Nando Underwater Photography',
    imageSrc: '/images/portofolio-nando-preview.webp'
  },
  {
    id: 'tiktok-scraping',
    title: 'TikTok Validator Kacery',
    category: 'Automation & AI',
    featured: false,
    tagline: 'Batch TikTok Affiliate Validator (Electron Desktop & Web)',
    description: 'Aplikasi desktop (Electron) dan web untuk memeriksa massal link video TikTok affiliate: memvalidasi followers, views, likes, tagar, dan mention secara otomatis dengan status PASS, REVIEW, atau FAIL.',
    detailedCaseStudy: {
      overview: 'Membantu tim kampanye affiliate memverifikasi belasan hingga puluhan tautan video TikTok tanpa pengecekan manual satu per satu.',
      challenge: 'Pengecekan syarat campaign di banyak link pendek vt.tiktok.com memakan waktu lama dan rawan terlewat.',
      solution: 'Membangun aplikasi Express + Electron (dengan auto-updater) dan versi web Vercel lengkap dengan aturan campaign kustom, badge status, dan panduan interaktif.',
      keyFeatures: [
        'Validasi Massal vt.tiktok.com & URL Penuh',
        'Pengecekan Otomatis Followers, Views, Likes, Tagar & Mention',
        'Status Instan PASS / REVIEW / FAIL per Video',
        'Build Desktop Windows (Electron + Auto-Updater) & Web'
      ],
      architecture: [
        'Desktop & Server: Electron, Express, Node.js',
        'Deployment: Vercel & electron-builder'
      ]
    },
    technologies: ['JavaScript', 'Node.js', 'GitHub'],
    statusText: 'v1.1.2 · Electron + Web',
    liveUrl: 'https://pekerjaankacery.vercel.app',
    githubUrl: 'https://github.com/danialgobel/tiktok-Scraping-kacery',
    imagePlaceholderText: 'TikTok Validator Kacery',
    imageSrc: '/images/tiktok-scraping-preview.webp'
  },
  {
    id: 'satset-web',
    title: 'Satsetwel',
    category: 'Creative Web',
    featured: false,
    tagline: 'Creative Collective & Cinematic Archive Platform',
    description: 'Platform arsip digital dan showcase interaktif untuk kolektif kreatif Satsetwell. Menggabungkan visual editorial, video storytelling, galeri interaktif berbasis scroll, dan integrasi audio ambient.',
    detailedCaseStudy: {
      overview: 'Satsetwel dirancang sebagai ruang arsip digital dan rumah kreatif bersama yang memadukan storytelling emosional dan kurasi dokumentasi perjalanan.',
      challenge: 'Menyajikan kurasi dokumentasi foto, video sinematik, dan pemutar audio ambient tanpa membebani performa browser.',
      solution: 'Membangun antarmuka interaktif berbasis React 19, Tailwind CSS v4, dan Motion dengan optimasi aset media di edge network.',
      keyFeatures: [
        'Cinematic Hero Section dengan Video Background',
        'Scroll-Triggered Archive Gallery & Lightbox',
        'Ambient Audio Player & Video Player Modal',
        'Member Directory Interaktif'
      ],
      architecture: [
        'Frontend: React 19, TypeScript, Tailwind CSS v4',
        'Motion Engine: Motion',
        'Hosting: Vercel'
      ]
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    statusText: 'Live Website',
    liveUrl: 'https://satset-web.vercel.app/',
    imagePlaceholderText: 'Satsetwel Creative Collective & Archive',
    imageSrc: '/images/satset-web-preview.webp'
  },
  {
    id: 'lensa-shafa',
    title: 'Lensa Shafa',
    category: 'Agency Website',
    featured: false,
    tagline: 'Cinematic Umrah Video & Photography Vendor Portfolio',
    description: 'Website monokrom sinematik untuk vendor dokumentasi video 4K dan foto umroh. Menampilkan rincian paket layanan, showreel, galeri dokumentasi, serta booking cepat melalui WhatsApp.',
    detailedCaseStudy: {
      overview: 'Portofolio dan landing page resmi Lensa Shafa yang mengusung estetika fotografi monokrom mewah (hitam pekat, Cinzel & Playfair Display).',
      challenge: 'Menghadirkan nuansa eksklusif sinematik sekaligus menjaga informasi paket dan tombol konsultasi WhatsApp mudah diakses di ponsel.',
      solution: 'Membangun halaman editorial gelap dengan smooth scrolling, hierarki tipografi kontras tinggi, dan jalur booking WhatsApp satu klik.',
      keyFeatures: [
        'Katalog Paket Video Sinematik 4K & Foto Umroh',
        'Desain Luxury Monochrome (Cinzel & Playfair Display)',
        'Direct One-Click WhatsApp Booking'
      ],
      architecture: [
        'Frontend: HTML, CSS, JavaScript',
        'Deployment: Vercel'
      ]
    },
    technologies: ['JavaScript', 'Tailwind CSS', 'GitHub'],
    statusText: 'Live Website',
    liveUrl: 'https://lensa-shafa.vercel.app/',
    githubUrl: 'https://github.com/danialgobel/Lensa-Shafa',
    imagePlaceholderText: 'Lensa Shafa Cinematic Umrah Vendor',
    imageSrc: '/images/lensa-shafa-preview.webp'
  },
  {
    id: 'nostra-caffe',
    title: 'Nostra-Caffe',
    category: 'Web App',
    featured: false,
    tagline: 'Digital Menu & Cafe Web Platform',
    description: 'Platform web dan katalog menu digital interaktif untuk Nostra-Caffe (Noka Nostra Kaff). Dilengkapi navigasi kategori menu, integrasi lokasi, serta portal akses Admin/Kasir.',
    detailedCaseStudy: {
      overview: 'Aplikasi web untuk coffee shop yang memudahkan pelanggan menjelajahi menu digital secara interaktif tanpa harus mengunduh file PDF.',
      challenge: 'Pelanggan membutuhkan akses menu yang cepat di smartphone tanpa lag serta kemudahan navigasi ke lokasi fisik.',
      solution: 'Membangun web app React, Vite, dan Tailwind CSS dengan pengelompokan menu interaktif dan tautan lokasi.',
      keyFeatures: [
        'Katalog Menu Digital Multi-Kategori',
        'Navigasi Responsif Mobile & Desktop',
        'Integrasi Lokasi Google Maps & Portal Admin/Kasir'
      ],
      architecture: [
        'Frontend: React, TypeScript, Tailwind CSS',
        'Build Tool: Vite',
        'Deployment: Vercel'
      ]
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    statusText: 'Live Website',
    liveUrl: 'https://nostra-caffe.vercel.app/',
    imagePlaceholderText: 'Nostra-Caffe Modern Digital Menu',
    imageSrc: '/images/nostra-caffe-preview.webp'
  },
  {
    id: 'anisatu-shine',
    title: 'Anisatu Shine',
    category: 'Agency Website',
    featured: false,
    tagline: 'Minimalist Personal CV & Profile Website',
    description: 'Website profil dan curriculum vitae interaktif untuk tenaga kesehatan profesional (Anisatul Maghfiroh). Menyajikan riwayat pendidikan, pengalaman, keterampilan, dan sertifikasi secara rapi.',
    detailedCaseStudy: {
      overview: 'Digitalisasi profil profesional dalam bentuk web satu halaman yang bersih, mudah dibaca perekrut, dan ringan dibuka dari perangkat apa pun.',
      challenge: 'Menampilkan informasi CV yang cukup banyak tetap ringkas dan terstruktur tanpa terlihat penuh sesak.',
      solution: 'Membangun navigasi per bagian (Profil, Pendidikan, Pengalaman, Keterampilan, Sertifikasi) berbasis TypeScript dan deployment cepat di Vercel.',
      keyFeatures: [
        'Navigasi Section Terstruktur & Responsif',
        'Tampilan CV Bersih & Ramah Perekrut',
        'Loading Ringan di Perangkat Mobile'
      ],
      architecture: [
        'Frontend: React, TypeScript, Tailwind CSS',
        'Deployment: Vercel'
      ]
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    statusText: 'Live Website',
    liveUrl: 'https://anisatu-shine.vercel.app',
    githubUrl: 'https://github.com/danialgobel/anisatu-shine',
    imagePlaceholderText: 'Anisatu Shine Personal Profile Website',
    imageSrc: '/images/anisatu-shine-preview.webp'
  }
];

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    categoryName: 'Core Web & Frontend',
    description: 'Fondasi arsitektur web modern yang responsif, terstruktur, dan type-safe.',
    skills: [
      { name: 'TypeScript', category: 'Language', iconKey: 'typescript', level: 'Daily Driver', highlight: 'Strict Typing & Scalability' },
      { name: 'JavaScript', category: 'Language', iconKey: 'javascript', level: 'Advanced', highlight: 'ESNext & Async Architecture' },
      { name: 'React', category: 'Frontend', iconKey: 'react', level: 'Production', highlight: 'Hooks, State & Component Design' },
      { name: 'Vite', category: 'Build Tool', iconKey: 'vite', level: 'Fast Dev', highlight: 'Lightning Fast Bundling' },
      { name: 'Tailwind CSS', category: 'Styling', iconKey: 'tailwindcss', level: 'Proficient', highlight: 'Utility-first & Bespoke Design' }
    ]
  },
  {
    categoryName: 'Mobile, Native & Cloud',
    description: 'Pengembangan aplikasi Android native, klien cross-platform, Rust tooling, dan backend Firebase.',
    skills: [
      { name: 'Kotlin', category: 'Native Android', iconKey: 'kotlin', level: 'Project', highlight: 'Jetpack Compose & AlarmManager' },
      { name: 'Android', category: 'Mobile Platform', iconKey: 'android', level: 'Application', highlight: 'Native & Client Apps' },
      { name: 'iOS', category: 'Mobile Platform', iconKey: 'ios', level: 'Application', highlight: 'Mobile Packaging & UX' },
      { name: 'Firebase', category: 'BaaS & Cloud', iconKey: 'firebase', level: 'Production', highlight: 'Auth, Storage & Cloud Services' },
      { name: 'Firestore', category: 'NoSQL Database', iconKey: 'firestore', level: 'Production', highlight: 'Realtime Data & Security Rules' },
      { name: 'Node.js', category: 'Backend & Runtime', iconKey: 'nodejs', level: 'Core', highlight: 'Tooling, APIs & Automation' },
      { name: 'Rust', category: 'Systems', iconKey: 'rust', level: 'Fork/Custom', highlight: 'Audio Client & Caching' }
    ]
  },
  {
    categoryName: 'Creative Technology & Tooling',
    description: 'Kombinasi desain antarmuka, version control, dan 3 tahun produksi video desktop.',
    skills: [
      { name: 'CapCut', category: 'Video Editing', iconKey: 'capcut', level: '3+ Years Desktop', highlight: 'Video Pacing, Motion, Content Creation' },
      { name: 'Figma', category: 'UI/UX Design', iconKey: 'figma', level: 'Prototyping', highlight: 'Wireframes, Design Systems & Handoff' },
      { name: 'Git', category: 'Version Control', iconKey: 'git', level: 'Workflow', highlight: 'Branching, Clean Commits & Merges' },
      { name: 'GitHub', category: 'Collaboration', iconKey: 'github', level: 'CI/CD & Repos', highlight: 'Repository & Code Management' }
    ]
  }
];

export const CREATIVE_EXPERIENCE = {
  title: 'Video Editing & Content Creation',
  experienceDuration: '3+ Tahun Pengalaman',
  primaryTool: 'CapCut Desktop',
  description: 'Di luar penulisan kode, saya telah mendalami video editing selama lebih dari 3 tahun menggunakan CapCut Desktop. Keahlian ini memungkinkan saya menyusun footage, mengatur ritme narasi (pacing), merancang motion visual sederhana, serta memproduksi konten promosi dan media sosial yang rapi dan komunikatif.',
  capabilities: [
    { title: 'Timeline Precision & Pacing', desc: 'Pemotongan ritmis yang menjaga retensi penonton dan kejelasan cerita.' },
    { title: 'Visual Motion & Typography', desc: 'Penerapan animasi teks, transisi halus, dan hierarki grafis informatif.' },
    { title: 'Brand & Promotional Videos', desc: 'Produksi video promosi produk (seperti Tanabrew) dan materi kampanye digital.' },
    { title: 'High-Bitrate Export & Quality', desc: 'Workflow ekspor terkalibrasi untuk YouTube, Instagram Reels, dan TikTok.' }
  ]
};

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', label: 'github.com/danialgobel', href: 'https://github.com/danialgobel', iconName: 'github', isAvailable: true },
  { platform: 'Instagram', label: '@danialgobell', href: 'https://www.instagram.com/danialgobell/', iconName: 'instagram', isAvailable: true },
  { platform: 'TikTok', label: '@danialgobelll', href: 'https://www.tiktok.com/@danialgobelll', iconName: 'tiktok', isAvailable: true },
  { platform: 'Google Email', label: 'danialgobel26@gmail.com', href: 'mailto:danialgobel26@gmail.com', iconName: 'gmail', isAvailable: true }
];
