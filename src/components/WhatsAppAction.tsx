"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Copy, Check, X, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";
import { UI_COPY } from "@/data/translations";
import { buildGeneralWhatsAppMessage } from "@/lib/whatsapp";

interface WhatsAppActionButtonProps {
  message?: string;
  label?: string;
  className?: string;
  variant?: "primary" | "outline" | "subtle";
}

export function WhatsAppActionButton({
  message,
  label,
  className = "",
  variant = "outline",
}: WhatsAppActionButtonProps) {
  const { locale, t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const resolvedMessage = message || buildGeneralWhatsAppMessage(locale);
  const resolvedLabel = label || t(UI_COPY.hero.ctaWhatsapp);
  const whatsAppUrl = SITE_CONFIG.buildWhatsAppUrl(resolvedMessage);

  const baseStyles =
    variant === "primary"
      ? "bg-[#1A6B4A] hover:bg-[#1E7C56] text-[#F5EFE2] border border-[#2FA172]/50"
      : variant === "subtle"
      ? "bg-[#111522] hover:bg-[#181E30] text-[#E6C567] border border-[#D4AF37]/30 hover:border-[#D4AF37]/70"
      : "border border-[#D4AF37]/45 text-[#F2D57E] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resolvedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  if (whatsAppUrl) {
    return (
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-all ${baseStyles} ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{resolvedLabel}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-all cursor-pointer ${baseStyles} ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{resolvedLabel}</span>
      </button>

      {modalOpen && (
        <WhatsAppConfigModal
          message={resolvedMessage}
          copied={copied}
          onCopy={handleCopy}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}

export function FloatingWhatsAppButton() {
  const { locale, t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const message = buildGeneralWhatsAppMessage(locale);
  const whatsAppUrl = SITE_CONFIG.buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <>
      {whatsAppUrl ? (
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t(UI_COPY.common.whatsappFloatTitle)}
          title={t(UI_COPY.common.whatsappFloatTitle)}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#0D1426]/95 px-4 py-3 text-sm font-medium text-[#F2D57E] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all hover:border-[#F2D57E] hover:bg-[#131D36] hover:shadow-[0_0_24px_rgba(212,175,55,0.28)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C7A52] text-[#F5EFE2]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{t(UI_COPY.common.whatsappFloatTitle)}</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label={t(UI_COPY.common.whatsappFloatTitle)}
          title={t(UI_COPY.common.whatsappFloatTitle)}
          className="fixed bottom-5 right-5 z-40 flex cursor-pointer items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#0D1426]/95 px-4 py-3 text-sm font-medium text-[#F2D57E] shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all hover:border-[#F2D57E] hover:bg-[#131D36] hover:shadow-[0_0_24px_rgba(212,175,55,0.28)]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C7A52] text-[#F5EFE2]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{t(UI_COPY.common.whatsappFloatTitle)}</span>
        </button>
      )}

      {modalOpen && (
        <WhatsAppConfigModal
          message={message}
          copied={copied}
          onCopy={handleCopy}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}

function WhatsAppConfigModal({
  message,
  copied,
  onCopy,
  onClose,
}: {
  message: string;
  copied: boolean;
  onCopy: () => void;
  onClose: () => void;
}) {
  const { t } = useLanguage();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-config-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#D4AF37]/40 bg-[#0E121D] p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t(UI_COPY.common.close)}
          className="absolute right-4 top-4 cursor-pointer rounded-lg p-1.5 text-[#BEB49F] hover:bg-white/5 hover:text-[#F5EFE2]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#F2D57E]">
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp Integration Preview</span>
        </div>

        <h3 id="wa-config-modal-title" className="font-display text-2xl font-semibold text-[#F5EFE2]">
          {t(UI_COPY.common.whatsappNotSetModalTitle)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#CFC5B1]">
          {t(UI_COPY.common.whatsappNotSetModalBody)}
        </p>

        <div className="mt-4 rounded-xl border border-[#D4AF37]/25 bg-[#07090F] p-4">
          <p className="whitespace-pre-line text-sm leading-relaxed text-[#E7DEC8]">{message}</p>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/40 px-4 py-2.5 text-sm font-medium text-[#F2D57E] hover:bg-[#D4AF37]/10"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? t(UI_COPY.booking.copiedText) : t(UI_COPY.booking.copySummaryBtn)}</span>
          </button>

          <Link
            href="/book"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B58C24] px-5 py-2.5 text-sm font-semibold text-[#06070B] transition-opacity hover:opacity-95"
          >
            <span>{t(UI_COPY.common.goToBooking)}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
