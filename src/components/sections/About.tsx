import {
  Code2,
  Compass,
  Layers,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutPillar } from "@/types";
import { cn } from "@/lib/utils";

function PillarIcon({
  icon,
  className,
}: {
  icon: AboutPillar["icon"];
  className?: string;
}) {
  switch (icon) {
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
  }
}

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading
            eyebrow="01 / About Me"
            title={profile.aboutSubheading}
          />
        </Reveal>

        {/* True Asymmetric Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* Identity & Narrative Feature Tile */}
          <Reveal className="md:col-span-2 lg:col-span-5 lg:row-span-2">
            <div className="surface-card rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[var(--border)]">
                  <div className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-[var(--text-primary)] font-heading text-lg font-bold text-[var(--bg)]">
                    {profile.initials}
                    <span
                      className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[var(--accent-success)] ring-2 ring-[var(--card)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                      {profile.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {profile.title} · {profile.locationShort}
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {profile.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent-success)]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-success)]"
                    aria-hidden="true"
                  />
                  {profile.employmentStatus}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Asymmetric Right Bento Pillars (varying spans: 4 / 3 / 3 / 4 / 4 / 3) */}
          {profile.aboutPillars.map((pillar, idx) => {
            const isWide = idx === 0 || idx === 3 || idx === 5;
            const spanClass =
              idx === 0
                ? "lg:col-span-4"
                : idx === 1
                  ? "lg:col-span-3"
                  : idx === 2
                    ? "lg:col-span-3"
                    : idx === 3
                      ? "lg:col-span-4"
                      : idx === 4
                        ? "lg:col-span-3"
                        : "lg:col-span-4";

            return (
              <Reveal key={pillar.title} delay={idx * 0.04} className={spanClass}>
                <div
                  className={cn(
                    "surface-card surface-card-hover rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between group",
                    isWide && "bg-[var(--bg-secondary)]/55"
                  )}
                >
                  <div className="flex items-start justify-between gap-3 mb-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--card)] text-[var(--accent-primary)] transition-colors group-hover:border-[var(--accent-primary)]/50">
                      <PillarIcon icon={pillar.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
