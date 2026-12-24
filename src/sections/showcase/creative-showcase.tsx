"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  AccordionGallery,
  type AccordionGalleryItem,
} from "@/components/ui/accordion-gallery";
import {
  CircularGallery,
  type CircularGalleryItem,
} from "@/components/ui/circular-gallery";

export interface CreativeShowcaseProps {
  title?: string;
  eyebrow?: string;
  clips: AccordionGalleryItem[];
  posts: CircularGalleryItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function CreativeShowcase({
  title = "Creative Showcase",
  eyebrow = "Clips & Socials",
  clips,
  posts,
  activeIndex,
  onSelectIndex,
}: CreativeShowcaseProps) {
  const tabPillId = useId();
  const reduceMotion = useReducedMotion();

  const clipCount = clips.length;
  const totalCount = clipCount + posts.length;
  const safeGlobal = Math.max(0, Math.min(activeIndex, totalCount - 1));
  const mode: "clips" | "posts" = safeGlobal < clipCount ? "clips" : "posts";
  const localIndex =
    mode === "clips" ? safeGlobal : Math.max(0, safeGlobal - clipCount);

  return (
    <section className="@container flex h-full min-h-[100svh] w-full items-center bg-[#171719] px-4 pt-16 pb-4 text-white @sm:px-6 @2xl:py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3.5 @2xl:gap-7">
        {/* Header + Mode Switcher */}
        <div className="flex flex-col justify-between gap-3 border-b border-white/15 pb-3.5 @2xl:flex-row @2xl:items-end @2xl:pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              {eyebrow}
            </p>
            <div className="flex items-baseline gap-3">
              <h2 className="text-2xl font-semibold tracking-tight text-white @lg:text-4xl @2xl:text-5xl">
                {title}
              </h2>
              <span className="font-mono text-xs text-white/55 tabular-nums">
                {String(safeGlobal + 1).padStart(2, "0")} /{" "}
                {String(totalCount).padStart(2, "0")}
              </span>
            </div>
            <p className="text-xs text-white/70 @lg:text-sm">
              {mode === "clips"
                ? "Best edited clips — scroll or select a panel to expand."
                : "Top social media posts — scroll or drag along the arc."}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Creative showcase mode"
            className="inline-flex w-fit gap-1 rounded-full border border-white/15 bg-white/[0.05] p-1"
          >
            {[
              { id: "clips" as const, label: "Edited Clips", target: 0 },
              {
                id: "posts" as const,
                label: "Social Posts",
                target: clipCount,
              },
            ].map((tab) => {
              const selected = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectIndex(tab.target)}
                  className={cn(
                    "relative isolate rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 @lg:text-sm",
                    selected
                      ? "text-[#171719]"
                      : "text-white/70 hover:text-white"
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : tabPillId}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-synchronized AccordionGallery (Clips) & CircularGallery (Posts) */}
        <AnimatePresence mode="wait" initial={false}>
          {mode === "clips" ? (
            <motion.div
              key="accordion-clips"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
            >
              <AccordionGallery
                items={clips}
                activeIndex={localIndex}
                onSelectIndex={(idx) => onSelectIndex(idx)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="circular-posts"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
            >
              <CircularGallery
                items={posts}
                activeIndex={localIndex}
                onSelectIndex={(idx) => onSelectIndex(clipCount + idx)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
