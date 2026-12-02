"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight, X, CheckCircle2 } from "lucide-react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

function StarburstBadge({ label }: { label: string }) {
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[2px_3px_0_#3A1F3F]"
        aria-hidden="true"
      >
        <path
          d="M50 2 L61 24 L85 12 L77 36 L99 46 L78 60 L90 83 L65 78 L54 99 L42 78 L18 88 L26 64 L3 52 L24 38 L13 15 L38 22 Z"
          fill="#B9A6D0"
          stroke="#3A1F3F"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display relative z-10 text-2xl text-[#3A1F3F] sm:text-3xl">
        {label}
      </span>
    </div>
  );
}

function ProjectCardArtwork({ project }: { project: ProjectItem }) {
  const motif = project.cardMotif;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[14px] border-2 border-[#3A1F3F] bg-[#3A1F3F] p-4 text-[#F0D3DA]">
      {/* Latar gradasi & pola titik */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          motif === "tarot"
            ? "bg-gradient-to-b from-[#3A1F3F] via-[#562A63] to-[#29132E]"
            : motif === "zine"
            ? "bg-gradient-to-br from-[#6B1F2F] via-[#4C1A2D] to-[#3A1F3F]"
            : motif === "festival"
            ? "bg-gradient-to-tr from-[#3A1F3F] via-[#6B1F2F] to-[#8C4563]"
            : motif === "uiux"
            ? "bg-gradient-to-b from-[#4B2D57] via-[#3A1F3F] to-[#6B1F2F]"
            : "bg-gradient-to-br from-[#3A1F3F] via-[#4D2A42] to-[#6B1F2F]"
        }`}
      />
      <div className="halftone-overlay pointer-events-none absolute inset-0 opacity-30" />

      {/* Bingkai dalam kartu ala tarot/zine */}
      <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-[#B9A6D0]/55 p-3">
        {/* Header kartu */}
        <div className="flex items-center justify-between text-[10px] font-bold tracking-widest text-[#B9A6D0] uppercase">
          <span>{project.cardTag}</span>
          <span>★ 0{project.id}</span>
        </div>

        {/* Ilustrasi tengah per motif */}
        <div className="my-auto flex flex-col items-center justify-center py-2 text-center">
          {motif === "tarot" && (
            <svg viewBox="0 0 120 110" className="mb-2 h-24 w-24" aria-hidden="true">
              <circle cx="60" cy="55" r="38" fill="#B9A6D0" opacity="0.2" />
              <path
                d="M60 12 C74 34, 92 44, 104 55 C92 66, 74 76, 60 98 C46 76, 28 66, 16 55 C28 44, 46 34, 60 12 Z"
                fill="none"
                stroke="#F0D3DA"
                strokeWidth="2.5"
              />
              <circle cx="60" cy="55" r="14" fill="#6B1F2F" stroke="#F0D3DA" strokeWidth="2.5" />
              <path d="M60 32 V40 M60 70 V78 M37 55 H45 M75 55 H83" stroke="#B9A6D0" strokeWidth="2" />
            </svg>
          )}
          {motif === "zine" && (
            <svg viewBox="0 0 120 110" className="mb-2 h-24 w-24" aria-hidden="true">
              <rect x="20" y="18" width="44" height="72" rx="4" fill="#F0D3DA" stroke="#3A1F3F" strokeWidth="2" />
              <rect x="56" y="18" width="44" height="72" rx="4" fill="#B9A6D0" stroke="#3A1F3F" strokeWidth="2" />
              <circle cx="42" cy="44" r="11" fill="#6B1F2F" />
              <line x1="65" y1="36" x2="90" y2="36" stroke="#3A1F3F" strokeWidth="3" />
              <line x1="65" y1="48" x2="90" y2="48" stroke="#3A1F3F" strokeWidth="2" />
              <line x1="65" y1="58" x2="84" y2="58" stroke="#3A1F3F" strokeWidth="2" />
              <line x1="28" y1="68" x2="54" y2="68" stroke="#3A1F3F" strokeWidth="2.5" />
            </svg>
          )}
          {motif === "festival" && (
            <svg viewBox="0 0 120 110" className="mb-2 h-24 w-24" aria-hidden="true">
              {[24, 38, 52, 66, 80, 94].map((x, idx) => {
                const heights = [28, 52, 72, 46, 64, 34];
                const h = heights[idx];
                return (
                  <rect
                    key={x}
                    x={x}
                    y={55 - h / 2}
                    width="8"
                    height={h}
                    rx="4"
                    fill={idx % 2 === 0 ? "#F0D3DA" : "#B9A6D0"}
                  />
                );
              })}
            </svg>
          )}
          {motif === "uiux" && (
            <svg viewBox="0 0 120 110" className="mb-2 h-24 w-24" aria-hidden="true">
              <rect x="34" y="12" width="52" height="86" rx="10" fill="#F0D3DA" stroke="#B9A6D0" strokeWidth="2.5" />
              <rect x="42" y="24" width="36" height="22" rx="5" fill="#6B1F2F" />
              <circle cx="52" cy="60" r="7" fill="#B9A6D0" />
              <rect x="64" y="55" width="14" height="10" rx="3" fill="#3A1F3F" />
              <rect x="42" y="74" width="36" height="12" rx="6" fill="#3A1F3F" />
            </svg>
          )}
          {motif === "packaging" && (
            <svg viewBox="0 0 120 110" className="mb-2 h-24 w-24" aria-hidden="true">
              <rect x="36" y="24" width="48" height="68" rx="8" fill="#B9A6D0" stroke="#F0D3DA" strokeWidth="2.5" />
              <rect x="34" y="16" width="52" height="12" rx="4" fill="#F0D3DA" />
              <path
                d="M60 40 C72 48, 72 68, 60 76 C48 68, 48 48, 60 40 Z"
                fill="#6B1F2F"
                stroke="#F0D3DA"
                strokeWidth="2"
              />
              <line x1="60" y1="45" x2="60" y2="75" stroke="#F0D3DA" strokeWidth="1.5" />
            </svg>
          )}

          <h4 className="font-display text-2xl leading-none tracking-tight text-[#F0D3DA] sm:text-[26px]">
            {project.cardHeadline}
          </h4>
          <p className="mt-1.5 font-serif text-xs text-[#B9A6D0] italic sm:text-sm">
            {project.cardSubline}
          </p>
        </div>

        {/* Footer kartu */}
        <div className="flex items-center justify-between border-t border-[#B9A6D0]/30 pt-2 text-[10px] font-semibold text-[#F0D3DA]/80">
          <span>{project.client}</span>
          <span>{project.year}</span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSliderSection() {
  const { projects } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const total = projects.length;
  const activeProject = projects[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <section
      id="projects"
      className="paper-grain relative border-t-4 border-[#3A1F3F] px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Judul pengantar kecil di atas bingkai editorial spread */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-hand text-2xl font-bold text-[#6B1F2F] sm:text-3xl">
              Geser atau klik kartu di bawah ini ✦
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#3A1F3F] sm:text-4xl">
              Karya &amp; Studi Kasus Pilihan
            </h2>
          </div>
          <span className="rounded-full border-2 border-[#3A1F3F] bg-[#B9A6D0] px-4 py-1 text-xs font-bold tracking-wider text-[#3A1F3F] uppercase">
            Proyek {activeIndex + 1} dari {total}
          </span>
        </div>

        {/* Bingkai Editorial Spread ber-border #3A1F3F */}
        <div className="overflow-hidden rounded-[28px] border-[3px] border-[#3A1F3F] bg-[#F0D3DA] shadow-[10px_12px_0_#3A1F3F]">
          {/* HEADER ATAS: Starburst badge, subjudul proyek, daftar tools */}
          <div className="border-b-[3px] border-[#3A1F3F] bg-[#F7E6EA] px-4 py-3 sm:px-8 sm:py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3 sm:gap-5">
                  <StarburstBadge label={activeProject.numberLabel} />
                  <div>
                    <span className="block text-[11px] font-bold tracking-widest text-[#6B1F2F] uppercase">
                      {activeProject.category}
                    </span>
                    <p className="font-serif text-base font-semibold text-[#3A1F3F] italic sm:text-lg">
                      {activeProject.subtitle}
                    </p>
                  </div>
                </div>

                <div className="self-end text-right sm:self-center">
                  <span className="block text-[10px] font-bold tracking-wider text-[#3A1F3F]/60 uppercase">
                    Perangkat Lunak
                  </span>
                  <p className="font-serif text-sm font-semibold text-[#3A1F3F] italic sm:text-base">
                    {activeProject.tools}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* AREA TENGAH (Panggung Kartu Kipas): Gradasi #3A1F3F ke #6B1F2F */}
          <div className="relative flex min-h-[410px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#3A1F3F] via-[#511F39] to-[#6B1F2F] px-4 py-10 sm:min-h-[470px] sm:py-12">
            {/* Cahaya panggung dekoratif */}
            <div className="pointer-events-none absolute -bottom-16 -left-12 h-64 w-64 rounded-full bg-[#B9A6D0]/20 blur-3xl" />
            <div className="pointer-events-none absolute -top-12 -right-12 h-64 w-64 rounded-full bg-[#F0D3DA]/15 blur-3xl" />

            {/* Catatan pojok panggung */}
            <p className="pointer-events-none absolute top-4 right-5 hidden max-w-[230px] text-right font-serif text-xs leading-relaxed text-[#F0D3DA]/70 italic md:block">
              Tarik kartu tengah ke kiri atau kanan, atau klik kartu di sisi kipas untuk berpindah karya.
            </p>

            {/* Tumpukan Kartu Kipas (Fanned Card Deck) */}
            <div className="relative flex h-[310px] w-full max-w-4xl items-center justify-center sm:h-[340px]">
              {projects.map((project, index) => {
                const offset = getRelativeOffset(index);
                const isCenter = offset === 0;
                const absOffset = Math.abs(offset);

                if (absOffset > 2) return null;

                const rotateDeg = offset * 9.5;
                const translateX = offset * 84;
                const translateY = absOffset * 12;
                const scale = 1 - absOffset * 0.095;
                const zIndex = 30 - absOffset * 8;

                return (
                  <motion.div
                    key={project.id}
                    style={{ zIndex }}
                    initial={false}
                    animate={{
                      x: translateX,
                      y: translateY,
                      rotate: rotateDeg,
                      scale,
                      opacity: absOffset === 2 ? 0.78 : 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 270,
                      damping: 24,
                    }}
                    whileHover={
                      isCenter
                        ? { scale: 1.02 }
                        : { y: translateY - 10, scale: scale + 0.03 }
                    }
                    drag={isCenter ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragEnd={isCenter ? handleDragEnd : undefined}
                    onClick={() => {
                      if (!isCenter) setActiveIndex(index);
                    }}
                    className={`absolute h-[285px] w-[205px] rounded-[20px] border-[3px] border-[#3A1F3F] bg-[#F7E6EA] p-2 shadow-[0_18px_38px_rgba(16,6,18,0.55)] select-none sm:h-[325px] sm:w-[235px] ${
                      isCenter
                        ? "cursor-grab active:cursor-grabbing"
                        : "cursor-pointer"
                    }`}
                  >
                    <ProjectCardArtwork project={project} />
                  </motion.div>
                );
              })}
            </div>

            {/* Kontrol Navigasi Panah & Indikator Titik */}
            <div className="relative z-40 mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Proyek sebelumnya"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F0D3DA]/70 bg-[#3A1F3F]/85 text-[#F0D3DA] shadow-md transition hover:scale-105 hover:bg-[#F0D3DA] hover:text-[#3A1F3F]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 rounded-full border border-[#F0D3DA]/30 bg-[#3A1F3F]/60 px-3 py-1.5 backdrop-blur-sm">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Pilih proyek ${idx + 1}: ${p.title}`}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-7 bg-[#F0D3DA]"
                        : "w-2.5 bg-[#B9A6D0]/55 hover:bg-[#B9A6D0]"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Proyek berikutnya"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F0D3DA]/70 bg-[#3A1F3F]/85 text-[#F0D3DA] shadow-md transition hover:scale-105 hover:bg-[#F0D3DA] hover:text-[#3A1F3F]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* PANEL BAWAH: 2 Kolom (Kiri: Tentang Proyek 2 paragraf, Kanan: Peran & Fokus + CTA) */}
          <div className="paper-grain border-t-[3px] border-[#3A1F3F] px-5 py-7 sm:px-9 sm:py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                {/* Kiri: Tentang Proyek dalam 2 kolom paragraf */}
                <div className="lg:col-span-7">
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl tracking-tight text-[#3A1F3F] sm:text-3xl">
                      tentang proyek:
                    </h3>
                    <span className="font-serif text-sm font-bold text-[#6B1F2F] italic">
                      {activeProject.title}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 text-sm leading-relaxed text-[#3A1F3F]/90 sm:grid-cols-2">
                    <p>{activeProject.aboutLeft}</p>
                    <p>{activeProject.aboutRight}</p>
                  </div>
                </div>

                {/* Kanan: Peran & Fokus + Tombol Lihat Studi Kasus */}
                <div className="flex flex-col justify-between border-t-2 border-dashed border-[#3A1F3F]/25 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-7">
                  <div>
                    <h3 className="font-display mb-3 text-2xl tracking-tight text-[#3A1F3F] sm:text-3xl">
                      peran &amp; fokus:
                    </h3>
                    <ol className="space-y-2 text-sm leading-relaxed text-[#3A1F3F]/90">
                      {activeProject.tasks.map((task, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B9A6D0] text-xs font-bold text-[#3A1F3F]">
                            {idx + 1}
                          </span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#3A1F3F]/70">
                      Klien: {activeProject.client} ({activeProject.year})
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#3A1F3F] bg-[#6B1F2F] px-5 py-2.5 text-sm font-bold text-[#F0D3DA] shadow-[4px_4px_0_#3A1F3F] transition hover:-translate-y-0.5 hover:bg-[#3A1F3F] active:translate-y-0"
                    >
                      <span>Lihat Studi Kasus</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Modal Detail Studi Kasus */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A1F3F]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="paper-grain relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border-[3px] border-[#3A1F3F] p-6 text-[#3A1F3F] shadow-[12px_14px_0_#B9A6D0] sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup studi kasus"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#3A1F3F] bg-[#B9A6D0] text-[#3A1F3F] transition hover:bg-[#6B1F2F] hover:text-[#F0D3DA]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex items-center gap-3 pr-10">
                <span className="rounded-full bg-[#6B1F2F] px-3 py-1 text-xs font-bold tracking-wider text-[#F0D3DA] uppercase">
                  {selectedProject.category}
                </span>
                <span className="text-xs font-bold text-[#3A1F3F]/75">
                  {selectedProject.client} • {selectedProject.year}
                </span>
              </div>

              <h3
                id="case-study-title"
                className="font-serif text-2xl font-bold text-[#3A1F3F] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-serif text-base text-[#6B1F2F] italic">
                {selectedProject.subtitle}
              </p>

              <div className="mt-5 space-y-4 border-t-2 border-[#3A1F3F]/20 pt-5 text-sm leading-relaxed">
                <div>
                  <h4 className="mb-1 font-bold tracking-wide text-[#6B1F2F] uppercase">
                    Ringkasan Proses Kreatif
                  </h4>
                  <p>{selectedProject.caseStudySummary}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border-2 border-[#3A1F3F]/30 bg-[#F7E6EA] p-4">
                    <h4 className="mb-2 text-xs font-bold tracking-wider text-[#3A1F3F] uppercase">
                      Hasil &amp; Deliverable
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedProject.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs font-medium sm:text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6B1F2F]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border-2 border-[#3A1F3F]/30 bg-[#B9A6D0]/55 p-4">
                    <h4 className="mb-2 text-xs font-bold tracking-wider text-[#3A1F3F] uppercase">
                      Dampak Proyek
                    </h4>
                    <p className="text-xs leading-relaxed font-medium sm:text-sm">
                      {selectedProject.impact}
                    </p>
                    <p className="mt-3 text-xs font-bold text-[#6B1F2F]">
                      Tools: {selectedProject.tools}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
