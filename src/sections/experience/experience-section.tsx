"use client";

import { motion, useReducedMotion } from "motion/react";
import { BookOpen, Briefcase, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsDesktop } from "@/lib/use-media-query";

export interface ExperienceItem {
  kind: "work" | "research";
  badge: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  highlights: string[];
  tags: string[];
}

export interface ExperienceSectionProps {
  title?: string;
  subtitle?: string;
  items: ExperienceItem[];
  activeIndex?: number;
  onSelectIndex?: (index: number) => void;
}

const KIND_ICON = {
  work: Briefcase,
  research: BookOpen,
} as const;

export function ExperienceSection({
  title = "Experience",
  subtitle = "Work experience and published research in software engineering and blockchain security.",
  items,
  activeIndex = 0,
  onSelectIndex,
}: ExperienceSectionProps) {
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const safeIndex = items[activeIndex] ? activeIndex : 0;

  return (
    <section className="@container flex h-full min-h-[100svh] w-full items-center overflow-hidden border-t border-border bg-surface px-4 pt-16 pb-4 text-foreground @sm:px-6 @2xl:py-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 @2xl:gap-8">
        <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 @2xl:flex-row @2xl:items-end @2xl:pb-5">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-5xl">
              {title}
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground @lg:text-base">
              {subtitle}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            {/* Mobile quick tabs synced with scroll */}
            <div
              role="tablist"
              aria-label="Experience categories"
              className="inline-flex gap-1 rounded-full border border-border bg-surface-elevated p-1 @2xl:hidden"
            >
              {items.map((item, idx) => {
                const selected = idx === safeIndex;
                return (
                  <button
                    key={`tab-${item.kind}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectIndex?.(idx)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.kind === "work" ? "Work" : "Research"}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
              <span className="hidden @2xl:inline">Work &amp; Research</span>
              <span className="tabular-nums">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-5 py-1 @2xl:grid-cols-2 @2xl:gap-7 @2xl:py-2">
          {items.map((item, idx) => {
            const Icon = KIND_ICON[item.kind];
            const isFocused = idx === safeIndex;

            return (
              <motion.article
                key={`${item.kind}-${item.organization}`}
                onClick={() => onSelectIndex?.(idx)}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        scale: isFocused ? (isDesktop ? 1.03 : 1) : isDesktop ? 0.96 : 0.98,
                        y: isFocused ? (isDesktop ? -8 : 0) : isDesktop ? 4 : 0,
                        opacity: isFocused ? 1 : isDesktop ? 0.7 : 1,
                      }
                }
                whileHover={
                  reduceMotion || isFocused || !isDesktop
                    ? undefined
                    : { scale: 0.99, opacity: 0.92 }
                }
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 24,
                }}
                style={{ zIndex: isFocused ? 10 : 1 }}
                className={cn(
                  "cursor-pointer flex-col justify-between gap-4 rounded-3xl border bg-surface-elevated p-5 transition-colors @2xl:gap-5 @2xl:p-7",
                  isFocused ? "flex border-primary/40 shadow-lg" : "hidden border-border shadow-sm @2xl:flex"
                )}
              >
                <div className="space-y-3.5 @2xl:space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                        isFocused
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      <span>{item.badge}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Calendar className="size-3.5" aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground @2xl:text-2xl">
                        {item.role}
                      </h3>
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-muted-foreground @2xl:text-sm">
                      {item.organization}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-border pt-3.5 text-xs leading-relaxed text-muted-foreground @2xl:space-y-2.5 @2xl:pt-4 @2xl:text-sm">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary @2xl:mt-2"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
