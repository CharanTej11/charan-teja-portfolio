import * as React from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Database,
  Globe,
  Layers,
  Play,
  RotateCcw,
  Server,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  role: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  accent: "sky" | "indigo" | "emerald";
  icon: "globe" | "shield" | "server" | "layers" | "database" | "bot";
  stepOrder: number;
}

const NODES: DiagramNode[] = [
  {
    id: "react",
    label: "React Client",
    sublabel: "UI & State",
    role: "Submits user actions and renders live application responses.",
    cx: 86,
    cy: 74,
    w: 128,
    h: 56,
    accent: "sky",
    icon: "globe",
    stepOrder: 0,
  },
  {
    id: "gateway",
    label: "API Gateway",
    sublabel: "Routing & Auth",
    role: "Validates incoming requests, enforces auth, and routes traffic.",
    cx: 268,
    cy: 74,
    w: 128,
    h: 56,
    accent: "indigo",
    icon: "shield",
    stepOrder: 1,
  },
  {
    id: "spring",
    label: "Spring Boot",
    sublabel: "Core REST Service",
    role: "Handles business logic and REST API requests.",
    cx: 268,
    cy: 184,
    w: 136,
    h: 58,
    accent: "emerald",
    icon: "server",
    stepOrder: 2,
  },
  {
    id: "rabbitmq",
    label: "RabbitMQ",
    sublabel: "Message Broker",
    role: "Processes asynchronous messages between services.",
    cx: 86,
    cy: 294,
    w: 128,
    h: 56,
    accent: "sky",
    icon: "layers",
    stepOrder: 3,
  },
  {
    id: "postgres",
    label: "PostgreSQL",
    sublabel: "Primary Store",
    role: "Stores application data and workflow state.",
    cx: 268,
    cy: 294,
    w: 128,
    h: 56,
    accent: "indigo",
    icon: "database",
    stepOrder: 4,
  },
  {
    id: "ai",
    label: "AI Service",
    sublabel: "Python & RAG",
    role: "Retrieves relevant context and generates responses.",
    cx: 450,
    cy: 294,
    w: 128,
    h: 56,
    accent: "emerald",
    icon: "bot",
    stepOrder: 5,
  },
];

interface EdgeDef {
  id: string;
  from: string;
  to: string;
  d: string;
  activeStep: number;
}

const EDGES: EdgeDef[] = [
  { id: "e1", from: "react", to: "gateway", d: "M 150 74 L 204 74", activeStep: 1 },
  { id: "e2", from: "gateway", to: "spring", d: "M 268 102 L 268 155", activeStep: 2 },
  {
    id: "e3",
    from: "spring",
    to: "rabbitmq",
    d: "M 200 184 L 86 184 L 86 266",
    activeStep: 3,
  },
  { id: "e4", from: "spring", to: "postgres", d: "M 268 213 L 268 266", activeStep: 4 },
  {
    id: "e5",
    from: "spring",
    to: "ai",
    d: "M 336 184 L 450 184 L 450 266",
    activeStep: 5,
  },
];

const SIM_STEPS = [
  {
    nodeId: "react",
    log: "1/6 · React Client dispatches POST /api/workflows/query",
  },
  {
    nodeId: "gateway",
    log: "2/6 · API Gateway authenticates request & forwards to backend",
  },
  {
    nodeId: "spring",
    log: "3/6 · Spring Boot validates payload & runs domain logic",
  },
  {
    nodeId: "rabbitmq",
    log: "4/6 · RabbitMQ queues async follow-up event for background worker",
  },
  {
    nodeId: "postgres",
    log: "5/6 · PostgreSQL persists workflow state in an ACID transaction",
  },
  {
    nodeId: "ai",
    log: "6/6 · AI Service retrieves context & returns grounded response",
  },
];

const ACCENT_HEX: Record<DiagramNode["accent"], string> = {
  sky: "var(--accent-primary)",
  indigo: "var(--accent-secondary)",
  emerald: "var(--accent-success)",
};

function NodeIcon({
  type,
  className,
}: {
  type: DiagramNode["icon"];
  className?: string;
}) {
  switch (type) {
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "shield":
      return <Shield className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "bot":
      return <Bot className={className} aria-hidden="true" />;
  }
}

