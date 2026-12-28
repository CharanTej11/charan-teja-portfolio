import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-[var(--border)] bg-[var(--bg-secondary)]/35"
    >
      <div className="portfolio-container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-10 md:mb-12">
          <Reveal>
            <SectionHeading
              eyebrow="04 / Technical Skills"
              title="Core Stack & Fundamentals"
              description="Grouped by engineering domain and experience context rather than arbitrary percentage bars."
              className="mb-0"
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[var(--accent-success)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-success)]" aria-hidden="true" />
                Work (Professional)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--accent-primary)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                Build (Projects)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]" aria-hidden="true" />
                Base (Foundational)
              </span>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 0.03}
              className={
                category.id === "genai" || category.id === "messaging-arch"
                  ? "lg:col-span-2"
                  : ""
              }
            >
              <SkillCard category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
