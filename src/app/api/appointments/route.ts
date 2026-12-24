import { NextResponse } from "next/server";
import { buildAppointmentEmails } from "@/lib/email-templates";
import { deliverDualFormEmails } from "@/lib/mailer";

interface AppointmentPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  description?: unknown;
  date?: unknown;
  timeSlot?: unknown;
  timezone?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function formatDateLabel(dateKey: string): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const parsed = new Date(year, (month ?? 1) - 1, day ?? 1);
  if (Number.isNaN(parsed.getTime())) return dateKey;
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export async function POST(request: Request) {
  let body: AppointmentPayload;

  try {
    body = (await request.json()) as AppointmentPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const date = typeof body.date === "string" ? body.date.trim() : "";
  const timeSlot =
    typeof body.timeSlot === "string" ? body.timeSlot.trim() : "";
  const timezone =
    typeof body.timezone === "string" && body.timezone.trim()
      ? body.timezone.trim()
      : "Local time";

  if (
    !fullName ||
    !EMAIL_PATTERN.test(email) ||
    !DATE_PATTERN.test(date) ||
    !timeSlot
  ) {
    return NextResponse.json(
      {
        error:
          "Please select a valid date and time slot, and provide your full name and email address.",
      },
      { status: 400 }
    );
  }

  const dateLabel = formatDateLabel(date);
  const emails = buildAppointmentEmails({
    fullName,
    email,
    phone,
    description,
    date,
    dateLabel,
    timeSlot,
    timezone,
  });

  const delivery = await deliverDualFormEmails({
    senderEmail: email,
    ownerEmailContent: emails.owner,
    senderEmailContent: emails.sender,
    webhookPayload: {
      type: "appointment",
      fullName,
      email,
      phone,
      description,
      date,
      dateLabel,
      timeSlot,
      timezone,
    },
  });

  if (!delivery.ok) {
    return NextResponse.json(
      { error: delivery.error },
      { status: delivery.status }
    );
  }

  return NextResponse.json({
    ok: true,
    deliveredTo: delivery.deliveredTo,
  });
}
