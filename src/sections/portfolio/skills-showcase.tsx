"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectDeck } from "@/components/ui/project-deck";

export interface SkillGroup {
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  image?: string;
}

export interface SkillsShowcaseProps {
  title?: string;
  eyebrow?: string;
  skills: SkillGroup[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function SkillsShowcase({
  title = "Skills",
  eyebrow = "Core Focus",
  skills,
  activeIndex,
  onSelectIndex,
}: SkillsShowcaseProps) {
  const reduceMotion = useReducedMotion();
  const safeIndex = skills[activeIndex] ? activeIndex : 0;
  const active = skills[safeIndex];
  if (!active) return null;

  return (
    <section className="@container flex h-full min-h-[100svh] w-full items-center bg-surface-elevated px-4 pt-16 pb-4 @sm:px-6 @2xl:py-12">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-4 @2xl:grid-cols-2 @2xl:gap-12">
        {/* Left 50%: Large interactive skill deck */}
        <div className="min-w-0 w-full">
          <ProjectDeck
            label={title}
            size="lg"
            projects={skills.map((s) => ({
              title: s.title,
              category: s.category,
              image: s.image,
            }))}
            activeIndex={safeIndex}
            onSelectIndex={onSelectIndex}
          />
        </div>

        {/* Right 50%: Highlighted skills synced with the active card */}
        <div className="flex min-w-0 flex-col gap-3 @2xl:gap-6 @2xl:pl-4">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground @2xl:text-xs">
                {eyebrow}
              </p>
              <h2 className="mt-0.5 text-2xl font-semibold tracking-tight text-foreground @lg:text-4xl @2xl:text-5xl">
                {title}
              </h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {String(safeIndex + 1).padStart(2, "0")} /{" "}
              {String(skills.length).padStart(2, "0")}
            </span>
          </div>

          {/* Interactive category pills */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-1.5 @2xl:gap-2"
          >
            {skills.map((skill, i) => {
              const selected = i === safeIndex;
              return (
                <button
                  key={skill.title}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectIndex(i)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @lg:px-3.5 @lg:py-1.5 @lg:text-sm",
                    selected
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-surface text-muted-foreground hover:text-foreground"
                  )}
                >
                  {skill.title}
                </button>
              );
            })}
          </div>

          {/* Synced active card skill highlights */}
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-3.5 shadow-sm @2xl:p-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                className="space-y-3 @2xl:space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground @2xl:text-2xl">
                    {active.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground @2xl:line-clamp-none @2xl:text-base">
                    {active.summary}
                  </p>
                </div>

                <ul className="grid grid-cols-2 gap-2 @2xl:gap-2.5">
                  {active.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-2.5 py-2 text-[11px] font-medium text-foreground shadow-xs @2xl:gap-2.5 @2xl:px-3.5 @2xl:py-2.5 @2xl:text-sm"
                    >
                      <CheckCircle2
                        className="size-3.5 shrink-0 text-primary @2xl:size-4"
                        aria-hidden="true"
                      />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
