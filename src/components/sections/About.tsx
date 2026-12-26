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

const ACCENT_MAP: Record<AboutPillar["accent"], string> = {
  sky: "text-[var(--accent-primary)] bg-[var(--accent-primary)]/10 border-[var(--accent-primary)]/25",
  indigo:
    "text-[var(--accent-secondary)] bg-[var(--accent-secondary)]/10 border-[var(--accent-secondary)]/25",
  emerald:
    "text-[var(--accent-success)] bg-[var(--accent-success)]/10 border-[var(--accent-success)]/25",
};

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading
            eyebrow="01 · About Me"
            title={profile.aboutSubheading}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative + monogram identity card */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[var(--border)]">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] font-heading text-xl font-bold text-[var(--text-primary)]">
                  {profile.initials}
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[var(--accent-success)] ring-2 ring-[var(--card)]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                    {profile.fullName}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-secondary)]">
                    {profile.title} · {profile.locationShort}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--accent-success)]">
                    {profile.employmentStatus}
                  </p>
                </div>
              </div>

              <div className="space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {profile.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Bento grid of 6 engineering pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.aboutPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.04}>
                <div className="surface-card surface-card-hover rounded-2xl p-5 h-full flex flex-col justify-between group">
                  <div
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-xl border mb-4",
                      ACCENT_MAP[pillar.accent]
                    )}
                  >
                    <PillarIcon icon={pillar.icon} className="h-5 w-5" />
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
