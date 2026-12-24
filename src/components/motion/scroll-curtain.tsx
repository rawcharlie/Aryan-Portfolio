"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface ScrollStepControls {
  activeIndex: number;
  selectIndex: (index: number) => void;
}

export interface ScrollCurtainProps {
  id?: string;
  zIndex: number;
  overlapPrev?: boolean;
  trackHeightClass?: string;
  itemCount?: number;
  activeEnd?: number;
  compactOnExit?: boolean;
  exitStart?: number;
  className?: string;
  stickyClassName?: string;
  children: ReactNode | ((controls: ScrollStepControls) => ReactNode);
}

export function ScrollCurtain({
  id,
  zIndex,
  overlapPrev = false,
  trackHeightClass = "h-[200svh]",
  itemCount = 0,
  activeEnd = 0.66,
  compactOnExit = true,
  exitStart,
  className,
  stickyClassName,
  children,
}: ScrollCurtainProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const autoId = useId();
  const resolvedId = id ?? autoId;
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (itemCount <= 1) return;
    const normalized = Math.min(Math.max(latest / activeEnd, 0), 0.9999);
    const next = Math.floor(normalized * itemCount);
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  function selectIndex(index: number) {
    if (itemCount <= 0) return;
    const safeIndex = Math.max(0, Math.min(index, itemCount - 1));
    setActiveIndex(safeIndex);

    if (typeof document === "undefined" || typeof window === "undefined") {
      return;
    }
    const el = document.getElementById(resolvedId);
    if (!el) return;
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(el.offsetHeight - window.innerHeight, 1);
    const targetProgress = ((safeIndex + 0.35) / itemCount) * activeEnd;
    window.scrollTo({
      top: trackTop + targetProgress * travel,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  const exitBegin =
    exitStart ?? (itemCount > 1 ? Math.min(activeEnd + 0.02, 0.9) : 0);

  const scale = useTransform(
    scrollYProgress,
    [exitBegin, 1],
    compactOnExit && !reduceMotion ? [1, 0.94] : [1, 1]
  );
  const opacity = useTransform(
    scrollYProgress,
    [exitBegin, 1],
    compactOnExit && !reduceMotion ? [1, 0.72] : [1, 1]
  );
  const borderRadius = useTransform(
    scrollYProgress,
    [exitBegin, Math.min(exitBegin + 0.22, 1)],
    compactOnExit && !reduceMotion ? [0, 28] : [0, 0]
  );

  return (
    <div
      ref={trackRef}
      id={resolvedId}
      style={{ zIndex }}
      className={cn(
        "relative w-full",
        trackHeightClass,
        overlapPrev && "-mt-[100svh]",
        className
      )}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <motion.div
          style={
            reduceMotion
              ? undefined
              : { scale, opacity, borderRadius, transformOrigin: "center top" }
          }
          className={cn("h-full w-full overflow-hidden", stickyClassName)}
        >
          {typeof children === "function"
            ? children({ activeIndex, selectIndex })
            : children}
        </motion.div>
      </div>
    </div>
  );
}
