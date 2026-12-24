"use client"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import { CreativeShowcase } from "@/sections/showcase/creative-showcase"
import type { AccordionGalleryItem } from "@/components/ui/accordion-gallery"
import type { CircularGalleryItem } from "@/components/ui/circular-gallery"

const EDITED_CLIPS: AccordionGalleryItem[] = [
  {
    title: "Cinematic Tech Breakdown",
    category: "Short-Form Edit",
    duration: "0:48",
    description:
      "Fast-paced storytelling edit combining crisp motion callouts, sound design, and color grading.",
    href: "#contact",
    linkLabel: "Request Reel",
  },
  {
    title: "Product Launch Teaser",
    category: "Motion & Pacing",
    duration: "1:12",
    description:
      "Rhythm-driven product showcase cut to beat transitions with clean typography overlays.",
    href: "#contact",
    linkLabel: "Request Reel",
  },
  {
    title: "Market Insights Recap",
    category: "Visual Storytelling",
    duration: "0:55",
    description:
      "Data and chart animations paired with clean narrative pacing for high retention.",
    href: "#contact",
    linkLabel: "Request Reel",
  },
  {
    title: "Event Highlight Cut",
    category: "Color & Audio",
    duration: "1:30",
    description:
      "Hackathon and campus club recap edited with multi-cam cuts and balanced ambient audio.",
    href: "#contact",
    linkLabel: "Request Reel",
  },
]

const SOCIAL_POSTS: CircularGalleryItem[] = [
  {
    title: "Khir Ganga Ridge",
    handle: "@clickey.charlie",
    platform: "instagram",
    caption: "Monochrome ridges & drifting clouds at Khir Ganga.",
    image: "/images/posts/post-1.png",
    href: "https://www.instagram.com/clickey.charlie/p/DAqbldOSWg6/",
  },
  {
    title: "Himalayas Mountain Street",
    handle: "@clickey.charlie",
    platform: "instagram",
    caption: "Go where you feel most alive.",
    image: "/images/posts/post-2.png",
    href: "https://www.instagram.com/clickey.charlie/p/DAs4mWJyfCJ/",
  },
  {
    title: "Cockpit & Wheels",
    handle: "@clickey.charlie",
    platform: "instagram",
    caption: "Night drive glow behind the wheel.",
    image: "/images/posts/post-3.png",
    href: "https://www.instagram.com/clickey.charlie/p/DRkefPLk7pU/",
  },
  {
    title: "Tree-Lined Walkway",
    handle: "@clickey.charlie",
    platform: "instagram",
    caption: "Sun-dappled trees along the quiet path. #trees #way",
    image: "/images/posts/post-4.png",
    href: "https://www.instagram.com/clickey.charlie/p/DgZ7ChDzf6X/",
  },
]

export default function Block() {
  const totalItems = EDITED_CLIPS.length + SOCIAL_POSTS.length

  return (
    <ScrollCurtain
      id="showcase"
      zIndex={60}
      overlapPrev
      trackHeightClass="h-[620svh]"
      itemCount={totalItems}
      activeEnd={0.78}
      compactOnExit
    >
      {({ activeIndex, selectIndex }) => (
        <CreativeShowcase
          title={"Creative Showcase"}
          eyebrow={"Clips & Socials"}
          clips={EDITED_CLIPS}
          posts={SOCIAL_POSTS}
          activeIndex={activeIndex}
          onSelectIndex={selectIndex}
        />
      )}
    </ScrollCurtain>
  )
}
