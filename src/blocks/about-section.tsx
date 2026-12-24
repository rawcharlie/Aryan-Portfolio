"use client"
import { siteConfig } from "@/config/site"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import { AboutSection } from "@/sections/about/about-section"

export default function Block() {
  return (
    <ScrollCurtain
      id="about"
      zIndex={20}
      overlapPrev
      trackHeightClass="h-[240svh]"
      exitStart={0.28}
      compactOnExit
    >
      <AboutSection
        greetingPrefix={"Hey, I am"}
        greetingName={"Aryan"}
        roleTitle={"With every line of code, I build things that matter."}
        intro={
          "For me, programming isn't just writing syntax — it's a way to build, learn, and make digital experiences better. My focus is on engineering scalable Spring Boot backends, modern React & Next.js apps, and practical tools across tech and investing. I love finding creative solutions that make things simpler and more meaningful for people."
        }
        quote={
          "Always learning — whether architecting reliable systems, tracking market opportunities, or shaping a story through editing."
        }
        avatar={{
          src: "/images/developer-avatar.jpg",
          alt: "Aryan Arihant developer avatar",
        }}
        email={siteConfig.email}
      />
    </ScrollCurtain>
  )
}
