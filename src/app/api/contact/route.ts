import { NextResponse } from "next/server";
import { buildContactEmails } from "@/lib/email-templates";
import { deliverDualFormEmails } from "@/lib/mailer";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return NextResponse.json(
      {
        error:
          "Please provide a valid name, email address, and message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  const env = process.env;
  if (env.CONTACT_PROVIDER === "supabase") {
    if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
      return NextResponse.json(
        { error: "Contact delivery is not configured" },
        { status: 503 }
      );
    }
    try {
      const result = await fetch(`${env.SUPABASE_URL}/rest/v1/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: env.SUPABASE_SECRET_KEY,
        },
        body: JSON.stringify(
          subject ? { name, email, subject, message } : { name, email, message }
        ),
        signal: AbortSignal.timeout(10000),
        redirect: "error",
      });
      if (result.ok) {
        return NextResponse.json({ ok: true });
      }
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    } catch {
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    }
  }

  const emails = buildContactEmails({
    name,
    email,
    subject,
    message,
  });

  const delivery = await deliverDualFormEmails({
    senderEmail: email,
    ownerEmailContent: emails.owner,
    senderEmailContent: emails.sender,
    webhookPayload: {
      type: "contact",
      name,
      email,
      subject,
      message,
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
