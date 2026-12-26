import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
    >
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading eyebrow="07 · Education" title="Academic Background" />
        </Reveal>

        <div className="space-y-4">
          {education.map((edu) => (
            <Reveal key={edu.institution}>
              <article className="surface-card rounded-2xl p-6 sm:p-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                      {edu.institution}{" "}
                      <span className="text-[var(--text-muted)] font-normal text-base">
                        ({edu.shortName})
                      </span>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                      {edu.degree}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="sm:text-right shrink-0 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-3 self-start sm:self-center">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    CGPA
                  </p>
                  <p className="font-heading text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                    {edu.cgpa}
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
