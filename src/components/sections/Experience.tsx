import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, ChevronDown, MapPin } from "lucide-react";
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
      className="py-20 sm:py-28 border-t border-[var(--border)] bg-[var(--bg-secondary)]/35"
    >
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Experience"
            title="Professional Experience"
            description="Enterprise backend, messaging, database, and full-stack software development."
          />
        </Reveal>

        {/* Swiss Editorial Ledger Layout */}
        <div className="space-y-5">
          {experiences.map((exp) => {
            const isOpen = expandedId === exp.id;
            return (
              <Reveal key={exp.id}>
                <article className="surface-card rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left metadata rail */}
                    <div className="lg:col-span-3 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--bg-secondary)]/55 flex flex-col justify-between gap-4">
                      <div>
                        <p className="font-mono text-xs font-medium text-[var(--text-primary)]">
                          {exp.duration}
                        </p>
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {exp.location}
                        </p>
                      </div>
                      <span className="inline-flex self-start items-center rounded-md border border-[var(--border-strong)] bg-[var(--card)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                        {exp.totalExperience}
                      </span>
                    </div>

                    {/* Right main content */}
                    <div className="lg:col-span-9 p-6 sm:p-7">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--accent-primary)]">
                            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{exp.company}</span>
                          </div>
                          <h3 className="mt-1.5 font-heading text-xl sm:text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
                            {exp.role}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) => (prev === exp.id ? "" : exp.id))
                          }
                          aria-expanded={isOpen}
                          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer whitespace-nowrap"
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

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] max-w-[68ch]">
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
                              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3.5">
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

                      <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
