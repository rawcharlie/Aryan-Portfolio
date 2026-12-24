import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

export interface DualDeliveryRequest {
  senderEmail: string;
  ownerEmailContent: RenderedEmail;
  senderEmailContent: RenderedEmail;
  webhookPayload?: Record<string, unknown>;
}

export type DualDeliveryResult =
  | {
      ok: true;
      provider: "smtp" | "resend" | "webhook";
      deliveredTo: { owner: boolean; guest: boolean };
    }
  | {
      ok: false;
      status: number;
      error: string;
    };

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string;
    reply_to?: string;
    subject: string;
    html: string;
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

export async function deliverDualFormEmails({
  senderEmail,
  ownerEmailContent,
  senderEmailContent,
  webhookPayload,
}: DualDeliveryRequest): Promise<DualDeliveryResult> {
  const env = process.env;
  const ownerEmail =
    env.CONTACT_TO_EMAIL?.trim() || siteConfig.email || "aryanarihat@gmail.com";

  // 1. Gmail SMTP or Custom SMTP via Nodemailer (delivers to both owner & visitor)
  const rawGmailPass = env.GMAIL_APP_PASSWORD?.trim();
  const gmailPass = rawGmailPass ? rawGmailPass.replace(/\s+/g, "") : "";
  const gmailUser =
    env.GMAIL_USER?.trim() ||
    (gmailPass ? ownerEmail : "");

  const smtpHost = env.SMTP_HOST?.trim();
  const smtpUser = env.SMTP_USER?.trim();
  const smtpPass = env.SMTP_PASS?.trim();

  if ((gmailUser && gmailPass) || (smtpHost && smtpUser && smtpPass)) {
    const authUser = gmailUser || smtpUser!;
    const fromEmail =
      env.CONTACT_FROM_EMAIL?.trim() || `${siteConfig.name} <${authUser}>`;

    const transporter =
      gmailUser && gmailPass
        ? nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: { user: gmailUser, pass: gmailPass },
          })
        : nodemailer.createTransport({
            host: smtpHost,
            port: Number(env.SMTP_PORT || 465),
            secure: env.SMTP_SECURE !== "false",
            auth: { user: smtpUser, pass: smtpPass },
          });

    try {
      await Promise.all([
        transporter.sendMail({
          from: fromEmail,
          to: ownerEmail,
          replyTo: senderEmail,
          subject: ownerEmailContent.subject,
          html: ownerEmailContent.html,
          text: ownerEmailContent.text,
        }),
        transporter.sendMail({
          from: fromEmail,
          to: senderEmail,
          replyTo: ownerEmail,
          subject: senderEmailContent.subject,
          html: senderEmailContent.html,
          text: senderEmailContent.text,
        }),
      ]);

      return {
        ok: true,
        provider: "smtp",
        deliveredTo: { owner: true, guest: true },
      };
    } catch (err) {
      const smtpErr = err as { code?: string; responseCode?: number };
      console.error("SMTP email delivery failed:", smtpErr?.code, smtpErr?.responseCode);

      if (smtpErr?.code === "EAUTH" || smtpErr?.responseCode === 535) {
        return {
          ok: false,
          status: 502,
          error:
            "Gmail authentication failed. Double-check GMAIL_USER and your 16-character Google App Password (with 2-Step Verification enabled).",
        };
      }

      return {
        ok: false,
        status: 502,
        error: "SMTP email delivery failed. Please verify your mail credentials.",
      };
    }
  }

  // 2. Resend API (requires verified domain sender for arbitrary guest addresses)
  const resendKey = env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      env.CONTACT_FROM_EMAIL?.trim() ||
      `${siteConfig.name} <onboarding@resend.dev>`;

    try {
      const [ownerRes, guestRes] = await Promise.all([
        sendResendEmail(resendKey, {
          from: fromEmail,
          to: ownerEmail,
          reply_to: senderEmail,
          subject: ownerEmailContent.subject,
          html: ownerEmailContent.html,
          text: ownerEmailContent.text,
        }),
        sendResendEmail(resendKey, {
          from: fromEmail,
          to: senderEmail,
          reply_to: ownerEmail,
          subject: senderEmailContent.subject,
          html: senderEmailContent.html,
          text: senderEmailContent.text,
        }),
      ]);

      if (ownerRes.ok && guestRes.ok) {
        return {
          ok: true,
          provider: "resend",
          deliveredTo: { owner: true, guest: true },
        };
      }

      console.error(
        "Resend email delivery status:",
        "owner=",
        ownerRes.status,
        "guest=",
        guestRes.status
      );

      if (ownerRes.ok && !guestRes.ok && fromEmail.includes("onboarding@resend.dev")) {
        return {
          ok: false,
          status: 502,
          error:
            "Resend sandbox (onboarding@resend.dev) cannot send confirmation emails to external visitor addresses. Add GMAIL_USER + GMAIL_APP_PASSWORD or verify your domain in Resend.",
        };
      }

      return {
        ok: false,
        status: 502,
        error:
          "Failed to deliver email via Resend. Check RESEND_API_KEY and verified CONTACT_FROM_EMAIL, or configure GMAIL_USER + GMAIL_APP_PASSWORD.",
      };
    } catch {
      return {
        ok: false,
        status: 502,
        error: "Email delivery service timed out or failed.",
      };
    }
  }

  // 3. Optional Webhook fallback
  const webhookUrl = env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const result = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...webhookPayload,
          ownerEmail,
          senderEmail,
          emails: {
            owner: ownerEmailContent,
            sender: senderEmailContent,
          },
        }),
        signal: AbortSignal.timeout(10000),
        redirect: "error",
      });
      if (result.ok) {
        return {
          ok: true,
          provider: "webhook",
          deliveredTo: { owner: true, guest: true },
        };
      }
      return {
        ok: false,
        status: 502,
        error: "Webhook delivery failed.",
      };
    } catch {
      return {
        ok: false,
        status: 502,
        error: "Webhook delivery timed out or failed.",
      };
    }
  }

  return {
    ok: false,
    status: 503,
    error:
      "Email delivery is not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD (or RESEND_API_KEY and CONTACT_FROM_EMAIL) in your environment variables and redeploy.",
  };
}
