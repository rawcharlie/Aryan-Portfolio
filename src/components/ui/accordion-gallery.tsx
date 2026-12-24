"use client";

import { ArrowUpRight, Film } from "lucide-react";
import { cn } from "@/lib/utils";
import { Poster } from "@/sections/portfolio/work-showcase";

export interface AccordionGalleryItem {
  title: string;
  category: string;
  duration?: string;
  description: string;
  image?: string;
  href?: string;
  linkLabel?: string;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function AccordionGallery({
  items,
  activeIndex,
  onSelectIndex,
}: AccordionGalleryProps) {
  if (!items.length) return null;
  const safeIndex = items[activeIndex] ? activeIndex : 0;

  return (
    <div
      role="region"
      aria-label="Edited clips accordion gallery"
      className="flex h-[340px] w-full flex-col gap-2 @sm:h-[380px] @2xl:h-[400px] @2xl:flex-row @2xl:gap-3"
    >
      {items.map((item, idx) => {
        const isActive = idx === safeIndex;
        const isExternal = Boolean(item.href?.startsWith("http"));

        return (
          <div
            key={item.title}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onClick={() => onSelectIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectIndex(idx);
              }
            }}
            className={cn(
              "group relative flex cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-black/40 text-left transition-[flex-grow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              isActive
                ? "flex-[3.8] border-white/35"
                : "flex-[0.8] hover:flex-[1.05] hover:border-white/25"
            )}
          >
            {/* Background visual */}
            <div
              className={cn(
                "absolute inset-0 transition-transform duration-700",
                isActive ? "scale-100" : "scale-110 opacity-75"
              )}
            >
              {item.image ? (
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${JSON.stringify(item.image)})`,
                  }}
                />
              ) : (
                <Poster index={idx} />
              )}
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-500",
                  isActive
                    ? "bg-gradient-to-t from-black/90 via-black/45 to-black/20"
                    : "bg-black/60"
                )}
              />
            </div>

            {/* Expanded content */}
            <div
              className={cn(
                "relative z-10 flex h-full w-full flex-col justify-between p-4 transition-opacity duration-300 @2xl:p-6",
                isActive
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Film className="size-3" aria-hidden="true" />
                  <span>{item.category}</span>
                </span>
                {item.duration && (
                  <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-sm">
                    {item.duration}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2.5 @2xl:flex-row @2xl:items-end @2xl:justify-between">
                <div className="max-w-lg space-y-1">
                  <span className="font-mono text-[11px] text-white/65">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-white @2xl:text-2xl">
                    {item.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-white/80 @2xl:text-sm">
                    {item.description}
                  </p>
                </div>

                {item.href && (
                  <a
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#171719] shadow-sm transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{item.linkLabel || "Watch Clip"}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Collapsed strip label */}
            <div
              className={cn(
                "absolute inset-0 z-10 flex items-center justify-between px-4 transition-opacity duration-200 @2xl:flex-col @2xl:px-0 @2xl:py-5",
                isActive ? "pointer-events-none opacity-0" : "opacity-100"
              )}
            >
              <span className="font-mono text-xs font-semibold text-white/75">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="truncate text-xs font-semibold tracking-wide text-white @2xl:[writing-mode:vertical-rl] @2xl:rotate-180 @2xl:text-sm">
                {item.title}
              </span>
              <span className="hidden size-1.5 rounded-full bg-white/50 @2xl:block" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
