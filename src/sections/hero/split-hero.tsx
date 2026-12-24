"use client";

import { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CenteredHero,
  type CenteredHeroProps,
} from "@/sections/hero/centered-hero";

export interface SplitHeroProps
  extends Omit<CenteredHeroProps, "embedded" | "align" | "variant"> {
  id?: string;
  image?: {
    src?: string;
    alt?: string;
    caption?: string;
    cutout?: boolean;
  };
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AA";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function SplitHero({
  id,
  image,
  className,
  ...heroProps
}: SplitHeroProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = image?.src?.trim() ?? "";
  const showImage = Boolean(src && failedSrc !== src);
  const isCutout = Boolean(image?.cutout);
  const initials = getInitials(heroProps.title);

  return (
    <section
      id={id}
      className={cn(
        "@container relative flex h-full min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-muted",
        className
      )}
    >
      {/* Desktop sweeping elevated organic backdrop on the left half */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden size-full @2xl:block"
      >
        <path
          d="M0 0H615C735 160 778 395 726 595C690 732 455 760 220 742C115 734 42 710 0 676V0Z"
          fill="var(--surface-elevated)"
        />
      </svg>

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center px-4 pt-4 pb-6 @2xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] @2xl:gap-10 @2xl:px-8 @2xl:py-0">
        {/* Left section: Professional portrait (top centerpiece on mobile employer card) */}
        <div className="relative z-0 mx-auto flex h-[320px] w-full max-w-[340px] items-end justify-center @sm:h-[390px] @2xl:h-full @2xl:min-h-[100svh] @2xl:max-w-[460px] @2xl:self-end @2xl:pt-14">
          {showImage ? (
            <div
              className={cn(
                "relative h-full w-full overflow-hidden",
                !isCutout && "rounded-t-[2rem] @2xl:rounded-t-[2.5rem]"
              )}
            >
              <Image
                src={src}
                alt={image?.alt || `${heroProps.title} portrait`}
                fill
                preload
                loading="eager"
                unoptimized={src.startsWith("http")}
                sizes="(max-width: 768px) 360px, 460px"
                className={cn(
                  isCutout
                    ? "object-contain object-bottom"
                    : "object-cover object-top"
                )}
                onError={() => setFailedSrc(src)}
              />
            </div>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-start overflow-hidden rounded-t-[2rem] border border-b-0 border-border bg-gradient-to-b from-surface-elevated via-surface to-muted px-6 pt-10 text-center shadow-sm @2xl:my-10 @2xl:h-[min(520px,72svh)] @2xl:justify-center @2xl:rounded-3xl @2xl:border-b @2xl:pt-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45 [background-image:radial-gradient(var(--border-strong)_1px,transparent_1px)] [background-size:18px_18px]"
              />
              <div className="relative flex flex-col items-center gap-3">
                <div className="grid size-28 place-items-center rounded-full border-4 border-surface-elevated bg-muted shadow-md @2xl:size-32">
                  <User
                    className="size-12 text-muted-foreground @2xl:size-14"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1">
                  <span className="inline-block rounded-full border border-border bg-surface-elevated px-3 py-0.5 font-mono text-xs font-semibold text-foreground">
                    {initials}
                  </span>
                  <p className="hidden text-xs font-medium text-muted-foreground @2xl:block">
                    {image?.caption || "Professional portrait"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right section on desktop / Overlapping frosted employer card on mobile */}
        <div className="relative z-10 mx-auto -mt-24 w-full max-w-md rounded-2xl border border-border/80 bg-surface-elevated/88 px-5 py-6 shadow-lg backdrop-blur-md @sm:-mt-32 @sm:px-6 @sm:py-8 @2xl:mt-0 @2xl:max-w-none @2xl:rounded-none @2xl:border-0 @2xl:bg-transparent @2xl:px-0 @2xl:py-16 @2xl:pl-6 @2xl:shadow-none @2xl:backdrop-blur-none">
          <CenteredHero
            {...heroProps}
            embedded
            align="responsive"
            variant="editorial"
          />
        </div>
      </div>
    </section>
  );
}
