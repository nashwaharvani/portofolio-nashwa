export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
}

export interface SoftwareSkill {
  code: string;
  name: string;
  level: number; // 0 - 100
}

export interface ProjectItem {
  id: number;
  numberLabel: string;
  category: string;
  title: string;
  subtitle: string;
  tools: string;
  year: string;
  client: string;
  cardTag: string;
  cardHeadline: string;
  cardSubline: string;
  cardMotif: "tarot" | "zine" | "festival" | "uiux" | "packaging";
  aboutLeft: string;
  aboutRight: string;
  tasks: string[];
  caseStudySummary: string;
  deliverables: string[];
  impact: string;
}

export const portfolioData = {
  profile: {
    firstName: "NASHWA",
    lastName: "KIRANA",
    fullName: "Nashwa Kirana Putri",
    nickname: "Nashwa Kirana",
    badgeRole: "Desainer Grafis",
    heroRole: "Desainer Grafis / Ilustrator Editorial",
    heroCredit: "Karya Nashwa Kirana",
    heroNoteTopLeft: "Hai! Karena kamu baru mampir ke sini,",
    heroNoteTopRight: "biar aku jadi pemandu turmu",
    heroNoteIntro: "Ini dia",
    birthDate: "14 Agustus 2003",
    location: "Jakarta Selatan, Indonesia",
    aboutParagraphs: [
      "Halo, saya Nashwa — lulusan Desain Komunikasi Visual yang gemar meracik tipografi ekspresif, tata letak editorial bergaya zine, dan ilustrasi bercerita.",
      "Dengan perpaduan estetika retro scrapbook dan kepekaan visual modern, saya merancang identitas merek, publikasi cetak, serta aset digital yang terasa hangat, personal, dan mudah diingat.",
    ],
  },
  education: [
    {
      institution: "Institut Kesenian Jakarta",
      degree: "S1 Desain Komunikasi Visual — Peminatan Grafis & Editorial",
      period: "2021 – 2025",
    },
    {
      institution: "SMA Negeri 70 Jakarta",
      degree: "Jurusan Seni Rupa & Bahasa",
      period: "2018 – 2021",
    },
  ] satisfies EducationItem[],
  experience: [
    {
      company: "Studio Rupa Aksara",
      role: "Junior Graphic & Editorial Designer",
      period: "2024 – Sekarang",
    },
    {
      company: "Kolektif Zine Ruang Kertas",
      role: "Kontributor Tata Letak & Ilustrator",
      period: "2023 – 2025",
    },
    {
      company: "Festival Nada Senja",
      role: "Desainer Identitas Visual (Magang)",
      period: "2023",
    },
    {
      company: "Proyek Lepas (Freelance)",
      role: "Branding, Poster Event & Social Media Kit",
      period: "2022 – Sekarang",
    },
  ] satisfies ExperienceItem[],
  contact: {
    email: "halo.nashwakirana@gmail.com",
    phone: "+62 812-3456-7890",
    city: "Kemang, Jakarta Selatan",
    instagram: "@nashwa.kreatif",
    behance: "behance.net/nashwakirana",
    linkedin: "linkedin.com/in/nashwakirana",
  },
  softwareSkills: [
    { code: "Ai", name: "Adobe Illustrator", level: 92 },
    { code: "Ps", name: "Adobe Photoshop", level: 88 },
    { code: "Id", name: "Adobe InDesign", level: 85 },
    { code: "Fg", name: "Figma", level: 84 },
    { code: "Ae", name: "After Effects", level: 76 },
    { code: "Pr", name: "Premiere Pro", level: 72 },
  ] satisfies SoftwareSkill[],
  technicalSkills: [
    "Desain Editorial",
    "Ilustrasi Vektor",
    "Identitas Merek",
    "Tipografi Kustom",
    "UI/UX Design",
    "Desain Kemasan",
  ],
  personalSkills: [
    "Kolaborasi lintas tim kreatif",
    "Manajemen waktu & tenggat cetak",
    "Riset konsep & storytelling visual",
    "Komunikasi presentasi klien",
  ],
  marqueeTop: [
    "01. Desain Editorial & Zine",
    "02. Identitas Visual Festival",
    "03. Ilustrasi & Kartu Cerita",
    "04. Antarmuka UI/UX",
    "05. Kemasan Artisan",
  ],
  marqueeBottom: [
    "PORTOFOLIO PILIHAN 2023–2026",
    "RETRO SCRAPBOOK & EDITORIAL",
    "TIPOGRAFI EKSPRESIF",
    "ARAHAN SENI KREATIF",
    "CETAK & DIGITAL",
  ],
  projects: [
    {
      id: 1,
      numberLabel: "1",
      category: "Ilustrasi & Motion Graphics",
      title: "Kartu Cerita — Acara Talkshow Interaktif",
      subtitle: "Paket grafis pembuka & dek kartu ilustrasi untuk acara YouTube",
      tools: "Photoshop, After Effects, Illustrator",
      year: "2025",
      client: "Kanal Cerita Malam",
      cardTag: "EDISI PERTAMA • 2025",
      cardHeadline: "Kartu Cerita",
      cardSubline: "Dek Ilustrasi & Bumper Animasi",
      cardMotif: "tarot",
      aboutLeft:
        "«Kartu Cerita» adalah program bincang santai yang mempertemukan sudut pandang psikolog dan pembaca simbol kartu untuk mengupas karakter tokoh kreatif. Proyek ini memadukan nuansa mistis hangat dengan humor segar.",
      aboutRight:
        "Pendekatan visual dirancang menyerupai dek kartu kolektor dan panggung teater mini: warna ungu plum berpadu emas pudar, tekstur kertas tua, serta tipografi serif bergaya vintage.",
      tasks: [
        "Merancang gaya visual utama yang memancarkan karakter hangat dan misterius acara",
        "Membuat ilustrasi dek kartu kustom beserta animasi pembuka dan transisi segmen",
      ],
      caseStudySummary:
        "Untuk menjaga keseimbangan antara estetika mistis dan nuansa pop editorial, seluruh elemen visual dibangun dengan grid kartu 5:7, tekstur grain halus, serta palet Plum Ink dan Soft Lavender yang konsisten di thumbnail maupun bumper video.",
      deliverables: [
        "12 Ilustrasi Kartu Karakter",
        "Animasi Bumper Opening 15 Detik",
        "Template Thumbnail & Lower Third",
      ],
      impact: "Meningkatkan retensi penonton intro sebesar 34% dalam 6 episode perdana.",
    },
    {
      id: 2,
      numberLabel: "2",
      category: "Desain Editorial & Zine",
      title: "Majalah Indie «Sajak Senja» Vol. 04",
      subtitle: "Tata letak majalah cetak 64 halaman bertema budaya kopi & musik kamar",
      tools: "Adobe InDesign, Photoshop",
      year: "2025",
      client: "Ruang Kertas Collective",
      cardTag: "CETAK TERBATAS • VOL. 04",
      cardHeadline: "Sajak Senja",
      cardSubline: "Zine Budaya Pop & Esai Visual",
      cardMotif: "zine",
      aboutLeft:
        "Edisi keempat «Sajak Senja» mengangkat kisah ruang dengar musik independen, kedai kopi mungil, dan catatan harian para musisi kamar di Jakarta dan Bandung.",
      aboutRight:
        "Setiap halaman disusun bak lembar scrapbook: tempelan catatan tulisan tangan, foto bernuansa duotone burgundy, dan tata kolom majalah klasik yang tetap nyaman dibaca.",
      tasks: [
        "Menyusun sistem grid editorial asimetris untuk 64 halaman cetak risograph",
        "Mengolah foto dokumenter dengan efek halftone dan tipografi judul kustom",
      ],
      caseStudySummary:
        "Proses produksi mengutamakan keterbacaan teks panjang dengan tetap memberi kejutan visual di tiap pergantian bab melalui kolase guntingan kertas, stempel nomor halaman starburst, dan sisipan poster lipat.",
      deliverables: [
        "Layout Cetak 64 Halaman (Siap Risograph)",
        "Poster Lipat Tengah Ukuran A3",
        "Kit Promosi Feed & Story Instagram",
      ],
      impact: "Cetakan perdana sebanyak 500 eksemplar habis terjual dalam 10 hari peluncuran.",
    },
    {
      id: 3,
      numberLabel: "3",
      category: "Identitas Visual Festival",
      title: "Festival Musik «Gema Nusantara»",
      subtitle: "Sistem identitas visual, poster panggung, dan gelang tiket festival",
      tools: "Illustrator, After Effects, Figma",
      year: "2024",
      client: "Kolektif Nada Indonesia",
      cardTag: "FESTIVAL MUSIK • 2024",
      cardHeadline: "Gema Nusantara",
      cardSubline: "Identitas Visual & Merchandise",
      cardMotif: "festival",
      aboutLeft:
        "«Gema Nusantara» menghadirkan 18 penampil lintas genre dalam suasana festival taman kota selama dua hari penuh. Identitas visual harus terasa meriah dari jarak jauh.",
      aboutRight:
        "Sistem grafis terinspirasi pita kaset retro, stiker tiket konser tahun 90-an, dan motif gelombang suara yang diulang secara dinamis pada spanduk maupun layar LED.",
      tasks: [
        "Mengembangkan logo utama, palet warna turunan, serta ikonografi panggung",
        "Mendesain rangkaian poster lineup, ID card panitia, dan paket merchandise resmi",
      ],
      caseStudySummary:
        "Konsep pita suara berulang memudahkan tim produksi mengadaptasi desain ke berbagai media, mulai dari lanyard kru, totebag sablon, hingga visual gerak di panggung utama.",
      deliverables: [
        "Pedoman Identitas Visual (Brand Book)",
        "Seri Poster Lineup & Wayfinding Venue",
        "Desain Lanyard, Wristband & Kaos Festival",
      ],
      impact: "Menjangkau lebih dari 8.500 pengunjung dan diarsipkan dalam pameran desain lokal.",
    },
    {
      id: 4,
      numberLabel: "4",
      category: "Desain Antarmuka UI/UX",
      title: "Aplikasi Jurnal «Catatan Hati»",
      subtitle: "Eksplorasi desain antarmuka aplikasi pencatat suasana hati bergaya analog",
      tools: "Figma, Illustrator",
      year: "2024",
      client: "Eksplorasi Produk Digital",
      cardTag: "UI/UX & INTERAKSI • 2024",
      cardHeadline: "Catatan Hati",
      cardSubline: "Jurnal Digital Rasa Buku Tulis",
      cardMotif: "uiux",
      aboutLeft:
        "Banyak aplikasi jurnal terasa kaku seperti formulir. «Catatan Hati» dirancang agar pengguna merasa sedang menulis di buku catatan saku dengan stiker suasana hati.",
      aboutRight:
        "Kartu entri harian menggunakan sudut membulat lembut, tekstur kertas pink pastel, dan interaksi geser kartu untuk meninjau kilas balik emosi mingguan.",
      tasks: [
        "Meriset kebiasaan menulis jurnal pengguna muda serta menyusun alur layar utama",
        "Membangun design system komponen kartu, ikon stiker ekspresi, dan prototipe interaktif",
      ],
      caseStudySummary:
        "Dengan membatasi jumlah langkah pencatatan menjadi tiga ketukan saja, pengalaman harian terasa ringan sekaligus memuaskan secara visual berkat micro-interaction kartu yang responsif.",
      deliverables: [
        "Wireframe & User Flow 18 Layar",
        "Design System & Paket 24 Stiker Mood",
        "Prototipe Interaktif Figma",
      ],
      impact: "Memperoleh skor kegunaan 94/100 pada sesi uji coba bersama 15 responden.",
    },
    {
      id: 5,
      numberLabel: "5",
      category: "Desain Kemasan & Branding",
      title: "Koleksi Teh Artisan «Rona Daun»",
      subtitle: "Identitas merek & desain kemasan kaleng teh seduh bunga nusantara",
      tools: "Illustrator, Photoshop",
      year: "2026",
      client: "Rona Daun Botanicals",
      cardTag: "KEMASAN ARTISAN • 2026",
      cardHeadline: "Rona Daun",
      cardSubline: "Kemasan Kaleng & Kartu Seduh",
      cardMotif: "packaging",
      aboutLeft:
        "«Rona Daun» meracik teh hitam, melati, dan rosela dari perkebunan lokal menjadi kemasan hadiah yang cocok untuk generasi muda penikmat ritual minum teh sore.",
      aboutRight:
        "Setiap varian dibedakan lewat ilustrasi botani tangan, segel pita kertas bermotif stempel pos, serta kartu panduan suhu seduh di dalam kotak.",
      tasks: [
        "Menciptakan ilustrasi botani untuk tiga varian rasa utama beserta pola latar kemasan",
        "Menyiapkan file cetak die-cut kaleng silinder dan kartu ucapan edisi hadiah",
      ],
      caseStudySummary:
        "Penggunaan bahan kertas bertekstur katun untuk label balut kaleng memberikan kesan taktil yang selaras dengan gaya scrapbook, sekaligus menonjol di rak toko konsep.",
      deliverables: [
        "3 Desain Label Kaleng Teh + Kotak Hadiah",
        "Kartu Panduan Seduh Dua Sisi",
        "Mockup Presentasi & Panduan Cetak Foil",
      ],
      impact: "Membantu peluncuran di 12 gerai toko kurasi gaya hidup di Jakarta dan Yogyakarta.",
    },
  ] satisfies ProjectItem[],
};
