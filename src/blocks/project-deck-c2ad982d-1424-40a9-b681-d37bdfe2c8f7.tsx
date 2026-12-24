"use client"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import {
  SkillsShowcase,
  type SkillGroup,
} from "@/sections/portfolio/skills-showcase"

const SKILLS: SkillGroup[] = [
  {
    title: "Development",
    category: "Top Skills",
    summary:
      "Building full-stack web apps, backend services, and developer automation tools.",
    highlights: [
      "Java & Spring Boot",
      "Next.js & React",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs & Automation",
      "UI Systems",
    ],
    image: "/images/skills/development.jpg",
  },
  {
    title: "Investing",
    category: "Top Skills",
    summary:
      "Tracking markets systematically with data-backed research and portfolio utilities.",
    highlights: [
      "Equity Research",
      "Portfolio Tracking",
      "Fundamental Analysis",
      "Risk Management",
      "Broker API Integrations",
      "Long-Term Allocation",
    ],
    image: "/images/skills/investing.jpg",
  },
  {
    title: "Editing",
    category: "Top Skills",
    summary:
      "Crafting crisp visual stories with clean pacing, grading, and sound design.",
    highlights: [
      "Video Storytelling",
      "Pacing & Cuts",
      "Color Grading",
      "Audio Mixing",
      "Motion & Titles",
      "Short-Form Formats",
    ],
    image: "/images/skills/editing.jpg",
  },
]

export default function Block() {
  return (
    <ScrollCurtain
      id="skills"
      zIndex={40}
      overlapPrev
      trackHeightClass="h-[360svh]"
      itemCount={SKILLS.length}
      activeEnd={0.62}
      compactOnExit
    >
      {({ activeIndex, selectIndex }) => (
        <SkillsShowcase
          title={"Skills"}
          eyebrow={"Core Focus"}
          skills={SKILLS}
          activeIndex={activeIndex}
          onSelectIndex={selectIndex}
        />
      )}
    </ScrollCurtain>
  )
}
