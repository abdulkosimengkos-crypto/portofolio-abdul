import type {
  CreatorCredentials,
  PortfolioCategory,
  PortfolioStoreData,
} from '../types/portfolio';

/**
 * =============================================================================
 * KONFIGURASI AKUN PEMBUAT (ADMIN LOGIN) — TANPA SERVER (LOCALSTORAGE)
 * Anda dapat mengganti email & kata sandi default di bawah ini kapan saja,
 * atau mengubahnya langsung melalui menu "Backup & Akun" di Dashboard Pembuat.
 * =============================================================================
 */
export const DEFAULT_CREATOR_CREDENTIALS: CreatorCredentials = {
  email: 'abdulkosimengkos@gmail.com',
  password: 'abdulkosimengkosjaya789',
};

export const STORAGE_KEYS = {
  DATA: 'ak_portfolio_data_v1',
  AUTH: 'ak_portfolio_creator_session_v1',
  CREDENTIALS: 'ak_portfolio_creator_creds_v1',
  THEME: 'ak_portfolio_theme',
  LANG: 'ak_portfolio_lang',
} as const;

export const CATEGORY_LABELS: Record<
  'all' | PortfolioCategory,
  { id: string; en: string }
> = {
  all: { id: 'Semua', en: 'All' },
  digital: { id: 'Digital & Konten', en: 'Digital & Content' },
  livestream: { id: 'Live Streaming', en: 'Live Streaming' },
  video: { id: 'Video Editing', en: 'Video Editing' },
  office: { id: 'Admin Kantor', en: 'Office Admin' },
  drafting: { id: 'Gambar Teknik', en: 'Technical Drafting' },
};

