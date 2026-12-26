import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { Github, Menu } from "lucide-react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ResumeDropdown } from "@/components/ui/ResumeDropdown";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = React.useState("home");
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!isHome) {
      if (pathname.startsWith("/projects")) {
        setActiveId("projects");
      } else {
        setActiveId("");
      }
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-5">
        <div
          className={cn(
            "relative mx-auto flex h-14 max-w-[1240px] items-center justify-between rounded-2xl border px-3 sm:px-4 transition-all duration-200 backdrop-blur-md",
            scrolled
              ? "border-[var(--border-strong)] bg-[var(--nav-bg)] shadow-lg shadow-black/5 dark:shadow-black/30"
              : "border-[var(--border)] bg-[var(--nav-bg)]"
          )}
        >
          {/* Scroll progress indicator */}
          <motion.div
            style={{ scaleX, transformOrigin: "0% 50%" }}
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-0 left-3 h-[1.5px] rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] opacity-80"
          />

          {/* Left: CT monogram + Charan.dev */}
          <Link
            to={isHome ? "/#home" : "/"}
            className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-none"
            aria-label={`${profile.displayName} home`}
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--card)] font-heading text-xs font-bold tracking-tight text-[var(--text-primary)] group-hover:border-[var(--accent-primary)] transition-colors">
              {profile.initials}
              <span
                className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[var(--accent-success)] ring-2 ring-[var(--bg)]"
                aria-hidden="true"
              />
            </span>
            <span className="font-heading text-sm font-semibold tracking-tight text-[var(--text-primary)] hidden sm:inline">
              {profile.brandMark}
            </span>
          </Link>

          {/* Center: Navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              const targetHref = isHome ? `#${item.id}` : item.href;
              return (
                <a
                  key={item.id}
                  href={targetHref}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap",
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border)]"
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: GitHub, Theme toggle, Resume dropdown */}
          <div className="flex items-center gap-2">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub profile"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <ThemeToggle />
            <div className="hidden sm:block">
              <ResumeDropdown variant="nav" align="right" />
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_ITEMS.map((item) => ({
          ...item,
          href: isHome ? `#${item.id}` : item.href,
        }))}
        activeId={activeId}
      />
    </>
  );
}
