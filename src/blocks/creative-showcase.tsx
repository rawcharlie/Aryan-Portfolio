"use client"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import { CreativeShowcase } from "@/sections/showcase/creative-showcase"
import type { AccordionGalleryItem } from "@/components/ui/accordion-gallery"
import type { CircularGalleryItem } from "@/components/ui/circular-gallery"

const EDITED_CLIPS: AccordionGalleryItem[] = [
  {
    title: "Edit 01",
    video: "/1rPUSXRgJUiVLgbMQlz2DvzIEvCJILIDU.mp4",
    href: "https://drive.google.com/file/d/1rPUSXRgJUiVLgbMQlz2DvzIEvCJILIDU/view?usp=drive_link",
  },
  {
    title: "Edit 02",
    video: "/1_R8aEBjOXZBtk1gr8BB8XYugRmzUcKW4.mp4",
    href: "https://drive.google.com/file/d/1_R8aEBjOXZBtk1gr8BB8XYugRmzUcKW4/view?usp=drive_link",
  },
  {
    title: "Edit 03",
    video: "/1xqEQgIjy1NcRcfS1QmS7XdHH4cCi2xkJ.mp4",
    href: "https://drive.google.com/file/d/1xqEQgIjy1NcRcfS1QmS7XdHH4cCi2xkJ/view?usp=drive_link",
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

