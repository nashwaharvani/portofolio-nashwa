"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  Bookmark,
  AtSign,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  X,
} from "lucide-react";

const galleryItems = [
  {
    image: "/proker-1.jpg",
    username: "@hmti.udinus",
    location: "Semarang",
    title: "SEMINAR NASIONAL INFORMATIKA • HMTI UDINUS",
    caption: "Sukses menggelar Semnas dengan 200+ peserta bersama panitia hebat!",
  },
  {
    image: "/proker-2.jpg",
    username: "@dinus.inside",
    location: "UDINUS",
    title: "DINUS INSIDE 2026 • KEPANITIAAN",
    caption: "Momen kompak lintas divisi dalam menyambut mahasiswa baru UDINUS.",
  },
  {
    image: "/proker-3.jpg",
    username: "@bemfik.udinus",
    location: "Semarang",
    title: "PPKO BEM FIK UDINUS • SIE HUMAS",
    caption: "Dokumentasi bersama tim saat live report dan kegiatan pengabdian lapangan.",
  },
  {
    image: "/proker-4.jpg",
    username: "@hmti.udinus",
    location: "Semarang",
    title: "BIDANG INFOKOM • HMTI UDINUS",
    caption: "Tim kreatif di balik konten Instagram, TikTok, dan publikasi informasi organisasi.",
  },
  {
    image: "/proker-5.jpg",
    username: "@hmti.udinus",
    location: "UDINUS",
    title: "RAPAT KERJA & KOORDINASI PROKER",
    caption: "Kebersamaan pengurus saat menyusun rencana program kerja satu periode.",
  },
  {
    image: "/proker-6.jpg",
    username: "@hmti.udinus",
    location: "UDINUS",
    title: "MAKRAB & BONDING PENGURUS HMTI",
    caption: "Momen keakraban dan kekompakan seluruh pengurus HMTI UDINUS.",
  },
  {
    image: "/proker-7.jpg",
    username: "@dinus.inside",
    location: "Semarang",
    title: "GLADI & PERSIAPAN DINUS INSIDE",
    caption: "Koordinasi lapangan tim panitia sebelum hari pelaksanaan acara.",
  },
  {
    image: "/proker-8.jpg",
    username: "@bemfik.udinus",
    location: "UDINUS",
    title: "PUBLIKASI & LIVE REPORT FIK",
    caption: "Kolaborasi tim humas dalam mendokumentasikan rangkaian kegiatan fakultas.",
  },
  {
    image: "/proker-9.jpg",
    username: "@hmti.udinus",
    location: "Semarang",
    title: "EVALUASI & APRESIASI PANITIA",
    caption: "Momen penutupan program kerja bersama seluruh panitia dan pengurus HMTI.",
  },
];

const marqueeText =
  "HMTI UDINUS ✦ DINUS INSIDE 2026 ✦ PPKO BEM FIK ✦ INFOKOM ✦ SEMNAS INFORMATIKA";