export function ArchitectureDiagram() {
  const [selectedId, setSelectedId] = React.useState<string>("spring");
  const [simStep, setSimStep] = React.useState<number | null>(null);
  const [running, setRunning] = React.useState(false);
  const timersRef = React.useRef<number[]>([]);

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  React.useEffect(() => () => clearTimers(), [clearTimers]);

  const startSimulation = () => {
    clearTimers();
    setRunning(true);
    setSimStep(0);
    setSelectedId(SIM_STEPS[0].nodeId);

    SIM_STEPS.slice(1).forEach((step, idx) => {
      const id = window.setTimeout(() => {
        setSimStep(idx + 1);
        setSelectedId(step.nodeId);
      }, (idx + 1) * 750);
      timersRef.current.push(id);
    });

    const endId = window.setTimeout(() => {
      setRunning(false);
    }, SIM_STEPS.length * 750 + 300);
    timersRef.current.push(endId);
  };

  const resetSimulation = () => {
    clearTimers();
    setRunning(false);
    setSimStep(null);
    setSelectedId("spring");
  };

  const activeNode =
    NODES.find((n) => n.id === selectedId) ?? NODES[2];

  return (
    <div className="relative rounded-2xl border border-[var(--border-strong)] bg-[var(--card)]/90 p-4 sm:p-5 shadow-xl shadow-black/5 dark:shadow-black/40 backdrop-blur-sm">
      {/* Top chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full bg-[var(--accent-success)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium text-[var(--text-secondary)]">
            Illustrative Architecture Demo
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={startSimulation}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 text-[11px] font-semibold text-white dark:text-[#080B12] hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
          >
            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
            {running ? "Simulating..." : "Simulate Request"}
          </button>
          {simStep !== null && !running ? (
            <button
              type="button"
              onClick={resetSimulation}
              aria-label="Reset simulation"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Desktop/Tablet interactive SVG diagram */}
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 536 346"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Interactive event-driven backend architecture diagram showing React Client, API Gateway, Spring Boot, RabbitMQ, PostgreSQL, and AI Service"
        >
          {/* Subtle inner dot grid */}
          <defs>
            <pattern
              id="arch-dots"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="1"
                cy="1"
                r="0.9"
                fill="currentColor"
                className="text-[var(--border-strong)]"
              />
            </pattern>
          </defs>
          <rect
            x="0"
            y="0"
            width="536"
            height="346"
            rx="12"
            fill="url(#arch-dots)"
            opacity="0.55"
          />

          {/* Connection paths */}
          {EDGES.map((edge) => {
            const isHighlighted =
              (simStep !== null && edge.activeStep <= simStep) ||
              selectedId === edge.from ||
              selectedId === edge.to;

            return (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
                <path
                  d={edge.d}
                  fill="none"
                  stroke={
                    isHighlighted
                      ? "var(--accent-primary)"
                      : "var(--border-strong)"
                  }
                  strokeWidth={isHighlighted ? "2" : "1"}
                  strokeOpacity={isHighlighted ? "0.95" : "0.35"}
                  className={isHighlighted ? "animate-flow-dash" : undefined}
                />
              </g>
            );
          })}

          {/* Service nodes */}
          {NODES.map((node) => {
            const isActive = selectedId === node.id;
            const isVisited = simStep !== null && node.stepOrder <= simStep;
            const x = node.cx - node.w / 2;
            const y = node.cy - node.h / 2;
            const accentColor = ACCENT_HEX[node.accent];

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.role}`}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => {
                  if (!running) setSelectedId(node.id);
                }}
                onFocus={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={x}
                  y={y}
                  width={node.w}
                  height={node.h}
                  rx="12"
                  fill="var(--bg-secondary)"
                  stroke={
                    isActive
                      ? accentColor
                      : isVisited
                        ? "var(--accent-primary)"
                        : "var(--border-strong)"
                  }
                  strokeWidth={isActive ? "2" : "1.1"}
                  style={{ transition: "stroke 0.2s ease, stroke-width 0.2s ease" }}
                />
                {/* Status dot */}
                <circle
                  cx={x + node.w - 14}
                  cy={y + 14}
                  r="3"
                  fill={isActive || isVisited ? accentColor : "var(--text-muted)"}
                  opacity={isActive || isVisited ? 1 : 0.45}
                />
                <foreignObject x={x + 12} y={y + 10} width={node.w - 28} height={36}>
                  <div className="flex items-center gap-2 h-full">
                    <div
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)]"
                      style={{ color: accentColor }}
                    >
                      <NodeIcon type={node.icon} className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 leading-tight">
                      <div className="text-[11px] font-semibold text-[var(--text-primary)] truncate font-heading">
                        {node.label}
                      </div>
                      <div className="text-[9.5px] text-[var(--text-muted)] truncate font-mono">
                        {node.sublabel}
                      </div>
                    </div>
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Simplified mobile version */}
      <div className="grid grid-cols-2 gap-2 sm:hidden">
        {NODES.map((node) => {
          const isActive = selectedId === node.id;
          const isVisited = simStep !== null && node.stepOrder <= simStep;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-colors cursor-pointer",
                isActive
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/8"
                  : isVisited
                    ? "border-[var(--accent-success)]/50 bg-[var(--bg-secondary)]"
                    : "border-[var(--border)] bg-[var(--bg-secondary)]"
              )}
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)]"
                style={{ color: ACCENT_HEX[node.accent] }}
              >
                <NodeIcon type={node.icon} className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-[var(--text-primary)] truncate">
                  {node.label}
                </span>
                <span className="block text-[10px] text-[var(--text-muted)] font-mono truncate">
                  {node.sublabel}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Live node description / simulation trace */}
      <motion.div
        key={simStep !== null ? `sim-${simStep}` : `node-${activeNode.id}`}
        initial={{ opacity: 0.4, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3"
        aria-live="polite"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
              {simStep !== null ? "Request Lifecycle Trace" : activeNode.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {simStep !== null ? SIM_STEPS[simStep].log : activeNode.role}
            </p>
          </div>
          <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
            {simStep !== null ? `${simStep + 1}/${SIM_STEPS.length}` : "Inspect"}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
