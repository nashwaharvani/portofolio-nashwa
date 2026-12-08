"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Phone,
  MapPin,
  AtSign,
  Briefcase,
  Code2,
  Globe,
  ArrowUp,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

function normalizeExternalHref(value: string, fallbackPrefix?: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    return null;
  }
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  if (fallbackPrefix) {
    return `${fallbackPrefix}${trimmed.replace(/^@/, "")}`;
  }
  return `https://${trimmed}`;
}

export default function ContactFooterSection() {
  const [copied, setCopied] = useState(false);
  const { contact, profile } = portfolioData;

  const isPlaceholderEmail =
    contact.email.trim().startsWith("[") && contact.email.trim().endsWith("]");
  const mailHref = isPlaceholderEmail ? "#contact" : `mailto:${contact.email}`;

  const socialItems = [
    {
      label: "Instagram",
      value: contact.instagram,
      href: normalizeExternalHref(contact.instagram, "https://instagram.com/"),
      icon: AtSign,
    },
    {
      label: "LinkedIn",
      value: contact.linkedin,
      href: normalizeExternalHref(contact.linkedin),
      icon: Briefcase,
    },
    {
      label: "GitHub",
      value: contact.github,
      href: normalizeExternalHref(contact.github),
      icon: Code2,
    },
    {
      label: "Portfolio",
      value: contact.website,
      href: normalizeExternalHref(contact.website),
      icon: Globe,
    },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Abaikan jika clipboard tidak tersedia
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t-4 border-[#3A1F3F] bg-[#3A1F3F] px-4 pt-16 pb-10 text-[#F0D3DA] sm:px-8 sm:pt-24"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#B9A6D0]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Kartu Ajakan Kolaborasi Besar (#6B1F2F) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[34px] border-[3px] border-[#F0D3DA]/75 bg-[#6B1F2F] p-7 shadow-[10px_12px_0_#B9A6D0] sm:p-12"
        >
          {/* Aksen bunga sudut */}
          <div
            className="pointer-events-none absolute -top-6 -right-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#F0D3DA]/30 bg-[#3A1F3F]/30 text-4xl text-[#B9A6D0]"
            aria-hidden="true"
          >
            ✿
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-hand text-2xl font-bold text-[#B9A6D0] sm:text-3xl">
                {contact.smallPrompt}
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight font-bold text-[#F0D3DA] sm:text-5xl">
                {contact.headlineStart}{" "}
                <span className="text-[#B9A6D0] italic">
                  {contact.headlineAccent}
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F0D3DA]/85 sm:text-base">
                {contact.description}
              </p>

              {/* Detail kontak langsung */}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#F0D3DA]/85">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#B9A6D0]" />
                  <span>{contact.email}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#B9A6D0]" />
                  <span>{contact.phone}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#B9A6D0]" />
                  <span>{contact.city}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5 lg:items-end">
              {/* Tombol Email Utama (#F0D3DA) */}
              <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">
                <a
                  href={mailHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#3A1F3F] bg-[#F0D3DA] px-6 py-3.5 text-sm font-bold text-[#3A1F3F] shadow-[4px_4px_0_#3A1F3F] transition hover:-translate-y-0.5 hover:bg-[#B9A6D0]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Kirim Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#F0D3DA]/60 bg-[#3A1F3F]/70 px-4 py-3.5 text-xs font-bold text-[#F0D3DA] transition hover:bg-[#3A1F3F]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#B9A6D0]" />
                      <span>Email Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tombol Media Sosial & Tautan */}
              <div className="mt-1 flex flex-wrap gap-2 lg:justify-end">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D3DA]/40 bg-[#3A1F3F]/60 px-3.5 py-2 text-xs font-semibold text-[#F0D3DA] transition hover:border-[#B9A6D0] hover:bg-[#B9A6D0] hover:text-[#3A1F3F]"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{item.label}</span>
                      </a>
                    );
                  }

                  return (
                    <span
                      key={item.label}
                      title={`${item.label}: ${item.value}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D3DA]/30 bg-[#3A1F3F]/45 px-3.5 py-2 text-xs font-semibold text-[#F0D3DA]/90"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#B9A6D0]" />
                      <span>
                        {item.label}: {item.value}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Ringkas */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#B9A6D0]/20 pt-6 text-xs text-[#F0D3DA]/75 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-display text-base text-[#F0D3DA]">
              {profile.firstName} {profile.lastName}
            </span>
            <span>•</span>
            <span>© 2026 All Rights Reserved.</span>
          </div>

          <p className="font-hand text-lg text-[#B9A6D0]">
            Designed &amp; Developed with curiosity and creativity.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#B9A6D0]/40 px-3.5 py-1.5 font-semibold text-[#F0D3DA] transition hover:bg-[#F0D3DA] hover:text-[#3A1F3F]"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
