import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { highlights } from "@/data/profile";
import type { HighlightStat } from "@/types";

function AnimatedValue({ stat }: { stat: HighlightStat }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = React.useState(stat.value);

  React.useEffect(() => {
    if (!inView || !stat.numericTarget || prefersReduced) {
      setDisplay(stat.value);
      return;
    }

    const target = stat.numericTarget;
    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      const formatted =
        target >= 1000 ? current.toLocaleString("en-US") : String(current);
      setDisplay(
        `${stat.prefix ?? ""}${formatted}${stat.ordinal ?? ""}${stat.suffix ?? ""}`
      );
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(stat.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReduced, stat]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export function Highlights() {
  return (
    <section
      aria-label="Professional Highlights"
      className="border-y border-[var(--border)] bg-[var(--bg-secondary)]/55"
    >
      <div className="portfolio-container py-10 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
          {highlights.map((stat) => (
            <div key={stat.id} className="flex flex-col">
              <p className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                <AnimatedValue stat={stat} />
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]/90">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
