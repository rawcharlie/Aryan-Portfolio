import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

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

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string;
    reply_to?: string;
    subject: string;
    text: string;
  }
) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
    redirect: "error",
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
    typeof body.timezone === "string" ? body.timezone.trim() : "Local time";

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
  const env = process.env;

  if (env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_TO_EMAIL) {
    const ownerEmail = env.CONTACT_TO_EMAIL;
    const fromEmail = env.CONTACT_FROM_EMAIL;
    const detailsBlock = [
      `Date: ${dateLabel} (${date})`,
      `Time: ${timeSlot} (${timezone})`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      description ? `Notes:\n${description}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const [ownerRes, guestRes] = await Promise.all([
        sendResendEmail(env.RESEND_API_KEY, {
          from: fromEmail,
          to: ownerEmail,
          reply_to: email,
          subject: `New Appointment: ${fullName} — ${dateLabel} (${timeSlot})`,
          text: `You have a new appointment request:\n\n${detailsBlock}`,
        }),
        sendResendEmail(env.RESEND_API_KEY, {
          from: fromEmail,
          to: email,
          reply_to: ownerEmail,
          subject: `Appointment Confirmed with ${siteConfig.name} — ${dateLabel}`,
          text: `Hi ${fullName},\n\nYour appointment with ${siteConfig.name} has been booked.\n\n${detailsBlock}\n\nLooking forward to speaking with you!`,
        }),
      ]);

      if (ownerRes.ok && guestRes.ok) {
        return NextResponse.json({
          ok: true,
          deliveredTo: { owner: true, guest: true },
        });
      }
      return NextResponse.json(
        { error: "Failed to deliver confirmation emails." },
        { status: 502 }
      );
    } catch {
      return NextResponse.json(
        { error: "Email delivery service timed out or failed." },
        { status: 502 }
      );
    }
  }

  if (env.CONTACT_WEBHOOK_URL) {
    try {
      const result = await fetch(env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "appointment",
          fullName,
          email,
          phone,
          description,
          date,
          dateLabel,
          timeSlot,
          timezone,
        }),
        signal: AbortSignal.timeout(10000),
        redirect: "error",
      });
      if (result.ok) {
        return NextResponse.json({
          ok: true,
          deliveredTo: { owner: true, guest: true },
        });
      }
      return NextResponse.json(
        { error: "Appointment webhook delivery failed." },
        { status: 502 }
      );
    } catch {
      return NextResponse.json(
        { error: "Appointment webhook delivery failed." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      error:
        "Email delivery is not configured yet. Add RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) in .env.local.",
    },
    { status: 503 }
  );
}
