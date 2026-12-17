"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";
import { UI_COPY } from "@/data/translations";
import {
  validateContact,
  type ContactFieldErrors,
  type ContactPayload,
} from "@/lib/validation";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppActionButton } from "@/components/WhatsAppAction";

export function ContactPageClient() {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState<Omit<ContactPayload, "locale">>({
    fullName: "",
    mobileNumber: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    referenceCode: string;
    whatsappConfigured: boolean;
    whatsappUrl: string | null;
    summary: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof Omit<ContactPayload, "locale">>(
    key: K,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const payload: ContactPayload = { ...form, locale };
    const clientErrors = validateContact(payload, locale);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError("Unable to prepare message right now.");
        }
        return;
      }
      setResult({
        referenceCode: data.referenceCode,
        whatsappConfigured: Boolean(data.whatsappConfigured),
        whatsappUrl: data.whatsappUrl ?? null,
        summary: data.summary,
      });
    } catch {
      setServerError("Network error while validating enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow={t(UI_COPY.nav.contact)}
          title={t(UI_COPY.contact.pageTitle)}
          subtitle={t(UI_COPY.contact.pageSubtitle)}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Channels Card */}
          <div className="gold-card rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-[#F2D57E]">
              {t(UI_COPY.contact.channelsTitle)}
            </h2>

            <div className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <div className="font-semibold text-[#F5EFE2]">
                    {t(UI_COPY.contact.whatsappLabel)}
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#F2D57E]">
                    {SITE_CONFIG.isFieldConfigured(SITE_CONFIG.businessPhoneDisplay)
                      ? SITE_CONFIG.businessPhoneDisplay
                      : SITE_CONFIG.whatsappNumber}
                  </p>
                </div>
              </div>

              {SITE_CONFIG.isFieldConfigured(SITE_CONFIG.businessPhoneDisplay) && (
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <div className="font-semibold text-[#F5EFE2]">
                      {t(UI_COPY.contact.phoneLabel)}
                    </div>
                    <a
                      href={SITE_CONFIG.businessPhoneHref}
                      className="mt-1 inline-block text-sm text-[#D4CBB8] hover:text-[#F2D57E] hover:underline"
                    >
                      {SITE_CONFIG.businessPhoneDisplay}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <div className="font-semibold text-[#F5EFE2]">
                    {t(UI_COPY.contact.languagesLabel)}
                  </div>
                  <p className="mt-1 text-xs text-[#BFB5A1]">
                    {t(UI_COPY.contact.languagesValue)}
                  </p>
                </div>
              </div>

              {SITE_CONFIG.isFieldConfigured(SITE_CONFIG.businessEmail) && (
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <div className="font-semibold text-[#F5EFE2]">
                      {t(UI_COPY.contact.emailLabel)}
                    </div>
                    <p className="mt-1 text-xs text-[#BFB5A1]">
                      {SITE_CONFIG.businessEmail}
                    </p>
                  </div>
                </div>
              )}

              {SITE_CONFIG.isFieldConfigured(SITE_CONFIG.consultationLocation) && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <div className="font-semibold text-[#F5EFE2]">
                      {t(UI_COPY.contact.locationLabel)}
                    </div>
                    <p className="mt-1 text-xs text-[#BFB5A1]">
                      {SITE_CONFIG.consultationLocation}
                    </p>
                  </div>
                </div>
              )}

              {SITE_CONFIG.isFieldConfigured(SITE_CONFIG.consultationHours) && (
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                  <div>
                    <div className="font-semibold text-[#F5EFE2]">
                      {t(UI_COPY.contact.hoursLabel)}
                    </div>
                    <p className="mt-1 text-xs text-[#BFB5A1]">
                      {SITE_CONFIG.consultationHours}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-[#D4AF37]/15 pt-6">
              <WhatsAppActionButton className="w-full" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="gold-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-[#F2D57E]">
              {t(UI_COPY.contact.formTitle)}
            </h2>

            {result ? (
              <div className="mt-6 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#F2D57E]">
                  <span>
                    {t(UI_COPY.booking.referenceIdLabel)}: {result.referenceCode}
                  </span>
                </div>
                <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0D1324]/70 p-4 text-sm text-[#E5C76B]">
                  {result.whatsappConfigured
                    ? t(UI_COPY.booking.configuredBannerDesc)
                    : t(UI_COPY.booking.previewBannerHonest)}
                </div>

                <pre className="whitespace-pre-wrap rounded-xl border border-[#D4AF37]/20 bg-[#07090F] p-4 font-sans text-sm text-[#E7DEC8]">
                  {result.summary}
                </pre>

                <div className="flex flex-wrap gap-3">
                  {result.whatsappConfigured && result.whatsappUrl && (
                    <a
                      href={result.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1C7A52] px-5 py-2.5 text-sm font-semibold text-[#F5EFE2]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{t(UI_COPY.booking.whatsappSendBtn)}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/40 px-4 py-2.5 text-sm font-medium text-[#F2D57E]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>
                      {copied ? t(UI_COPY.booking.copiedText) : t(UI_COPY.booking.copySummaryBtn)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="cursor-pointer rounded-lg border border-white/15 px-4 py-2.5 text-sm text-[#CFC5B1]"
                  >
                    {t(UI_COPY.booking.resetBtn)}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {serverError && (
                  <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-950/35 p-3 text-sm text-red-200">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contactName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]">
                      {t(UI_COPY.booking.fields.fullName)} *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder={t(UI_COPY.booking.placeholders.fullName)}
                      aria-invalid={Boolean(errors.fullName)}
                      className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contactMobile" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]">
                      {t(UI_COPY.booking.fields.mobileNumber)} *
                    </label>
                    <input
                      id="contactMobile"
                      type="tel"
                      value={form.mobileNumber}
                      onChange={(e) => updateField("mobileNumber", e.target.value)}
                      placeholder={t(UI_COPY.booking.placeholders.mobileNumber)}
                      aria-invalid={Boolean(errors.mobileNumber)}
                      className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs text-red-400">{errors.mobileNumber}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contactEmail" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]">
                    {t(UI_COPY.booking.fields.email)}
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder={t(UI_COPY.booking.placeholders.email)}
                    aria-invalid={Boolean(errors.email)}
                    className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contactSubject" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]">
                    {locale === "gu" ? "વિષય" : locale === "hi" ? "विषय" : "Subject"} *
                  </label>
                  <input
                    id="contactSubject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => updateField("subject", e.target.value)}
                    placeholder={
                      locale === "gu"
                        ? "દા.ત. કુંડળી પરામર્શ સમય વિશે"
                        : locale === "hi"
                        ? "जैसे कुंडली परामर्श समय के विषय में"
                        : "e.g. Enquiry regarding Kundli or Vastu session"
                    }
                    aria-invalid={Boolean(errors.subject)}
                    className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contactMessage" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]">
                    {t(UI_COPY.booking.fields.message)} *
                  </label>
                  <textarea
                    id="contactMessage"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder={t(UI_COPY.booking.placeholders.message)}
                    aria-invalid={Boolean(errors.message)}
                    className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] to-[#B08720] px-6 py-3 text-sm font-semibold text-[#06070B] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t(UI_COPY.contact.sendBtn)}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
