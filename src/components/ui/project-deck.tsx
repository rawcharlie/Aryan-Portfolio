"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Project {
  title: string;
  category: string;
  image?: string;
}

export interface ProjectDeckProps {
  projects: Project[];
  label?: string;
  size?: "default" | "lg";
  activeIndex?: number;
  onSelectIndex?: (index: number) => void;
}

const SIZE_STYLES = {
  default: {
    wrapper: "max-w-md",
    stage: "h-60",
    cardHeight: "h-51",
    cardPadding: "p-5",
    title: "text-3xl",
  },
  lg: {
    wrapper: "max-w-none",
    stage: "h-[185px] @sm:h-[230px] @2xl:h-[400px]",
    cardHeight: "h-[154px] @sm:h-[196px] @2xl:h-[352px]",
    cardPadding: "p-4 @2xl:p-8",
    title: "text-2xl @sm:text-3xl @2xl:text-5xl",
  },
} as const;

const palettes = [
  ["#222053", "#a59aff", "#f2c5ff"],
  ["#073d39", "#1eb9a4", "#e4ff91"],
  ["#67223a", "#fd7559", "#ffdb9f"],
];

export function ProjectDeck({
  projects,
  label = "Featured work",
  size = "default",
  activeIndex,
  onSelectIndex,
}: ProjectDeckProps) {
  const [position, setPosition] = useState(0);
  const reduce = useReducedMotion();
  const count = projects.length;
  if (!count) return null;
  const styles = SIZE_STYLES[size];
  const resolved = activeIndex !== undefined ? activeIndex : position;
  const current = ((resolved % count) + count) % count;
  function move(step: number) {
    const next = (current + step + count) % count;
    setPosition(next);
    onSelectIndex?.(next);
  }

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={`mx-auto w-full ${styles.wrapper}`}
    >
      <div className={`relative isolate overflow-hidden ${styles.stage}`}>
        {projects.map((project, i) => {
          const depth = (i - current + count) % count;
          if (depth > 2) return null;
          const [base, accent, highlight] = palettes[i % palettes.length];
          return (
            <motion.div
              key={i}
              aria-hidden={depth !== 0}
              initial={false}
              animate={{ y: -depth * 16, scale: 1 - depth * 0.075 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 26 }
              }
              style={{
                zIndex: 3 - depth,
                background: base,
                transformOrigin: "top",
              }}
              className={`absolute inset-x-0 bottom-0 overflow-hidden rounded-2xl text-white ${styles.cardHeight}`}
            >
              <motion.div
                key={depth === 0 ? "front" : "back"}
                drag={depth === 0 && count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={reduce ? 0 : 0.35}
                dragMomentum={false}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 42)
                    move(info.offset.x < 0 ? 1 : -1);
                }}
                className={`relative flex h-full touch-pan-y select-none flex-col justify-between overflow-hidden ${styles.cardPadding}`}
                style={{
                  background: base,
                  cursor: count > 1 ? "grab" : "auto",
                }}
              >
                {project.image ? (
                  <div className="absolute inset-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
                  </div>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 200"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                  >
                    <circle cx="315" cy="30" r="128" fill={accent} />
                    <motion.g
                      initial={
                        reduce || depth ? false : { rotate: -24, scale: 0.8 }
                      }
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{
                        duration: reduce ? 0 : 0.6,
                        ease: "easeOut",
                      }}
                    >
                      {Array.from({ length: 15 }, (_, j) => (
                        <ellipse
                          key={j}
                          cx="293"
                          cy="89"
                          rx="52"
                          ry="114"
                          transform={`rotate(${j * 7 + 15 * i} 293 89)`}
                          stroke={highlight}
                          strokeWidth="1.6"
                          fill="none"
                        />
                      ))}
                    </motion.g>
                  </svg>
                )}
                <span className="relative w-fit rounded-full bg-black/40 px-3 py-1 text-xs">
                  {project.category}
                </span>
                <h3 className={`relative break-words font-semibold tracking-tight drop-shadow-md ${styles.title}`}>
                  {project.title}
                </h3>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      {count > 1 && (
        <div className="mt-3 flex items-center gap-2">
          <span
            aria-live="polite"
            aria-atomic="true"
            className="mr-auto text-sm tabular-nums"
          >
            <span className="sr-only">{projects[current].title}, </span>
            {current + 1} / {count}
          </span>
          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              aria-label={step < 0 ? "Previous project" : "Next project"}
              onClick={() => move(step)}
              className="grid size-10 place-items-center rounded-full border border-border bg-surface-elevated hover:bg-primary-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              {step < 0 ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
