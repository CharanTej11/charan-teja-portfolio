import { Award, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 border-t border-[var(--border)] bg-[var(--bg-secondary)]/35"
    >
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading
            eyebrow="08 · Achievements"
            title="Competitive Programming & Recognition"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievements.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="surface-card surface-card-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]">
                    {item.icon === "trophy" ? (
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Award className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[var(--accent-primary)] tabular-nums">
                      {item.highlight}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.highlightLabel}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
                    {item.organization}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
