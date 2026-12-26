import * as React from "react";
import { motion } from "framer-motion";
import { Layers, Server, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ApiSimulator } from "@/components/interactive/ApiSimulator";
import { QueueSimulator } from "@/components/interactive/QueueSimulator";
import { RagSimulator } from "@/components/interactive/RagSimulator";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type DemoTab = "api" | "queue" | "rag";

const TABS: { id: DemoTab; label: string; subtitle: string; icon: React.ReactNode }[] = [
  {
    id: "api",
    label: "REST API Lifecycle",
    subtitle: "Controller → Service → Repository → DB",
    icon: <Server className="h-4 w-4" aria-hidden="true" />,
  },
  {
    id: "queue",
    label: "Message Queue Simulator",
    subtitle: "Publish, process, retry & DLQ routing",
    icon: <Layers className="h-4 w-4" aria-hidden="true" />,
  },
  {
    id: "rag",
    label: "RAG Pipeline",
    subtitle: "Embeddings, retrieval & grounded answer",
    icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  },
];

export function Playground() {
  const [activeTab, setActiveTab] = React.useState<DemoTab>("api");

  return (
    <section
      id="playground"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
    >
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading
            eyebrow="05 · Engineering Playground"
            title="Explore the concepts behind my projects."
            description="Optional local simulations illustrating REST request layers, asynchronous retry queues, and Retrieval-Augmented Generation. No backend credentials required."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="surface-card rounded-2xl p-5 sm:p-6">
            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Engineering simulations"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 pb-5 mb-5 border-b border-[var(--border)]"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                      isActive
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/8"
                        : "border-[var(--border)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)]"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                        isActive
                          ? "border-[var(--accent-primary)]/40 bg-[var(--card)] text-[var(--accent-primary)]"
                          : "border-[var(--border)] bg-[var(--card)] text-[var(--text-muted)]"
                      )}
                    >
                      {tab.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-heading text-sm font-semibold text-[var(--text-primary)]">
                        {tab.label}
                      </span>
                      <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                        {tab.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              role="tabpanel"
            >
              {activeTab === "api" ? <ApiSimulator /> : null}
              {activeTab === "queue" ? <QueueSimulator /> : null}
              {activeTab === "rag" ? <RagSimulator compact /> : null}
            </motion.div>

            <p className="mt-5 text-[11px] font-mono text-[var(--text-muted)]">
              Educational simulation · runs entirely in your browser using sample state.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
