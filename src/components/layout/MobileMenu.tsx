import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, Github, X } from "lucide-react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  activeId: string;
}

export function MobileMenu({ open, onClose, links, activeId }: MobileMenuProps) {
  React.useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-[min(86vw,340px)] border-l border-[var(--border-strong)] bg-[var(--bg)] p-6 flex flex-col justify-between md:hidden shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
                <span className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  {profile.brandMark}
                </span>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <nav className="mt-6 space-y-1" aria-label="Mobile links">
                {links.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-6 pt-6 border-t border-[var(--border)]">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  Resumes
                </p>
                <div className="space-y-2.5">
                  {profile.resumes.map((resume) => (
                    <div
                      key={resume.id}
                      className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-3"
                    >
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {resume.label}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <a
                          href={resume.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-2 text-xs font-medium text-[var(--text-primary)]"
                        >
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          View
                        </a>
                        <a
                          href={resume.href}
                          download={resume.filename}
                          onClick={onClose}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-[var(--accent-primary)] px-2.5 py-2 text-xs font-medium text-white dark:text-[#080B12]"
                        >
                          <Download className="h-3 w-3" aria-hidden="true" />
                          PDF
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--border)] flex items-center justify-between">
              <span className="text-xs text-[var(--text-muted)]">
                {profile.locationShort}
              </span>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
