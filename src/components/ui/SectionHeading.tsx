import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-12",
        align === "center" && "text-center mx-auto max-w-2xl",
        align === "left" && "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2.5 mb-3.5",
          align === "center" && "justify-center"
        )}
      >
        <span
          aria-hidden="true"
          className="h-px w-5 bg-[var(--accent-primary)]"
        />
        <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--text-muted)]">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-heading text-section-title font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-[62ch]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
