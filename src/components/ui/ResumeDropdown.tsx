import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface ResumeDropdownProps {
  label?: string;
  variant?: "nav" | "hero";
  align?: "left" | "right";
  className?: string;
}

export function ResumeDropdown({
  label = "Resume",
  variant = "nav",
  align = "right",
  className,
}: ResumeDropdownProps) {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={cn(
          "inline-flex items-center justify-center gap-1.5 font-medium transition-all duration-150 cursor-pointer whitespace-nowrap",
          variant === "nav"
            ? "h-9 px-3 text-xs rounded-lg bg-[var(--accent-primary)] text-white dark:text-[#080B12] hover:brightness-110"
            : "h-11 px-5 text-sm rounded-xl border border-[var(--border-strong)] bg-[var(--card)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
        )}
      >
        <FileText className={variant === "nav" ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />
        <span>{label}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-150",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={cn(
              "absolute top-full mt-2 z-50 w-72 rounded-xl border border-[var(--border-strong)] bg-[var(--card)] p-2 shadow-xl shadow-black/15 dark:shadow-black/50",
              align === "right" ? "right-0" : "left-0"
            )}
          >
            <p className="px-2.5 pt-1 pb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Resume PDF
            </p>
            <div className="space-y-1.5">
              {profile.resumes.map((resume) => (
                <div
                  key={resume.id}
                  role="none"
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">
                        {resume.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                        {resume.focusAreas.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <a
                      href={resume.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setOpen(false)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      View
                    </a>
                    <a
                      href={resume.href}
                      download={resume.filename}
                      role="menuitem"
                      onClick={() => setOpen(false)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-[var(--accent-primary)] px-2.5 py-1.5 text-[11px] font-medium text-white dark:text-[#080B12] hover:brightness-110 transition-all"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
