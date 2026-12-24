"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Poster } from "@/sections/portfolio/work-showcase";

export interface ShowcaseProjectItem {
  title: string;
  category: string;
  description: string;
  image?: string;
  alt?: string;
  href?: string;
  linkLabel?: string;
}

export interface ProjectGroup {
  title: string;
  category: string;
  summary: string;
  image?: string;
  items: ShowcaseProjectItem[];
}

export interface ProjectsShowcaseProps {
  title?: string;
  eyebrow?: string;
  groups: ProjectGroup[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function ProjectsShowcase({
  title = "Projects",
  eyebrow = "Selected Work",
  groups,
  activeIndex,
  onSelectIndex,
}: ProjectsShowcaseProps) {
  const pillId = useId();
  const reduceMotion = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);

  // Build group offsets so each individual project card has a global scroll step
  const groupStarts: number[] = [];
  let totalItems = 0;
  for (const g of groups) {
    groupStarts.push(totalItems);
    totalItems += g.items.length;
  }

  const safeGlobal = Math.max(0, Math.min(activeIndex, Math.max(totalItems - 1, 0)));
  let groupIndex = 0;
  for (let i = 0; i < groups.length; i++) {
    if (safeGlobal >= groupStarts[i]) {
      groupIndex = i;
    }
  }

  const active = groups[groupIndex];
  const localIndex = Math.max(0, safeGlobal - (groupStarts[groupIndex] ?? 0));

  useEffect(() => {
    const container = rowRef.current;
    if (!container) return;
    // Only auto-center horizontally on mobile where the grid overflows horizontally
    if (container.scrollWidth <= container.clientWidth + 4) return;
    const card = container.children[localIndex] as HTMLElement | undefined;
    if (!card) return;
    const targetLeft =
      card.offsetLeft - (container.clientWidth - card.clientWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [groupIndex, localIndex, reduceMotion]);

  if (!active) return null;

  return (
    <section className="@container flex h-full min-h-[100svh] w-full items-center bg-[#171719] px-4 pt-16 pb-4 text-white @sm:px-6 @2xl:py-14">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 @2xl:gap-8">
        {/* Top bar: Title + Segmented Personal / Live switcher */}
        <div className="flex flex-col justify-between gap-3 border-b border-white/15 pb-3.5 @2xl:flex-row @2xl:items-end @2xl:pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              {eyebrow}
            </p>
            <div className="flex items-baseline gap-3">
              <h2 className="text-3xl font-semibold tracking-tight text-white @lg:text-5xl">
                {title}
              </h2>
              <span className="font-mono text-xs text-white/55 tabular-nums">
                {String(localIndex + 1).padStart(2, "0")} /{" "}
                {String(active.items.length).padStart(2, "0")}
              </span>
            </div>
            <p className="max-w-xl text-xs leading-relaxed text-white/70 @lg:text-sm">
              {active.summary}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex w-fit flex-wrap gap-1 rounded-full border border-white/15 bg-white/[0.05] p-1"
          >
            {groups.map((group, i) => {
              const selected = i === groupIndex;
              return (
                <button
                  key={group.title}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectIndex(groupStarts[i] ?? 0)}
                  className={cn(
                    "relative isolate rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 @lg:text-sm",
                    selected
                      ? "text-[#171719]"
                      : "text-white/70 hover:text-white"
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : pillId}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
                    />
                  )}
                  {group.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Showcase Gallery with scroll-driven card spotlight */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.title}
            ref={rowRef}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{
              duration: reduceMotion ? 0 : 0.28,
              ease: "easeOut",
            }}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-4 @2xl:grid @2xl:grid-cols-3 @2xl:gap-6 @2xl:overflow-visible @2xl:px-0"
          >
            {active.items.map((item, idx) => {
              const isExternal = Boolean(item.href?.startsWith("http"));
              const isFocused = idx === localIndex;
              const globalCardIndex = (groupStarts[groupIndex] ?? 0) + idx;

              return (
                <motion.article
                  key={item.title}
                  onClick={() => onSelectIndex(globalCardIndex)}
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          scale: isFocused ? 1.05 : 0.94,
                          y: isFocused ? -8 : 4,
                          opacity: isFocused ? 1 : 0.68,
                        }
                  }
                  whileHover={
                    reduceMotion || isFocused ? undefined : { scale: 0.98, opacity: 0.9 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 24,
                  }}
                  style={{ zIndex: isFocused ? 10 : 1 }}
                  className={cn(
                    "group relative flex w-[84%] shrink-0 cursor-pointer snap-center flex-col overflow-hidden rounded-2xl border transition-colors @sm:w-[70%] @2xl:w-auto",
                    isFocused
                      ? "border-white/45 bg-white/[0.08] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.8)]"
                      : "border-white/12 bg-white/[0.03]"
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/30">
                    {item.image ? (
                      <div
                        className={cn(
                          "absolute inset-0 bg-cover bg-center transition-transform duration-500",
                          isFocused ? "scale-105" : "scale-100"
                        )}
                        style={{
                          backgroundImage: `url(${JSON.stringify(item.image)})`,
                        }}
                        role={item.alt ? "img" : undefined}
                        aria-label={item.alt || undefined}
                      />
                    ) : (
                      <Poster index={idx + groupIndex} />
                    )}
                    <span
                      className={cn(
                        "absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-sm transition-colors",
                        isFocused
                          ? "bg-white text-[#171719]"
                          : "bg-black/60 text-white"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-4 @2xl:p-5">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-white/60">
                        {item.category}
                      </p>
                      <h3 className="text-lg font-semibold tracking-tight text-white @2xl:text-xl">
                        {item.title}
                      </h3>
                      <p className="line-clamp-3 text-xs leading-relaxed text-white/75 @2xl:text-sm">
                        {item.description}
                      </p>
                    </div>

                    {item.href && (
                      <div className="pt-1">
                        <a
                          href={item.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noreferrer noopener" : undefined}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        >
                          <span>{item.linkLabel || "View Project"}</span>
                          <ArrowUpRight
                            className="size-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Mobile quick card selector */}
        {active.items.length > 1 && (
          <div className="flex items-center justify-center gap-2 @2xl:hidden">
            {active.items.map((item, idx) => {
              const isFocused = idx === localIndex;
              const globalCardIndex = (groupStarts[groupIndex] ?? 0) + idx;
              return (
                <button
                  key={`dot-${item.title}`}
                  type="button"
                  aria-label={`Focus ${item.title}`}
                  aria-pressed={isFocused}
                  onClick={() => onSelectIndex(globalCardIndex)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    isFocused ? "w-7 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
                  )}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
