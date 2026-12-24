"use client"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import {
  ExperienceSection,
  type ExperienceItem,
} from "@/sections/experience/experience-section"

const EXPERIENCES: ExperienceItem[] = [
  {
    kind: "work",
    badge: "Work Experience",
    role: "Backend Developer",
    organization: "SEnSRS IIT-Ropar",
    period: "Feb 2026 – Jul 2026",
    type: "Internship",
    highlights: [
      "Developed the backend of an e-commerce platform using Java, implementing product management, cart, checkout, and REST API workflows.",
      "Built REST endpoints for CRUD operations, authentication, and server-side or client-side rendering.",
      "Followed software development CI/CD architecture for structured application delivery.",
    ],
    tags: ["Java", "REST APIs", "Authentication", "CI/CD"],
  },
  {
    kind: "research",
    badge: "Research & Publication",
    role: "Research Article",
    organization: "MAT Journals",
    period: "Apr 2024",
    type: "Published",
    highlights: [
      "Authored and published a research article focused on blockchain compliance, decentralized security frameworks, and regulatory challenges in crypto wallet systems.",
      "Conducted structured literature analysis on decentralized security frameworks and regulatory crypto challenges.",
    ],
    tags: ["Blockchain Compliance", "Security Frameworks", "Crypto Wallets"],
  },
]

export default function Block() {
  return (
    <ScrollCurtain
      id="experience"
      zIndex={50}
      overlapPrev
      trackHeightClass="h-[340svh]"
      itemCount={EXPERIENCES.length}
      activeEnd={0.62}
      compactOnExit
    >
      {({ activeIndex, selectIndex }) => (
        <ExperienceSection
          title={"Experience"}
          subtitle={
            "Practical backend engineering and published research in decentralized security."
          }
          items={EXPERIENCES}
          activeIndex={activeIndex}
          onSelectIndex={selectIndex}
        />
      )}
    </ScrollCurtain>
  )
}
