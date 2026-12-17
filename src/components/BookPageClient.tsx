"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Calendar,
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { CONFIRMED_SERVICES } from "@/data/services";
import { validateAppointment, type AppointmentFieldErrors } from "@/lib/validation";
import type { AppointmentPayload } from "@/types";
import { SectionHeading } from "@/components/SectionHeading";

interface SubmissionResult {
  status: string;
  persistedToDatabase: boolean;
  referenceCode: string;
  recordStatus: string;
  whatsappConfigured: boolean;
  whatsappUrl: string | null;
  summary: string;
}

export function BookPageClient() {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [form, setForm] = useState<Omit<AppointmentPayload, "locale">>({
    fullName: "",
    mobileNumber: "",
    email: "",
    dateOfBirth: "",
    birthTime: "",
    birthPlace: "",
    consultationService: preselectedService,
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [errors, setErrors] = useState<AppointmentFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      preselectedService &&
      CONFIRMED_SERVICES.some((s) => s.slug === preselectedService)
    ) {
      setForm((prev) => ({ ...prev, consultationService: preselectedService }));
    }
  }, [preselectedService]);

  const updateField = <K extends keyof Omit<AppointmentPayload, "locale">>(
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

    const payload: AppointmentPayload = { ...form, locale };
    const clientErrors = validateAppointment(payload, locale);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(
            data.message ||
              (locale === "gu"
                ? "વિનંતી ચકાસવામાં ભૂલ આવી. કૃપા કરીને ફરી પ્રયાસ કરો."
                : locale === "hi"
                ? "अनुरोध सत्यापित करने में समस्या आई। कृपया पुनः प्रयास करें।"
                : "Unable to process request right now. Please try again.")
          );
        }
        return;
      }

      setResult({
        status: data.status,
        persistedToDatabase: Boolean(data.persistedToDatabase),
        referenceCode: data.referenceCode,
        recordStatus: data.recordStatus || "PENDING",
        whatsappConfigured: Boolean(data.whatsappConfigured),
        whatsappUrl: data.whatsappUrl ?? null,
        summary: data.summary,
      });
    } catch {
      setServerError(
        locale === "gu"
          ? "નેટવર્ક ભૂલ આવી છે. કૃપા કરીને ફરી પ્રયાસ કરો."
          : locale === "hi"
          ? "नेटवर्क त्रुटि हुई है। कृपया पुनः प्रयास करें।"
          : "A network error occurred. Please check your connection and try again."
      );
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
      // Ignore clipboard failure
    }
  };

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow={t(UI_COPY.nav.bookNow)}
          title={t(UI_COPY.booking.pageTitle)}
          subtitle={t(UI_COPY.booking.pageSubtitle)}
        />

        {result ? (
          <div className="gold-card mt-10 rounded-2xl p-6 sm:p-10">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#F2D57E]">
                {result.whatsappConfigured ? (
                  <ShieldCheck className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
              </div>
              <div>
                <div className="mb-2 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#F2D57E]">
                  <span>
                    {t(UI_COPY.booking.referenceIdLabel)}: {result.referenceCode}
                  </span>
                  <span className="text-[#A69C88]">·</span>
                  <span>{result.recordStatus}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#F5EFE2]">
                  {result.whatsappConfigured
                    ? t(UI_COPY.booking.configuredBannerTitle)
                    : t(UI_COPY.booking.previewBannerTitle)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#D4CBB8]">
                  {result.whatsappConfigured
                    ? result.persistedToDatabase
                      ? t(UI_COPY.booking.configuredBannerDesc)
                      : locale === "gu"
                      ? "તમારી વિગતો માન્ય થઈ ગઈ છે. વોટ્સએપ પર તમારી વિનંતી સીધી રમેશભાઈ શાસ્ત્રીને મોકલવા નીચે ક્લિક કરો."
                      : locale === "hi"
                      ? "आपका विवरण सत्यापित हो गया है। अपना अनुरोध सीधे रमेशभाई शास्त्री को व्हाट्सऐप पर भेजने के लिए नीचे क्लिक करें।"
                      : "Your enquiry is validated and ready. Click below to send your consultation details directly to Rameshbhai Shastri on WhatsApp."
                    : t(UI_COPY.booking.previewBannerHonest)}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#D4AF37]/25 bg-[#07090F] p-5">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#E7DEC8]">
                {result.summary}
              </pre>
            </div>

            {!result.whatsappConfigured && (
              <div className="mt-4 rounded-xl border border-[#D4AF37]/30 bg-[#0D1324]/70 p-4 text-xs leading-relaxed text-[#E5C76B]">
                {t(UI_COPY.booking.whatsappNotConfiguredNote)}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {result.whatsappConfigured && result.whatsappUrl && (
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1C7A52] px-6 py-3 text-sm font-semibold text-[#F5EFE2] hover:bg-[#228F61]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t(UI_COPY.booking.whatsappSendBtn)}</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 px-5 py-3 text-sm font-medium text-[#F2D57E] hover:bg-[#D4AF37]/10"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>
                  {copied ? t(UI_COPY.booking.copiedText) : t(UI_COPY.booking.copySummaryBtn)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setResult(null)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-[#CFC5B1] hover:bg-white/5"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t(UI_COPY.booking.resetBtn)}</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="gold-card mt-10 rounded-2xl p-6 sm:p-10"
          >
            {serverError && (
              <div
                role="alert"
                className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-950/35 p-4 text-sm text-red-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.fullName)} *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder={t(UI_COPY.booking.placeholders.fullName)}
                  aria-invalid={Boolean(errors.fullName)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="mobileNumber"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.mobileNumber)} *
                </label>
                <input
                  id="mobileNumber"
                  name="mobileNumber"
                  type="tel"
                  required
                  value={form.mobileNumber}
                  onChange={(e) => updateField("mobileNumber", e.target.value)}
                  placeholder={t(UI_COPY.booking.placeholders.mobileNumber)}
                  aria-invalid={Boolean(errors.mobileNumber)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.mobileNumber && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.mobileNumber}</p>
                )}
              </div>

              {/* Email (optional) */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.email)}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder={t(UI_COPY.booking.placeholders.email)}
                  aria-invalid={Boolean(errors.email)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Consultation Service */}
              <div>
                <label
                  htmlFor="consultationService"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.consultationService)} *
                </label>
                <select
                  id="consultationService"
                  name="consultationService"
                  required
                  value={form.consultationService}
                  onChange={(e) => updateField("consultationService", e.target.value)}
                  aria-invalid={Boolean(errors.consultationService)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                >
                  <option value="">{t(UI_COPY.booking.placeholders.selectService)}</option>
                  {CONFIRMED_SERVICES.map((srv) => (
                    <option key={srv.slug} value={srv.slug}>
                      {t(srv.title)}
                    </option>
                  ))}
                </select>
                {errors.consultationService && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.consultationService}
                  </p>
                )}
              </div>

              {/* Date of Birth */}
              <div>
                <label
                  htmlFor="dateOfBirth"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.dateOfBirth)} *
                </label>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  required
                  value={form.dateOfBirth}
                  onChange={(e) => updateField("dateOfBirth", e.target.value)}
                  aria-invalid={Boolean(errors.dateOfBirth)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.dateOfBirth && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.dateOfBirth}</p>
                )}
              </div>

              {/* Birth Time */}
              <div>
                <label
                  htmlFor="birthTime"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.birthTime)} *
                </label>
                <input
                  id="birthTime"
                  name="birthTime"
                  type="text"
                  required
                  value={form.birthTime}
                  onChange={(e) => updateField("birthTime", e.target.value)}
                  placeholder={t(UI_COPY.booking.placeholders.birthTime)}
                  aria-invalid={Boolean(errors.birthTime)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.birthTime && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.birthTime}</p>
                )}
              </div>

              {/* Birth Place */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="birthPlace"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.birthPlace)} *
                </label>
                <input
                  id="birthPlace"
                  name="birthPlace"
                  type="text"
                  required
                  value={form.birthPlace}
                  onChange={(e) => updateField("birthPlace", e.target.value)}
                  placeholder={t(UI_COPY.booking.placeholders.birthPlace)}
                  aria-invalid={Boolean(errors.birthPlace)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.birthPlace && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.birthPlace}</p>
                )}
              </div>

              {/* Preferred Date */}
              <div>
                <label
                  htmlFor="preferredDate"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.preferredDate)} *
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  required
                  value={form.preferredDate}
                  onChange={(e) => updateField("preferredDate", e.target.value)}
                  aria-invalid={Boolean(errors.preferredDate)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.preferredDate && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.preferredDate}</p>
                )}
              </div>

              {/* Preferred Time */}
              <div>
                <label
                  htmlFor="preferredTime"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.preferredTime)} *
                </label>
                <select
                  id="preferredTime"
                  name="preferredTime"
                  required
                  value={form.preferredTime}
                  onChange={(e) => updateField("preferredTime", e.target.value)}
                  aria-invalid={Boolean(errors.preferredTime)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                >
                  <option value="">{t(UI_COPY.booking.placeholders.selectTime)}</option>
                  {UI_COPY.booking.timeSlots.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {t(slot.label)}
                    </option>
                  ))}
                </select>
                {errors.preferredTime && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.preferredTime}</p>
                )}
              </div>

              {/* Message / Question */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#E5C76B]"
                >
                  {t(UI_COPY.booking.fields.message)} *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder={t(UI_COPY.booking.placeholders.message)}
                  aria-invalid={Boolean(errors.message)}
                  className="dark-gold-input w-full rounded-xl px-4 py-3 text-sm"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-[#D4AF37]/15 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-[#A69C88]">
                {t(UI_COPY.footer.ethicalNote)}
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] via-[#D4AF37] to-[#B08720] px-7 py-3.5 text-sm font-semibold text-[#06070B] shadow-[0_8px_28px_rgba(212,175,55,0.28)] transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>
                  {submitting
                    ? t(UI_COPY.booking.submittingBtn)
                    : t(UI_COPY.booking.submitBtn)}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
