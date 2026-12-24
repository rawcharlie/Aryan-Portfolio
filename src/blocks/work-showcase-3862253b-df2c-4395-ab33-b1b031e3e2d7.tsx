"use client"
import { ScrollCurtain } from "@/components/motion/scroll-curtain"
import {
  ProjectsShowcase,
  type ProjectGroup,
} from "@/sections/portfolio/projects-showcase"

const PROJECT_GROUPS: ProjectGroup[] = [
  {
    title: "Personal Projects",
    category: "Builds & Utilities",
    summary:
      "Self-initiated backend utilities, developer tools, and web builds.",
    image: "",
    items: [
      {
        title: "Automated Upstox Portfolio Tracker",
        category: "Backend - Financial Automation",
        description:
          "Java-based portfolio tracking utility with Spring, Upstox API and Excel integration.",
        image: "/images/projects/upstox-tracker.jpg",
        alt: "Automated Upstox Portfolio Tracker cover illustration",
        href: "https://github.com/rawcharlie",
        linkLabel: "View Project",
      },
      {
        title: "WebCraft-UI",
        category: "Freelancing Utility Tool",
        description:
          "A modular UI utility and component workflow built to speed up client and freelance web delivery.",
        image: "/images/projects/webcraft-ui.jpg",
        alt: "WebCraft-UI modular component system cover illustration",
        href: "https://github.com/rawcharlie",
        linkLabel: "View Project",
      },
      {
        title: "Investment Risk Analyzer",
        category: "Console Based Investment Calculator",
        description:
          "Investment analysis tool to evaluate potential risks, compare investment returns and make informed decisions.",
        image: "/images/projects/risk-analyzer.jpg",
        alt: "Investment Risk Analyzer risk-return curve cover illustration",
        href: "https://github.com/rawcharlie",
        linkLabel: "View Project",
      },
    ],
  },
  {
    title: "Live Projects",
    category: "In Production",
    summary:
      "Deployed applications and live freelance deliveries serving real users.",
    image: "",
    items: [
      {
        title: "Live Project 01",
        category: "Production Web App",
        description:
          "Deployed application — share your project title, tech stack, and live URL to feature it here.",
        href: "#contact",
        linkLabel: "Live Link",
      },
      {
        title: "Live Project 02",
        category: "Freelance Delivery",
        description:
          "Live client build — customize with your description and production URL.",
        href: "#contact",
        linkLabel: "Live Link",
      },
      {
        title: "Live Project 03",
        category: "Deployed Service",
        description:
          "Active web service — replace with your deployed link and key highlights.",
        href: "#contact",
        linkLabel: "Live Link",
      },
    ],
  },
]

export default function Block() {
  const totalItems = PROJECT_GROUPS.reduce(
    (sum, group) => sum + group.items.length,
    0
  )

  return (
    <ScrollCurtain
      id="projects"
      zIndex={30}
      overlapPrev
      trackHeightClass="h-[520svh]"
      itemCount={totalItems}
      activeEnd={0.74}
      compactOnExit
    >
      {({ activeIndex, selectIndex }) => (
        <ProjectsShowcase
          title={"Projects"}
          eyebrow={"Selected Work"}
          groups={PROJECT_GROUPS}
          activeIndex={activeIndex}
          onSelectIndex={selectIndex}
        />
      )}
    </ScrollCurtain>
  )
}
