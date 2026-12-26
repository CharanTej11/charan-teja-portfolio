import * as React from "react";
import { motion } from "framer-motion";
import { FileText, Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface DocumentChunk {
  id: string;
  title: string;
  text: string;
}

const SAMPLE_CHUNKS: DocumentChunk[] = [
  {
    id: "chunk-1",
    title: "Chunk 1 · Webhook Security",
    text: "All incoming webhook payloads must include an X-Hub-Signature-256 header computed with HMAC-SHA256 using the repository's shared secret before processing.",
  },
  {
    id: "chunk-2",
    title: "Chunk 2 · Job Queue & Retries",
    text: "Matched automation actions are written to a PostgreSQL job queue table within the same database transaction. Transient failures retry with exponential backoff up to the configured retry limit.",
  },
  {
    id: "chunk-3",
    title: "Chunk 3 · Idempotency Guarantees",
    text: "Duplicate webhook deliveries are rejected using a unique delivery identifier constraint. Action-level idempotency keys guard against applying the same external API mutation twice.",
  },
  {
    id: "chunk-4",
    title: "Chunk 4 · Credential Storage",
    text: "GitHub OAuth access tokens are encrypted prior to database storage and decrypted strictly inside the background worker when dispatching outbound API requests.",
  },
];

interface RagQuestion {
  id: string;
  question: string;
  queryVectorPreview: string;
  matchedChunkIds: string[];
  scores: Record<string, string>;
  simulatedAnswer: string;
}

const SAMPLE_QUESTIONS: RagQuestion[] = [
  {
    id: "q-dup",
    question: "How are duplicate webhook deliveries handled?",
    queryVectorPreview: "[0.18, -0.42, 0.77, 0.05, ...]",
    matchedChunkIds: ["chunk-3", "chunk-2"],
    scores: {
      "chunk-1": "0.31",
      "chunk-2": "0.58",
      "chunk-3": "0.92",
      "chunk-4": "0.24",
    },
    simulatedAnswer:
      "Based on Chunk 3, duplicate webhook deliveries are prevented using a unique delivery identifier constraint (webhook-level idempotency), while action-level idempotency keys stop the same external API mutation from executing twice during retries.",
  },
  {
    id: "q-auth",
    question: "How are incoming webhooks verified and tokens protected?",
    queryVectorPreview: "[-0.31, 0.64, 0.29, -0.52, ...]",
    matchedChunkIds: ["chunk-1", "chunk-4"],
    scores: {
      "chunk-1": "0.89",
      "chunk-2": "0.22",
      "chunk-3": "0.34",
      "chunk-4": "0.86",
    },
    simulatedAnswer:
      "According to Chunk 1 and Chunk 4, incoming payloads are verified using HMAC-SHA256 via the X-Hub-Signature-256 header against a shared secret. Stored GitHub OAuth tokens are encrypted at rest and decrypted only inside the background worker when executing API requests.",
  },
  {
    id: "q-retry",
    question: "What happens if an external API call fails temporarily?",
    queryVectorPreview: "[0.49, 0.12, -0.63, 0.44, ...]",
    matchedChunkIds: ["chunk-2", "chunk-3"],
    scores: {
      "chunk-1": "0.19",
      "chunk-2": "0.91",
      "chunk-3": "0.61",
      "chunk-4": "0.28",
    },
    simulatedAnswer:
      "Per Chunk 2, automation jobs reside in a PostgreSQL-backed queue. Transient execution failures are retried with exponential backoff up to the configured retry ceiling, while action-level idempotency prevents duplicate side effects.",
  },
];

export function RagSimulator({ compact = false }: { compact?: boolean }) {
  const [selectedId, setSelectedId] = React.useState<string>(SAMPLE_QUESTIONS[0].id);
  const active =
    SAMPLE_QUESTIONS.find((q) => q.id === selectedId) ?? SAMPLE_QUESTIONS[0];

  return (
    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--card)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-secondary)]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Simulated RAG Pipeline · Local Sample Data</span>
        </div>
        <span className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
          No external API keys required
        </span>
      </div>

      {/* Question selector */}
      <div className="mt-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
          1. Select a sample question
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_QUESTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                selectedId === item.id
                  ? "border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/10 text-[var(--text-primary)]"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              )}
            >
              {item.question}
            </button>
          ))}
        </div>
      </div>

      {/* Embedding preview */}
      <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
          <Search className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
          2. Query embedding (illustrative vector)
        </span>
        <code className="font-mono text-[11px] text-[var(--accent-primary)]">
          {active.queryVectorPreview}
        </code>
      </div>

      {/* Retrieved chunks */}
      <div className="mt-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
          3. Vector similarity retrieval (top 2 chunks selected)
        </p>
        <div
          className={cn(
            "grid gap-2.5",
            compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 md:grid-cols-2"
          )}
        >
          {SAMPLE_CHUNKS.map((chunk) => {
            const matched = active.matchedChunkIds.includes(chunk.id);
            const score = active.scores[chunk.id] ?? "0.00";
            return (
              <div
                key={chunk.id}
                className={cn(
                  "rounded-xl border p-3 transition-all duration-200",
                  matched
                    ? "border-[var(--accent-success)]/60 bg-[var(--accent-success)]/5"
                    : "border-[var(--border)] bg-[var(--bg-secondary)] opacity-60"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {chunk.title}
                  </span>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 font-mono text-[10px]",
                      matched
                        ? "bg-[var(--accent-success)]/15 text-[var(--accent-success)]"
                        : "bg-[var(--card)] text-[var(--text-muted)]"
                    )}
                  >
                    sim {score}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                  {chunk.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Simulated answer */}
      <motion.div
        key={active.id}
        initial={{ opacity: 0.4, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-4 rounded-xl border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/5 p-4"
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
            4. Generated Answer (Simulated Example)
          </span>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            Grounded in {active.matchedChunkIds.length} chunks
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[var(--text-primary)]">
          {active.simulatedAnswer}
        </p>
      </motion.div>
    </div>
  );
}
