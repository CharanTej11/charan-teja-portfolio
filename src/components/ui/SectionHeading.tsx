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
      <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--accent-primary)] mb-3">
        {eyebrow}
      </p>
      <h2 className="font-heading text-section-title font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
