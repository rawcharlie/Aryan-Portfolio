import { siteConfig } from "@/config/site"
import { BookingProvider } from "@/components/booking/booking-provider"
import Block0 from "@/blocks/pill-navbar-73fe42b7-cdd4-44ec-ba21-9db39f48e32b"
import Block1 from "@/blocks/centered-hero-62b0b28d-ca55-469c-9186-877342c0dec6"
import BlockAbout from "@/blocks/about-section"
import Block2 from "@/blocks/work-showcase-3862253b-df2c-4395-ab33-b1b031e3e2d7"
import Block3 from "@/blocks/project-deck-c2ad982d-1424-40a9-b681-d37bdfe2c8f7"
import BlockExperience from "@/blocks/experience-section"
import BlockShowcase from "@/blocks/creative-showcase"
import BlockContact from "@/blocks/contact-section"

export default function Page() {
  return (
    <BookingProvider>
      <main className="relative overflow-x-clip">
        {siteConfig.logo && (
          <img
            src={siteConfig.logo}
            alt={siteConfig.name}
            style={{ maxWidth: 160, maxHeight: 68, margin: "16px auto" }}
          />
        )}
        <div
          data-layer={"73fe42b7-cdd4-44ec-ba21-9db39f48e32b"}
          className="sticky top-0 z-[80]"
        >
          <Block0 />
        </div>
        <div data-layer={"62b0b28d-ca55-469c-9186-877342c0dec6"}>
          <Block1 />
        </div>
        <div data-layer={"about-section"}>
          <BlockAbout />
        </div>
        <div data-layer={"3862253b-df2c-4395-ab33-b1b031e3e2d7"} id={"work"}>
          <Block2 />
        </div>
        <div data-layer={"c2ad982d-1424-40a9-b681-d37bdfe2c8f7"}>
          <Block3 />
        </div>
        <div data-layer={"experience-section"}>
          <BlockExperience />
        </div>
        <div data-layer={"creative-showcase"}>
          <BlockShowcase />
        </div>
        <div data-layer={"contact-section"}>
          <BlockContact />
        </div>
        {siteConfig.links.length > 0 && (
          <nav
            className="relative z-[70] border-t border-border bg-surface-elevated"
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 20,
              padding: 20,
            }}
          >
            {(siteConfig.links as string[][]).map(([label, url]) => (
              <a key={label} href={url}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </main>
    </BookingProvider>
  )
}
