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
        "mb-10 md:mb-12 pb-5 border-b-[1.5px] border-[var(--border-strong)]",
        align === "center" && "text-center mx-auto max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 mb-3 bg-[var(--text-primary)] text-[var(--bg)] px-2.5 py-1",
          align === "center" && "justify-center"
        )}
      >
        <p className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-heading text-section-title font-black text-[var(--text-primary)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] max-w-[64ch]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
