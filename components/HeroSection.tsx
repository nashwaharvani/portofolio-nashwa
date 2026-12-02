"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Karya", href: "#projects" },
  { label: "Kontak", href: "#contact" },
];

function EditorialPortraitIllustration({
  variant = "hero",
}: {
  variant?: "hero" | "id";
}) {
  return (
    <svg
      viewBox="0 0 320 380"
      className="h-full w-full object-cover"
      role="img"
      aria-label="Ilustrasi potret editorial Nashwa Kirana"
    >
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={variant === "hero" ? "#F7E6EA" : "#3A1F3F"} />
          <stop offset="100%" stopColor={variant === "hero" ? "#E2C3CE" : "#562E5D"} />
        </linearGradient>
        <pattern
          id={`dots-${variant}`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="2"
            cy="2"
            r="1"
            fill={variant === "hero" ? "#3A1F3F" : "#B9A6D0"}
            opacity="0.16"
          />
        </pattern>
      </defs>

      <rect width="320" height="380" fill={`url(#bg-${variant})`} />
      <rect width="320" height="380" fill={`url(#dots-${variant})`} />

      {/* Aksen zine bintang & garis */}
      <circle
        cx="256"
        cy="74"
        r="34"
        fill={variant === "hero" ? "#B9A6D0" : "#6B1F2F"}
        opacity="0.55"
      />
      <path
        d="M52 84 L58 68 L64 84 L80 90 L64 96 L58 112 L52 96 L36 90 Z"
        fill={variant === "hero" ? "#6B1F2F" : "#F0D3DA"}
        opacity="0.85"
      />

      {/* Rambut belakang */}
      <path
        d="M84 152 C80 92, 118 52, 162 52 C210 52, 240 94, 236 164 C238 212, 244 252, 224 274 L94 274 C76 250, 82 206, 84 152 Z"
        fill="#241227"
      />

      {/* Leher & Bahu / Outfit editorial */}
      <path
        d="M66 380 C74 300, 108 268, 160 268 C212 268, 246 300, 254 380 Z"
        fill={variant === "hero" ? "#3A1F3F" : "#F0D3DA"}
      />
      {/* Kerah / aksen baju */}
      <path
        d="M114 274 L160 330 L206 274 L188 268 L160 296 L132 268 Z"
        fill={variant === "hero" ? "#F0D3DA" : "#6B1F2F"}
      />
      {/* Kalung liontin */}
      <path
        d="M136 270 Q160 318 184 270"
        fill="none"
        stroke={variant === "hero" ? "#B9A6D0" : "#3A1F3F"}
        strokeWidth="2.5"
      />
      <circle
        cx="160"
        cy="306"
        r="9"
        fill="#6B1F2F"
        stroke="#F0D3DA"
        strokeWidth="2"
      />

      {/* Leher */}
      <rect x="142" y="218" width="36" height="58" rx="16" fill="#F2CFCB" />
      <path d="M142 232 Q160 248 178 232" fill="#DCACA8" opacity="0.7" />

      {/* Wajah */}
      <path
        d="M106 146 C106 98, 214 98, 214 146 C214 198, 192 234, 160 238 C128 234, 106 198, 106 146 Z"
        fill="#F6DCD8"
        stroke="#241227"
        strokeWidth="3"
      />

      {/* Poni & Rambut samping */}
      <path
        d="M100 144 C104 92, 136 74, 162 76 C192 78, 218 98, 220 146 C206 120, 186 108, 164 106 C144 126, 122 134, 100 144 Z"
        fill="#241227"
      />
      <path
        d="M148 92 C142 114, 130 128, 112 134"
        fill="none"
        stroke="#4B2852"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Kacamata tebal retro */}
      <g stroke="#241227" strokeWidth="4.5" fill="rgba(255,255,255,0.22)">
        <rect x="114" y="142" width="38" height="30" rx="8" />
        <rect x="168" y="142" width="38" height="30" rx="8" />
        <line x1="152" y1="154" x2="168" y2="154" />
      </g>

      {/* Mata & Alis */}
      <circle cx="133" cy="157" r="4.2" fill="#241227" />
      <circle cx="187" cy="157" r="4.2" fill="#241227" />
      <circle cx="134.5" cy="155.5" r="1.3" fill="#FFFFFF" />
      <circle cx="188.5" cy="155.5" r="1.3" fill="#FFFFFF" />
      <path
        d="M120 135 Q133 130 146 135"
        fill="none"
        stroke="#241227"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M174 135 Q187 130 200 135"
        fill="none"
        stroke="#241227"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Rona pipi & senyum */}
      <ellipse cx="122" cy="182" rx="9" ry="5" fill="#E88E9F" opacity="0.45" />
      <ellipse cx="198" cy="182" rx="9" ry="5" fill="#E88E9F" opacity="0.45" />
      <path
        d="M156 168 L154 182 L162 184"
        fill="none"
        stroke="#241227"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M148 198 Q160 208 173 198"
        fill="none"
        stroke="#6B1F2F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Tangan pose peace / editorial gesture (khusus hero) */}
      {variant === "hero" && (
        <g transform="translate(86, 232)">
          <path
            d="M18 68 C14 54, 14 40, 22 34 L16 8 C15 2, 22 0, 25 6 L31 28 L35 3 C36 -3, 44 -2, 43 5 L41 32 C47 32, 52 38, 50 48 L45 68 Z"
            fill="#F6DCD8"
            stroke="#241227"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

export { EditorialPortraitIllustration };

export default function HeroSection() {
  const [activeHash, setActiveHash] = useState("#home");
  const { profile } = portfolioData;

  useEffect(() => {
    const sections = ["home", "about", "projects", "contact"];
    const handleScroll = () => {
      const scrollY = window.scrollY + 200;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActiveHash(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="paper-grain relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b-4 border-[#3A1F3F] px-4 pt-24 pb-7 sm:px-8 sm:pt-28 sm:pb-10 lg:px-14"
    >
      {/* Floating Pill Navbar */}
      <motion.nav
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Navigasi utama"
        className="fixed top-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border-2 border-[#B9A6D0]/60 bg-[#3A1F3F]/95 px-2 py-1.5 shadow-[0_10px_30px_rgba(58,31,63,0.35)] backdrop-blur-md sm:top-6 sm:gap-2 sm:px-3"
      >
        {navLinks.map((link) => {
          const isActive = activeHash === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActiveHash(link.href)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 sm:px-4 sm:text-sm ${
                isActive
                  ? "bg-[#F0D3DA] text-[#3A1F3F] shadow-sm"
                  : "text-[#F0D3DA]/85 hover:bg-[#B9A6D0]/20 hover:text-[#F0D3DA]"
              }`}
            >
              {link.label}
            </a>
          );
        })}
      </motion.nav>

      {/* Sudut dekorasi editorial zine */}
      <div className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#3A1F3F]/15 sm:inset-5" />

      {/* Catatan tulisan tangan atas (Caveat) */}
      <div className="relative z-30 mx-auto flex w-full max-w-6xl flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <motion.p
          initial={{ opacity: 0, x: -16, rotate: -2 }}
          animate={{ opacity: 1, x: 0, rotate: -2 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-hand text-2xl leading-tight font-semibold text-[#3A1F3F] sm:text-3xl md:text-4xl"
        >
          {profile.heroNoteTopLeft}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, x: 16, rotate: 2 }}
          animate={{ opacity: 1, x: 0, rotate: 2 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="self-end text-right sm:mt-4"
        >
          <p className="font-hand text-2xl leading-tight font-semibold text-[#3A1F3F] sm:text-3xl md:text-4xl">
            {profile.heroNoteTopRight}
          </p>
        </motion.div>
      </div>

      {/* Panggung Utama: Tipografi Raksasa 2 Baris Overlap di Belakang & Depan Foto */}
      <div className="relative mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-8 sm:py-10">
        {/* Catatan kecil "Ini dia" */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="relative z-30 mb-1 -ml-28 flex items-center gap-2 sm:-ml-56 md:-ml-72"
        >
          <span className="font-hand -rotate-6 text-2xl font-bold text-[#3A1F3F] sm:text-3xl">
            {profile.heroNoteIntro}
          </span>
          <svg
            width="28"
            height="22"
            viewBox="0 0 28 22"
            fill="none"
            className="text-[#6B1F2F]"
            aria-hidden="true"
          >
            <path
              d="M2 5 C11 3, 18 8, 22 17 M15 15 L22 18 L24 10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        <div className="relative flex w-full flex-col items-center justify-center select-none">
          {/* Baris 1: DI BELAKANG bingkai foto (z-10) */}
          <motion.h1
            initial={{ opacity: 0, y: 24, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display relative z-10 text-center text-[17vw] leading-[0.82] tracking-tight text-[#6B1F2F] drop-shadow-[0_6px_0_rgba(58,31,63,0.12)] sm:text-[13.5vw] lg:text-[148px]"
            aria-label={`${profile.firstName} ${profile.lastName}`}
          >
            {profile.firstName}
          </motion.h1>

          {/* Bingkai Foto Potret Utama di Tengah Layar (z-20) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 1.5, scale: 1.02 }}
            className="relative z-20 -mt-7 -mb-11 w-[210px] rotate-[-1.5deg] cursor-default sm:-mt-12 sm:-mb-16 sm:w-[270px] md:w-[300px]"
          >
            {/* Selotip scrapbook atas */}
            <div className="absolute -top-3.5 left-1/2 z-30 h-7 w-24 -translate-x-1/2 rotate-2 border border-[#3A1F3F]/20 bg-[#B9A6D0]/80 shadow-sm backdrop-blur-[1px]" />

            <div className="overflow-hidden rounded-[22px] border-[3px] border-[#3A1F3F] bg-[#F7E6EA] p-2.5 shadow-[10px_14px_0_#3A1F3F]">
              <div className="relative aspect-[4/4.7] overflow-hidden rounded-[14px] border-2 border-[#3A1F3F]/80 bg-[#F0D3DA]">
                {/* Ganti dengan <img src="/foto-nashwa.jpg" ... /> jika ingin memakai foto pribadi */}
                <EditorialPortraitIllustration variant="hero" />
                <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-40" />
              </div>
            </div>

            {/* Stiker bunga kecil di sudut bingkai */}
            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3A1F3F] bg-[#B9A6D0] text-lg font-bold text-[#3A1F3F] shadow-md"
              aria-hidden="true"
            >
              ✿
            </motion.div>
          </motion.div>

          {/* Baris 2: DI DEPAN bagian bawah bingkai foto (z-30) */}
          <motion.span
            initial={{ opacity: 0, y: 28, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-display relative z-30 translate-x-6 text-center text-[17vw] leading-[0.86] tracking-tight text-[#6B1F2F] [text-shadow:4px_4px_0_#F0D3DA,-2px_-2px_0_#F0D3DA,0_10px_24px_rgba(58,31,63,0.18)] sm:translate-x-14 sm:text-[13.5vw] lg:text-[148px]"
          >
            {profile.lastName}
          </motion.span>
        </div>
      </div>

      {/* Footer kecil Hero: Keterangan profesi kiri bawah & kredit kanan bawah */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative z-30 mx-auto flex w-full max-w-6xl items-end justify-between gap-4 border-t border-[#3A1F3F]/20 pt-4 text-xs font-medium text-[#3A1F3F] sm:text-sm"
      >
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#6B1F2F]" />
          <span>{profile.heroRole}</span>
        </div>

        <a
          href="#about"
          className="hidden items-center gap-1.5 rounded-full border border-[#3A1F3F]/40 bg-[#B9A6D0]/40 px-3 py-1 text-xs font-semibold text-[#3A1F3F] transition hover:bg-[#3A1F3F] hover:text-[#F0D3DA] md:inline-flex"
        >
          <span>Gulir ke bawah</span>
          <span aria-hidden="true">↓</span>
        </a>

        <span className="text-right font-serif italic">{profile.heroCredit}</span>
      </motion.div>
    </section>
  );
}
