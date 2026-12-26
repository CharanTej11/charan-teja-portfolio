import type { SkillCategory } from "@/types";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/utils";

const LEVEL_STYLES = {
  Professional:
    "border-[var(--accent-success)]/30 bg-[var(--accent-success)]/10 text-[var(--accent-success)]",
  Project:
    "border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]",
  Foundational:
    "border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)]",
};

interface SkillCardProps {
  category: SkillCategory;
  className?: string;
}

export function SkillCard({ category, className }: SkillCardProps) {
  return (
    <div
      className={cn(
        "surface-card surface-card-hover rounded-2xl p-5 flex flex-col h-full",
        className
      )}
    >
      <div className="mb-4">
        <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
          {category.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          {category.description}
        </p>
      </div>

      <ul className="flex flex-wrap gap-2 mt-auto" aria-label={`${category.title} skills`}>
        {category.skills.map((skill) => (
          <li key={`${category.id}-${skill.name}`}>
            <span
              className={cn(
                "group inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-all duration-150",
                skill.priority
                  ? "border-[var(--border-strong)] bg-[var(--bg-secondary)] font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60"
                  : "border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              )}
              title={`${skill.name} · ${skill.level} experience`}
            >
              <span
                className={cn(
                  "transition-transform duration-150 group-hover:scale-110",
                  skill.priority
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-muted)] group-hover:text-[var(--accent-primary)]"
                )}
              >
                <TechIcon iconKey={skill.iconKey} className="h-3.5 w-3.5" />
              </span>
              <span>{skill.name}</span>
              <span
                className={cn(
                  "hidden xl:inline-block rounded px-1 py-[1px] font-mono text-[9px] uppercase tracking-wide border",
                  LEVEL_STYLES[skill.level]
                )}
              >
                {skill.level === "Professional"
                  ? "Work"
                  : skill.level === "Project"
                    ? "Build"
                    : "Base"}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
