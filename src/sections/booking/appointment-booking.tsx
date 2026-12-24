"use client";

import {
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

const DEFAULT_TIME_SLOTS = [
  "10:00 - 10:30",
  "11:00 - 11:30",
  "14:00 - 14:30",
  "16:00 - 16:30",
  "18:00 - 18:30",
  "19:00 - 19:30",
] as const;

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatLongDate(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const emptySubscribe = () => () => {};

function useClientTimezone(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time",
    () => ""
  );
}

export function AppointmentBooking({ onBack }: { onBack?: () => void }) {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const todayKey = useMemo(() => toDateKey(today), [today]);
  const maxDate = useMemo(() => {
    const limit = new Date(today);
    limit.setDate(limit.getDate() + 60);
    return limit;
  }, [today]);

  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const timezone = useClientTimezone();

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const monthTitle = viewMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const canGoPrev =
    year > today.getFullYear() ||
    (year === today.getFullYear() && month > today.getMonth());
  const canGoNext =
    year < maxDate.getFullYear() ||
    (year === maxDate.getFullYear() && month < maxDate.getMonth());

  function isDateAvailable(day: number): boolean {
    const candidate = new Date(year, month, day);
    const dayOfWeek = candidate.getDay();
    return candidate > today && candidate <= maxDate && dayOfWeek !== 0;
  }

  function handleSelectDate(day: number) {
    if (!isDateAvailable(day)) return;
    const key = toDateKey(new Date(year, month, day));
    setSelectedDate(key);
    setSelectedSlot(null);
    setErrorMsg(null);
    setConfirmed(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedDate || !selectedSlot) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          description,
          date: selectedDate,
          timeSlot: selectedSlot,
          timezone,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || "Unable to complete booking. Please try again."
        );
        return;
      }

      setConfirmed(true);
    } catch {
      setErrorMsg("Network error while booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetBooking() {
    setSelectedDate(null);
    setSelectedSlot(null);
    setFullName("");
    setEmail("");
    setPhone("");
    setDescription("");
    setErrorMsg(null);
    setConfirmed(false);
  }

  const mailtoHref = useMemo(() => {
    if (!selectedDate || !selectedSlot || !siteConfig.email) return null;
    const subject = encodeURIComponent(
      `Appointment Request: ${formatLongDate(selectedDate)} (${selectedSlot})`
    );
    const body = encodeURIComponent(
      `Hi ${siteConfig.name},\n\nI'd like to book an appointment:\nDate: ${formatLongDate(selectedDate)}\nTime: ${selectedSlot} (${timezone})\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone || "N/A"}\n\nNotes:\n${description || "-"}`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }, [description, email, fullName, phone, selectedDate, selectedSlot, timezone]);

  return (
    <div className="min-h-[100svh] w-full bg-surface px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex items-center justify-between">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </button>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
          )}
          <span className="font-mono text-xs text-muted-foreground">
            {timezone}
          </span>
        </div>

        <header className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Book an Appointment
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Select a suitable time and enter your information
          </p>
        </header>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Card: Calendar */}
          <div className="flex flex-col justify-between rounded-3xl border border-border bg-surface-elevated p-6 shadow-md sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-border pb-5">
                <button
                  type="button"
                  aria-label="Previous month"
                  disabled={!canGoPrev}
                  onClick={() => setViewMonth(new Date(year, month - 1, 1))}
                  className="grid size-9 place-items-center rounded-full border border-border bg-muted text-foreground transition-colors hover:bg-secondary-hover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <h2 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                  {monthTitle}
                </h2>
                <button
                  type="button"
                  aria-label="Next month"
                  disabled={!canGoNext}
                  onClick={() => setViewMonth(new Date(year, month + 1, 1))}
                  className="grid size-9 place-items-center rounded-full border border-border bg-muted text-foreground transition-colors hover:bg-secondary-hover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-7 gap-2 text-center">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="py-1 text-xs font-semibold text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}

                {Array.from({ length: firstWeekday }, (_, i) => (
                  <div key={`empty-${i}`} aria-hidden="true" />
                ))}

                {Array.from({ length: daysInMonth }, (_, i) => {
                  const day = i + 1;
                  const key = toDateKey(new Date(year, month, day));
                  const available = isDateAvailable(day);
                  const isToday = key === todayKey;
                  const isSelected = key === selectedDate;

                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={!available}
                      onClick={() => handleSelectDate(day)}
                      aria-pressed={isSelected}
                      aria-label={`${formatLongDate(key)}${available ? ", available" : ", not available"}`}
                      className={cn(
                        "aspect-square rounded-xl text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                        isSelected
                          ? "bg-primary font-semibold text-primary-foreground shadow-sm"
                          : available
                            ? "bg-muted text-foreground font-semibold hover:bg-primary hover:text-primary-foreground"
                            : isToday
                              ? "border-2 border-primary bg-surface-elevated font-semibold text-foreground"
                              : "bg-surface text-muted-foreground/45 cursor-not-allowed"
                      )}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-border pt-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-primary" />
                Available
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-border-strong" />
                Not Available
              </span>
            </div>
          </div>

          {/* Right Card: State machine (Select Date -> Select Time -> Your Information -> Confirmed) */}
          <div className="flex flex-col rounded-3xl border border-border bg-surface-elevated p-6 shadow-md sm:p-8">
            {confirmed && selectedDate && selectedSlot ? (
              <div className="my-auto flex flex-col items-center gap-4 text-center">
                <div className="grid size-14 place-items-center rounded-full bg-success-muted text-success">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-semibold text-foreground">
                    Appointment Booked
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Confirmation emails have been sent to{" "}
                    <span className="font-medium text-foreground">{email}</span>{" "}
                    and {siteConfig.name}.
                  </p>
                </div>
                <div className="w-full rounded-2xl border border-border bg-muted/60 p-4 text-left text-sm">
                  <div className="flex items-center gap-2.5 font-medium text-foreground">
                    <Calendar className="size-4 text-primary" />
                    <span>{formatLongDate(selectedDate)}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5 font-medium text-foreground">
                    <Clock className="size-4 text-primary" />
                    <span>{selectedSlot}</span>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetBooking}
                    className="rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted"
                  >
                    Book Another Time
                  </button>
                  {onBack ? (
                    <button
                      type="button"
                      onClick={onBack}
                      className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                      Back to Portfolio
                    </button>
                  ) : (
                    <Link
                      href="/"
                      className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
                    >
                      Back to Portfolio
                    </Link>
                  )}
                </div>
              </div>
            ) : !selectedDate ? (
              <div className="my-auto flex flex-col items-center gap-3 py-12 text-center">
                <div className="grid size-14 place-items-center rounded-2xl bg-muted text-primary">
                  <Calendar className="size-7" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-semibold text-foreground">
                  Select a Date
                </h2>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Choose a date from the calendar
                </p>
              </div>
            ) : !selectedSlot ? (
              <div className="flex flex-1 flex-col gap-5">
                <div className="flex items-center gap-3 border-b border-border pb-4">
                  <button
                    type="button"
                    aria-label="Clear selected date"
                    onClick={() => setSelectedDate(null)}
                    className="grid size-9 place-items-center rounded-full border border-border bg-muted text-foreground hover:bg-secondary-hover"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Select a Time
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {formatLongDate(selectedDate)}
                    </p>
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {DEFAULT_TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(slot);
                        setErrorMsg(null);
                      }}
                      className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Clock className="size-4 text-muted-foreground" />
                        {slot}
                      </span>
                      <ChevronRight className="size-4 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-4">
                <div className="flex items-center gap-3 border-b border-border pb-4">
                  <button
                    type="button"
                    aria-label="Back to time selection"
                    onClick={() => {
                      setSelectedSlot(null);
                      setErrorMsg(null);
                    }}
                    className="grid size-9 place-items-center rounded-full border border-border bg-muted text-foreground hover:bg-secondary-hover"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <h2 className="text-lg font-semibold text-foreground">
                    Your Information
                  </h2>
                </div>

                <div className="space-y-2 rounded-2xl border border-border bg-muted/70 p-4 text-sm">
                  <div className="flex items-center gap-2.5 font-semibold text-foreground">
                    <Calendar className="size-4 text-primary" />
                    <span>{formatLongDate(selectedDate)}</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-semibold text-foreground">
                    <Clock className="size-4 text-primary" />
                    <span>{selectedSlot}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Email <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Phone Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-description"
                      className="mb-1.5 block text-xs font-semibold text-foreground"
                    >
                      Description
                    </label>
                    <textarea
                      id="booking-description"
                      rows={3}
                      placeholder="Tell us about the meeting..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full resize-y rounded-xl border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/20"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-xl border border-destructive/30 bg-destructive-muted p-3 text-xs text-destructive"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 size-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="font-semibold underline underline-offset-2"
                      >
                        Send via your email app instead
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-auto inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Confirming...</span>
                    </>
                  ) : (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      <span>Confirm Booking</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
