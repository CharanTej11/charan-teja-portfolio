import * as React from "react";
import { publishedProjects } from "@/data/projects";
import type { ProjectCategory } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Backend",
  "Full Stack",
  "Generative AI",
];

export function Projects() {
  const [selected, setSelected] = React.useState<ProjectCategory>("All");

  const filtered = React.useMemo(() => {
    if (selected === "All") return publishedProjects;
    return publishedProjects.filter((p) => p.categories.includes(selected));
  }, [selected]);

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-[var(--border)]">
      <div className="portfolio-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10 md:mb-12">
          <Reveal>
            <SectionHeading
              eyebrow="03 / Featured Projects"
              title="Selected Engineering Work"
              description="Deep-dive case studies covering event-driven backend reliability and Retrieval-Augmented Generation."
              className="mb-0"
            />
          </Reveal>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-0 border-[1.5px] border-[var(--border-strong)] bg-[var(--card)] self-start"
          >
            {CATEGORIES.map((category) => {
              const isActive = selected === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelected(category)}
                  className={cn(
                    "relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer whitespace-nowrap border-r last:border-r-0 border-[var(--border-muted)]",
                    isActive
                      ? "bg-[var(--text-primary)] text-[var(--bg)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center text-sm text-[var(--text-secondary)]">
            No published projects match this filter yet.
          </div>
        ) : null}
      </div>
    </section>
  );
}
