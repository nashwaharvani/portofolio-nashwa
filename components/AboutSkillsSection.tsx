"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  AtSign,
  Globe,
  Briefcase,
  Code2,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function AboutSkillsSection() {
  const {
    profile,
    education,
    organizationExperiences,
    contact,
    softwareSkills,
    technicalSkills,
    personalSkills,
    marqueeItems,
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
        {/* Blok Header Atas: Badge, Nama Utama & Tentang Saya */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#B9A6D0]/50 bg-[#B9A6D0] px-4 py-1 text-[11px] font-extrabold tracking-wider text-[#3A1F3F] uppercase">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {profile.badgeRole}
            </span>
            <h2 className="font-serif text-4xl font-bold tracking-tight text-[#F0D3DA] sm:text-5xl lg:text-[50px] lg:leading-[1.06]">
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
                  UDINUS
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
              className="relative -mt-3 w-full max-w-[310px] cursor-grab rounded-[26px] border-[3px] border-[#F0D3DA]/80 bg-[#B9A6D0] p-5 text-[#3A1F3F] shadow-[0_22px_45px_rgba(0,0,0,0.42)] select-none"
            >
              {/* Slot Lubang Kartu */}
              <div className="mx-auto mb-3.5 h-3.5 w-16 rounded-full border-2 border-[#3A1F3F]/60 bg-[#3A1F3F]" />

              {/* Bingkai Foto ID */}
              <div className="relative mx-auto aspect-[4/4.4] w-full overflow-hidden rounded-2xl border-2 border-[#3A1F3F] bg-[#3A1F3F] shadow-inner">
                <Image
                  src="/fotoku.jpeg"
                  alt={`Foto kartu identitas ${profile.fullName}`}
                  fill
                  sizes="280px"
                  className="origin-[22%_0%] scale-[1.22] object-cover object-bottom"
                />
                <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-20" />
                <span className="absolute right-2.5 bottom-2.5 rounded-full border border-[#3A1F3F] bg-[#F0D3DA] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#3A1F3F] uppercase shadow-sm">
                  {profile.idBadgeCode}
                </span>
              </div>

              {/* Info Biodata di ID Card */}
              <div className="mt-4 text-center">
                <h4 className="font-serif text-2xl font-bold text-[#3A1F3F] italic">
                  {profile.fullName}
                </h4>

                <div className="mt-2.5 space-y-1 rounded-2xl border border-[#3A1F3F]/20 bg-[#F0D3DA]/55 px-3 py-2.5 text-left text-[11px] leading-snug font-medium text-[#3A1F3F]">
                  <p className="flex justify-between gap-2">
                    <span className="font-bold text-[#6B1F2F]">Status</span>
                    <span className="text-right font-semibold">{profile.status}</span>
                  </p>
                  <p className="flex justify-between gap-2">
                    <span className="font-bold text-[#6B1F2F]">Prodi</span>
                    <span className="text-right font-semibold">{profile.major}</span>
                  </p>
                  <p className="flex justify-between gap-2">
                    <span className="font-bold text-[#6B1F2F]">Kampus</span>
                    <span className="text-right font-semibold">{profile.university}</span>
                  </p>
                  <p className="flex justify-between gap-2">
                    <span className="font-bold text-[#6B1F2F]">Domisili</span>
                    <span className="text-right font-semibold">{profile.location}</span>
                  </p>
                </div>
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

          {/* KOLOM TENGAH: Kartu Membulat Pendidikan & Pengalaman Organisasi (#F0D3DA) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="paper-grain rounded-[30px] border-[3px] border-[#B9A6D0]/70 p-6 text-[#3A1F3F] shadow-[8px_10px_0_rgba(185,166,208,0.28)] sm:p-7 lg:col-span-4"
          >
            {/* Bagian 1: Pendidikan */}
            <div>
              <div className="mb-4 flex items-center justify-between border-b-2 border-[#3A1F3F]/20 pb-2">
                <h3 className="font-serif text-2xl font-bold text-[#6B1F2F] italic sm:text-[26px]">
                  Pendidikan
                </h3>
                <span className="rounded-full bg-[#3A1F3F] px-2.5 py-0.5 text-[11px] font-semibold text-[#F0D3DA]">
                  Edu
                </span>
              </div>
              <ul className="space-y-3.5">
                {education.map((item, idx) => (
                  <li key={idx} className="relative pl-4">
                    <span className="absolute top-2 left-0 h-2 w-2 rounded-full bg-[#6B1F2F]" />
                    <p className="text-sm font-bold text-[#3A1F3F]">
                      {item.institution}
                    </p>
                    <p className="text-xs leading-snug font-medium text-[#3A1F3F]/85">
                      {item.degree}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#6B1F2F]">
                      {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bagian 2: Pengalaman Organisasi */}
            <div className="mt-6 border-t-2 border-dashed border-[#3A1F3F]/25 pt-5">
              <div className="mb-4 flex items-center justify-between gap-2 border-b-2 border-[#3A1F3F]/20 pb-2">
                <h3 className="font-serif text-xl font-bold text-[#6B1F2F] italic sm:text-[24px]">
                  Pengalaman Organisasi
                </h3>
                <span className="shrink-0 rounded-full bg-[#6B1F2F] px-2.5 py-0.5 text-[11px] font-semibold text-[#F0D3DA]">
                  Org
                </span>
              </div>
              <ul className="space-y-4">
                {organizationExperiences.map((item, idx) => (
                  <li key={idx} className="relative pl-4">
                    <span className="absolute top-2 left-0 h-2 w-2 rotate-45 bg-[#3A1F3F]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <p className="text-sm font-bold text-[#3A1F3F]">
                        {item.organization}
                      </p>
                      <span className="text-[11px] font-bold text-[#6B1F2F]">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#3A1F3F]/85 italic">
                      {item.role}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-[11.5px] leading-relaxed text-[#3A1F3F]/85">
                      {item.highlights.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-1.5">
                          <span className="mt-1 text-[9px] text-[#6B1F2F]" aria-hidden="true">
                            ●
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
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
              <h3 className="font-serif text-2xl font-bold text-[#3A1F3F] italic sm:text-[26px]">
                Kontak
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">nashwaharvanirubiantono@gmail.com</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">0822-2104-0660</span>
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
                  <span className="truncate">@nashwarvany</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Briefcase className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">{contact.linkedin}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Code2 className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">https://github.com/nashwaharvani</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3A1F3F] text-[#F0D3DA]">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate">{contact.website}</span>
                </li>
              </ul>
            </div>

            {/* Software Skills — TANPA persentase & TANPA progress bar */}
            <div className="mt-5 border-t border-[#3A1F3F]/20 pt-4">
              <h3 className="font-serif text-xl font-bold text-[#3A1F3F] italic sm:text-2xl">
                Software &amp; Tools
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {softwareSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#3A1F3F]/80 bg-[#F0D3DA]/85 px-2.5 py-1.5 shadow-[2px_2px_0_#3A1F3F] transition hover:-translate-y-0.5 hover:bg-[#F0D3DA]"
                  >
                    <span className="flex h-5 min-w-[22px] items-center justify-center rounded-md bg-[#3A1F3F] px-1 text-[10px] font-extrabold text-[#F0D3DA]">
                      {skill.code}
                    </span>
                    <span className="text-[11.5px] font-bold text-[#3A1F3F]">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills (Tag Pil) */}
            <div className="mt-5 border-t border-[#3A1F3F]/20 pt-4">
              <h3 className="font-serif text-xl font-bold text-[#3A1F3F] italic sm:text-2xl">
                Keahlian Teknis
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {technicalSkills.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#3A1F3F] bg-[#F0D3DA]/75 px-3 py-1 text-[11px] font-semibold text-[#3A1F3F] transition hover:bg-[#3A1F3F] hover:text-[#F0D3DA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Personal Skills */}
            <div className="mt-5 border-t border-[#3A1F3F]/20 pt-4">
              <h3 className="font-serif text-xl font-bold text-[#3A1F3F] italic sm:text-2xl">
                Keahlian Personal
              </h3>
              <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs font-medium text-[#3A1F3F]/90 sm:grid-cols-2 lg:grid-cols-1">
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
          Bidang Fokus &amp; Eksplorasi Informatika
        </p>

        <div className="relative h-28 sm:h-32">
          {/* Pita 1: Miring -2.2deg ke kiri */}
          <div className="absolute top-3 left-1/2 w-[112%] -translate-x-1/2 -rotate-[2.2deg] overflow-hidden border-y-2 border-[#3A1F3F] bg-[#F0D3DA] py-2.5 text-[#3A1F3F] shadow-lg">
            <div className="animate-marquee-left flex w-max items-center gap-6 whitespace-nowrap">
              {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
                (label, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-6 text-sm font-bold tracking-wider uppercase sm:text-base"
                  >
                    <span>{label}</span>
                    <span className="text-[#6B1F2F]" aria-hidden="true">
                      ✸
                    </span>
                  </span>
                )
              )}
            </div>
          </div>

          {/* Pita 2: Miring +2.2deg ke kanan (bersilangan) */}
          <div className="absolute top-12 left-1/2 w-[112%] -translate-x-1/2 rotate-[2.2deg] overflow-hidden border-y-2 border-[#B9A6D0] bg-[#6B1F2F] py-2.5 text-[#F0D3DA] shadow-xl">
            <div className="animate-marquee-right flex w-max items-center gap-6 whitespace-nowrap">
              {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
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
