import * as React from "react";
import { motion } from "framer-motion";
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
              eyebrow="03 · Featured Projects"
              title="Selected Engineering Work"
              description="Deep-dive case studies covering event-driven backend reliability and Retrieval-Augmented Generation."
              className="mb-0"
            />
          </Reveal>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-1 self-start"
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
                    "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-lg bg-[var(--card)] border border-[var(--border-strong)] shadow-sm"
                    />
                  ) : null}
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
