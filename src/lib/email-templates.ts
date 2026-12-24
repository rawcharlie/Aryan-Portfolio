import { siteConfig } from "@/config/site";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatMultilineHtml(value: string): string {
  return escapeHtml(value).replaceAll("\r\n", "\n").replaceAll("\n", "<br />");
}

interface DetailRow {
  label: string;
  value: string;
  isMultiline?: boolean;
}

interface EmailShellOptions {
  badge: string;
  heading: string;
  intro: string;
  details: DetailRow[];
  messageTitle?: string;
  messageBody?: string;
  ctaLabel?: string;
  ctaHref?: string;
  footerNote: string;
}

function renderEmailShell({
  badge,
  heading,
  intro,
  details,
  messageTitle,
  messageBody,
  ctaLabel,
  ctaHref,
  footerNote,
}: EmailShellOptions): string {
  const siteUrl = siteConfig.website || "https://aryanarihant.netlify.app";
  const rowsHtml = details
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;width:128px;font-size:12px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top;">
          ${escapeHtml(row.label)}
        </td>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:500;color:#0f172a;line-height:1.5;word-break:break-word;">
          ${row.isMultiline ? formatMultilineHtml(row.value) : escapeHtml(row.value)}
        </td>
      </tr>`
    )
    .join("");

  const messageSection = messageBody
    ? `
      <div style="margin-top:20px;border-radius:14px;border:1px solid #e2e8f0;background-color:#f8fafc;padding:18px 20px;">
        <div style="font-size:11px;font-weight:700;color:#2563eb;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">
          ${escapeHtml(messageTitle || "Message")}
        </div>
        <div style="font-size:14px;line-height:1.65;color:#0f172a;word-break:break-word;">
          ${formatMultilineHtml(messageBody)}
        </div>
      </div>`
    : "";

  const ctaSection =
    ctaLabel && ctaHref
      ? `
      <div style="margin-top:24px;">
        <a href="${escapeHtml(ctaHref)}" style="display:inline-block;background-color:#2563eb;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:12px;">
          ${escapeHtml(ctaLabel)}
        </a>
      </div>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:20px;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
          <!-- Dark Portfolio Header -->
          <tr>
            <td style="background-color:#0b0f19;background-image:linear-gradient(135deg,#0b0f19 0%,#161f32 100%);padding:28px 32px;border-bottom:3px solid #2563eb;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#172554;border:1px solid #2563eb;font-size:11px;font-weight:700;color:#93c5fd;letter-spacing:0.08em;text-transform:uppercase;">
                      ${escapeHtml(badge)}
                    </span>
                  </td>
                  <td align="right" style="font-size:13px;font-weight:700;color:#f1f5f9;letter-spacing:0.02em;">
                    ${escapeHtml(siteConfig.name)}
                  </td>
                </tr>
              </table>
              <h1 style="margin:16px 0 0 0;font-size:24px;line-height:1.3;font-weight:700;color:#ffffff;letter-spacing:-0.02em;">
                ${escapeHtml(heading)}
              </h1>
            </td>
          </tr>

          <!-- Content Body -->
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 20px 0;font-size:15px;line-height:1.65;color:#334155;">
                ${escapeHtml(intro)}
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;background-color:#ffffff;">
                ${rowsHtml}
              </table>

              ${messageSection}
              ${ctaSection}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:18px 32px;">
              <p style="margin:0 0 6px 0;font-size:12px;line-height:1.5;color:#64748b;">
                ${escapeHtml(footerNote)}
              </p>
              <p style="margin:0;font-size:12px;color:#94a3b8;">
                <a href="${escapeHtml(siteUrl)}" style="color:#2563eb;text-decoration:none;font-weight:600;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a>
                &nbsp;•&nbsp; ${escapeHtml(siteConfig.address)}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export interface ContactEmailData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function buildContactEmails(data: ContactEmailData) {
  const cleanSubject = data.subject || "Portfolio Inquiry";
  const mailtoSender = `mailto:${data.email}?subject=${encodeURIComponent(`Re: ${cleanSubject}`)}`;
  const siteUrl = siteConfig.website || "https://aryanarihant.netlify.app";

  const ownerHtml = renderEmailShell({
    badge: "New What's Up Message",
    heading: `Message from ${data.name}`,
    intro: `Someone submitted the contact form on your portfolio website. You can reply directly to ${data.email}.`,
    details: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email },
      { label: "Subject", value: cleanSubject },
    ],
    messageTitle: "Comment / Message",
    messageBody: data.message,
    ctaLabel: `Reply to ${data.name}`,
    ctaHref: mailtoSender,
    footerNote: `Sent from the "What's up?" form on ${siteConfig.name}'s portfolio.`,
  });

  const ownerText = [
    `New What's Up Form Message`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${cleanSubject}`,
    ``,
    `Message:`,
    data.message,
  ].join("\n");

  const senderHtml = renderEmailShell({
    badge: "Message Received",
    heading: `Thanks for reaching out, ${data.name}!`,
    intro: `I received your message via my portfolio and will get back to you soon at ${data.email}. Here is a copy of what you sent:`,
    details: [
      { label: "To", value: `${siteConfig.name} (${siteConfig.email})` },
      { label: "Subject", value: cleanSubject },
    ],
    messageTitle: "Your Message",
    messageBody: data.message,
    ctaLabel: "Visit Portfolio",
    ctaHref: siteUrl,
    footerNote: `You received this confirmation because you submitted the contact form on ${siteConfig.name}'s portfolio.`,
  });

  const senderText = [
    `Hi ${data.name},`,
    ``,
    `Thanks for reaching out! I received your message and will reply soon.`,
    ``,
    `Subject: ${cleanSubject}`,
    `Message:`,
    data.message,
    ``,
    `— ${siteConfig.name}`,
    siteUrl,
  ].join("\n");

  return {
    owner: {
      subject: `New Inquiry: ${cleanSubject} — ${data.name}`,
      html: ownerHtml,
      text: ownerText,
    },
    sender: {
      subject: `Got your message! — ${siteConfig.name}`,
      html: senderHtml,
      text: senderText,
    },
  };
}

