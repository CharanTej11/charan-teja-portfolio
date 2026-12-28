import * as React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

function ArchitecturePreview({ project }: { project: Project }) {
  if (project.slug === "github-automation") {
    const nodes = [
      { label: "Webhook", sub: "HMAC Check" },
      { label: "Dedupe", sub: "Idempotent" },
      { label: "Rule Engine", sub: "ECA Match" },
      { label: "PG Queue", sub: "Retry + Lease" },
      { label: "Worker", sub: "GitHub API" },
    ];
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
            Event-Driven Pipeline
          </span>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            async · durable
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {nodes.map((node, idx) => (
            <React.Fragment key={node.label}>
              <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-2.5 py-2 min-w-[78px] flex-1 text-center">
                <p className="font-heading text-[11px] font-semibold text-[var(--text-primary)] whitespace-nowrap">
                  {node.label}
                </p>
                <p className="font-mono text-[9px] text-[var(--text-muted)] whitespace-nowrap">
                  {node.sub}
                </p>
              </div>
              {idx < nodes.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="text-[var(--accent-primary)] text-xs font-mono hidden sm:inline"
                >
                  →
                </span>
              ) : null}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  // RAG preview
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
          Dual-Stage RAG Architecture
        </span>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">
          ingest + retrieve
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {["Document", "Chunks", "Embeddings", "Vector Store"].map((item, idx, arr) => (
          <React.Fragment key={item}>
            <span className="flex-1 min-w-[72px] rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1.5 text-center font-mono text-[10px] text-[var(--text-primary)]">
              {item}
            </span>
            {idx < arr.length - 1 ? (
              <span aria-hidden="true" className="text-[var(--text-muted)] font-mono text-[10px] hidden sm:inline">
                →
              </span>
            ) : null}
          </React.Fragment>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {["Question", "Similarity Search", "Context", "LLM Answer"].map((item, idx, arr) => (
          <React.Fragment key={item}>
            <span className="flex-1 min-w-[72px] rounded-md border border-[var(--accent-secondary)]/30 bg-[var(--accent-secondary)]/8 px-2 py-1.5 text-center font-mono text-[10px] text-[var(--text-primary)]">
              {item}
            </span>
            {idx < arr.length - 1 ? (
              <span aria-hidden="true" className="text-[var(--accent-secondary)] font-mono text-[10px] hidden sm:inline">
                →
              </span>
            ) : null}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group relative surface-card surface-card-hover rounded-2xl p-6 sm:p-7 flex flex-col h-full hover:-translate-y-0.5 transition-all duration-200 overflow-hidden",
        className
      )}
    >
      {/* Precision top hairline accent on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
      />
      {/* Top badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--accent-primary)]">
            {project.primaryBadge}
          </span>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            {project.categories.join(" · ")}
          </span>
        </div>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">
          {project.statusLabel}
        </span>
      </div>

      {/* Title & description */}
      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
        <Link
          to={`/projects/${project.slug}`}
          className="hover:text-[var(--accent-primary)] transition-colors"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
        {project.description}
      </p>

      {/* Architecture preview */}
      <div className="mt-5">
        <ArchitecturePreview project={project} />
      </div>

      {/* Highlights */}
      <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
        {project.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Tech stack */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer actions */}
      <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3 mt-auto">
        <Link
          to={`/projects/${project.slug}`}
          className="btn-swiss-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        ) : null}

        {project.liveDemoUrl ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
