"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Karya", href: "#projects" },
  { label: "Galeri", href: "#gallery" },
  { label: "Kontak", href: "#contact" },
];

interface FireworkSpark {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dx: number;
  dy: number;
  color: string;
  strokeWidth: number;
  hasStar: boolean;
  starX: number;
  starY: number;
}

const SPARK_COLORS = ["#6B1F2F", "#3A1F3F", "#B9A6D0", "#6B1F2F"];

function createSparks(count: number, seedShift: number): FireworkSpark[] {
  const cx = 160;
  const cy = 148;

  return Array.from({ length: count }, (_, i) => {
    const angle = ((i * 360) / count + seedShift) * (Math.PI / 180);
    const innerR = i % 2 === 0 ? 18 : 26;
    const outerR = i % 3 === 0 ? 124 : i % 2 === 0 ? 104 : 80;
    const drift = outerR + 26;

    return {
      id: i,
      x1: Number((cx + Math.cos(angle) * innerR).toFixed(2)),
      y1: Number((cy + Math.sin(angle) * innerR).toFixed(2)),
      x2: Number((cx + Math.cos(angle) * outerR).toFixed(2)),
      y2: Number((cy + Math.sin(angle) * outerR).toFixed(2)),
      dx: Number((Math.cos(angle) * (drift - outerR)).toFixed(2)),
      dy: Number((Math.sin(angle) * (drift - outerR) + 12).toFixed(2)),
      color: SPARK_COLORS[i % SPARK_COLORS.length],
      strokeWidth: i % 2 === 0 ? 3.2 : 2.3,
      hasStar: i % 2 === 0,
      starX: Number((cx + Math.cos(angle) * (outerR + 11)).toFixed(2)),
      starY: Number((cy + Math.sin(angle) * (outerR + 11)).toFixed(2)),
    };
  });
}

const LEFT_SPARKS = createSparks(18, 6);
const RIGHT_SPARKS = createSparks(18, 20);