export interface AppointmentEmailData {
  fullName: string;
  email: string;
  phone?: string;
  description?: string;
  date: string;
  dateLabel: string;
  timeSlot: string;
  timezone: string;
}

export function buildAppointmentEmails(data: AppointmentEmailData) {
  const siteUrl = siteConfig.website || "https://aryanarihant.netlify.app";
  const details: DetailRow[] = [
    { label: "Date", value: `${data.dateLabel} (${data.date})` },
    { label: "Time", value: `${data.timeSlot} (${data.timezone})` },
    { label: "Name", value: data.fullName },
    { label: "Email", value: data.email },
  ];
  if (data.phone) {
    details.push({ label: "Phone", value: data.phone });
  }

  const mailtoGuest = `mailto:${data.email}?subject=${encodeURIComponent(`Your appointment on ${data.dateLabel}`)}`;

  const ownerHtml = renderEmailShell({
    badge: "New Appointment",
    heading: `Booking from ${data.fullName}`,
    intro: `A new call slot was booked from your portfolio. You can reply directly to ${data.email} to share a meeting link or follow up.`,
    details,
    messageTitle: data.description ? "Topic / Notes" : undefined,
    messageBody: data.description || undefined,
    ctaLabel: `Email ${data.fullName}`,
    ctaHref: mailtoGuest,
    footerNote: `Booked via the appointment scheduler on ${siteConfig.name}'s portfolio.`,
  });

  const senderHtml = renderEmailShell({
    badge: "Appointment Confirmed",
    heading: `You're booked with ${siteConfig.name}`,
    intro: `Hi ${data.fullName}, your session request has been confirmed. Here are your scheduled booking details:`,
    details: [
      { label: "Host", value: `${siteConfig.name} (${siteConfig.email})` },
      { label: "Date", value: `${data.dateLabel} (${data.date})` },
      { label: "Time", value: `${data.timeSlot} (${data.timezone})` },
      ...(data.phone ? [{ label: "Phone", value: data.phone }] : []),
    ],
    messageTitle: data.description ? "Your Notes" : undefined,
    messageBody: data.description || undefined,
    ctaLabel: "Back to Portfolio",
    ctaHref: siteUrl,
    footerNote: `Need to reschedule? Simply reply to this email (${siteConfig.email}).`,
  });

  const plainDetails = [
    `Date: ${data.dateLabel} (${data.date})`,
    `Time: ${data.timeSlot} (${data.timezone})`,
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    data.description ? `Notes:\n${data.description}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return {
    owner: {
      subject: `New Appointment: ${data.fullName} — ${data.dateLabel} (${data.timeSlot})`,
      html: ownerHtml,
      text: `You have a new appointment request:\n\n${plainDetails}`,
    },
    sender: {
      subject: `Appointment Confirmed with ${siteConfig.name} — ${data.dateLabel}`,
      html: senderHtml,
      text: `Hi ${data.fullName},\n\nYour appointment with ${siteConfig.name} has been booked.\n\n${plainDetails}\n\nLooking forward to speaking with you!`,
    },
  };
}
