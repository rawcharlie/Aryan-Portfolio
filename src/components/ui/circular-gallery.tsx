"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Poster } from "@/sections/portfolio/work-showcase";
import { SocialIcon, type SocialPlatform } from "@/components/ui/social-icons";
import { useIsDesktop } from "@/lib/use-media-query";

export interface CircularGalleryItem {
  title: string;
  handle: string;
  platform: SocialPlatform;
  caption: string;
  metric?: string;
  image?: string;
  href?: string;
}

export interface CircularGalleryProps {
  items: CircularGalleryItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

function getWrappedOffset(index: number, active: number, count: number): number {
  let diff = index - active;
  const half = Math.floor(count / 2);
  if (diff > half) diff -= count;
  if (diff < -half) diff += count;
  return diff;
}

export function CircularGallery({
  items,
  activeIndex,
  onSelectIndex,
}: CircularGalleryProps) {
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const count = items.length;
  if (!count) return null;

  const safeIndex = ((activeIndex % count) + count) % count;
  const spreadX = isDesktop ? 235 : 155;

  function step(delta: number) {
    onSelectIndex((safeIndex + delta + count) % count);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Social media best posts circular gallery"
      className="flex w-full flex-col items-center gap-4"
    >
      <div className="relative flex h-[340px] w-full items-center justify-center overflow-hidden [perspective:1200px] @2xl:h-[380px]">
        {items.map((item, idx) => {
          const offset = getWrappedOffset(idx, safeIndex, count);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = absOffset <= 2;
          const isExternal = Boolean(item.href?.startsWith("http"));

          return (
            <motion.article
              key={item.title}
              aria-hidden={!isCenter}
              initial={false}
              animate={{
                x: offset * spreadX,
                y: absOffset * absOffset * 18,
                rotate: offset * 8,
                scale: isCenter ? 1 : Math.max(0.76, 1 - absOffset * 0.12),
                opacity: isVisible ? 1 - absOffset * 0.22 : 0,
              }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 250, damping: 26 }
              }
              style={{ zIndex: 20 - absOffset }}
              drag={isCenter && count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={reduceMotion ? 0 : 0.25}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 40) {
                  step(info.offset.x < 0 ? 1 : -1);
                }
              }}
              onClick={() => {
                if (!isCenter) onSelectIndex(idx);
              }}
              className={cn(
                "group absolute h-[310px] w-[235px] touch-pan-y select-none overflow-hidden rounded-3xl border bg-[#1f2024] text-left shadow-2xl @2xl:h-[350px] @2xl:w-[270px]",
                isCenter
                  ? "cursor-grab border-white/35 active:cursor-grabbing"
                  : "cursor-pointer border-white/15"
              )}
            >
              {/* Full-bleed postcard photo */}
              <div className="absolute inset-0 size-full">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 470px, 540px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Poster index={idx + 1} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />
              </div>

              {/* Minimal overlay: handle + simple one-liner */}
              <div className="relative z-10 flex h-full flex-col justify-between p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <SocialIcon platform={item.platform} />
                    <span>{item.handle}</span>
                  </span>

                  {item.href && (
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer noopener" : undefined}
                      aria-label={`Open ${item.title} post`}
                      onClick={(e) => e.stopPropagation()}
                      className="grid size-8 place-items-center rounded-full bg-white/90 text-[#171719] shadow-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="line-clamp-2 text-sm font-medium leading-snug text-white drop-shadow-sm">
                  {item.caption}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {count > 1 && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous social post"
            onClick={() => step(-1)}
            className="grid size-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ArrowLeft className="size-4" />
          </button>
          <span className="font-mono text-xs text-white/70 tabular-nums">
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Next social post"
            onClick={() => step(1)}
            className="grid size-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
