"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Mail, User } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OrbitBadge {
  label: string;
  short: string;
  positionClass: string;
}

export interface AboutSectionProps {
  greetingPrefix?: string;
  greetingName?: string;
  roleTitle: string;
  intro: string;
  quote: string;
  avatar?: {
    src?: string;
    alt?: string;
  };
  email?: string;
  orbitBadges?: OrbitBadge[];
}

const DEFAULT_ORBIT_BADGES: OrbitBadge[] = [
  {
    label: "Spring Boot",
    short: "SB",
    positionClass: "top-[12%] left-[12%]",
  },
  {
    label: "Next.js",
    short: "NX",
    positionClass: "top-[22%] right-[6%]",
  },
  {
    label: "TypeScript",
    short: "TS",
    positionClass: "bottom-[26%] left-[4%]",
  },
  {
    label: "React",
    short: "RE",
    positionClass: "bottom-[14%] right-[12%]",
  },
];

export function AboutSection({
  greetingPrefix = "Hey, I am",
  greetingName = "Aryan",
  roleTitle,
  intro,
  quote,
  avatar,
  email = "",
  orbitBadges = DEFAULT_ORBIT_BADGES,
}: AboutSectionProps) {
  const reduceMotion = useReducedMotion();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const src = avatar?.src?.trim() ?? "";
  const showAvatar = Boolean(src && failedSrc !== src);
  const trimmedEmail = email.trim();
  const gmailHref = trimmedEmail
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(trimmedEmail)}`
    : "https://mail.google.com/mail/?view=cm&fs=1";

  function renderAvatar(sizes: string) {
    if (showAvatar) {
      return (
        <Image
          src={src}
          alt={avatar?.alt || `${greetingName} developer avatar`}
          fill
          sizes={sizes}
          className="object-contain object-bottom mix-blend-multiply"
          onError={() => setFailedSrc(src)}
        />
      );
    }
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="grid size-24 place-items-center rounded-full border-4 border-surface-elevated bg-muted shadow-lg @2xl:size-48">
          <User
            className="size-10 text-muted-foreground @2xl:size-24"
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </div>
      </div>
    );
  }

  return (
    <section className="@container relative flex h-full min-h-[100svh] w-full items-center overflow-hidden bg-surface-elevated px-4 pt-16 pb-4 text-foreground @sm:px-6 @2xl:py-12">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-4 @2xl:grid-cols-12 @2xl:gap-10">
        {/* Left: Greeting, bold statement, intro, Gmail button & quote card */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="flex min-w-0 flex-col gap-3 @2xl:col-span-6 @2xl:gap-5"
        >
          {/* Compact header row with inline avatar on mobile so everything fits 100svh */}
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground @sm:text-sm @lg:text-lg">
                {greetingPrefix}{" "}
                <span className="font-semibold text-foreground">
                  {greetingName}
                </span>
              </p>

              <h2 className="text-balance text-xl font-bold leading-[1.12] tracking-tight text-foreground @sm:text-3xl @lg:text-4xl @2xl:text-5xl">
                {roleTitle}
              </h2>
            </div>

            <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-full border border-border bg-surface-elevated shadow-sm @sm:w-28 @2xl:hidden">
              {renderAvatar("112px")}
            </div>
          </div>

          <p className="max-w-lg text-xs leading-relaxed text-muted-foreground @sm:text-sm @2xl:text-base">
            {intro}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                trimmedEmail
                  ? `Send email to ${trimmedEmail} via Gmail`
                  : "Send email via Gmail"
              }
              title="Send email via Gmail"
              className="grid size-10 place-items-center rounded-full border border-border-strong bg-surface-elevated text-foreground shadow-xs transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:size-11"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
          </div>

          <hr className="max-w-md border-border" />

          {/* Frosted glass quote card */}
          <div className="max-w-md rounded-2xl border border-border bg-surface/85 p-3.5 shadow-sm backdrop-blur-md @2xl:p-5">
            <span
              aria-hidden="true"
              className="block font-serif text-2xl leading-none font-bold text-primary @2xl:text-4xl"
            >
              &ldquo;
            </span>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground @2xl:text-sm">
              {quote}
            </p>
          </div>
        </motion.div>

        {/* Desktop Right: Concentric orbital rings, floating tech badges & developer avatar */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[460px] items-end justify-center @2xl:col-span-6 @2xl:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="size-[96%] rounded-full border border-border/80" />
            <div className="absolute size-[74%] rounded-full border border-border/85" />
            <div className="absolute size-[52%] rounded-full border border-border-strong/70" />
          </div>

          {orbitBadges.map((badge, idx) => (
            <motion.div
              key={badge.label}
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, idx % 2 === 0 ? -7 : 7, 0] }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 3.4 + idx * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className={cn(
                "absolute z-20 flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated/95 px-3 py-2 text-xs font-semibold text-foreground shadow-md backdrop-blur-sm",
                badge.positionClass
              )}
            >
              <span className="grid size-5 place-items-center rounded-md bg-primary font-mono text-[10px] font-bold text-primary-foreground">
                {badge.short}
              </span>
              <span>{badge.label}</span>
            </motion.div>
          ))}

          <div className="relative z-10 h-[88%] w-[84%] overflow-hidden">
            {renderAvatar("420px")}
          </div>
        </div>
      </div>
    </section>
  );
}
