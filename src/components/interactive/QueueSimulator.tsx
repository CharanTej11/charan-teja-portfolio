import * as React from "react";
import { AlertTriangle, Play, Plus, RotateCcw, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type MessageStatus = "pending" | "processing" | "completed" | "failed" | "dlq";

interface QueueMessage {
  id: number;
  label: string;
  retries: number;
  status: MessageStatus;
}

const MAX_RETRIES = 2;

const INITIAL_MESSAGES: QueueMessage[] = [
  { id: 1, label: "pr.opened #104", retries: 0, status: "pending" },
  { id: 2, label: "issue.labeled #88", retries: 0, status: "completed" },
];

export function QueueSimulator() {
  const [messages, setMessages] = React.useState<QueueMessage[]>(INITIAL_MESSAGES);
  const nextIdRef = React.useRef(3);

  const publishMessage = () => {
    const id = nextIdRef.current++;
    setMessages((prev) => [
      ...prev,
      { id, label: `event.job #${100 + id}`, retries: 0, status: "pending" },
    ]);
  };

  const processMessage = () => {
    setMessages((prev) => {
      const idx = prev.findIndex((m) => m.status === "pending");
      if (idx === -1) return prev;
      const copy = [...prev];
      const msg = { ...copy[idx], status: "processing" as MessageStatus };
      copy[idx] = msg;
      window.setTimeout(() => {
        setMessages((latest) =>
          latest.map((item) =>
            item.id === msg.id && item.status === "processing"
              ? { ...item, status: "completed" }
              : item
          )
        );
      }, 600);
      return copy;
    });
  };

  const simulateFailure = () => {
    setMessages((prev) => {
      const idx = prev.findIndex(
        (m) => m.status === "pending" || m.status === "processing"
      );
      if (idx === -1) return prev;
      const copy = [...prev];
      const current = copy[idx];
      const nextRetries = current.retries + 1;
      copy[idx] = {
        ...current,
        retries: nextRetries,
        status: nextRetries > MAX_RETRIES ? "dlq" : "failed",
      };
      return copy;
    });
  };

  const retryMessage = () => {
    setMessages((prev) => {
      const idx = prev.findIndex((m) => m.status === "failed");
      if (idx === -1) return prev;
      const copy = [...prev];
      copy[idx] = { ...copy[idx], status: "pending" };
      return copy;
    });
  };

  const resetQueue = () => {
    nextIdRef.current = 3;
    setMessages(INITIAL_MESSAGES);
  };

  const lanes: { key: MessageStatus; title: string; tone: string }[] = [
    { key: "pending", title: "Pending", tone: "text-[var(--accent-primary)]" },
    { key: "processing", title: "Processing", tone: "text-[var(--accent-secondary)]" },
    { key: "completed", title: "Completed", tone: "text-[var(--accent-success)]" },
    { key: "failed", title: "Failed", tone: "text-amber-500" },
    { key: "dlq", title: "Dead-Letter Queue", tone: "text-rose-500" },
  ];

  const hasPending = messages.some((m) => m.status === "pending");
  const hasFailed = messages.some((m) => m.status === "failed");
  const hasActive = messages.some(
    (m) => m.status === "pending" || m.status === "processing"
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={publishMessage}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-white dark:text-[#080B12] hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Publish Message
        </button>
        <button
          type="button"
          onClick={processMessage}
          disabled={!hasPending}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] disabled:opacity-45 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Process Message
        </button>
        <button
          type="button"
          onClick={simulateFailure}
          disabled={!hasActive}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-600 dark:text-amber-400 hover:bg-amber-500/15 disabled:opacity-45 cursor-pointer"
        >
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Simulate Failure
        </button>
        <button
          type="button"
          onClick={retryMessage}
          disabled={!hasFailed}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--card)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] disabled:opacity-45 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Retry Message
        </button>
        <button
          type="button"
          onClick={resetQueue}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer ml-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <p className="text-xs text-[var(--text-muted)]">
        Local simulation: messages exceeding {MAX_RETRIES} retries automatically route to the Dead-Letter Queue (DLQ).
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {lanes.map((lane) => {
          const items = messages.filter((m) => m.status === lane.key);
          return (
            <div
              key={lane.key}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3 min-h-[140px]"
            >
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[var(--border)]">
                <span className={cn("font-mono text-[10px] uppercase tracking-wider font-semibold", lane.tone)}>
                  {lane.title}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  {items.length}
                </span>
              </div>
              <div className="space-y-1.5">
                {items.length === 0 ? (
                  <p className="text-[11px] text-[var(--text-muted)] italic py-2">
                    Empty
                  </p>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-2 text-[11px]"
                    >
                      <p className="font-mono font-medium text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)] mt-0.5">
                        Retries: {item.retries}/{MAX_RETRIES}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
