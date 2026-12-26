import * as React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  GitPullRequest,
  Play,
  RotateCcw,
  ShieldCheck,
  SkipForward,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ScenarioKey = "match" | "no-match" | "duplicate";

interface StageResult {
  stage: string;
  detail: string;
  status: "idle" | "active" | "done" | "skipped";
}

const SCENARIOS: Record<
  ScenarioKey,
  {
    label: string;
    branch: string;
    deliveryId: string;
    summary: string;
    stages: Omit<StageResult, "status">[];
    skippedFromIndex?: number;
  }
> = {
  match: {
    label: "PR Opened → main",
    branch: "main",
    deliveryId: "deliv_84f1a9",
    summary: "Webhook verified, rule matched, durable job processed, label applied.",
    stages: [
      { stage: "GitHub Event", detail: "pull_request.opened targeting branch 'main'" },
      { stage: "Webhook Receiver", detail: "POST /webhooks/github returns 202 Accepted" },
      { stage: "HMAC-SHA256 Check", detail: "X-Hub-Signature-256 matched repository secret" },
      { stage: "Deduplication", detail: "delivery_id deliv_84f1a9 recorded (new event)" },
      { stage: "Rule Evaluation", detail: "Matched: IF target == 'main' THEN add label 'needs-review'" },
      { stage: "PostgreSQL Queue", detail: "Inserted durable job #1042 in same transaction" },
      { stage: "Background Worker", detail: "Claimed job #1042 & decrypted OAuth token in memory" },
      { stage: "GitHub API", detail: "Applied label 'needs-review' with action idempotency key" },
    ],
  },
  "no-match": {
    label: "PR Opened → dev",
    branch: "dev",
    deliveryId: "deliv_92c3b4",
    summary: "Webhook verified safely, but condition did not match—no job enqueued.",
    skippedFromIndex: 5,
    stages: [
      { stage: "GitHub Event", detail: "pull_request.opened targeting branch 'dev'" },
      { stage: "Webhook Receiver", detail: "POST /webhooks/github returns 202 Accepted" },
      { stage: "HMAC-SHA256 Check", detail: "X-Hub-Signature-256 matched repository secret" },
      { stage: "Deduplication", detail: "delivery_id deliv_92c3b4 recorded (new event)" },
      { stage: "Rule Evaluation", detail: "Condition target == 'main' evaluated to false" },
      { stage: "PostgreSQL Queue", detail: "Skipped — no matching rule to enqueue" },
      { stage: "Background Worker", detail: "Skipped — idle" },
      { stage: "GitHub API", detail: "Skipped — no action executed" },
    ],
  },
  duplicate: {
    label: "Duplicate Delivery",
    branch: "main",
    deliveryId: "deliv_84f1a9",
    summary: "Redelivered webhook caught by unique delivery_id constraint—zero duplicate side effects.",
    skippedFromIndex: 4,
    stages: [
      { stage: "GitHub Event", detail: "Redelivery of pull_request.opened (same delivery ID)" },
      { stage: "Webhook Receiver", detail: "POST /webhooks/github returns 200 OK" },
      { stage: "HMAC-SHA256 Check", detail: "X-Hub-Signature-256 matched repository secret" },
      { stage: "Deduplication", detail: "delivery_id deliv_84f1a9 already exists — ignored safely" },
      { stage: "Rule Evaluation", detail: "Skipped — webhook-level idempotency triggered" },
      { stage: "PostgreSQL Queue", detail: "Skipped — duplicate job prevented" },
      { stage: "Background Worker", detail: "Skipped — no redundant work" },
      { stage: "GitHub API", detail: "Skipped — avoids duplicate label/comment call" },
    ],
  },
};

export function WorkflowSimulator() {
  const [scenario, setScenario] = React.useState<ScenarioKey>("match");
  const [activeIndex, setActiveIndex] = React.useState<number>(-1);
  const [running, setRunning] = React.useState(false);
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  React.useEffect(() => () => clearTimers(), [clearTimers]);

  const current = SCENARIOS[scenario];

  const runSimulation = () => {
    clearTimers();
    setRunning(true);
    setActiveIndex(0);

    current.stages.forEach((_, idx) => {
      if (idx === 0) return;
      const id = window.setTimeout(() => {
        setActiveIndex(idx);
      }, idx * 420);
      timersRef.current.push(id);
    });

    const endId = window.setTimeout(() => {
      setRunning(false);
    }, current.stages.length * 420);
    timersRef.current.push(endId);
  };

  const handleSelectScenario = (key: ScenarioKey) => {
    clearTimers();
    setRunning(false);
    setActiveIndex(-1);
    setScenario(key);
  };

  const completed = !running && activeIndex === current.stages.length - 1;

  return (
    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--card)] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border)]">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
            <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Workflow Simulation · Frontend Demo</span>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            <strong className="font-mono text-xs text-[var(--text-primary)]">WHEN</strong>{" "}
            Pull Request Opened ·{" "}
            <strong className="font-mono text-xs text-[var(--text-primary)]">IF</strong>{" "}
            Target Branch == &quot;main&quot; ·{" "}
            <strong className="font-mono text-xs text-[var(--text-primary)]">THEN</strong>{" "}
            Add &quot;needs-review&quot; Label
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={runSimulation}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#080B12] hover:brightness-110 disabled:opacity-60 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {running ? "Processing..." : "Trigger Event"}
          </button>
          {activeIndex >= 0 && !running ? (
            <button
              type="button"
              onClick={() => setActiveIndex(-1)}
              aria-label="Reset workflow simulation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Scenario switcher */}
      <div className="mt-4 flex flex-wrap gap-2">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleSelectScenario(key)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              scenario === key
                ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                : "border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            )}
          >
            {SCENARIOS[key].label}
          </button>
        ))}
      </div>

      {/* Pipeline stages */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {current.stages.map((item, idx) => {
          const isSkipped =
            current.skippedFromIndex !== undefined &&
            idx >= current.skippedFromIndex &&
            idx <= activeIndex;
          const isDone = idx <= activeIndex && !isSkipped;
          const isCurrent = idx === activeIndex && running;

          return (
            <motion.div
              key={`${scenario}-${item.stage}`}
              initial={false}
              animate={{
                borderColor: isCurrent
                  ? "var(--accent-primary)"
                  : isSkipped
                    ? "var(--border)"
                    : isDone
                      ? "var(--accent-success)"
                      : "var(--border)",
              }}
              className={cn(
                "rounded-xl border p-3 transition-colors",
                isDone
                  ? "bg-[var(--accent-success)]/5"
                  : isSkipped
                    ? "bg-[var(--surface-subtle)] opacity-70"
                    : "bg-[var(--bg-secondary)]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  0{idx + 1}
                </span>
                {isDone ? (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-[var(--accent-success)]"
                    aria-hidden="true"
                  />
                ) : isSkipped ? (
                  <SkipForward
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                ) : (
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-[var(--text-muted)]/50"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)] font-heading">
                {item.stage}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </motion.div>
          );
        })}
      </div>

      {completed ? (
        <div
          className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-xs text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2"
          aria-live="polite"
        >
          <span>{current.summary}</span>
          <span className="font-mono text-[10px] text-[var(--text-muted)]">
            delivery_id: {current.deliveryId}
          </span>
        </div>
      ) : null}
    </div>
  );
}
