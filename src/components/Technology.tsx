import { CinematicReveal, StaggerGroup, StaggerItem } from "@/components/motion/CinematicPrimitives";

const TECH_DOMAINS = [
  {
    num: "01",
    group: "Frontend & Mobile Interfaces",
    items: ["Next.js", "React", "TypeScript", "Android (Kotlin/Java)", "iOS (Swift)", "Cross-Platform Mobile"],
  },
  {
    num: "02",
    group: "AI, Automation & Intelligence",
    items: ["AI Chatbots & Assistants", "PyTorch", "LLM Integration", "NLP Pipelines", "Workflow Automation"],
  },
  {
    num: "03",
    group: "Backend & Application Engineering",
    items: ["Python", "FastAPI", "Django", "Node.js", "Java", "REST & Webhook Architecture"],
  },
  {
    num: "04",
    group: "Data, Cloud & Delivery",
    items: ["PostgreSQL", "MongoDB", "SQL / NoSQL", "AWS", "Docker", "Managed Hosting & SSL"],
  },
];

/**
 * Calm structured technology discipline catalog (replaces perpetual scrolling marquees).
 */
export default function Technology() {
  return (
    <section
      id="technology"
      className="relative bg-[#061322] border-b border-[rgba(184,197,208,0.12)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16 py-24 md:py-30">
        <CinematicReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-[720px]">
            <span className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-[#C6A76A] uppercase mb-4">
              <span className="h-px w-6 bg-[#C6A76A]" aria-hidden="true" />
              <span>Technology Stack</span>
            </span>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.7rem)] font-display font-light leading-[0.98] tracking-[-0.03em] text-[#E8F0F4]">
              Built With Modern,{" "}
              <span className="italic text-[#B8C5D0]">Proven Engineering</span>
            </h2>
          </div>
          <p className="text-[15.5px] text-[#B8C5D0] max-w-[440px] leading-relaxed">
            Every engagement uses current, maintainable tooling tailored to speed, longevity, and practical supportability.
          </p>
        </CinematicReveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.07}>
          {TECH_DOMAINS.map((domain) => (
            <StaggerItem key={domain.group}>
              <div className="nq-luxury-card nq-lift rounded-2xl p-6 md:p-7 h-full">
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#C6A76A] block mb-2">
                  {domain.num}
                </span>
                <h3 className="text-[20px] font-display font-light text-[#E8F0F4] mb-5 pb-4 border-b border-[rgba(184,197,208,0.12)]">
                  {domain.group}
                </h3>
                <ul className="space-y-2.5 text-[14px] text-[#B8C5D0]">
                  {domain.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-[#22C7D6] shrink-0" />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
