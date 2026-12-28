import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { profile } from "@/data/profile";
import { ArchitectureDiagram } from "@/components/interactive/ArchitectureDiagram";
import { ResumeDropdown } from "@/components/ui/ResumeDropdown";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  const shouldRotate = !paused && !hovered && !prefersReduced;

  React.useEffect(() => {
    if (!shouldRotate) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.specializations.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [shouldRotate]);

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-10 pb-14 sm:pt-16 sm:pb-20"
    >
      {/* Visible architectural drafting grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-engineering-grid bg-grid-fade"
      />

      <div className="portfolio-container">
        {/* Masthead top metadata bar */}
        <div className="mb-8 pb-3 border-b-[1.5px] border-[var(--border-strong)] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
          <div className="inline-flex items-center gap-2 text-[var(--text-primary)] font-medium">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[var(--accent-success)]"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              {profile.locationShort}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              {profile.experienceDuration}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN — Editorial Brutalist Masthead */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3">
                Portfolio / {profile.title}
              </p>

              <h1 className="font-heading text-hero-name text-[var(--text-primary)]">
                Charan{" "}
                <span className="italic font-bold text-[var(--accent-primary)]">
                  Teja.
                </span>
              </h1>

              {/* Rotating specialization line with Pause/Play control (ui-ux-pro-max UX rule) */}
              <div
                className="mt-5 inline-flex items-center gap-2 border-[1.5px] border-[var(--border-strong)] bg-[var(--card)] px-3 py-1.5"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocus={() => setHovered(true)}
                onBlur={() => setHovered(false)}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Focus
                </span>
                <span className="h-3.5 w-px bg-[var(--border-muted)]" aria-hidden="true" />
                <div className="min-w-[205px] h-5 overflow-hidden flex items-center" aria-live="polite">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={profile.specializations[roleIndex]}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="font-mono text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap"
                    >
                      {profile.specializations[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  aria-label={
                    paused
                      ? "Resume rotating specialization"
                      : "Pause rotating specialization"
                  }
                  aria-pressed={paused}
                  className="ml-1 inline-flex h-6 w-6 items-center justify-center border border-[var(--border-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer transition-colors"
                >
                  {paused ? (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Editorial serif intro */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[54ch] text-base sm:text-[17.5px] leading-relaxed text-[var(--text-secondary)]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* Sharp Brutalist CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="btn-swiss-primary inline-flex h-12 items-center justify-center gap-2 px-6 text-xs font-semibold uppercase tracking-wider"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <ResumeDropdown
                label="Download Resume"
                variant="hero"
                align="left"
              />
            </motion.div>

            {/* Social square icon strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pt-2 flex items-center gap-2.5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] mr-2">
                Connect
              </span>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.social.email}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Hard-shadowed Architecture Specimen */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
            style={{ boxShadow: "var(--hard-shadow-accent)" }}
          >
            <ArchitectureDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
