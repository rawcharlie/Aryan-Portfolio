"use client";

import { ArrowUpRight, Film } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";
import { useRef } from "react";

export interface AccordionGalleryItem {
  title: string;
  href: string;
  video: string;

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
  const gallery = useRef<HTMLDivElement>(null);
  const visible = useInView(gallery, { amount: 0.5 });
  if (!items.length) return null;
  const safeIndex = items[activeIndex] ? activeIndex : 0;

  return (
    <div
      ref={gallery}
      role="region"
      aria-label="Edited clips accordion gallery"
      className="flex h-[340px] w-full flex-col gap-2 @sm:h-[380px] @2xl:h-[400px] @2xl:flex-row @2xl:gap-3"
    >
      {items.map((item, idx) => {
        const isActive = idx === safeIndex;


        return (
          <div
            key={item.title}
            role={isActive ? "group" : "button"}
            tabIndex={isActive ? -1 : 0}
            aria-label={item.title}
            onClick={() => !isActive && onSelectIndex(idx)}
            onKeyDown={(e) => {
              if (isActive) return;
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
            {isActive && (
              <div className="absolute inset-0 flex cursor-default flex-col bg-black">
                <div className="min-h-0 flex-1">
                  {visible && (
                    <video
                      className="h-full w-full object-contain"
                      src={item.video}
                      aria-label={item.title}
                      muted autoPlay playsInline loop controls
                    />
                  )}
                </div>
                <div className="flex items-center justify-between px-4 py-2 text-xs text-white">
                  <span className="flex items-center gap-2"><Film size={14} />{item.title}</span>
                  <a href={item.href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:underline">
                    Open in Drive <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            )}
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

