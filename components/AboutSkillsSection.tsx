"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, AtSign, Globe, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { EditorialPortraitIllustration } from "./HeroSection";

export default function AboutSkillsSection() {
  const {
    profile,
    education,
    experience,
    contact,
    softwareSkills,
    technicalSkills,
    personalSkills,
    marqueeTop,
    marqueeBottom,
  } = portfolioData;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#3A1F3F] pt-16 pb-12 text-[#F0D3DA] sm:pt-24 sm:pb-16"
    >
      {/* Cahaya latar lembut */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#6B1F2F]/35 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-36 h-96 w-96 rounded-full bg-[#B9A6D0]/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        {/* Blok Header Atas: Nama Besar & Tentang Saya */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#B9A6D0]/50 bg-[#B9A6D0] px-4 py-1 text-xs font-bold tracking-wider text-[#3A1F3F] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {profile.badgeRole}
            </span>
            <h2 className="font-serif text-4xl font-bold tracking-tight text-[#F0D3DA] sm:text-5xl lg:text-[54px] lg:leading-[1.05]">
              {profile.nickname}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="mb-3 flex items-center gap-4">
              <h3 className="font-serif text-3xl font-bold text-[#F0D3DA] italic sm:text-4xl">
                Tentang Saya
              </h3>
              <div className="h-px flex-1 bg-[#B9A6D0]/35" />
            </div>
            <div className="grid grid-cols-1 gap-4 text-sm leading-relaxed text-[#F0D3DA]/85 sm:grid-cols-2 sm:text-[15px]">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Layout 3 Kolom */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* KOLOM KIRI: Kartu ID Card / Lanyard Gantung Interaktif */}
          <div className="flex flex-col items-center lg:col-span-4">
            {/* Tali Lanyard & Pengait Atas */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-16 w-12 items-center justify-center rounded-b-sm border-x-2 border-[#3A1F3F] bg-gradient-to-b from-[#6B1F2F] to-[#B9A6D0] shadow-inner">
                <span className="font-hand rotate-90 text-xs font-bold tracking-widest text-[#F0D3DA]">
                  STUDIO
                </span>
              </div>
              {/* Pengait logam SVG */}
              <svg
                width="44"
                height="48"
                viewBox="0 0 44 48"
                fill="none"
                className="-mt-2 drop-shadow-md"
                aria-hidden="true"
              >
                <rect
                  x="11"
                  y="2"
                  width="22"
                  height="10"
                  rx="4"
                  fill="#E4DCEC"
                  stroke="#3A1F3F"
                  strokeWidth="2.5"
                />
                <path
                  d="M22 12 L22 22 M16 22 C16 18, 28 18, 28 24 C28 31, 24 38, 22 44 C20 38, 15 32, 16 25"
                  stroke="#F0D3DA"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="22" cy="18" r="3" fill="#6B1F2F" />
              </svg>
            </div>

            {/* Kartu ID Interaktif (Draggable & Hover Tilt) */}
            <motion.div
              drag
              dragConstraints={{ top: -22, bottom: 26, left: -24, right: 24 }}
              dragElastic={0.28}
              dragSnapToOrigin
              initial={{ rotate: -2.5, opacity: 0, y: 24 }}
              whileInView={{ rotate: -2, opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ rotate: 1.5, scale: 1.02 }}
              whileTap={{ scale: 0.98, cursor: "grabbing" }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative -mt-3 w-full max-w-[300px] cursor-grab rounded-[26px] border-[3px] border-[#F0D3DA]/80 bg-[#B9A6D0] p-5 text-[#3A1F3F] shadow-[0_22px_45px_rgba(0,0,0,0.42)] select-none"
            >
              {/* Slot Lubang Kartu */}
              <div className="mx-auto mb-4 h-3.5 w-16 rounded-full border-2 border-[#3A1F3F]/60 bg-[#3A1F3F]" />

              {/* Bingkai Foto ID */}
              <div className="relative mx-auto aspect-[4/4.4] w-full overflow-hidden rounded-2xl border-2 border-[#3A1F3F] bg-[#3A1F3F] shadow-inner">
                <EditorialPortraitIllustration variant="id" />
                <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-30" />
                <span className="absolute right-2.5 bottom-2.5 rounded-full bg-[#F0D3DA] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#3A1F3F] uppercase">
                  ID • 024
                </span>
              </div>

              {/* Info Biodata di ID Card */}
              <div className="mt-4 text-center">
                <h4 className="font-serif text-2xl font-bold text-[#3A1F3F] italic">
                  {profile.fullName}
                </h4>
                <p className="mt-1 text-xs font-semibold tracking-wide text-[#3A1F3F]/80">
                  Lahir: {profile.birthDate}
                </p>
                <p className="text-xs font-medium text-[#3A1F3F]/75">
                  {profile.location}
                </p>
              </div>

              {/* Barcode / kode zine dekoratif */}
              <div className="mt-4 flex items-center justify-between border-t border-[#3A1F3F]/25 pt-3">
                <div className="flex h-4 items-end gap-[2px]" aria-hidden="true">
                  {[12, 16, 8, 16, 10, 14, 8, 16, 12, 9, 15, 11].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}px` }}
                      className="w-[2px] rounded-full bg-[#3A1F3F]/75"
                    />
                  ))}
                </div>
                <span className="font-hand text-base font-bold text-[#6B1F2F]">
                  geser kartu ini!
                </span>
              </div>
            </motion.div>
          </div>

          {/* KOLOM TENGAH: Kartu Membulat Education & Experience (#F0D3DA) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="paper-grain rounded-[30px] border-[3px] border-[#B9A6D0]/70 p-6 text-[#3A1F3F] shadow-[8px_10px_0_rgba(185,166,208,0.28)] sm:p-7 lg:col-span-4"
          >
            {/* Pendidikan */}
            <div>
              <div className="mb-4 flex items-center justify-between border-b-2 border-[#3A1F3F]/20 pb-2">
                <h3 className="font-serif text-2xl font-bold text-[#6B1F2F] italic sm:text-3xl">
                  Pendidikan
                </h3>
                <span className="rounded-full bg-[#3A1F3F] px-2.5 py-0.5 text-[11px] font-semibold text-[#F0D3DA]">
                  Edu
                </span>
              </div>
              <ul className="space-y-4">
                {education.map((item, idx) => (
                  <li key={idx} className="relative pl-4">
                    <span className="absolute top-2 left-0 h-2 w-2 rounded-full bg-[#6B1F2F]" />
                    <p className="text-sm font-bold text-[#3A1F3F] sm:text-base">
                      {item.institution}
                    </p>
                    <p className="text-xs leading-snug font-medium text-[#3A1F3F]/80 sm:text-sm">
                      {item.degree}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#6B1F2F]">
                      {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pengalaman */}
            <div className="mt-7 border-t-2 border-dashed border-[#3A1F3F]/25 pt-6">
              <div className="mb-4 flex items-center justify-between border-b-2 border-[#3A1F3F]/20 pb-2">
                <h3 className="font-serif text-2xl font-bold text-[#6B1F2F] italic sm:text-3xl">
                  Pengalaman
                </h3>
                <span className="rounded-full bg-[#6B1F2F] px-2.5 py-0.5 text-[11px] font-semibold text-[#F0D3DA]">
                  Exp
                </span>
              </div>
              <ul className="space-y-4">
                {experience.map((item, idx) => (
                  <li key={idx} className="relative pl-4">
                    <span className="absolute top-2 left-0 h-2 w-2 rotate-45 bg-[#3A1F3F]" />
                    <p className="text-sm font-bold text-[#3A1F3F] sm:text-base">
                      {item.company}
                    </p>
                    <p className="text-xs leading-snug font-medium text-[#3A1F3F]/80 sm:text-sm">
                      {item.role}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#6B1F2F]">
                      {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* KOLOM KANAN: Sidebar Contact & Skills (#B9A6D0) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-[30px] border-[3px] border-[#F0D3DA]/70 bg-[#B9A6D0] p-6 text-[#3A1F3F] shadow-[8px_10px_0_rgba(240,211,218,0.22)] sm:p-7 lg:col-span-4"
          >
            {/* Kontak */}
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#3A1F3F] italic sm:text-3xl">
                Kontak
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs font-medium sm:text-sm">
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="truncate underline decoration-[#3A1F3F]/30 underline-offset-2 hover:text-[#6B1F2F]"
                  >
                    {contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>{contact.phone}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span>{contact.city}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <AtSign className="h-3.5 w-3.5" />
                  </span>
                  <span>{contact.instagram}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">{contact.behance}</span>
                </li>
              </ul>
            </div>

            {/* Software Skills */}
            <div className="mt-6 border-t border-[#3A1F3F]/20 pt-5">
              <h3 className="font-serif text-xl font-bold text-[#3A1F3F] italic sm:text-2xl">
                Software Skills
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {softwareSkills.map((skill, idx) => (
                  <div key={skill.code} className="flex items-center gap-2.5">
                    <div
                      title={skill.name}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#3A1F3F] bg-[#3A1F3F] text-xs font-extrabold text-[#F0D3DA] shadow-sm"
                    >
                      {skill.code}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                        <span className="truncate">{skill.name.replace("Adobe ", "")}</span>
                        <span className="text-[#6B1F2F]">{skill.level}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#3A1F3F]/40 bg-[#F0D3DA]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.9,
                            delay: 0.12 + idx * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full bg-[#6B1F2F]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills (Tag Pil) */}
            <div className="mt-6 border-t border-[#3A1F3F]/20 pt-5">
              <h3 className="font-serif text-xl font-bold text-[#3A1F3F] italic sm:text-2xl">
                Keahlian Teknis
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {technicalSkills.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#3A1F3F] bg-[#F0D3DA]/75 px-3 py-1 text-xs font-semibold text-[#3A1F3F] transition hover:bg-[#3A1F3F] hover:text-[#F0D3DA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Personal Skills */}
            <div className="mt-6 border-t border-[#3A1F3F]/20 pt-5">
              <h3 className="font-serif text-xl font-bold text-[#3A1F3F] italic sm:text-2xl">
                Keahlian Personal
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs font-medium text-[#3A1F3F]/90 sm:text-sm">
                {personalSkills.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5 text-[#6B1F2F]" aria-hidden="true">
                      ✦
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Transisi Bawah: 2 Pita Teks Berjalan (Infinite Marquee) Bersilangan Miring */}
      <div className="marquee-wrapper relative mt-16 pt-6 pb-8 sm:mt-24">
        <p className="mb-8 text-center font-serif text-2xl font-bold tracking-wide text-[#F0D3DA] italic sm:text-3xl">
          Daftar Karya &amp; Eksplorasi
        </p>

        <div className="relative h-28 sm:h-32">
          {/* Pita 1: Miring -2.2deg ke kiri */}
          <div className="absolute top-3 left-1/2 w-[112%] -translate-x-1/2 -rotate-[2.2deg] overflow-hidden border-y-2 border-[#3A1F3F] bg-[#F0D3DA] py-2.5 text-[#3A1F3F] shadow-lg">
            <div className="animate-marquee-left flex w-max items-center gap-6 whitespace-nowrap">
              {[...marqueeTop, ...marqueeTop, ...marqueeTop].map((label, i) => (
                <span
                  key={i}
                  className="flex items-center gap-6 text-sm font-bold tracking-wider uppercase sm:text-base"
                >
                  <span>{label}</span>
                  <span className="text-[#6B1F2F]" aria-hidden="true">
                    ✸
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Pita 2: Miring +2.2deg ke kanan (bersilangan) */}
          <div className="absolute top-12 left-1/2 w-[112%] -translate-x-1/2 rotate-[2.2deg] overflow-hidden border-y-2 border-[#B9A6D0] bg-[#6B1F2F] py-2.5 text-[#F0D3DA] shadow-xl">
            <div className="animate-marquee-right flex w-max items-center gap-6 whitespace-nowrap">
              {[...marqueeBottom, ...marqueeBottom, ...marqueeBottom].map(
                (label, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-6 font-serif text-sm font-semibold tracking-widest italic uppercase sm:text-base"
                  >
                    <span>{label}</span>
                    <span className="text-[#B9A6D0]" aria-hidden="true">
                      ✿
                    </span>
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
