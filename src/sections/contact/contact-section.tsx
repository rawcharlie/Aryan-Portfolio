"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

export interface ContactSectionProps {
  heading?: string;
  subtitle?: string;
  formTitle?: string;
  infoTitle?: string;
  infoDescription?: string;
  address?: string;
  email?: string;
  phone?: string;
}

export function ContactSection({
  heading = "Can't Wait to Hear from You",
  subtitle = "If you have feedback, ideas, or just want to say hi, I'd love to hear from you.",
  formTitle = "What's up?",
  infoTitle = "Get in Touch",
  infoDescription = "If you've got an idea, a question, or just want to say hi, I'd love to hear from you. You can find my contact details here, or reach out through my links at the top of the page.",
  address,
  email,
  phone,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [comment, setComment] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const mailtoFallback = useMemo(() => {
    if (!email) return null;
    const encodedSubject = encodeURIComponent(
      subject || `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const encodedBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${comment}`
    );
    return `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`;
  }, [comment, email, name, senderEmail, subject]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSent(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: senderEmail,
          subject,
          message: comment,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Unable to send your message right now. Please try again."
        );
        return;
      }

      setSent(true);
      setName("");
      setSenderEmail("");
      setSubject("");
      setComment("");
    } catch {
      setErrorMsg("Network error while sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="@container flex h-full min-h-[100svh] w-full items-center overflow-hidden border-t border-border bg-surface-elevated px-4 pt-16 pb-4 text-foreground @sm:px-6 @2xl:py-14">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 @2xl:gap-8">
        <header className="mx-auto max-w-2xl space-y-1.5 text-center @2xl:space-y-3">
          <h2 className="inline-block border-b-2 border-primary/20 pb-0.5 text-xl font-bold tracking-tight text-foreground @sm:text-2xl @lg:text-4xl @2xl:border-b-4 @2xl:pb-1">
            {heading}
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground @lg:text-base">
            {subtitle}{" "}
            <MessageCircle
              className="inline-block size-3.5 align-text-bottom text-muted-foreground @lg:size-4"
              aria-hidden="true"
            />
          </p>
        </header>

        <div className="grid items-stretch gap-4 @2xl:grid-cols-[1.45fr_0.85fr] @2xl:gap-6">
          {/* Left Card: Contact Form */}
          <div className="rounded-3xl border border-border bg-surface-elevated p-4 shadow-md @sm:p-5 @2xl:p-8">
            <h3 className="text-base font-bold tracking-tight text-foreground @2xl:text-xl">
              {formTitle}
            </h3>

            {sent ? (
              <div className="mt-4 flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-6 text-center @2xl:mt-6 @2xl:p-8">
                <div className="grid size-12 place-items-center rounded-full bg-success-muted text-success">
                  <CheckCircle2 className="size-6" aria-hidden="true" />
                </div>
                <p className="text-base font-semibold text-foreground">
                  Message Sent
                </p>
                <p className="max-w-sm text-xs leading-relaxed text-muted-foreground @2xl:text-sm">
                  Thanks for reaching out! I&apos;ve received your message, sent
                  a confirmation copy to your email, and will reply soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-1 rounded-full border border-border bg-surface-elevated px-5 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-3.5 space-y-3 @2xl:mt-5 @2xl:space-y-5"
              >
                <div className="grid gap-3 @sm:grid-cols-2 @2xl:gap-4">
                  <div className="grid grid-cols-2 gap-2.5 @sm:grid-cols-1 @2xl:space-y-1">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1 block text-[11px] font-medium text-muted-foreground @2xl:text-xs"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/65 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20 @2xl:px-3.5 @2xl:py-2.5 @2xl:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1 block text-[11px] font-medium text-muted-foreground @2xl:text-xs"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="Email address"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/65 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20 @2xl:px-3.5 @2xl:py-2.5 @2xl:text-sm"
                      />
                    </div>

                    <div className="col-span-2 @sm:col-span-1">
                      <label
                        htmlFor="contact-subject"
                        className="mb-1 block text-[11px] font-medium text-muted-foreground @2xl:text-xs"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        placeholder="Subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full rounded-xl border border-border bg-surface-elevated px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/65 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20 @2xl:px-3.5 @2xl:py-2.5 @2xl:text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label
                      htmlFor="contact-comment"
                      className="mb-1 block text-[11px] font-medium text-muted-foreground @2xl:text-xs"
                    >
                      Comment *
                    </label>
                    <textarea
                      id="contact-comment"
                      required
                      minLength={10}
                      placeholder="Type comment"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="min-h-[82px] w-full flex-1 resize-y rounded-xl border border-border bg-surface-elevated px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground/65 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20 @2xl:min-h-[168px] @2xl:px-3.5 @2xl:py-2.5 @2xl:text-sm"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex flex-col gap-1 rounded-xl border border-destructive/30 bg-destructive-muted p-2.5 text-xs text-destructive"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                    {mailtoFallback && (
                      <a
                        href={mailtoFallback}
                        className="font-semibold underline underline-offset-2"
                      >
                        Open in your email client instead
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-xs font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60 @2xl:h-11 @2xl:text-sm"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Contact Me</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Mobile compact direct-contact strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-3 py-2.5 text-[11px] font-medium text-foreground @2xl:hidden">
            {address && (
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <MapPin className="size-3 text-primary" aria-hidden="true" />
                {address}
              </span>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
              >
                <Mail className="size-3 text-primary" aria-hidden="true" />
                {email}
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
              >
                <Phone className="size-3 text-primary" aria-hidden="true" />
                {phone}
              </a>
            )}
          </div>

          {/* Desktop Right Card: Full Get in Touch Details */}
          <div className="hidden flex-col justify-between gap-6 rounded-3xl border border-border bg-surface-elevated p-8 shadow-md @2xl:flex">
            <div className="space-y-4">
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                {infoTitle}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {infoDescription}
              </p>
            </div>

            <ul className="space-y-4 border-t border-border pt-5 text-sm font-semibold text-foreground">
              {address && (
                <li className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-primary">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <span className="break-words text-sm">{address}</span>
                </li>
              )}

              {email && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3 transition-colors hover:text-primary"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-primary">
                      <Mail className="size-4" aria-hidden="true" />
                    </span>
                    <span className="break-all text-sm">{email}</span>
                  </a>
                </li>
              )}

              {phone && (
                <li>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 transition-colors hover:text-primary"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-primary">
                      <Phone className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm">{phone}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
