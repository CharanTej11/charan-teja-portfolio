import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";
import { ArchitectureDiagram } from "@/components/interactive/ArchitectureDiagram";
import { ResumeDropdown } from "@/components/ui/ResumeDropdown";

export function Hero() {
  const [roleIndex, setRoleIndex] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.specializations.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle Swiss dot-matrix field + single restrained ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-engineering-grid bg-grid-fade"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-140px] right-[10%] -z-10 h-[380px] w-[540px] rounded-full blur-3xl"
        style={{ background: "var(--glow-primary)" }}
      />

      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN — Swiss Editorial Hierarchy */}
          <div className="lg:col-span-6 space-y-7">
            {/* Calm status chip (no distracting continuous ping animation) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--card)] px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.1em] text-[var(--text-secondary)]"
            >
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-success)] ring-2 ring-[var(--accent-success)]/25"
                aria-hidden="true"
              />
              <span>{profile.availability}</span>
            </motion.div>

            {/* Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">
                {profile.title} · {profile.locationShort}
              </p>
              <h1 className="font-heading text-hero-name font-bold text-[var(--text-primary)]">
                {profile.displayName}
                <span className="text-[var(--accent-primary)]">.</span>
              </h1>

              {/* Rotating specialization line (fixed height prevents CLS) */}
              <div
                className="mt-4 h-7 relative overflow-hidden flex items-center"
                aria-live="polite"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-sm text-[var(--text-muted)] mr-2"
                >
                  &gt;_
                </span>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={profile.specializations[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="font-mono text-sm font-medium text-[var(--accent-primary)]"
                  >
                    {profile.specializations[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[54ch] text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* CTAs — Monochrome inverted Swiss primary + crisp secondary */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="btn-swiss-primary inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold"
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

            {/* Compact Swiss metadata strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[var(--border)] max-w-xl"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  {profile.locationShort}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  {profile.experienceDuration}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.social.email}
                  aria-label="Send email"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Framed Architecture Workbench */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-px rounded-[18px] bg-gradient-to-b from-[var(--border-strong)] via-[var(--border)] to-transparent opacity-60 pointer-events-none"
            />
            <div className="relative">
              <ArchitectureDiagram />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
