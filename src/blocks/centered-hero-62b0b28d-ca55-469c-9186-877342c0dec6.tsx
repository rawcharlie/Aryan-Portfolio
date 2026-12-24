"use client"
import { siteConfig } from "@/config/site"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import { SplitHero } from "@/sections/hero/split-hero"

export default function Block() {
  return (
    <ScrollCurtain
      id="home"
      zIndex={10}
      trackHeightClass="h-[200svh]"
      compactOnExit
    >
      <SplitHero
        image={{
          src: "/images/hero-portrait.png",
          alt: `${siteConfig.name} portrait`,
          cutout: true,
        }}
        greeting={"Hi There, I'm"}
        title={siteConfig.name}
        typingRoles={[
          "Backend Developer",
          "Spring Boot Engineer",
          "Builder & Investor",
        ]}
        description={"Discover my work, skills, and get in touch."}
        socials={[
          {
            label: "GitHub",
            href: "https://github.com/rawcharlie",
            platform: "github",
          },
          {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/aryan-arihant/",
            platform: "linkedin",
          },
          {
            label: "Instagram",
            href: "https://www.instagram.com/aapka_aru/",
            platform: "instagram",
          },
          {
            label: "X",
            href: "https://x.com/aryan_arihant",
            platform: "twitter",
          },
          {
            label: "Email",
            href: "https://mail.google.com/mail/?view=cm&fs=1&to=aryanarihat%40gmail.com",
            platform: "mail",
          },
        ]}
        primaryCta={{
          label: "Pick a Time That Works for You",
          href: "#book",
        }}
      />
    </ScrollCurtain>
  )
}
