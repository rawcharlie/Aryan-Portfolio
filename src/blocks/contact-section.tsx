"use client"
import { siteConfig } from "@/config/site"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import { ContactSection } from "@/sections/contact/contact-section"

export default function Block() {
  return (
    <ScrollCurtain
      id="contact"
      zIndex={70}
      overlapPrev
      trackHeightClass="h-[100svh]"
      compactOnExit={false}
    >
      <ContactSection
        address={siteConfig.address}
        email={siteConfig.email}
        phone={siteConfig.phone}
      />
    </ScrollCurtain>
  )
}
