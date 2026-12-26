import * as React from "react";
import { ArrowRight, CheckCircle2, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { name: "Client", detail: "GET /api/v1/workflows/42" },
  { name: "Controller", detail: "Parses path param & auth header" },
  { name: "Service", detail: "Applies business rules & mapping" },
  { name: "Repository", detail: "Spring Data JPA query execution" },
  { name: "Database", detail: "SELECT * FROM workflows WHERE id = 42" },
  { name: "Response", detail: "HTTP 200 OK · JSON payload returned" },
];

const SAMPLE_RESPONSE = `{
  "id": 42,
  "name": "PR Review Labeler",
  "event": "pull_request.opened",
  "condition": { "targetBranch": "main" },
  "action": { "type": "ADD_LABEL", "value": "needs-review" },
  "status": "ACTIVE"
}`;

export function ApiSimulator() {
  const [activeStep, setActiveStep] = React.useState<number>(-1);
  const [running, setRunning] = React.useState(false);
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  React.useEffect(() => () => clearTimers(), [clearTimers]);

  const sendRequest = () => {
    clearTimers();
    setRunning(true);
    setActiveStep(0);

    STEPS.forEach((_, idx) => {
      if (idx === 0) return;
      const id = window.setTimeout(() => setActiveStep(idx), idx * 450);
      timersRef.current.push(id);
    });

    const endId = window.setTimeout(() => {
      setRunning(false);
    }, STEPS.length * 450);
    timersRef.current.push(endId);
  };

  const reset = () => {
    clearTimers();
    setRunning(false);
    setActiveStep(-1);
  };

  const done = !running && activeStep === STEPS.length - 1;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono text-xs">
          <span className="rounded bg-[var(--accent-success)]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-success)]">
            GET
          </span>
          <span className="text-[var(--text-primary)]">
            /api/v1/workflows/42
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={sendRequest}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#080B12] hover:brightness-110 disabled:opacity-60 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {running ? "Sending..." : "Send Request"}
          </button>
          {activeStep >= 0 && !running ? (
            <button
              type="button"
              onClick={reset}
              aria-label="Reset API simulation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Layer flow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {STEPS.map((step, idx) => {
          const isReached = idx <= activeStep;
          const isCurrent = idx === activeStep && running;
          return (
            <div
              key={step.name}
              className={cn(
                "relative rounded-xl border p-3.5 transition-all duration-200",
                isCurrent
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/8"
                  : isReached
                    ? "border-[var(--accent-success)]/50 bg-[var(--accent-success)]/5"
                    : "border-[var(--border)] bg-[var(--bg-secondary)]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  0{idx + 1}
                </span>
                {isReached ? (
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-[var(--accent-success)]"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[var(--text-muted)]/40"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="mt-1 font-heading text-sm font-semibold text-[var(--text-primary)]">
                {step.name}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                {step.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Response JSON */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--border)]">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Simulated HTTP Response
          </span>
          <span
            className={cn(
              "font-mono text-[11px] font-medium",
              done ? "text-[var(--accent-success)]" : "text-[var(--text-muted)]"
            )}
          >
            {done ? "200 OK" : running ? "Pending..." : "Awaiting request"}
          </span>
        </div>
        <pre className="p-4 text-xs font-mono text-[var(--text-secondary)] overflow-x-auto leading-relaxed">
          {done
            ? SAMPLE_RESPONSE
            : "// Click \"Send Request\" to step through the Spring Boot request lifecycle."}
        </pre>
      </div>
    </div>
  );
}
