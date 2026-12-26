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
      className="relative overflow-x-clip pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Subtle ambient background grid & glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-engineering-grid bg-grid-fade"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-120px] left-[15%] -z-10 h-[360px] w-[520px] rounded-full blur-3xl"
        style={{ background: "var(--glow-primary)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[60px] right-[5%] -z-10 h-[320px] w-[420px] rounded-full blur-3xl"
        style={{ background: "var(--glow-secondary)" }}
      />

      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 space-y-6">
            {/* Availability pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-success)]/30 bg-[var(--accent-success)]/10 px-3 py-1 text-xs font-medium text-[var(--accent-success)]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-success)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-success)]" />
              </span>
              <span>{profile.availability}</span>
            </motion.div>

            {/* Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                Hi, I&apos;m
              </p>
              <h1 className="mt-1 font-heading text-hero-name font-bold text-[var(--text-primary)]">
                {profile.displayName}
                <span className="text-[var(--accent-primary)]">.</span>
              </h1>
              <p className="mt-2 font-heading text-hero-role font-semibold text-[var(--text-primary)]/90">
                {profile.title}
              </p>

              {/* Rotating specialization line (fixed min-height prevents CLS) */}
              <div className="mt-2 h-7 relative overflow-hidden" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={profile.specializations[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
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
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-sm sm:text-[15.5px] leading-relaxed text-[var(--text-secondary)]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 text-sm font-semibold text-white dark:text-[#080B12] hover:brightness-110 transition-all active:scale-[0.98]"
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

            {/* Meta + social links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[var(--border)] max-w-xl"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  {profile.locationShort}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                  {profile.experienceDuration} Experience
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.social.email}
                  aria-label="Send email"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive Architecture Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <ArchitectureDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
