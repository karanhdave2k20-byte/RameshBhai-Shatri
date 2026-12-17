import { NextResponse } from "next/server";
import type { AppointmentPayload, Locale } from "@/types";
import { validateAppointment } from "@/lib/validation";
import { formatAppointmentSummary } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/config/site";
import { prisma } from "@/lib/prisma";
import { createReferenceCode } from "@/lib/reference";

function sanitizeLocale(val: unknown): Locale {
  return val === "gu" || val === "hi" ? val : "en";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AppointmentPayload>;
    const locale = sanitizeLocale(body.locale);

    const errors = validateAppointment(body, locale);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          status: "validation_error",
          errors,
        },
        { status: 400 }
      );
    }

    const cleanPayload: AppointmentPayload = {
      fullName: String(body.fullName).trim(),
      mobileNumber: String(body.mobileNumber).trim(),
      email: body.email ? String(body.email).trim() : "",
      dateOfBirth: String(body.dateOfBirth).trim(),
      birthTime: String(body.birthTime).trim(),
      birthPlace: String(body.birthPlace).trim(),
      consultationService: String(body.consultationService).trim(),
      preferredDate: String(body.preferredDate).trim(),
      preferredTime: String(body.preferredTime).trim(),
      message: String(body.message).trim(),
      locale,
    };

    const referenceCode = createReferenceCode("APT");

    let persistedToDatabase = false;
    let recordStatus = "WHATSAPP_READY";
    let submittedAtIso = new Date().toISOString();

    try {
      const record = await prisma.appointment.create({
        data: {
          referenceCode,
          fullName: cleanPayload.fullName,
          mobileNumber: cleanPayload.mobileNumber,
          email: cleanPayload.email || null,
          dateOfBirth: cleanPayload.dateOfBirth,
          birthTime: cleanPayload.birthTime,
          birthPlace: cleanPayload.birthPlace,
          consultationService: cleanPayload.consultationService,
          preferredDate: cleanPayload.preferredDate,
          preferredTime: cleanPayload.preferredTime,
          message: cleanPayload.message,
          locale: cleanPayload.locale,
          status: "PENDING",
        },
      });
      persistedToDatabase = true;
      recordStatus = record.status;
      submittedAtIso = record.createdAt.toISOString();
    } catch (dbErr) {
      console.warn(
        "Database write skipped/unavailable (e.g., serverless SQLite without Postgres); falling back to WhatsApp handoff:",
        dbErr
      );
    }

    const formattedSummary = formatAppointmentSummary(cleanPayload);
    const summaryWithRef = `${formattedSummary}\n• Reference ID: ${referenceCode}`;
    const whatsappUrl = SITE_CONFIG.buildWhatsAppUrl(summaryWithRef);

    // Optional external webhook forwarding (CRM / notifications)
    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "rameshbhaishastri-website",
            referenceCode,
            submittedAt: submittedAtIso,
            ...cleanPayload,
          }),
        });
      } catch (webhookErr) {
        console.warn("Optional BOOKING_WEBHOOK_URL delivery failed:", webhookErr);
      }
    }

    return NextResponse.json({
      ok: true,
      status: persistedToDatabase ? "saved_to_database" : "whatsapp_ready",
      persistedToDatabase,
      referenceCode,
      recordStatus,
      whatsappConfigured: SITE_CONFIG.hasWhatsAppConfigured(),
      whatsappUrl,
      summary: summaryWithRef,
    });
  } catch (err) {
    console.error("Failed to save appointment enquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        status: "server_error",
        message: "Unable to save appointment enquiry to the database.",
      },
      { status: 500 }
    );
  }
}
