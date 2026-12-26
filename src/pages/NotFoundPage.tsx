import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="surface-card max-w-md w-full rounded-2xl p-8 text-center space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
          404 · Not Found
        </p>
        <h1 className="font-heading text-3xl font-bold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          The page or case study you requested doesn&apos;t exist or hasn&apos;t been published yet.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#080B12] hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
