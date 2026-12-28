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
    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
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
      className="border-y-[1.5px] border-[var(--border-strong)] bg-[var(--text-primary)] text-[var(--bg)]"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-current/15">
          {highlights.map((stat, idx) => (
            <div
              key={stat.id}
              className="py-8 px-4 first:pl-0 last:pr-0 flex flex-col justify-between"
            >
              <span className="font-mono text-[10px] tracking-[0.16em] opacity-65 mb-2">
                [{String(idx + 1).padStart(2, "0")}]
              </span>
              <div>
                <p className="font-heading text-3xl sm:text-[2.35rem] leading-none font-black tracking-tight">
                  <AnimatedValue stat={stat} />
                </p>
                <p className="mt-2.5 font-mono text-[11px] uppercase tracking-wider font-semibold">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-snug opacity-75">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
