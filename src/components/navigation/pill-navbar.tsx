"use client";

import { useId, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBooking } from "@/components/booking/booking-provider";

export interface PillNavbarProps {
  brand: string;
  brandHref?: string;
  links: { label: string; href: string }[];
  currentHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaNewTab?: boolean;
}

export function PillNavbar({
  brand,
  brandHref = "/",
  links,
  currentHref,
  ctaLabel,
  ctaHref,
  ctaNewTab = false,
}: PillNavbarProps) {
  const id = useId();
  const menuId = useId();
  const reduce = useReducedMotion();
  const [selected, select] = useState(links[0]?.href);
  const [compact, setCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const booking = useBooking();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextCompact = latest > 32;
    setCompact((prev) => (prev === nextCompact ? prev : nextCompact));

    if (typeof document === "undefined" || typeof window === "undefined") return;
    const threshold = window.innerHeight * 0.4;
    let activeHref = links[0]?.href;

    for (const link of links) {
      if (!link.href.startsWith("#")) continue;
      const target = document.getElementById(link.href.slice(1));
      if (!target) continue;
      const top = target.getBoundingClientRect().top;
      if (top <= threshold) {
        activeHref = link.href;
      }
    }

    if (activeHref) {
      select((prev) => (prev === activeHref ? prev : activeHref));
    }
  });

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
    selectHref?: string
  ) {
    setMobileOpen(false);
    if (selectHref) {
      select(selectHref);
    }
    if (booking && (href === "#book" || href === "/book")) {
      event.preventDefault();
      booking.openBooking();
      return;
    }
    if (!href.startsWith("#") || typeof document === "undefined") return;

    const targetId = href.slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    const top =
      targetId === "home"
        ? 0
        : target.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top,
      behavior: reduce ? "auto" : "smooth",
    });
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", href);
    }
  }

  return (
    <nav
      aria-label={brand}
      className={cn(
        "@container relative w-full transition-[padding] duration-300 ease-out",
        compact ? "px-2.5 pt-2 sm:px-6 sm:pt-3" : "px-0 pt-0"
      )}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-between border border-border transition-all duration-300 ease-out",
          compact
            ? "max-w-4xl gap-2 rounded-full bg-surface-elevated/90 px-3 py-1.5 shadow-lg backdrop-blur-md"
            : "max-w-full gap-2 rounded-2xl bg-surface-elevated px-3 py-2 shadow-sm md:rounded-3xl md:p-3"
        )}
      >
        <a
          href={brandHref}
          onClick={(e) => handleNavClick(e, brandHref, links[0]?.href)}
          className={cn(
            "min-w-0 truncate px-1.5 font-bold tracking-tight transition-all duration-300",
            compact ? "text-sm sm:text-base" : "text-base md:text-lg"
          )}
        >
          {brand}
        </a>

        {/* Desktop horizontal pill navigation */}
        <div
          className={cn(
            "hidden items-center justify-center gap-1 rounded-3xl bg-muted transition-all duration-300 md:flex",
            compact ? "p-0.5" : "p-1"
          )}
        >
          {links.map(({ href, label }, index) => {
            const active =
              links.findIndex(
                (link) => link.href === (currentHref ?? selected)
              ) === index;
            return (
              <a
                key={`${label}-${href}`}
                href={href}
                aria-current={active ? "location" : undefined}
                onClick={(e) => handleNavClick(e, href, href)}
                className={cn(
                  "relative isolate rounded-full font-medium text-muted-foreground transition-all duration-300 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=location]:text-primary-foreground",
                  compact ? "px-3 py-1.5 text-xs lg:text-sm" : "px-3.5 py-2 text-sm"
                )}
              >
                {active && (
                  <motion.span
                    layoutId={reduce ? undefined : id}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm"
                  />
                )}
                {label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {ctaLabel && ctaHref && (
            <a
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-foreground font-medium text-background transition-all duration-300",
                compact
                  ? "px-3 py-1.5 text-xs"
                  : "px-3 py-1.5 text-xs md:px-4 md:py-2.5 md:text-sm"
              )}
              href={ctaHref}
              target={ctaNewTab ? "_blank" : undefined}
              rel={ctaNewTab ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (!ctaNewTab) handleNavClick(e, ctaHref);
              }}
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight
                size={compact ? 13 : 15}
                aria-hidden="true"
                className="shrink-0"
              />
            </a>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className="grid size-8 place-items-center rounded-full border border-border bg-muted text-foreground transition-colors hover:bg-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            {mobileOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile collapsible dropdown menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id={menuId}
            initial={reduce ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-md rounded-2xl border border-border bg-surface-elevated/95 p-2 shadow-xl backdrop-blur-md md:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {links.map(({ href, label }, index) => {
                const active =
                  links.findIndex(
                    (link) => link.href === (currentHref ?? selected)
                  ) === index;
                return (
                  <a
                    key={`mobile-${label}-${href}`}
                    href={href}
                    aria-current={active ? "location" : undefined}
                    onClick={(e) => handleNavClick(e, href, href)}
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-center text-xs font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "bg-muted/70 text-foreground hover:bg-muted"
                    )}
                  >
                    {label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
