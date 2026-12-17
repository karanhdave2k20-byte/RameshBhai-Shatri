import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { prisma } from "@/lib/prisma";

const APPOINTMENT_STATUSES = new Set(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"]);
const CONTACT_STATUSES = new Set(["NEW", "REVIEWED", "REPLIED"]);

function verifyAdminKey(request: Request): { ok: true } | { ok: false; status: number; message: string } {
  const configuredKey = process.env.ADMIN_ACCESS_KEY;
  if (!configuredKey || configuredKey.trim().length < 8) {
    return {
      ok: false,
      status: 503,
      message: "ADMIN_ACCESS_KEY (minimum 8 characters) is not configured in environment.",
    };
  }

  const provided = request.headers.get("x-admin-key") || "";
  const a = Buffer.from(provided);
  const b = Buffer.from(configuredKey);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return {
      ok: false,
      status: 401,
      message: "Unauthorized: invalid admin access key.",
    };
  }

  return { ok: true };
}

export async function GET(request: Request) {
  const auth = verifyAdminKey(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  const [appointments, contacts] = await Promise.all([
    prisma.appointment.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.contactEnquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
  ]);

  return NextResponse.json({
    ok: true,
    appointments,
    contacts,
  });
}

export async function PATCH(request: Request) {
  const auth = verifyAdminKey(request);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, message: auth.message }, { status: auth.status });
  }

  try {
    const body = (await request.json()) as {
      type?: "appointment" | "contact";
      id?: string;
      status?: string;
    };

    if (!body.id || !body.status) {
      return NextResponse.json({ ok: false, message: "Missing id or status." }, { status: 400 });
    }

    if (body.type === "appointment") {
      if (!APPOINTMENT_STATUSES.has(body.status)) {
        return NextResponse.json({ ok: false, message: "Invalid appointment status." }, { status: 400 });
      }
      const updated = await prisma.appointment.update({
        where: { id: body.id },
        data: { status: body.status },
      });
      return NextResponse.json({ ok: true, record: updated });
    }

    if (body.type === "contact") {
      if (!CONTACT_STATUSES.has(body.status)) {
        return NextResponse.json({ ok: false, message: "Invalid contact status." }, { status: 400 });
      }
      const updated = await prisma.contactEnquiry.update({
        where: { id: body.id },
        data: { status: body.status },
      });
      return NextResponse.json({ ok: true, record: updated });
    }

    return NextResponse.json({ ok: false, message: "Invalid record type." }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false, message: "Unable to update record." }, { status: 400 });
  }
}
