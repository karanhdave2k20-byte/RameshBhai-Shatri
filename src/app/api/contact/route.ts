import { NextResponse } from "next/server";
import type { Locale } from "@/types";
import { validateContact, type ContactPayload } from "@/lib/validation";
import { SITE_CONFIG } from "@/config/site";
import { prisma } from "@/lib/prisma";
import { createReferenceCode } from "@/lib/reference";

function sanitizeLocale(val: unknown): Locale {
  return val === "gu" || val === "hi" ? val : "en";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;
    const locale = sanitizeLocale(body.locale);

    const errors = validateContact(body, locale);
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

    const cleanPayload: ContactPayload = {
      fullName: String(body.fullName).trim(),
      mobileNumber: String(body.mobileNumber).trim(),
      email: body.email ? String(body.email).trim() : "",
      subject: String(body.subject).trim(),
      message: String(body.message).trim(),
      locale,
    };

    const referenceCode = createReferenceCode("CNT");

    let persistedToDatabase = false;
    let recordStatus = "WHATSAPP_READY";
    let submittedAtIso = new Date().toISOString();

    try {
      const record = await prisma.contactEnquiry.create({
        data: {
          referenceCode,
          fullName: cleanPayload.fullName,
          mobileNumber: cleanPayload.mobileNumber,
          email: cleanPayload.email || null,
          subject: cleanPayload.subject,
          message: cleanPayload.message,
          locale: cleanPayload.locale,
          status: "NEW",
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

    const summary = [
      "Namaste Rameshbhai Shastri ji, Contact Enquiry:",
      `• Reference ID: ${referenceCode}`,
      `• Name: ${cleanPayload.fullName}`,
      `• Mobile: ${cleanPayload.mobileNumber}`,
      cleanPayload.email ? `• Email: ${cleanPayload.email}` : null,
      `• Subject: ${cleanPayload.subject}`,
      `• Message: ${cleanPayload.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = SITE_CONFIG.buildWhatsAppUrl(summary);

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL || process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "contact",
            referenceCode,
            submittedAt: submittedAtIso,
            ...cleanPayload,
          }),
        });
      } catch (webhookErr) {
        console.warn("Optional CONTACT_WEBHOOK_URL delivery failed:", webhookErr);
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
      summary,
    });
  } catch (err) {
    console.error("Failed to save contact enquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        status: "server_error",
        message: "Unable to save contact enquiry to the database.",
      },
      { status: 500 }
    );
  }
}
