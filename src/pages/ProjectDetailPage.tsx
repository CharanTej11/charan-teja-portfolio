import * as React from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Github,
  Lightbulb,
  Rocket,
  Scale,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getProjectBySlug, publishedProjects } from "@/data/projects";
import { WorkflowSimulator } from "@/components/interactive/WorkflowSimulator";
import { RagSimulator } from "@/components/interactive/RagSimulator";
import NotFoundPage from "@/pages/NotFoundPage";

function FlowStrip({
  label,
  items,
  accent = "sky",
}: {
  label?: string;
  items: { label: string; detail: string }[];
  accent?: "sky" | "indigo";
}) {
  return (
    <div className="space-y-3">
      {label ? (
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          {label}
        </p>
      ) : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {items.map((node, idx) => (
          <div
            key={`${node.label}-${idx}`}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-3.5 relative"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span
                className={
                  accent === "indigo"
                    ? "font-mono text-[10px] font-semibold text-[var(--accent-secondary)]"
                    : "font-mono text-[10px] font-semibold text-[var(--accent-primary)]"
                }
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              {idx < items.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-[var(--text-muted)]"
                >
                  →
                </span>
              ) : null}
            </div>
            <p className="font-heading text-sm font-semibold text-[var(--text-primary)]">
              {node.label}
            </p>
            <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  React.useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study | Charan Teja`;
    } else {
      document.title = "Project Not Found | Charan Teja";
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIndex = publishedProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    publishedProjects[(currentIndex + 1) % publishedProjects.length];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 py-12 sm:py-16">
        <article className="portfolio-container space-y-12">
          <header className="space-y-6 pb-8 border-b border-[var(--border)]">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Featured Projects
            </Link>

            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--accent-primary)]">
                  {project.primaryBadge}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {project.categories.join(" · ")}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  · {project.statusLabel}
                </span>
              </div>

              <h1 className="font-heading text-hero-name font-bold text-[var(--text-primary)]">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-strong)] bg-[var(--card)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white dark:text-[#080B12] hover:brightness-110"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View Repository
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs text-[var(--text-muted)]">
                    Public repository link pending verification
                  </span>
                )}
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Deployment
                  </a>
                ) : null}
              </div>
            </div>
          </header>

          <section className="space-y-3 max-w-3xl">
            <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)]">
              1. Project Overview
            </h2>
            <p className="text-sm sm:text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              {project.overview}
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="surface-card rounded-2xl p-6 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-amber-500">
                2. Problem Statement
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </div>
            <div className="surface-card rounded-2xl p-6 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-success)]">
                3. Solution
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.solution}
              </p>
            </div>
          </section>

          <section className="space-y-5">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)]">
                4. System Architecture
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.architectureSummary}
              </p>
            </div>

            <div className="surface-card rounded-2xl p-5 sm:p-6 space-y-6">
              <FlowStrip
                label={
                  project.secondaryArchitectureFlow
                    ? "Document Indexing Pipeline"
                    : "End-to-End Event Flow"
                }
                items={project.architectureFlow}
                accent="sky"
              />
              {project.secondaryArchitectureFlow ? (
                <FlowStrip
                  label={project.secondaryArchitectureLabel}
                  items={project.secondaryArchitectureFlow}
                  accent="indigo"
                />
              ) : null}
            </div>
          </section>

          {project.interactiveDemo ? (
            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)]">
                Interactive Demonstration
              </h2>
              {project.interactiveDemo === "workflow" ? (
                <WorkflowSimulator />
              ) : (
                <RagSimulator />
              )}
            </section>
          ) : null}

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)]">
              5. Core Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.coreFeatures.map((feature) => (
                <div
                  key={feature}
                  className="surface-card rounded-xl p-4 flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-success)]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)]">
              6. Request / Event Lifecycle
            </h2>
            <div className="space-y-3">
              {project.lifecycle.map((item) => (
                <div
                  key={item.step}
                  className="surface-card rounded-xl p-4 sm:p-5 flex items-start gap-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 font-mono text-xs font-bold text-[var(--accent-primary)]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                      {item.stage}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle
                className="h-5 w-5 text-amber-500"
                aria-hidden="true"
              />
              <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)]">
                7. Engineering Challenges
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.challenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="surface-card rounded-2xl p-5 space-y-2.5"
                >
                  <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                    {challenge.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {challenge.description}
                  </p>
                  <p className="pt-2 border-t border-[var(--border)] text-xs leading-relaxed text-[var(--text-primary)]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-success)] block mb-1">
                      Approach
                    </span>
                    {challenge.resolution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Lightbulb
                className="h-5 w-5 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)]">
                8. Design Decisions &amp; Trade-offs
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="surface-card rounded-2xl p-5 space-y-2.5"
                >
                  <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                    {decision.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {decision.rationale}
                  </p>
                  <p className="rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)] mr-1.5">
                      Trade-off:
                    </span>
                    {decision.tradeoff}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 space-y-3">
              <div className="flex items-center gap-2">
                <Scale
                  className="h-4 w-4 text-[var(--accent-secondary)]"
                  aria-hidden="true"
                />
                <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
                  9. Alternative Approaches Considered
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.alternatives.map((alt) => (
                  <div
                    key={alt.option}
                    className="surface-card rounded-xl p-4 space-y-1.5"
                  >
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {alt.option}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {alt.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-[var(--accent-primary)]">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  10. Testing Strategy
                </h2>
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.testingStrategy.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-500">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  11. Current Limitations
                </h2>
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.limitations.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-[var(--accent-success)]">
                <Rocket className="h-4 w-4" aria-hidden="true" />
                <h2 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  12. Future Improvements
                </h2>
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.futureImprovements.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-success)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {nextProject && nextProject.slug !== project.slug ? (
            <section className="pt-8 border-t border-[var(--border)]">
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group surface-card surface-card-hover rounded-2xl p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Next Case Study
                  </p>
                  <p className="mt-1 font-heading text-xl font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {nextProject.title}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {nextProject.categories.join(" · ")}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)] group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </section>
          ) : null}
        </article>
      </main>
      <Footer />
    </div>
  );
}