export default function ExperienceGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const total = galleryItems.length;

  const handleNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((current) => (current - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || lightboxOpen) return;
    const timer = window.setInterval(handleNext, 3500);
    return () => window.clearInterval(timer);
  }, [handleNext, lightboxOpen, paused]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const getOffset = (index: number) => {
    let offset = index - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return offset;
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) handleNext();
    if (info.offset.x > 45 || info.velocity.x > 300) handlePrev();
  };

  const markImageFailed = (src: string) => {
    setFailedImages((current) => ({ ...current, [src]: true }));
  };

  const cardPositions: Record<
    number,
    {
      x: number;
      y: number;
      translateZ: number;
      rotateY: number;
      scale: number;
      zIndex: number;
      opacity: number;
    }
  > = {
    [-4]: { x: -800, y: 32, translateZ: -165, rotateY: 33, scale: 0.68, zIndex: 0, opacity: 0.85 },
    [-3]: { x: -640, y: 24, translateZ: -105, rotateY: 28, scale: 0.76, zIndex: 10, opacity: 0.9 },
    [-2]: { x: -455, y: 18, translateZ: -45, rotateY: 22, scale: 0.84, zIndex: 20, opacity: 0.94 },
    [-1]: { x: -245, y: 8, translateZ: 15, rotateY: 15, scale: 0.92, zIndex: 30, opacity: 0.98 },
    [0]: { x: 0, y: 0, translateZ: 70, rotateY: 0, scale: 1, zIndex: 40, opacity: 1 },
    [1]: { x: 245, y: 8, translateZ: 15, rotateY: -15, scale: 0.92, zIndex: 30, opacity: 0.98 },
    [2]: { x: 455, y: 18, translateZ: -45, rotateY: -22, scale: 0.84, zIndex: 20, opacity: 0.94 },
    [3]: { x: 640, y: 24, translateZ: -105, rotateY: -28, scale: 0.76, zIndex: 10, opacity: 0.9 },
    [4]: { x: 800, y: 32, translateZ: -165, rotateY: -33, scale: 0.68, zIndex: 0, opacity: 0.85 },
  };

  const renderPhoto = (item: (typeof galleryItems)[number], className: string) => {
    if (failedImages[item.image]) {
      return (
        <div
          className={`flex flex-col items-center justify-center bg-[linear-gradient(135deg,#F0D3DA_0%,#F0D3DA_55%,#6B1F2F_55%,#6B1F2F_100%)] ${className}`}
        >
          <AtSign className="h-10 w-10 text-[#3A1F3F]" />
          <span className="mt-2 font-hand text-xl font-bold text-[#3A1F3F]">
            {item.username}
          </span>
        </div>
      );
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.image}
        alt={item.title}
        className={`object-cover ${className}`}
        onError={() => markImageFailed(item.image)}
      />
    );
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-y-4 border-[#3A1F3F] bg-[#B9A6D0] px-0 pt-28 pb-16 md:pt-32 sm:pb-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        backgroundImage:
          "linear-gradient(rgba(58,31,63,.075) 1px, transparent 1px), linear-gradient(90deg, rgba(58,31,63,.075) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-hand text-2xl font-bold text-[#6B1F2F] sm:text-3xl"
        >
          Kilas balik keseruan & kolaborasi bareng teman-teman organisasi ✦
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-1 font-serif text-3xl font-bold text-[#3A1F3F] sm:text-5xl"
        >
          Galeri Kegiatan &amp; Proker
        </motion.h2>
        <div className="mt-5 inline-flex rounded-full border border-[#F0D3DA]/40 bg-[#3A1F3F] px-4 py-2 text-[9px] font-bold tracking-[0.12em] text-[#F0D3DA] sm:text-xs">
          AUTO-SCROLLING 3D CAROUSEL • KLIK ATAU GESER UNTUK NAVIGASI
        </div>
      </div>

      <div
        className="relative mx-auto mt-8 h-[520px] w-full max-w-none overflow-hidden px-2 sm:h-[580px]"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={handleDragEnd}
          className="absolute inset-0 flex items-center justify-center"
        >
          {galleryItems.map((item, index) => {
            const offset = getOffset(index);
            const position = cardPositions[offset] ?? {
              x: 0,
              y: 60,
              translateZ: -165,
              rotateY: 0,
              scale: 0.7,
              zIndex: 1,
              opacity: 0,
            };
            const isActive = offset === 0;

            return (
              <motion.article
                key={item.image}
                animate={{
                  x: position.x,
                  y: position.y,
                  translateZ: position.translateZ,
                  rotateY: position.rotateY,
                  scale: position.scale,
                  opacity: position.opacity,
                  zIndex: position.zIndex,
                }}
                transition={{ type: "spring", stiffness: 180, damping: 24 }}
                onClick={() => {
                  if (isActive) setLightboxOpen(true);
                  else setActiveIndex(index);
                }}
                className={`absolute cursor-pointer select-none ${
                  isActive
                      ? "w-[285px] sm:w-[305px]"
                    : "hidden w-[220px] md:block md:w-[240px]"
                  } ${Math.abs(offset) >= 2 ? "lg:w-[250px]" : ""}`}
                style={{ transformStyle: "preserve-3d" }}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (isActive) setLightboxOpen(true);
                    else setActiveIndex(index);
                  }
                }}
                aria-label={isActive ? `Buka foto ${item.title}` : `Pindah ke ${item.title}`}
              >
                {isActive ? (
                  <div className="relative mx-auto w-full rounded-[48px] bg-[#3A1F3F] p-[10px] shadow-[0_24px_50px_rgba(58,31,63,0.45)] ring-2 ring-[#F0D3DA]/75">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-24 -left-[4px] z-10 h-5 w-[3px] rounded-l-sm border-r border-[#B9A6D0]/50 bg-[#3A1F3F] shadow-[inset_-1px_0_0_#6B1F2F]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-32 -left-[4px] z-10 h-9 w-[3px] rounded-l-sm border-r border-[#B9A6D0]/50 bg-[#3A1F3F] shadow-[inset_-1px_0_0_#6B1F2F]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-44 -left-[4px] z-10 h-9 w-[3px] rounded-l-sm border-r border-[#B9A6D0]/50 bg-[#3A1F3F] shadow-[inset_-1px_0_0_#6B1F2F]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-36 -right-[4px] z-10 h-14 w-[3px] rounded-r-sm border-l border-[#B9A6D0]/50 bg-[#3A1F3F] shadow-[inset_1px_0_0_#6B1F2F]"
                    />

                    <div className="relative overflow-hidden rounded-[38px] bg-[#FFF8FA] shadow-[inset_0_0_0_1px_#6B1F2F]">
                      <div className="relative flex h-10 items-center justify-between px-4 text-[#3A1F3F]">
                        <span className="text-[11px] font-extrabold tracking-tight">9:41</span>
                        <div className="absolute top-2 left-1/2 flex h-[24px] w-[92px] -translate-x-1/2 items-center justify-end rounded-full bg-[#231027] pr-2.5 shadow-[inset_0_1px_2px_rgba(255,255,255,.12)]">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#6B1F2F]/70 ring-1 ring-[#B9A6D0]/30" />
                        </div>
                        <svg
                          aria-label="Status bar: sinyal seluler, Wi-Fi, baterai"
                          role="img"
                          viewBox="0 0 52 16"
                          className="h-3.5 w-[52px] fill-[#3A1F3F]"
                        >
                          <rect x="1" y="9" width="3" height="6" rx="0.8" />
                          <rect x="6" y="6" width="3" height="9" rx="0.8" />
                          <rect x="11" y="3" width="3" height="12" rx="0.8" />
                          <rect x="16" y="1" width="3" height="14" rx="0.8" />
                          <path d="M23 5.2a8.8 8.8 0 0 1 12.5 0l-1.5 1.6a6.7 6.7 0 0 0-9.5 0L23 5.2Zm2.8 2.8a4.9 4.9 0 0 1 6.9 0L31.2 9.5a2.7 2.7 0 0 0-3.8 0l-1.6-1.5ZM28.3 11.1a1.2 1.2 0 1 1 1.7 1.7 1.2 1.2 0 0 1-1.7-1.7Z" />
                          <rect x="39" y="3" width="11" height="10" rx="2" fill="none" stroke="#3A1F3F" strokeWidth="1.5" />
                          <rect x="50.5" y="6" width="1.5" height="4" rx=".7" />
                          <rect x="41" y="5" width="7" height="6" rx="1" />
                        </svg>
                      </div>
                      <div className="border-y border-[#F0D3DA] px-3 py-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-left">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#6B1F2F] bg-[#B9A6D0]">
                              <AtSign className="h-4 w-4 text-[#3A1F3F]" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-[#3A1F3F]">{item.username}</p>
                              <p className="flex items-center gap-0.5 text-[9px] text-[#3A1F3F]/70">
                                <MapPin className="h-2.5 w-2.5" />
                                {item.location}
                              </p>
                            </div>
                          </div>
                          <span className="text-lg tracking-widest text-[#3A1F3F]">•••</span>
                        </div>
                      </div>
                      {renderPhoto(item, "aspect-[4/3.6] w-full")}
                      <div className="px-3 pt-2 pb-1 text-left">
                        <div className="mb-2 flex items-center justify-between text-[#6B1F2F]">
                          <div className="flex gap-3">
                            <Heart className="h-4 w-4" />
                            <MessageCircle className="h-4 w-4" />
                            <Send className="h-4 w-4" />
                          </div>
                          <Bookmark className="h-4 w-4" />
                        </div>
                        <p className="line-clamp-2 text-[10px] leading-snug font-bold text-[#3A1F3F]">
                          {item.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[9px] leading-snug text-[#3A1F3F]/75">
                          {item.caption}
                        </p>
                      </div>
                      <div className="flex h-7 items-center justify-center">
                        <span className="h-[4px] w-[115px] rounded-full bg-[#3A1F3F]/80" />
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-[18px] border-[3px] border-[#F0D3DA] bg-[#FFF8FA] p-2 shadow-[8px_10px_0_rgba(58,31,63,.38)]">
                    <div className="mb-2 flex items-center gap-2 px-1 text-left">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#6B1F2F] bg-[#B9A6D0]">
                        <AtSign className="h-3.5 w-3.5 text-[#3A1F3F]" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[10px] font-bold text-[#3A1F3F]">{item.username}</p>
                        <p className="text-[8px] text-[#3A1F3F]/70">{item.location}</p>
                      </div>
                      <span className="ml-auto text-xs text-[#3A1F3F]">•••</span>
                    </div>
                    {renderPhoto(item, "h-[245px] w-full rounded-sm lg:h-[270px]")}
                    <div className="px-1 pt-2 text-left">
                      <Bookmark className="ml-auto h-3.5 w-3.5 text-[#6B1F2F]" />
                      <p className="mt-1 line-clamp-2 text-[9px] leading-tight font-bold text-[#3A1F3F]">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[8px] leading-tight text-[#3A1F3F]/75">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                )}
                {!isActive && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 z-10 w-8 ${
                      offset < 0
                        ? "right-0 bg-gradient-to-l from-[#3A1F3F]/35 to-transparent"
                        : "left-0 bg-gradient-to-r from-[#3A1F3F]/35 to-transparent"
                    }`}
                  />
                )}
              </motion.article>
            );
          })}
        </motion.div>

        <button
          type="button"
          onClick={handlePrev}
          className="absolute top-1/2 left-4 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F0D3DA]/70 bg-[#3A1F3F] text-2xl text-[#F0D3DA] shadow-lg transition hover:bg-[#6B1F2F] md:left-8"
          aria-label="Foto sebelumnya"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="absolute top-1/2 right-4 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#F0D3DA]/70 bg-[#3A1F3F] text-2xl text-[#F0D3DA] shadow-lg transition hover:bg-[#6B1F2F] md:right-8"
          aria-label="Foto berikutnya"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="relative z-50 -mt-3 flex justify-center gap-2">
        {galleryItems.map((item, index) => (
          <button
            type="button"
            key={item.image}
            onClick={() => setActiveIndex(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === activeIndex
                ? "w-7 bg-[#F0D3DA]"
                : "w-2.5 border border-[#3A1F3F]/50 bg-[#3A1F3F]/35"
            }`}
            aria-label={`Buka foto ${index + 1}`}
          />
        ))}
      </div>

      <div className="marquee-wrapper mt-12 overflow-hidden border-y-2 border-[#F0D3DA]/25 bg-[#6B1F2F] py-3">
        <div className="animate-marquee-left flex w-max text-sm font-bold tracking-[0.08em] whitespace-nowrap text-[#F0D3DA] sm:text-base">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {marqueeText.split(" ✦ ").map((text) => (
                <span key={`${copy}-${text}`} className="mx-3">
                  ✦ {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#3A1F3F]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau foto galeri"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 10 }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-[24px] border-4 border-[#F0D3DA] bg-[#FFF8FA] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F0D3DA] bg-[#3A1F3F] text-[#F0D3DA]"
                aria-label="Tutup pratinjau"
              >
                <X className="h-5 w-5" />
              </button>
              {renderPhoto(
                galleryItems[activeIndex],
                "h-[56vh] min-h-[380px] w-full sm:h-[68vh]",
              )}
              <div className="border-t-2 border-[#F0D3DA] px-5 py-4 text-left">
                <p className="font-serif text-lg font-bold text-[#3A1F3F]">
                  {galleryItems[activeIndex].title}
                </p>
                <p className="mt-1 text-sm text-[#3A1F3F]/75">
                  {galleryItems[activeIndex].caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