function EditorialFirework({
  side,
  launchDelay,
  className,
}: {
  side: "left" | "right";
  launchDelay: number;
  className: string;
}) {
  const sparks = side === "left" ? LEFT_SPARKS : RIGHT_SPARKS;
  const launchStartX = side === "left" ? 28 : 292;
  const launchControlX = side === "left" ? 84 : 236;
  const launchPath = `M ${launchStartX} 304 Q ${launchControlX} 214 160 148`;
  const launchDuration = 0.8;
  const burstDelay = launchDelay + launchDuration;
  const burstDuration = 2.7; // ~1.5s ledakan mekar & berpendar + ~1.2s fade out

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 select-none ${className}`}
    >
      <svg viewBox="0 0 320 320" className="h-full w-full overflow-visible">
        {/* Jejak peluncuran naik dari tepi layar (0.8s) */}
        <motion.path
          d={launchPath}
          fill="none"
          stroke="#6B1F2F"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="6 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1], opacity: [0, 0.9, 0.85, 0] }}
          transition={{
            duration: launchDuration,
            delay: launchDelay,
            times: [0, 0.3, 0.85, 1],
            ease: "easeOut",
          }}
        />

        {/* Lingkaran kejut mekar luas di titik ledakan */}
        <motion.circle
          cx="160"
          cy="148"
          r="42"
          fill="none"
          stroke="#B9A6D0"
          strokeWidth="2.6"
          initial={{ scale: 0.1, opacity: 0 }}
          animate={{ scale: [0.1, 1.85, 2.25], opacity: [0, 0.72, 0] }}
          transition={{
            duration: 2.2,
            delay: burstDelay,
            times: [0, 0.55, 1],
            ease: "easeOut",
          }}
          style={{ transformOrigin: "160px 148px" }}
        />

        {/* Titik kilau pusat */}
        <motion.circle
          cx="160"
          cy="148"
          r="7"
          fill="#6B1F2F"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.6, 0.9, 0.2], opacity: [0, 0.95, 0.7, 0] }}
          transition={{
            duration: 1.8,
            delay: burstDelay,
            times: [0, 0.2, 0.6, 1],
            ease: "easeOut",
          }}
          style={{ transformOrigin: "160px 148px" }}
        />

        {/* Pancaran garis percikan & bintang zine */}
        {sparks.map((spark, idx) => (
          <g key={spark.id}>
            <motion.line
              x1={spark.x1}
              y1={spark.y1}
              x2={spark.x2}
              y2={spark.y2}
              stroke={spark.color}
              strokeWidth={spark.strokeWidth}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0, x: 0, y: 0 }}
              animate={{
                pathLength: [0, 1, 0.9, 0.3],
                opacity: [0, 0.95, 0.88, 0],
                x: [0, spark.dx * 0.45, spark.dx * 0.8, spark.dx],
                y: [0, spark.dy * 0.35, spark.dy * 0.7, spark.dy],
              }}
              transition={{
                duration: burstDuration,
                delay: burstDelay + (idx % 3) * 0.04,
                times: [0, 0.25, 0.58, 1],
                ease: "easeOut",
              }}
            />

            {spark.hasStar ? (
              <motion.path
                d={`M ${spark.starX} ${spark.starY - 6.5} L ${spark.starX + 2.1} ${spark.starY - 2.1} L ${spark.starX + 6.5} ${spark.starY} L ${spark.starX + 2.1} ${spark.starY + 2.1} L ${spark.starX} ${spark.starY + 6.5} L ${spark.starX - 2.1} ${spark.starY + 2.1} L ${spark.starX - 6.5} ${spark.starY} L ${spark.starX - 2.1} ${spark.starY - 2.1} Z`}
                fill={idx % 4 === 0 ? "#6B1F2F" : "#3A1F3F"}
                initial={{
                  scale: 0,
                  opacity: 0,
                  x: -spark.dx * 0.25,
                  y: -spark.dy * 0.25,
                }}
                animate={{
                  scale: [0, 1.25, 1.05, 0.65],
                  opacity: [0, 0.95, 0.85, 0],
                  x: [0, spark.dx * 0.55, spark.dx * 0.9, spark.dx * 1.2],
                  y: [0, spark.dy * 0.4, spark.dy * 0.8, spark.dy * 1.2],
                  rotate: [0, 35, 65],
                }}
                transition={{
                  duration: burstDuration + 0.15,
                  delay: burstDelay + 0.08,
                  times: [0, 0.22, 0.56, 1],
                  ease: "easeOut",
                }}
                style={{ transformOrigin: `${spark.starX}px ${spark.starY}px` }}
              />
            ) : (
              <motion.circle
                cx={spark.starX}
                cy={spark.starY}
                r="3.2"
                fill="#B9A6D0"
                stroke="#3A1F3F"
                strokeWidth="1"
                initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1.3, 1, 0.45],
                  opacity: [0, 0.92, 0.82, 0],
                  x: [0, spark.dx * 0.5, spark.dx * 0.95],
                  y: [0, spark.dy * 0.45, spark.dy * 1.05],
                }}
                transition={{
                  duration: burstDuration,
                  delay: burstDelay + 0.1,
                  times: [0, 0.25, 0.58, 1],
                  ease: "easeOut",
                }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

interface HeroSectionProps {
  hasCutout?: boolean;
}

export default function HeroSection({ hasCutout = false }: HeroSectionProps) {
  const [activeHash, setActiveHash] = useState("#home");
  const { profile } = portfolioData;
  const heroPhotoSrc = hasCutout ? "/fotoku-cutout.png" : "/fotoku.jpeg";

  useEffect(() => {
    const sections = ["home", "about", "projects", "gallery", "contact"];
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
      className="paper-grain relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b-4 border-[#3A1F3F] px-4 pt-20 pb-5 sm:px-8 sm:pt-24 sm:pb-6 lg:px-14"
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

      {/* 2 Animasi Kembang Api (Editorial Zine Fireworks) di belakang foto & tipografi */}
      <EditorialFirework
        side="left"
        launchDelay={0.2}
        className="top-[12%] -left-12 h-64 w-64 sm:top-[10%] sm:-left-6 sm:h-[360px] sm:w-[360px] md:left-[1%] md:h-[430px] md:w-[430px] lg:left-[3%] lg:h-[480px] lg:w-[480px]"
      />
      <EditorialFirework
        side="right"
        launchDelay={0.6}
        className="top-[16%] -right-12 h-64 w-64 sm:top-[13%] sm:-right-6 sm:h-[360px] sm:w-[360px] md:right-[1%] md:h-[430px] md:w-[430px] lg:right-[3%] lg:h-[480px] lg:w-[480px]"
      />

      {/* Catatan tulisan tangan atas (Caveat) — 2 baris rapi & aman dari navbar melayang */}
      <div className="relative z-30 mx-auto mt-1 flex w-full max-w-6xl items-start justify-between sm:mt-0">
        <motion.p
          initial={{ opacity: 0, x: -16, rotate: -1.5 }}
          animate={{ opacity: 1, x: 0, rotate: -1.5 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-hand max-w-[270px] text-xl leading-[1.15] font-semibold text-[#3A1F3F] sm:max-w-xs sm:text-2xl md:text-[28px]"
        >
          <span className="block">{profile.heroNoteLine1}</span>
          <span className="block">{profile.heroNoteLine2}</span>
        </motion.p>

        <span className="hidden rounded-full border border-[#3A1F3F]/35 bg-[#B9A6D0]/55 px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#3A1F3F] uppercase sm:inline-block">
          Edisi Portofolio awa
        </span>
      </div>

      {/* Panggung Utama: Tipografi Raksasa 2 Baris Overlap di Belakang & Depan Foto */}
      <div className="relative mx-auto my-auto flex w-full max-w-6xl flex-col items-center justify-center py-2 sm:py-3">
        {/* Teks kecil penunjuk nama (tulisan tangan rapat di atas NASHWA) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative z-30 -mb-1 flex items-center justify-center gap-2 sm:-mb-2"
        >
          <span className="font-hand -rotate-3 text-xl font-bold text-[#3A1F3F] sm:text-2xl md:text-[28px]">
            {profile.heroNoteIntro}
          </span>
          <svg
            width="24"
            height="20"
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
            className="font-display relative z-10 text-center text-[14.5vw] leading-[0.84] tracking-tight text-[#6B1F2F] drop-shadow-[0_6px_0_rgba(58,31,63,0.12)] sm:text-[11vw] lg:text-[118px]"
            aria-label={`${profile.firstName} ${profile.lastName}`}
          >
            {profile.firstName}
          </motion.h1>

          {/* Foto Potret Utama di Tengah Layar (z-20) — overlap rapat di antara NASHWA dan HARVANI R */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 1.2, scale: 1.02 }}
            className={
              hasCutout
                ? "relative z-20 mx-auto -mt-9 -mb-16 flex items-center justify-center sm:-mt-12 sm:-mb-20 md:-mt-14 md:-mb-24"
                : "relative z-20 mx-auto -mt-6 -mb-9 w-[205px] rotate-[-1.5deg] cursor-default sm:-mt-10 sm:-mb-14 sm:w-[245px] md:w-[265px]"
            }
          >
            {hasCutout ? (
              <div className="relative flex h-[250px] w-[145px] items-center justify-center sm:h-[300px] sm:w-[175px] md:h-[330px] md:w-[195px] lg:h-[345px] lg:w-[205px]">
                <Image
                  src={heroPhotoSrc}
                  alt={`Foto profil ${profile.fullName}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 150px, 210px"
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
                      sizes="(max-width: 640px) 210px, 265px"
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
            className="font-display relative z-30 text-center text-[11.4vw] leading-[0.88] tracking-tight whitespace-nowrap text-[#6B1F2F] [text-shadow:4px_4px_0_#F0D3DA,-2px_-2px_0_#F0D3DA,0_10px_24px_rgba(58,31,63,0.18)] sm:text-[9.2vw] lg:text-[104px]"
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
