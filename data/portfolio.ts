export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface OrganizationExperienceItem {
  organization: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface SoftwareSkillItem {
  code: string;
  name: string;
}

export interface ProjectItem {
  id: number;
  numberLabel: string;
  category: string;
  codeName: string;
  title: string;
  subtitle: string;
  tools: string;
  year: string;
  contextLabel: string;
  cardTag: string;
  cardHeadline: string;
  cardSubline: string;
  cardMotif: "desktop" | "web" | "ml" | "datascience" | "clustering";
  about: string;
  tasks: string[];
  caseStudySummary: string;
  deliverables: string[];
  impact: string;
}

export const portfolioData = {
  profile: {
    firstName: "NASHWA",
    lastName: "HARVANI R",
    fullName: "Nashwa Harvani R",
    nickname: "Nashwa Harvani R",
    badgeRole: "INFORMATICS ENGINEERING STUDENT",
    heroTagline:
      "Exploring technology, building ideas, and creating digital solutions.",
    heroCredit: "Oleh Nashwa Harvani R",
    heroNoteTopLeft: "Hai! Senang kamu berkunjung ke portofolioku.",
    heroNoteLine1: "Hai! Senang kamu berkunjung",
    heroNoteLine2: "ke portofolioku.",
    heroNoteIntro: "Let me introduce myself!",
    idBadgeCode: "Informatics Student",
    status: "Mahasiswa Aktif",
    major: "Teknik Informatika",
    university: "Universitas Dian Nuswantoro",
    location: "Semarang, Jawa Tengah",
    aboutParagraphs: [
      "Halo, saya Nashwa, mahasiswa Teknik Informatika di Universitas Dian Nuswantoro. Saya memiliki ketertarikan pada pengembangan perangkat lunak, web development, dan teknologi digital.",
      "Saya senang mempelajari hal baru, mengeksplorasi teknologi, dan mengembangkan ide menjadi sebuah solusi digital. Melalui perkuliahan, proyek akademik, dan pengalaman organisasi, saya terus mengembangkan kemampuan teknis, komunikasi, serta kerja sama tim.",
    ],
  },
  education: [
    {
      institution: "Universitas Dian Nuswantoro (UDINUS)",
      degree: "S1 Teknik Informatika",
      period: "2024 – Sekarang",
    },
    {
      institution: "SMA Boarding School Hidayatullah Kudus",
      degree: "Pendidikan Menengah Atas",
      period: "Lulus 2023",
    },
  ] satisfies EducationItem[],
  organizationExperiences: [
    {
      organization: "HMTI UDINUS",
      role: "Sekretaris Bidang Infokom",
      period: "2025 – 2026",
      highlights: [
        "Mengelola akun Instagram HMTI serta membuat dan mempublikasikan konten informasi untuk Instagram dan TikTok.",
        "Menjadi MC Seminar Nasional Informatika dengan lebih dari 200 peserta.",
        "Berkoordinasi langsung dengan dekan, kaprodi, dan dosen dalam kegiatan organisasi.",
      ],
    },
    {
      organization: "Dinus Inside 2026",
      role: "Bendahara Umum",
      period: "Juli – September 2026",
      highlights: [
        "Mengelola dan mencatat pemasukan serta pengeluaran dana kegiatan.",
        "Memantau penggunaan anggaran sesuai kebutuhan setiap divisi.",
        "Berkoordinasi langsung dengan Koormawa, dosen, dan kaprodi terkait kebutuhan anggaran dan pelaksanaan kegiatan.",
      ],
    },
    {
      organization: "PPKO BEM FIK UDINUS",
      role: "Volunteer – Sie Humas",
      period: "Januari – Agustus 2026",
      highlights: [
        "Menyampaikan informasi kegiatan melalui live report.",
        "Mendukung publikasi informasi selama kegiatan berlangsung.",
        "Berkoordinasi dengan tim untuk memastikan penyampaian informasi berjalan dengan baik.",
      ],
    },
  ] satisfies OrganizationExperienceItem[],
  contact: {
    smallPrompt: "Punya proyek, peluang magang, atau ide kolaborasi?",
    headlineStart: "Mari terhubung dan",
    headlineAccent: "berkembang bersama.",
    description:
      "Saya terbuka untuk kesempatan magang, kolaborasi proyek, dan pengalaman baru di bidang teknologi informasi. Jangan ragu untuk menghubungi saya!",
    email: "[Email aktif]",
    phone: "[Nomor WhatsApp]",
    city: "Semarang, Jawa Tengah",
    instagram: "[Username Instagram]",
    linkedin: "[Link LinkedIn]",
    github: "[Link GitHub]",
    website: "[Link Website]",
  },
  softwareSkills: [
    { code: "Jv", name: "Java" },
    { code: "Py", name: "Python" },
    { code: "Php", name: "PHP" },
    { code: "C++", name: "C++" },
    { code: "</>", name: "HTML & CSS" },
    { code: "SQL", name: "MySQL" },
    { code: "DB", name: "phpMyAdmin" },
    { code: "VS", name: "Visual Studio Code" },
    { code: "NB", name: "NetBeans" },
    { code: "Fg", name: "Figma" },
    { code: "Cv", name: "Canva" },
    { code: "Cc", name: "CapCut" },
    { code: "Of", name: "Microsoft Office" },
  ] satisfies SoftwareSkillItem[],
  technicalSkills: [
    "Software Development",
    "Web Development",
    "Desktop Application Development",
    "Database Management",
    "Machine Learning",
    "UI/UX Design",
    "Data Processing",
  ],
  personalSkills: [
    "Problem Solving",
    "Communication Skills",
    "Teamwork & Collaboration",
    "Time Management",
    "Adaptability",
    "Public Speaking",
    "Event Coordination",
    "Responsibility",
  ],
  marqueeItems: [
    "01. DESKTOP APPLICATION",
    "02. WEB DEVELOPMENT",
    "03. MACHINE LEARNING",
    "04. DATA MINING",
    "05. UI/UX DESIGN",
    "DATABASE MANAGEMENT",
    "SOFTWARE DEVELOPMENT",
  ],
  projectsSection: {
    heading: "Karya & Eksplorasi Teknologi",
    intro:
      "Berikut beberapa proyek akademik dan eksplorasi teknologi yang pernah saya kerjakan sebagai bagian dari proses belajar dan pengembangan kemampuan di bidang Informatika.",
  },
  projects: [
    {
      id: 1,
      numberLabel: "1",
      category: "Desktop Application",
      codeName: "MINIMARKET CASHIER",
      title: "Aplikasi Kasir MiniMarket Berbasis Desktop",
      subtitle: "Aplikasi Kasir MiniMarket Berbasis Desktop",
      tools: "Java Swing, MySQL, NetBeans",
      year: "Proyek Akademik",
      contextLabel: "MINIMARKET CASHIER",
      cardTag: "DESKTOP APP • 01",
      cardHeadline: "MiniMarket Cashier",
      cardSubline: "Java Swing & MySQL",
      cardMotif: "desktop",
      about:
        "Aplikasi kasir desktop yang dikembangkan untuk membantu proses pengelolaan produk, kategori, transaksi, dan laporan penjualan.",
      tasks: [
        "Mengembangkan antarmuka aplikasi menggunakan Java Swing.",
        "Membuat fitur CRUD untuk pengelolaan data.",
        "Mengintegrasikan aplikasi dengan database MySQL.",
      ],
      caseStudySummary:
        "Dirancang sebagai solusi kasir terintegrasi untuk operasional minimarket agar pencatatan stok produk, kategori barang, perhitungan transaksi harian, hingga rekap laporan penjualan berjalan terstruktur dengan basis data relasional MySQL.",
      deliverables: [
        "Antarmuka Desktop Java Swing",
        "Modul CRUD Produk, Kategori & Transaksi",
        "Integrasi & Skema Database MySQL",
      ],
      impact:
        "Mempercepat alur pencatatan transaksi kasir serta meminimalkan kesalahan perhitungan stok dan laporan penjualan.",
    },
    {
      id: 2,
      numberLabel: "2",
      category: "Web Development",
      codeName: "OMNIHOUSE",
      title: "Platform Informasi dan Pencarian Properti",
      subtitle: "Platform Informasi dan Pencarian Properti",
      tools: "PHP, HTML, CSS, MySQL",
      year: "Proyek Web",
      contextLabel: "OMNIHOUSE",
      cardTag: "WEB PLATFORM • 02",
      cardHeadline: "OMNIHOUSE",
      cardSubline: "Property Search Platform",
      cardMotif: "web",
      about:
        "OMNIHOUSE merupakan konsep platform digital yang menghubungkan pencari properti dengan penjual maupun agen melalui satu platform.",
      tasks: [
        "Merancang konsep dan alur penggunaan platform.",
        "Mengembangkan fitur informasi dan pengelolaan properti.",
        "Memperhatikan kemudahan navigasi dan pengalaman pengguna.",
      ],
      caseStudySummary:
        "Dibangun untuk menyederhanakan pencarian informasi hunian secara terpusat antara calon pembeli, penjual, dan agen properti dengan struktur halaman yang informatif, terorganisir, dan mudah dinavigasi.",
      deliverables: [
        "Perancangan Alur Pengguna & Konsep Sistem",
        "Halaman Katalog & Detail Properti Berbasis PHP/HTML/CSS",
        "Pengelolaan Data Properti Terhubung MySQL",
      ],
      impact:
        "Memberikan pengalaman pencarian dan pengelolaan informasi properti yang lebih terarah dalam satu antarmuka web.",
    },
    {
      id: 3,
      numberLabel: "3",
      category: "Machine Learning",
      codeName: "EMPLOYEE BURNOUT PREDICTION",
      title: "Prediksi Burnout Karyawan",
      subtitle: "Prediksi Burnout Karyawan",
      tools: "Python, Machine Learning, Streamlit",
      year: "Eksplorasi ML",
      contextLabel: "EMPLOYEE BURNOUT",
      cardTag: "MACHINE LEARNING • 03",
      cardHeadline: "Employee Burnout",
      cardSubline: "Prediction App with Streamlit",
      cardMotif: "ml",
      about:
        "Proyek machine learning untuk mengembangkan aplikasi prediksi burnout karyawan berdasarkan data yang telah diproses.",
      tasks: [
        "Melakukan preprocessing dataset.",
        "Mengimplementasikan model machine learning.",
        "Mengintegrasikan model ke dalam aplikasi Streamlit.",
      ],
      caseStudySummary:
        "Mengolah fitur-fitur beban kerja dan faktor lingkungan karyawan melalui tahap pembersihan data sebelum melatih model prediktif yang kemudian dibungkus ke dalam antarmuka web interaktif berbasis Streamlit.",
      deliverables: [
        "Pipeline Preprocessing Dataset Python",
        "Pelatihan & Evaluasi Model Machine Learning",
        "Aplikasi Web Prediksi Interaktif Streamlit",
      ],
      impact:
        "Menghasilkan prototipe prediksi tingkat risiko burnout secara instan berdasarkan parameter input pengguna.",
    },
    {
      id: 4,
      numberLabel: "4",
      category: "Data Science & Machine Learning",
      codeName: "STUDENT DEPRESSION DETECTION",
      title: "Student Depression Detection",
      subtitle: "Student Depression Detection",
      tools: "Python, Dataset Analysis, Machine Learning",
      year: "Eksplorasi Data",
      contextLabel: "STUDENT DEPRESSION",
      cardTag: "DATA SCIENCE • 04",
      cardHeadline: "Depression Detection",
      cardSubline: "Classification & Survey Analysis",
      cardMotif: "datascience",
      about:
        "Proyek klasifikasi menggunakan dataset survei mahasiswa untuk mengeksplorasi penerapan machine learning dalam analisis data.",
      tasks: [
        "Menganalisis atribut pada dataset.",
        "Melakukan pengolahan data.",
        "Mengeksplorasi metode klasifikasi machine learning.",
      ],
      caseStudySummary:
        "Mengeksplorasi korelasi antar-atribut tekanan akademik, kebiasaan tidur, serta faktor keseharian pada dataset survei mahasiswa untuk menguji efektivitas beberapa algoritma klasifikasi.",
      deliverables: [
        "Exploratory Data Analysis (EDA) Atribut Survei",
        "Normalisasi & Encoding Data Mahasiswa",
        "Komparasi Model Klasifikasi Machine Learning",
      ],
      impact:
        "Memperdalam pemahaman tentang penyiapan data survei dan pemilihan fitur untuk kasus klasifikasi kesehatan mental.",
    },
    {
      id: 5,
      numberLabel: "5",
      category: "Data Mining",
      codeName: "CUSTOMER SEGMENTATION",
      title: "Analisis Segmentasi Pelanggan E-Commerce",
      subtitle: "Analisis Segmentasi Pelanggan E-Commerce",
      tools: "Python, K-Means, Hierarchical Clustering",
      year: "Data Mining",
      contextLabel: "CUSTOMER SEGMENTATION",
      cardTag: "DATA MINING • 05",
      cardHeadline: "Customer Segmentation",
      cardSubline: "K-Means & Hierarchical Clustering",
      cardMotif: "clustering",
      about:
        "Proyek analisis data untuk mengelompokkan pelanggan e-commerce berdasarkan karakteristik tertentu menggunakan metode clustering.",
      tasks: [
        "Menerapkan algoritma K-Means.",
        "Mengeksplorasi Hierarchical Clustering.",
        "Menganalisis hasil pengelompokan pelanggan.",
      ],
      caseStudySummary:
        "Mengidentifikasi pola perilaku belanja pelanggan e-commerce dengan membandingkan pengelompokan K-Means dan Hierarchical Clustering guna menemukan segmen pelanggan yang paling representatif.",
      deliverables: [
        "Implementasi Algoritma K-Means Clustering",
        "Eksplorasi Dendrogram & Hierarchical Clustering",
        "Interpretasi Profil Segmen Pelanggan",
      ],
      impact:
        "Memberikan gambaran segmentasi pelanggan yang jelas sebagai dasar penyusunan strategi pemasaran berbasis data.",
    },
  ] satisfies ProjectItem[],
};
