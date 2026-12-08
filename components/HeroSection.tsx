"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Karya", href: "#projects" },
  { label: "Kontak", href: "#contact" },
];

interface HeroSectionProps {
  hasCutout?: boolean;
}

export default function HeroSection({ hasCutout = false }: HeroSectionProps) {
  const [activeHash, setActiveHash] = useState("#home");
  const { profile } = portfolioData;
  const heroPhotoSrc = hasCutout ? "/fotoku-cutout.png" : "/fotoku.jpeg";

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
      className="paper-grain relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b-4 border-[#3A1F3F] px-4 pt-28 pb-7 sm:px-8 sm:pt-32 sm:pb-10 lg:px-14"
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

      {/* Catatan tulisan tangan atas (Caveat) — diberi jarak aman di bawah navbar melayang */}
      <div className="relative z-30 mx-auto mt-2 flex w-full max-w-6xl items-start justify-between sm:mt-4">
        <motion.p
          initial={{ opacity: 0, x: -16, rotate: -1.5 }}
          animate={{ opacity: 1, x: 0, rotate: -1.5 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-hand max-w-md text-2xl leading-tight font-semibold text-[#3A1F3F] sm:text-3xl md:text-4xl"
        >
          {profile.heroNoteTopLeft}
        </motion.p>

        <span className="hidden rounded-full border border-[#3A1F3F]/35 bg-[#B9A6D0]/55 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#3A1F3F] uppercase sm:inline-block">
          Edisi Portofolio 2026
        </span>
      </div>

      {/* Panggung Utama: Tipografi Raksasa 2 Baris Overlap di Belakang & Depan Foto */}
      <div className="relative mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-6 sm:py-8">
        {/* Teks kecil penunjuk nama (tulisan tangan di atas judul utama) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative z-30 mb-2 flex items-center justify-center gap-2"
        >
          <span className="font-hand -rotate-3 text-2xl font-bold text-[#3A1F3F] sm:text-3xl">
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
          {/* Baris 1: NASHWA — DI BELAKANG foto (z-10) */}
          <motion.h1
            initial={{ opacity: 0, y: 24, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display relative z-10 text-center text-[15vw] leading-[0.84] tracking-tight text-[#6B1F2F] drop-shadow-[0_6px_0_rgba(58,31,63,0.12)] sm:text-[12.5vw] lg:text-[138px]"
            aria-label={`${profile.firstName} ${profile.lastName}`}
          >
            {profile.firstName}
          </motion.h1>

          {/* Foto Potret Utama di Tengah Layar (z-20) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 1.2, scale: 1.02 }}
            className={
              hasCutout
                ? "relative z-20 mx-auto -mt-8 -mb-14 flex items-center justify-center sm:-mt-12 sm:-mb-20"
                : "relative z-20 mx-auto -mt-6 -mb-9 w-[215px] rotate-[-1.5deg] cursor-default sm:-mt-10 sm:-mb-14 sm:w-[265px] md:w-[290px]"
            }
          >
            {hasCutout ? (
              <div className="relative flex h-[300px] w-[175px] items-center justify-center sm:h-[370px] sm:w-[215px] md:h-[410px] md:w-[240px]">
                <Image
                  src={heroPhotoSrc}
                  alt={`Foto profil ${profile.fullName}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 180px, 240px"
                  className="object-contain object-center [filter:drop-shadow(0_0_2px_#F0D3DA)_drop-shadow(0_14px_24px_rgba(58,31,63,0.36))]"
                />
              </div>
            ) : (
              <>
                {/* Selotip scrapbook atas */}
                <div className="absolute -top-3.5 left-1/2 z-30 h-7 w-24 -translate-x-1/2 rotate-2 border border-[#3A1F3F]/20 bg-[#B9A6D0]/85 shadow-sm backdrop-blur-[1px]" />

                <div className="overflow-hidden rounded-[22px] border-[3px] border-[#3A1F3F] bg-[#F7E6EA] p-2.5 shadow-[10px_14px_0_#3A1F3F]">
                  <div className="relative aspect-[4/4.7] overflow-hidden rounded-[14px] border-2 border-[#3A1F3F]/80 bg-[#3A1F3F]">
                    <Image
                      src={heroPhotoSrc}
                      alt={`Foto profil ${profile.fullName}`}
                      fill
                      priority
                      sizes="(max-width: 640px) 220px, 290px"
                      className="object-cover object-top"
                    />
                    <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-20" />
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
              </>
            )}
          </motion.div>

          {/* Baris 2: HARVANI R — DI DEPAN bagian bawah foto (z-30), center */}
          <motion.span
            initial={{ opacity: 0, y: 28, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-display relative z-30 text-center text-[11.8vw] leading-[0.88] tracking-tight whitespace-nowrap text-[#6B1F2F] [text-shadow:4px_4px_0_#F0D3DA,-2px_-2px_0_#F0D3DA,0_10px_24px_rgba(58,31,63,0.18)] sm:text-[9.8vw] lg:text-[116px]"
          >
            {profile.lastName}
          </motion.span>
        </div>
      </div>

      {/* Footer kecil Hero: Tagline di bagian bawah & kredit kanan bawah */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative z-30 mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-3 border-t border-[#3A1F3F]/20 pt-4 text-xs font-medium text-[#3A1F3F] sm:flex-row sm:items-center sm:text-sm"
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#6B1F2F]" />
          <span className="font-medium text-[#3A1F3F]">{profile.heroTagline}</span>
        </div>

        <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3A1F3F]/40 bg-[#B9A6D0]/45 px-3 py-1 text-xs font-semibold text-[#3A1F3F] transition hover:bg-[#3A1F3F] hover:text-[#F0D3DA]"
          >
            <span>Tentang saya</span>
            <span aria-hidden="true">↓</span>
          </a>
          <span className="font-serif italic">{profile.heroCredit}</span>
        </div>
      </motion.div>
    </section>
  );
}
