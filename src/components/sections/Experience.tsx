import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Calendar, ChevronDown, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const [expandedId, setExpandedId] = React.useState<string>(
    experiences[0]?.id ?? ""
  );

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-t border-[var(--border)] bg-[var(--bg-secondary)]/35"
    >
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading
            eyebrow="02 · Experience"
            title="Professional Experience"
            description="Real-world enterprise backend, messaging, database, and full-stack software development."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-9 space-y-6">
          {/* Vertical timeline track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[9px] sm:left-[13px] w-px bg-[var(--border-strong)]"
          />

          {experiences.map((exp) => {
            const isOpen = expandedId === exp.id;
            return (
              <Reveal key={exp.id}>
                <div className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 sm:-left-9 top-6 flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full border border-[var(--accent-primary)] bg-[var(--bg)]"
                  >
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[var(--accent-primary)]" />
                  </span>

                  <article className="surface-card rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent-primary)]">
                          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{exp.company}</span>
                        </div>
                        <h3 className="mt-1 font-heading text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                          {exp.role}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                            {exp.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                            {exp.location}
                          </span>
                          <span className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                            {exp.totalExperience}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) => (prev === exp.id ? "" : exp.id))
                        }
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>
                          {isOpen ? "Hide details" : "View contributions"}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {exp.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pt-5 mt-5 border-t border-[var(--border)]">
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
                              Key Contributions
                            </p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {exp.contributions.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>

                    <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
