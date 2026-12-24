"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SocialIcon, type SocialLink } from "@/components/ui/social-icons";
import { useBooking } from "@/components/booking/booking-provider";

export interface CenteredHeroProps {
  badge?: string;
  greeting?: string;
  title: string;
  description?: string;
  typingRoles?: string[];
  socials?: SocialLink[];
  primaryCta?: { label: string; href: string; newTab?: boolean };
  secondaryCta?: { label: string; href: string; newTab?: boolean };
  align?: "center" | "left" | "responsive";
  embedded?: boolean;
  variant?: "default" | "editorial";
  className?: string;
}

const ALIGN_CLASSES = {
  center: {
    container: "text-center",
    stack: "items-center",
    actions: "justify-center",
  },
  left: {
    container: "text-left",
    stack: "items-start",
    actions: "justify-start",
  },
  responsive: {
    container: "text-center @2xl:text-left",
    stack: "items-center @2xl:items-start",
    actions: "justify-center @2xl:justify-start",
  },
} as const;

function TypewriterRole({ roles }: { roles: string[] }) {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || roles.length === 0) return;
    const current = roles[roleIndex % roles.length] ?? "";

    const delay =
      !deleting && charCount === current.length
        ? 1800
        : deleting && charCount === 0
          ? 350
          : deleting
            ? 40
            : 75;

    const timer = window.setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount((n) => n + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((n) => n - 1);
      } else {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, reduceMotion, roleIndex, roles]);

  if (roles.length === 0) return null;

  const activeRole = roles[roleIndex % roles.length] ?? "";
  const visibleText = reduceMotion ? roles[0] : activeRole.slice(0, charCount);

  return (
    <p
      className="min-h-7 text-base font-semibold tracking-tight text-muted-foreground @lg:text-xl"
      aria-label={roles[0]}
    >
      <span>{visibleText}</span>
      {!reduceMotion && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] animate-pulse bg-primary"
        />
      )}
    </p>
  );
}

export function CenteredHero({
  badge,
  greeting,
  title,
  description,
  typingRoles,
  socials,
  primaryCta,
  secondaryCta,
  align = "center",
  embedded = false,
  variant = "default",
  className,
}: CenteredHeroProps) {
  const alignment = ALIGN_CLASSES[align];
  const Wrapper = embedded ? "div" : "section";
  const isEditorial = variant === "editorial";
  const booking = useBooking();

  function handleCtaClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (booking && (href === "#book" || href === "/book")) {
      event.preventDefault();
      booking.openBooking();
    }
  }

  return (
    <Wrapper
      className={cn(
        embedded
          ? "w-full"
          : "@container w-full bg-surface-elevated px-5 py-16 @sm:px-6 @2xl:py-24",
        alignment.container,
        className
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-3xl flex-col",
          isEditorial ? "gap-4 @2xl:gap-5" : "gap-6",
          alignment.stack
        )}
      >
        {isEditorial && (greeting || badge) ? (
          <p className="text-sm font-semibold tracking-wide text-muted-foreground @lg:text-lg">
            {greeting || badge}
          </p>
        ) : (
          badge && <Badge variant="primary">{badge}</Badge>
        )}

        <h1
          className={cn(
            "text-balance tracking-tight text-foreground",
            isEditorial
              ? "text-3xl font-bold leading-[1.08] @sm:text-4xl @2xl:text-6xl"
              : "text-3xl font-semibold @lg:text-5xl @4xl:text-6xl"
          )}
        >
          {title}
        </h1>

        {typingRoles && typingRoles.length > 0 && (
          <TypewriterRole roles={typingRoles} />
        )}

        {description && (
          <p
            className={cn(
              "max-w-xl text-sm text-muted-foreground @lg:text-base",
              isEditorial ? "leading-6" : "leading-7 @lg:text-lg"
            )}
          >
            {description}
          </p>
        )}

        {socials && socials.length > 0 && (
          <ul
            aria-label="Social links"
            className={cn(
              "flex flex-wrap items-center gap-2.5 pt-1",
              alignment.actions
            )}
          >
            {socials.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
                <li key={`${item.platform}-${item.label}`}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    className={cn(
                      "grid size-9 place-items-center rounded-full transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @lg:size-10",
                      isEditorial
                        ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover"
                        : "border border-border bg-surface text-foreground hover:bg-muted"
                    )}
                  >
                    <SocialIcon platform={item.platform} />
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        {(primaryCta || secondaryCta) && (
          <div
            className={cn(
              "flex flex-wrap items-center gap-3 pt-1",
              alignment.actions
            )}
          >
            {primaryCta && (
              <Link
                href={primaryCta.href}
                target={primaryCta.newTab ? "_blank" : undefined}
                rel={primaryCta.newTab ? "noopener noreferrer" : undefined}
                onClick={(e) => handleCtaClick(e, primaryCta.href)}
                className={cn(
                  "inline-flex h-11 items-center justify-center gap-2 bg-primary text-sm text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isEditorial
                    ? "rounded-full px-7 font-semibold"
                    : "rounded-lg px-6 font-medium"
                )}
              >
                {primaryCta.label}
                {!isEditorial && (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                target={secondaryCta.newTab ? "_blank" : undefined}
                rel={secondaryCta.newTab ? "noopener noreferrer" : undefined}
                onClick={(e) => handleCtaClick(e, secondaryCta.href)}
                className={cn(
                  "inline-flex h-11 items-center justify-center border border-border bg-surface px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isEditorial ? "rounded-full" : "rounded-lg"
                )}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </Wrapper>
  );
}