export const DEFAULT_PORTFOLIO_DATA: PortfolioStoreData = {
  profile: {
    fullName: 'Abdul Kosim',
    nicknames: 'Jaya / Engkos Jaya',
    photoUrl: '/assets/aistudio/ABDUL_KOSIM__1__fa3a3e22.jpeg',
    cvImageUrl: '/assets/extracted/cert_cv.jpg',
    cvPdfUrl: '/assets/aistudio/CV_Abdul_Kosim__1__4649fc3b.pdf',
    taglineId:
      'Mahasiswa Teknik Industri (Kelas Malam) Universitas Pamulang | Siap Bekerja, Magang, & Melayani Jasa Kreatif/Teknis dengan Biaya Terjangkau.',
    taglineEn:
      'Industrial Engineering Student (Evening Class) at Pamulang University | Ready for Work, Internships, & Affordable Creative/Technical Services.',
    aboutSummaryId:
      'Lulusan SMA Negeri 1 Subang Kuningan (2023–2026) yang disiplin, serbabisa, dan cepat belajar. Saat ini sedang menempuh kuliah malam S1 Teknik Industri di Universitas Pamulang. Menguasai kombinasi administrasi digital, produksi konten kreatif, live streaming toko, hingga teknis mekanik otomotif dan gambar teknik CAD.',
    aboutSummaryEn:
      'Disciplined, versatile, and fast-learning graduate of SMA Negeri 1 Subang Kuningan (2023–2026). Currently pursuing an evening Bachelor degree in Industrial Engineering at Pamulang University. Combining digital administration, creative content production, store live streaming, automotive mechanics, and CAD technical drafting.',
    valueNoteId:
      'Karena saat ini aktif kuliah malam, waktu pagi hingga sore sangat fleksibel untuk peluang kerja full-time, sistem shift, magang, maupun membantu proyek UMKM & perorangan dengan biaya yang ramah di kantong.',
    valueNoteEn:
      'With evening classes in place, daytime hours are highly flexible for full-time jobs, shift work, internships, and helping SMEs or individuals with student-friendly service rates.',
    availabilityId: 'Siap Bekerja Segera · Full-time / Shift / Magang / Freelance',
    availabilityEn: 'Available Immediately · Full-time / Shift / Internship / Freelance',
    roles: [
      {
        id: 'role-digital',
        titleId: 'Spesialis Digital',
        titleEn: 'Digital Specialist',
        detailId: 'Administrasi digital, transaksi BRILink & pengelolaan konten',
        detailEn: 'Digital administration, BRILink transactions & content ops',
      },
      {
        id: 'role-creator',
        titleId: 'Kreator Konten',
        titleEn: 'Content Creator',
        detailId: 'YouTube: 2.000+ Subscribers organik',
        detailEn: 'YouTube: 2,000+ organic subscribers',
      },
      {
        id: 'role-live',
        titleId: 'Host Live Streaming Toko',
        titleEn: 'Live Streamer & Host',
        detailId: 'Pengalaman live streaming promosi toko sendiri',
        detailEn: 'Hands-on experience hosting live sales streams',
      },
      {
        id: 'role-video',
        titleId: 'Editor Video',
        titleEn: 'Video Editor',
        detailId: 'CapCut, Canva, Marker Pro',
        detailEn: 'CapCut, Canva, Marker Pro',
      },
      {
        id: 'role-admin',
        titleId: 'Admin Kantor',
        titleEn: 'Office Administrator',
        detailId: 'Microsoft Office Intermediate (25 JP)',
        detailEn: 'Microsoft Office Intermediate (25 Training Hours)',
      },
      {
        id: 'role-drafter',
        titleId: 'Juru Gambar Teknik & Bangunan',
        titleEn: 'Technical Drafter',
        detailId: 'SolidWorks, AutoCAD, FreeCAD',
        detailEn: 'SolidWorks, AutoCAD, FreeCAD',
      },
    ],
    education: [
      {
        id: 'edu-unpam',
        institution: 'Universitas Pamulang (UNPAM)',
        programId: 'S1 Teknik Industri · Kelas Malam',
        programEn: 'B.Eng. Industrial Engineering · Evening Class',
        period: '2026 – Sekarang',
        noteId: 'Tangerang Selatan',
        noteEn: 'South Tangerang',
      },
      {
        id: 'edu-sman',
        institution: 'SMA Negeri 1 Subang',
        programId: 'Sekolah Menengah Atas',
        programEn: 'Senior High School',
        period: '2023 – 2026',
        noteId: 'Kuningan, Jawa Barat · Ketua Kelas & Juara 3 Vokal Pop Sunda',
        noteEn: 'Kuningan, West Java · Class President & 3rd Place Pop Sunda Vocal',
      },
      {
        id: 'edu-smpn',
        institution: 'SMP Negeri 1 Subang',
        programId: 'Sekolah Menengah Pertama',
        programEn: 'Junior High School',
        period: '2020 – 2023',
        noteId: 'Kuningan, Jawa Barat · Ketua Kelas & Pendukung Rekor MURI 2021',
        noteEn: 'Kuningan, West Java · Class President & MURI Record Contributor 2021',
      },
      {
        id: 'edu-sdn',
        institution: 'SD Negeri Bangun Jaya',
        programId: 'Sekolah Dasar',
        programEn: 'Elementary School',
        period: '2014 – 2020',
        noteId: 'Kuningan, Jawa Barat',
        noteEn: 'Kuningan, West Java',
      },
    ],
    experiences: [
      {
        id: 'exp-ketua-kelas',
        roleId: 'Ketua Kelas (6 Tahun Berturut-turut)',
        roleEn: 'Class President (6 Consecutive Years)',
        organization: 'SMP Negeri 1 & SMA Negeri 1 Subang',
        period: '2020 – 2026',
        pointsId: [
          'Mengoordinasi kegiatan kelas dan menjembatani komunikasi antara sekolah, guru, serta seluruh rekan siswa selama 6 tahun berturut-turut.',
          'Menjaga kedisiplinan anggota kelas dan memastikan kelancaran informasi akademik sehingga tercipta lingkungan belajar yang kondusif.',
        ],
        pointsEn: [
          'Coordinated class activities and bridged communication between school staff, teachers, and classmates consistently for 6 consecutive years.',
          'Maintained class discipline and ensured clear academic updates to foster a productive learning environment.',
        ],
      },
      {
        id: 'exp-ketua-kelompok',
        roleId: 'Ketua Kelompok Tugas',
        roleEn: 'Academic Project Team Lead',
        organization: 'SMP & SMA — Berbagai Mata Pelajaran',
        period: '2020 – 2026',
        pointsId: [
          'Memimpin koordinasi anggota tim, membagi tugas secara terstruktur, dan memastikan proyek selesai tepat waktu sesuai standar kualitas.',
        ],
        pointsEn: [
          'Led team coordination, delegated responsibilities fairly, and delivered structured academic projects on time.',
        ],
      },
      {
        id: 'exp-brilink',
        roleId: 'Agen BRILink & Operasional Transaksi Digital',
        roleEn: 'BRILink Agent & Digital Transaction Operator',
        organization: 'Layanan Keuangan Masyarakat Sekitar',
        period: 'Pengalaman Praktis',
        pointsId: [
          'Menangani transaksi keuangan digital masyarakat meliputi transfer, tarik tunai, pembayaran tagihan, dan pencatatan harian secara teliti.',
        ],
        pointsEn: [
          'Handled local community digital banking transactions including transfers, cash withdrawals, bill payments, and accurate daily reconciliation.',
        ],
      },
      {
        id: 'exp-teknik',
        roleId: 'Mekanik Motor, Kelistrikan & Operasional Layanan',
        roleEn: 'Motorcycle/Electrical Technician & Customer Service',
        organization: 'Teknis Lapangan & Live Streaming Toko',
        period: 'Pengalaman Praktis',
        pointsId: [
          'Berpengalaman perawatan mekanik motor, sistem kelistrikan, termostat & pompa air, pelayanan pelanggan, waiters & operasional restoran, serta host live streaming toko sendiri.',
        ],
        pointsEn: [
          'Hands-on experience in motorcycle mechanics, electrical systems, thermostats & water pumps, customer service, restaurant operations, and hosting live store broadcasts.',
        ],
      },
    ],
    skillGroups: [
      {
        id: 'skill-office',
        titleId: 'Administrasi & Perkantoran',
        titleEn: 'Office & Administration',
        items: [
          'Microsoft Excel (VLOOKUP, Pivot Table, Dashboard, VBA Macro)',
          'Microsoft Word & Surat-Menyurat',
          'Microsoft PowerPoint & Presentasi',
          'Google Docs & Google Sheets',
          'Pengarsipan & Manajemen Dokumen',
          'Sistem 5S & Kebersihan Kerja',
        ],
      },
      {
        id: 'skill-creative',
        titleId: 'Digital, Kreatif & CAD',
        titleEn: 'Digital, Creative & CAD',
        items: [
          'Video Editing (CapCut, Canva, Marker Pro)',
          'Produksi Konten YouTube (2.000+ Subscribers)',
          'Kameramen & Live Streaming Toko',
          'Desain Grafis Dasar (Canva)',
          'SolidWorks, AutoCAD & FreeCAD (Dasar / Drafting)',
        ],
      },
      {
        id: 'skill-tech',
        titleId: 'Teknis, Layanan & Karakter',
        titleEn: 'Technical, Service & Work Ethic',
        items: [
          'Mekanik Motor & Kelistrikan',
          'Termostat & Pompa Air',
          'Agen BRILink & Transaksi Digital',
          'Customer Service & Operasional Restoran',
          'Bahasa Indonesia (Fasih) · Bahasa Inggris (TOEFL 493)',
          'Jujur · Pekerja Keras · Teliti · Cepat Belajar · Komunikatif',
        ],
      },
    ],
  },

  services: [
    {
      id: 'srv-drafting',
      number: '01',
      titleId: 'Gambar Teknik & Desain Bangunan/Produk',
      titleEn: 'Technical Drafting & Building/Product CAD',
      priceLabelId: 'Tarif Mahasiswa · Negosiasi Hemat',
      priceLabelEn: 'Student-Friendly · Budget Negotiation',
      descriptionId:
        'Bantu gambar denah rumah, tata letak toko, renovasi ringan, maupun pemodelan 3D CAD komponen produk untuk UMKM, tukang, dan kebutuhan presentasi.',
      descriptionEn:
        'Drafting house floor plans, shop layouts, minor renovation drawings, and 3D CAD product parts for small businesses, builders, and presentations.',
      deliverablesId: [
        'Denah 2D rumah, ruko, atau renovasi ringan',
        'Pemodelan 3D komponen sederhana & dimensi jelas',
        'Output siap cetak PDF, JPG, atau file kerja CAD',
      ],
      deliverablesEn: [
        '2D floor plans for homes, shops, or light renovations',
        'Simple 3D part modeling with clear dimensions',
        'Print-ready PDF, JPG, or native CAD files',
      ],
      tools: 'SolidWorks · AutoCAD · FreeCAD',
      icon: 'drafting',
    },
    {
      id: 'srv-live',
      number: '02',
      titleId: 'Live Streaming Toko & Host Promosi',
      titleEn: 'Store Live Streaming & Product Host',
      priceLabelId: 'Per Sesi / Paket Mingguan Terjangkau',
      priceLabelEn: 'Affordable Per-Session / Weekly Plan',
      descriptionId:
        'Berpengalaman melakukan live streaming toko sendiri. Siap menjadi host yang komunikatif, setup kamera sederhana, dan membantu promosi produk secara langsung.',
      descriptionEn:
        'Experienced running live sales broadcasts for my own shop. Ready to host engaging streams, handle camera setup, and showcase products live.',
      deliverablesId: [
        'Hosting live interaktif (TikTok / Shopee / IG)',
        'Penataan pencahayaan & sudut kamera HP/PC',
        'Menjawab komentar & mengarahkan checkout rapi',
      ],
      deliverablesEn: [
        'Interactive live hosting (TikTok / Shopee / IG)',
        'Practical smartphone/PC lighting & camera framing',
        'Comment moderation & clear checkout guidance',
      ],
      tools: 'TikTok Live · Shopee Live · Camera Setup',
      icon: 'livestream',
    },
    {
      id: 'srv-video',
      number: '03',
      titleId: 'Video Editing & Konten Kreator',
      titleEn: 'Video Editing & Content Creation',
      priceLabelId: 'Mulai Ramah Kantong untuk UMKM',
      priceLabelEn: 'SME-Friendly Pricing',
      descriptionId:
        'Pengeditan video promosi produk, konten YouTube, TikTok, dan Reels yang rapi, berirama, dilengkapi subtitle/musik, serta thumbnail menarik.',
      descriptionEn:
        'Clean, well-paced editing for product promos, YouTube videos, TikToks, and Reels with clear subtitles, music sync, and eye-catching thumbnails.',
      deliverablesId: [
        'Cut rapi, transisi halus, musik & teks subtitle',
        'Optimasi format vertikal (9:16) & landscape (16:9)',
        'Desain thumbnail & grafis pendukung di Canva',
      ],
      deliverablesEn: [
        'Clean cuts, smooth transitions, audio & subtitles',
        'Vertical (9:16) & landscape (16:9) optimization',
        'Thumbnail & supporting graphics via Canva',
      ],
      tools: 'CapCut · Canva · Marker Pro',
      icon: 'video',
    },
    {
      id: 'srv-office',
      number: '04',
      titleId: 'Administrasi Kantor & Input Data',
      titleEn: 'Office Administration & Data Entry',
      priceLabelId: 'Fleksibel Per Tugas / Bulanan',
      priceLabelEn: 'Flexible Per-Task / Monthly',
      descriptionId:
        'Solusi rapi untuk input data, laporan Excel dengan rumus otomatis, pembuatan surat/proposal Word, slide presentasi PowerPoint, serta pengarsipan Google Sheets.',
      descriptionEn:
        'Reliable help with data entry, automated Excel reports, Word letters/proposals, PowerPoint pitch decks, and organized Google Sheets archives.',
      deliverablesId: [
        'Laporan Excel, VLOOKUP, Pivot Table & Dashboard',
        'Format surat resmi, dokumen Word & PowerPoint',
        'Input data rapi & arsip digital Google Drive/Sheets',
      ],
      deliverablesEn: [
        'Excel reports, VLOOKUP, Pivot Tables & Dashboards',
        'Formal letters, Word documents & PowerPoint slides',
        'Clean data entry & Google Drive/Sheets archiving',
      ],
      tools: 'Excel · Word · PowerPoint · Google Sheets',
      icon: 'office',
    },
  ],

  portfolio: [
    {
      id: 'pf-youtube',
      titleId: 'Channel YouTube: abdulkosim ej channel',
      titleEn: 'YouTube Channel: abdulkosim ej channel',
      category: 'digital',
      year: '2020 – 2026',
      clientOrContext: '2.000+ Subscribers Organik',
      descriptionId:
        'Membangun dan mengelola channel YouTube mandiri hingga mencapai lebih dari 2.000 subscriber organik melalui produksi ide, pengambilan gambar, pengeditan video, serta konsistensi unggahan.',
      descriptionEn:
        'Built and grew an independent YouTube channel past 2,000 organic subscribers through self-directed ideation, filming, video editing, and consistent publishing.',
      tools: 'YouTube Studio · CapCut · Canva',
      visualVariant: 'youtube',
      linkUrl: 'https://www.youtube.com/results?search_query=abdulkosim+ej+channel',
      featured: true,
    },
    {
      id: 'pf-office-dashboard',
      titleId: 'Dashboard & Mini Project Microsoft Office Bootcamp',
      titleEn: 'Microsoft Office Bootcamp Dashboard & Mini Project',
      category: 'office',
      year: '2026',
      clientOrContext: 'Karirnex · 25 JP · Intermediate',
      descriptionId:
        'Proyek akhir 7 jam dan rangkaian latihan 18 jam mencakup rumus Excel lanjutan (IF, COUNT, VLOOKUP/INDEX-MATCH), validasi data, Pivot Table, dashboard laporan interaktif, VBA Macro dasar, serta Word & PowerPoint.',
      descriptionEn:
        '7-hour mini project and 18 hours of intensive labs covering Excel formulas (IF, COUNT, VLOOKUP/INDEX-MATCH), data validation, Pivot Tables, interactive dashboards, introductory VBA Macro, Word, and PowerPoint.',
      tools: 'Microsoft Excel · VBA Macro · Word · PowerPoint',
      imageUrl: '/assets/extracted/cert_mos_transcript.jpg',
      visualVariant: 'office',
      linkUrl: '/assets/aistudio/ABDUL_KOSIM-bootcamp-sertifikasi-microsoft-office-excel-word-power-point-specialist__1__ea94129c.pdf',
      featured: true,
    },
    {
      id: 'pf-livestream',
      titleId: 'Host & Operasional Live Streaming Toko',
      titleEn: 'Store Live Streaming Hosting & Operations',
      category: 'livestream',
      year: '2025 – 2026',
      clientOrContext: 'Pengalaman Toko Sendiri',
      descriptionId:
        'Mengatur setup kamera dan pencahayaan sederhana, membawakan sesi live streaming produk secara komunikatif, menjawab pertanyaan pembeli secara real-time, serta mengarahkan pesanan dengan rapi.',
      descriptionEn:
        'Managed practical camera and lighting setups, hosted live product sessions, answered viewer questions in real time, and guided orders clearly.',
      tools: 'Live Commerce · Smartphone Rig · Komunikasi Pelanggan',
      visualVariant: 'livestream',
      featured: false,
    },
    {
      id: 'pf-muri-film',
      titleId: 'Kontribusi Film Pendek Edukasi — Rekor MURI',
      titleEn: 'Educational Short Film — MURI Record Event',
      category: 'video',
      year: '2021',
      clientOrContext: 'BBPOM Bandung & Kwarda Pramuka Jabar',
      descriptionId:
        'Berpartisipasi mendukung pencapaian Rekor MURI "Gebyar KIE Lomba Film Pendek Obat dan Makanan" bersama BBPOM di Bandung dan Kwartir Daerah Gerakan Pramuka Jawa Barat.',
      descriptionEn:
        'Supported the MURI Record-breaking "Gebyar KIE Short Film Competition on Medicine & Food Safety" organized by BBPOM Bandung and West Java Scout Council.',
      tools: 'Produksi Film Pendek · Edukasi Publik',
      imageUrl: '/assets/extracted/cert_muri_2021.jpg',
      visualVariant: 'film',
      featured: false,
    },
    {
      id: 'pf-video-editing',
      titleId: 'Produksi Video Pendek, Musik & Promosi UMKM',
      titleEn: 'Short-Form, Music & SME Promo Video Editing',
      category: 'video',
      year: '2023 – 2026',
      clientOrContext: 'Konten Mandiri & Jasa Kreatif',
      descriptionId:
        'Layanan dan portofolio pengeditan video vertikal untuk TikTok/Reels serta konten musik/vlog YouTube dengan sinkronisasi audio rapi, teks subtitle jelas, dan kemasan visual modern.',
      descriptionEn:
        'Editing workflow for vertical TikTok/Reels promos and YouTube music/vlog videos featuring clean audio sync, clear subtitles, and crisp visual pacing.',
      tools: 'CapCut · Canva · Marker Pro',
      visualVariant: 'video',
      featured: false,
    },
    {
      id: 'pf-cad-drafting',
      titleId: 'Gambar Teknik 2D & Pemodelan 3D CAD Dasar',
      titleEn: '2D Technical Drafting & Basic 3D CAD Modeling',
      category: 'drafting',
      year: '2026',
      clientOrContext: 'Layanan Mahasiswa Teknik Industri',
      descriptionId:
        'Menerima pembuatan denah sederhana rumah/toko, layout renovasi ringan, serta sketsa pemodelan komponen 3D menggunakan SolidWorks, AutoCAD, dan FreeCAD sebagai bekal perkuliahan Teknik Industri dan kebutuhan klien UMKM.',
      descriptionEn:
        'Delivering practical home/shop floor plans, light renovation layouts, and basic 3D part modeling using SolidWorks, AutoCAD, and FreeCAD alongside Industrial Engineering coursework.',
      tools: 'SolidWorks · AutoCAD · FreeCAD',
      visualVariant: 'drafting',
      featured: false,
    },
  ],

  achievements: [
    {
      id: 'ach-toefl-2026',
      titleId: 'TOEFL Prediction — Skor 493',
      titleEn: 'TOEFL Prediction — Score 493',
      issuer: 'Language Training Centre · Yayasan Pengembangan Adi Pratama',
      dateLabel: '12 Feb 2026',
      category: 'language',
      scoreOrLevel: '493 / 677',
      certificateNo: 'LTC/ETP-FL/2026/12226352',
      breakdown: [
        { label: 'Listening', value: '34' },
        { label: 'Structure', value: '55' },
        { label: 'Reading', value: '59' },
        { label: 'Overall', value: '493' },
      ],
      descriptionId:
        'Sertifikat resmi English Testing Program as a Foreign Language (ETP-FL). Menunjukkan lonjakan signifikan +156 poin dibandingkan hasil TOEFL Prediction Agustus 2023 (337 → 493).',
      descriptionEn:
        'Official English Testing Program as a Foreign Language (ETP-FL) certificate. Demonstrates a significant +156-point gain over the August 2023 score (337 → 493).',
      imageUrl: '/assets/extracted/cert_toefl_2026.jpg',
      pdfUrl: '/assets/aistudio/prestasi_abdul_kosim_ad978e91.pdf',
      highlight: true,
    },
    {
      id: 'ach-mos-2026',
      titleId: 'Microsoft Office Specialist Bootcamp — Intermediate',
      titleEn: 'Microsoft Office Specialist Bootcamp — Intermediate',
      issuer: 'Karirnex by PT Ebiz Karisma Internasional',
      dateLabel: 'Agustus 2026',
      category: 'it',
      scoreOrLevel: 'INTERMEDIATE · 25 JP',
      certificateNo: '2384/B-9/22MOS9/KRX/VIII/2026',
      validUntil: '29 Agustus 2027',
      breakdown: [
        { label: 'Materi', value: '18 Jam' },
        { label: 'Mini Project', value: '7 Jam' },
        { label: 'Total JP', value: '25 JP' },
        { label: 'Level', value: 'Intermediate' },
      ],
      descriptionId:
        'Sertifikasi Excel, Word & PowerPoint (10–24 Agustus 2026) mencakup rumus lanjutan, VLOOKUP/INDEX-MATCH, Validasi Data, Pivot Tables, Dashboard Interaktif, dan VBA Macro.',
      descriptionEn:
        'Excel, Word & PowerPoint certification (10–24 August 2026) covering advanced formulas, VLOOKUP/INDEX-MATCH, Data Validation, Pivot Tables, Interactive Dashboards, and VBA Macro.',
      imageUrl: '/assets/extracted/cert_mos_front.jpg',
      secondaryImageUrl: '/assets/extracted/cert_mos_transcript.jpg',
      secondaryImageLabel: 'Transkrip 25 JP / Transcript',
      pdfUrl: '/assets/aistudio/ABDUL_KOSIM-bootcamp-sertifikasi-microsoft-office-excel-word-power-point-specialist__1__ea94129c.pdf',
      highlight: true,
    },
    {
      id: 'ach-toefl-2023',
      titleId: 'TOEFL Prediction — Skor 337 (Baseline)',
      titleEn: 'TOEFL Prediction — Score 337 (Baseline)',
      issuer: 'Education Service Foundation (ELTA)',
      dateLabel: '10 Agu 2023',
      category: 'language',
      scoreOrLevel: '337',
      certificateNo: 'ESF/ELTA/2023/10823144',
      breakdown: [
        { label: 'Listening', value: '31' },
        { label: 'Structure', value: '35' },
        { label: 'Reading', value: '35' },
        { label: 'Overall', value: '337' },
      ],
      descriptionId:
        'Dokumentasi tolok ukur awal kemampuan Bahasa Inggris pada Agustus 2023 sebagai bukti nyata perkembangan belajar yang konsisten hingga mencapai skor 493 pada Februari 2026.',
      descriptionEn:
        'August 2023 baseline English test documenting consistent self-improvement from 337 to 493 by February 2026.',
      imageUrl: '/assets/extracted/cert_toefl_2023.jpg',
      pdfUrl: '/assets/aistudio/prestasi_abdul_kosim_ad978e91.pdf',
    },
    {
      id: 'ach-porseni-2025',
      titleId: 'Juara 3 (Putra) Lomba Vokal Pop Sunda',
      titleEn: '3rd Place (Men) Pop Sunda Vocal Competition',
      issuer: 'OSIS SMA Negeri 1 Subang Kuningan (PORSENI 2025)',
      dateLabel: '18–23 Jun 2025',
      category: 'award',
      scoreOrLevel: 'Juara 3 / 3rd Place',
      descriptionId:
        'Meraih Juara 3 kategori putra dalam ajang PORSENI SMAN 1 Subang Kuningan bertema "Bersatu dalam Sportivitas wujudkan SMANISKU Maju".',
      descriptionEn:
        'Won 3rd place in the men’s category at PORSENI 2025 organized by SMAN 1 Subang Kuningan Student Council.',
      imageUrl: '/assets/extracted/cert_porseni_2025.jpg',
      pdfUrl: '/assets/aistudio/prestasi_abdul_kosim_ad978e91.pdf',
    },
    {
      id: 'ach-muri-2021',
      titleId: 'Pendukung Rekor MURI Film Pendek',
      titleEn: 'MURI Record Contributor — Short Film',
      issuer: 'BBPOM Bandung & Kwarda Gerakan Pramuka Jawa Barat',
      dateLabel: '3 Sep 2021',
      category: 'creative',
      scoreOrLevel: 'Rekor MURI',
      descriptionId:
        'Piagam penghargaan atas partisipasi mendukung Rekor MURI "Gebyar KIE Lomba Film Pendek Obat dan Makanan" kerja sama BBPOM Bandung dan Kwarda Pramuka Jawa Barat.',
      descriptionEn:
        'Certificate of recognition for supporting the MURI Record "Gebyar KIE Short Film Competition on Medicine & Food Safety" by BBPOM Bandung & West Java Scout Council.',
      imageUrl: '/assets/extracted/cert_muri_2021.jpg',
      pdfUrl: '/assets/aistudio/prestasi_abdul_kosim_ad978e91.pdf',
    },
    {
      id: 'ach-religi-2022',
      titleId: 'Juara 6 Lomba Lagu Religi Karaoke',
      titleEn: '6th Place Religious Song Karaoke Competition',
      issuer: 'PHBI Maulid Rasul SAW · SMP Negeri 1 Subang Kuningan',
      dateLabel: '27 Okt 2022',
      category: 'award',
      scoreOrLevel: 'Juara 6 / 6th Place',
      descriptionId:
        'Penghargaan tingkat sekolah pada peringatan Maulid Rasul SAW 1444 H / 2022 M di SMP Negeri 1 Subang Kuningan.',
      descriptionEn:
        'School-level award during the 1444 H / 2022 Maulid Rasul commemoration at SMP Negeri 1 Subang Kuningan.',
      imageUrl: '/assets/extracted/cert_religi_2022.jpg',
      pdfUrl: '/assets/aistudio/prestasi_abdul_kosim_ad978e91.pdf',
    },
    {
      id: 'ach-cikuray',
      titleId: 'Sertifikat Pendakian Gunung Cikuray (2821 MDPL)',
      titleEn: 'Mount Cikuray Summit Certificate (2,821 MASL)',
      issuer: 'Yayasan Pecinta Alam Tapak Gerot Garut',
      dateLabel: 'Garut, Jawa Barat',
      category: 'leadership',
      scoreOrLevel: '2.821 MDPL',
      descriptionId:
        'Berhasil menyelesaikan pendakian Gunung Cikuray, gunung tertinggi di Garut Jawa Barat, melalui jalur Tapak Gerot Cigedug — membuktikan ketangguhan fisik dan kerja sama tim.',
      descriptionEn:
        'Completed the summit ascent of Mount Cikuray, the highest peak in Garut, West Java, via Tapak Gerot Cigedug trail — demonstrating resilience and teamwork.',
      imageUrl: '/assets/extracted/cert_cikuray.jpg',
      pdfUrl: '/assets/aistudio/prestasi_abdul_kosim_ad978e91.pdf',
    },
    {
      id: 'ach-youtube',
      titleId: 'YouTube Content Creator — 2.000+ Subscribers',
      titleEn: 'YouTube Content Creator — 2,000+ Subscribers',
      issuer: 'YouTube · abdulkosim ej channel',
      dateLabel: 'Organik',
      category: 'creative',
      scoreOrLevel: '2.000+ Subs',
      descriptionId:
        'Membangun audiens lebih dari 2.000 subscriber secara organik melalui konten video yang diproduksi, direkam, dan diedit secara mandiri.',
      descriptionEn:
        'Grew an organic audience of 2,000+ subscribers through self-produced, filmed, and edited video content.',
    },
  ],

  contact: {
    locationId: 'Gunung Sindur, Bogor / Pamulang, Tangerang Selatan',
    locationEn: 'Gunung Sindur, Bogor / Pamulang, South Tangerang',
    phone: '085143341905',
    whatsappNumber: '6285143341905',
    email: 'abdulkosimengkos@gmail.com',
    youtubeName: 'abdulkosim ej channel',
    youtubeUrl: 'https://www.youtube.com/results?search_query=abdulkosim+ej+channel',
    qrImageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-27_at_12.09.12_f542c052.jpeg',
    qrCaptionId: 'Pindai QR untuk terhubung cepat ke kontak & profil Abdul Kosim',
    qrCaptionEn: 'Scan this QR code to connect quickly with Abdul Kosim',
  },

  submissions: [],
};
