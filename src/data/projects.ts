import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "github-automation",
    title: "Event-Driven GitHub Automation Bot",
    shortTitle: "GitHub Automation Bot",
    tagline:
      "Configurable event-condition-action workflows powered by webhooks and PostgreSQL-backed durable queues.",
    categories: ["Backend", "Full Stack"],
    primaryBadge: "Featured Flagship",
    featured: true,
    published: true,
    statusLabel: "Personal Engineering Project",
    description:
      "An event-driven automation platform that enables users to configure GitHub workflows using customizable event, condition, and action rules.",
    highlights: [
      "Event-condition-action rule engine with GitHub webhook ingestion",
      "HMAC-SHA256 verification and encrypted OAuth token storage",
      "PostgreSQL-backed durable job queue with retries & stale recovery",
      "Webhook-level and action-level idempotency with 200+ automated tests",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "React",
      "GitHub OAuth",
      "GitHub Webhooks",
      "REST APIs",
    ],
    interactiveDemo: "workflow",
    overview:
      "The Event-Driven GitHub Automation Bot lets developers automate repetitive repository workflows without maintaining fragile per-repository YAML scripts. Users sign in with GitHub OAuth, define rules in an Event-Condition-Action (ECA) format through a React UI, and the Spring Boot backend processes incoming repository webhooks reliably via a PostgreSQL-backed job queue.",
    problemStatement:
      "Repository teams frequently repeat the same triage tasks—applying labels, posting checklist comments, or reacting to pull request state changes. Executing webhook side effects synchronously inside an HTTP handler leads to GitHub webhook timeouts, duplicate actions on redeliveries, and silent drops during transient API failures.",
    solution:
      "Decouple webhook ingestion from rule execution. The receiver validates the HMAC-SHA256 signature, records a deduplication key, evaluates matching automation rules, and enqueues durable jobs in PostgreSQL before immediately returning an HTTP acknowledgement. Background workers claim jobs safely, execute GitHub API calls with action-level idempotency, retry failures with backoff, and recover stale locks.",
    architectureSummary:
      "A single Spring Boot service backed by PostgreSQL handles OAuth authentication, rule configuration, webhook ingestion, durable job scheduling, and background worker execution, paired with a React frontend for workflow management.",
    architectureFlow: [
      {
        label: "GitHub Event",
        detail: "Repository event emitted (e.g. pull_request opened)",
      },
      {
        label: "Webhook Receiver",
        detail: "REST endpoint acknowledges delivery rapidly",
      },
      {
        label: "Signature Verification",
        detail: "Validates X-Hub-Signature-256 via HMAC-SHA256",
      },
      {
        label: "Event Deduplication",
        detail: "Persists delivery ID for webhook-level idempotency",
      },
      {
        label: "Rule Evaluation",
        detail: "Matches event payload against active ECA rules",
      },
      {
        label: "PostgreSQL Job Queue",
        detail: "Enqueues durable background job atomically",
      },
      {
        label: "Background Worker",
        detail: "Claims job, applies retry backoff & stale recovery",
      },
      {
        label: "GitHub API",
        detail: "Executes configured action using decrypted OAuth token",
      },
    ],
    coreFeatures: [
      "GitHub OAuth authentication with encrypted token persistence at rest",
      "Configurable automation workflows built around Event → Condition → Action rules",
      "HMAC-SHA256 webhook signature verification against shared secrets",
      "Webhook-level idempotency using unique delivery identifiers",
      "Action-level idempotency preventing duplicate external side effects",
      "PostgreSQL-backed durable job queue with transactional enqueueing",
      "Asynchronous background worker processing with retry handling and backoff",
      "Stale job recovery to reclaim tasks left in-flight after crashes",
    ],
    lifecycle: [
      {
        step: 1,
        stage: "Rule Configuration",
        description:
          "Authenticated user connects a repository via GitHub OAuth and stores an Event-Condition-Action rule via the React UI.",
      },
      {
        step: 2,
        stage: "Webhook Delivery & Verification",
        description:
          "GitHub sends a signed POST payload. The backend computes HMAC-SHA256 against the raw body and rejects tampered requests.",
      },
      {
        step: 3,
        stage: "Deduplication & Enqueue",
        description:
          "The delivery ID is recorded with a unique constraint. Matching rules insert durable job records into PostgreSQL in the same transaction.",
      },
      {
        step: 4,
        stage: "Asynchronous Execution",
        description:
          "Background workers poll ready jobs, decrypt the user's OAuth token only in memory, check action-level idempotency keys, and invoke the GitHub API.",
      },
      {
        step: 5,
        stage: "Retry & Recovery",
        description:
          "Transient errors schedule retries with backoff delays. A recovery routine resets stale locked jobs whose worker leases have expired.",
      },
    ],
    challenges: [
      {
        title: "Handling Duplicate Webhook Deliveries",
        description:
          "GitHub guarantees at-least-once webhook delivery, meaning retries and manual redeliveries can send the exact same event payload multiple times.",
        resolution:
          "Enforced webhook-level idempotency by tracking delivery IDs in PostgreSQL alongside action-level idempotency keys so downstream mutations are never applied twice.",
      },
      {
        title: "Surviving Worker Crashes Mid-Execution",
        description:
          "If a background worker process restarts after marking a job as processing, the job could remain stuck permanently.",
        resolution:
          "Implemented stale job recovery using lease timestamps so jobs stuck past their timeout window are safely returned to the queue for reprocessing.",
      },
      {
        title: "Protecting Stored OAuth Credentials",
        description:
          "Storing plaintext GitHub OAuth access tokens in the database creates unnecessary exposure risk if data is compromised.",
        resolution:
          "Encrypted OAuth tokens before persistence and decrypted them strictly at execution time inside the background worker.",
      },
    ],
    decisions: [
      {
        title: "Why Asynchronous Processing",
        rationale:
          "External GitHub API calls have variable latency and rate limits. Responding quickly from the webhook endpoint avoids GitHub timeouts and isolates ingestion from downstream outages.",
        tradeoff:
          "Actions are eventually consistent rather than completing inside the incoming HTTP request.",
      },
      {
        title: "Why PostgreSQL-Backed Job Queues",
        rationale:
          "Using PostgreSQL keeps rule state, deduplication logs, and queued jobs inside the same ACID transactional boundary—eliminating dual-write inconsistencies and reducing infrastructure complexity.",
        tradeoff:
          "Lower peak throughput than a dedicated broker cluster, which is an acceptable trade-off for moderate webhook workloads.",
      },
      {
        title: "Why Both Webhook-Level and Action-Level Idempotency",
        rationale:
          "Webhook deduplication stops repeated deliveries, while action-level keys protect against partial retries or multiple rules targeting the same resource.",
        tradeoff:
          "Slightly more schema bookkeeping in exchange for safer side-effect execution.",
      },
      {
        title: "Retry Strategy with Backoff",
        rationale:
          "Immediate retries worsen rate limits and transient outages. Scheduling retries with increasing delays improves recovery without hammering external APIs.",
        tradeoff:
          "Delayed completion on flapping failures, bounded by a retry ceiling.",
      },
    ],
    alternatives: [
      {
        option: "Dedicated Broker (RabbitMQ / Kafka) for Jobs",
        reason:
          "A separate broker adds operational overhead and requires an outbox pattern to guarantee atomic writes with workflow state. PostgreSQL was chosen to stay transactionally simple.",
      },
      {
        option: "Synchronous Execution Inside Webhook Controller",
        reason:
          "Simpler to implement initially, but fragile under network latency, GitHub API rate limits, and webhook retry windows.",
      },
    ],
    testingStrategy: [
      "200+ unit and integration tests validating application behavior and reliability",
      "HMAC-SHA256 signature validation tests with valid, missing, and tampered payloads",
      "Rule evaluation tests covering matching and non-matching event/condition combinations",
      "Idempotency tests verifying duplicate webhook delivery IDs do not create duplicate jobs",
      "Retry and backoff state transition tests for transient versus terminal failures",
    ],
    limitations: [
      "Polling-based PostgreSQL workers have higher wake-up latency than push-based brokers at very high event rates.",
      "The interactive simulation embedded on this portfolio is a frontend demonstration using sample data.",
      "Repository link will be published here once the public repository is finalized.",
    ],
    futureImprovements: [
      "Add structured execution audit logs and webhook replay controls in the React dashboard",
      "Support richer compound conditions (AND/OR rule groups and regex matchers)",
      "Introduce dead-letter inspection and alerting for exhausted retries",
      "Evaluate migrating hot queues to a dedicated message broker if event volume grows significantly",
    ],
  },
  {
    slug: "document-qa",
    title: "AI-Powered Document Q&A",
    shortTitle: "AI Document Q&A",
    tagline:
      "Retrieval-Augmented Generation pipeline for context-grounded answers over uploaded documents.",
    categories: ["Generative AI"],
    primaryBadge: "Featured AI Project",
    featured: true,
    published: true,
    statusLabel: "Personal AI Project",
    description:
      "A document question-answering application that retrieves relevant information from uploaded documents and generates context-aware responses using large language models.",
    highlights: [
      "Document ingestion pipeline with text extraction and chunking",
      "Dense embedding generation and vector-based semantic retrieval",
      "Context-grounded LLM answer synthesis reducing unsupported claims",
      "Interactive frontend RAG simulation with zero external API keys",
    ],
    techStack: [
      "Python",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Embeddings",
      "Vector Search",
      "Semantic Retrieval",
    ],
    interactiveDemo: "rag",
    overview:
      "AI-Powered Document Q&A solves the gap between general-purpose language models and private or domain-specific documents. Rather than relying solely on parametric model knowledge, it indexes uploaded documents into semantic vector chunks and retrieves only the most relevant excerpts to ground each generated answer.",
    problemStatement:
      "Standard LLMs cannot read arbitrary user documents out of the box, suffer from context-window limits on long files, and can fabricate plausible-sounding answers when asked about specific internal policies, manuals, or notes.",
    solution:
      "A two-stage Retrieval-Augmented Generation (RAG) architecture. During ingestion, documents are extracted, split into manageable chunks, embedded into vector representations, and indexed for similarity search. At query time, the user's question is embedded into the same vector space to retrieve relevant chunks, which are injected as grounding context into the LLM prompt.",
    architectureSummary:
      "Separated into an offline/upload indexing pipeline (extract → chunk → embed → vector store) and an online query pipeline (question → query embed → similarity search → context → LLM → answer).",
    architectureFlow: [
      {
        label: "Document Upload",
        detail: "User supplies source document for indexing",
      },
      {
        label: "Text Extraction",
        detail: "Parses readable plain text from uploaded file",
      },
      {
        label: "Chunking",
        detail: "Splits text into coherent overlapping segments",
      },
      {
        label: "Embedding Generation",
        detail: "Converts chunks into dense semantic vectors",
      },
      {
        label: "Vector Storage",
        detail: "Persists embeddings alongside chunk metadata",
      },
    ],
    secondaryArchitectureLabel: "Query & Generation Pipeline",
    secondaryArchitectureFlow: [
      {
        label: "User Question",
        detail: "Natural-language query submitted by the user",
      },
      {
        label: "Query Embedding",
        detail: "Embeds question in the same semantic space",
      },
      {
        label: "Similarity Search",
        detail: "Finds top-k closest document chunks",
      },
      {
        label: "Relevant Context",
        detail: "Assembles retrieved passages into prompt",
      },
      {
        label: "LLM",
        detail: "Synthesizes answer constrained to context",
      },
      {
        label: "Generated Answer",
        detail: "Returns context-grounded response to user",
      },
    ],
    coreFeatures: [
      "Document upload and automated text extraction workflow",
      "Configurable chunking to preserve semantic boundaries within token budgets",
      "Dense embedding generation capturing conceptual meaning beyond keywords",
      "Vector similarity search for top-k semantic passage retrieval",
      "Context assembly feeding retrieved excerpts into structured prompts",
      "LLM integration for grounded natural-language response generation",
    ],
    lifecycle: [
      {
        step: 1,
        stage: "Ingestion & Extraction",
        description:
          "Uploaded documents are normalized into clean text, stripping redundant formatting noise before splitting.",
      },
      {
        step: 2,
        stage: "Chunking & Embedding",
        description:
          "Long documents are divided into focused segments so each embedding captures a distinct topic rather than diluting semantics across pages.",
      },
      {
        step: 3,
        stage: "Vector Retrieval",
        description:
          "Incoming questions are embedded and compared against stored vectors to locate the most semantically relevant passages.",
      },
      {
        step: 4,
        stage: "Grounded Generation",
        description:
          "Retrieved passages form the prompt context, instructing the LLM to answer directly from the provided material.",
      },
    ],
    challenges: [
      {
        title: "Choosing Chunk Boundaries",
        description:
          "Chunks that are too small lose surrounding context, while chunks that are too large introduce irrelevant noise and weaken similarity ranking.",
        resolution:
          "Balanced chunk sizes with controlled overlap so sentences and key facts remain intact across adjacent segments.",
      },
      {
        title: "Grounding Answers to Source Context",
        description:
          "Without clear prompt constraints, LLMs tend to blend prior training knowledge with retrieved passages.",
        resolution:
          "Structured system prompts to rely on retrieved context and clearly separate cited excerpts from generated wording.",
      },
    ],
    decisions: [
      {
        title: "Why Retrieval-Augmented Generation (RAG)",
        rationale:
          "RAG allows answering questions over arbitrary updated documents without retraining or fine-tuning a model, while keeping answers traceable to source chunks.",
        tradeoff:
          "Answer quality depends directly on retrieval recall; if the right chunk is missed, generation suffers.",
      },
      {
        title: "Why Semantic Vector Search Over Keyword Matching",
        rationale:
          "Embeddings capture paraphrases and conceptual similarity, retrieving relevant passages even when the user's wording differs from the document's phrasing.",
        tradeoff:
          "Pure dense search can occasionally miss exact rare identifiers or error codes compared to keyword search.",
      },
    ],
    alternatives: [
      {
        option: "Fine-Tuning an LLM on Document Content",
        reason:
          "Expensive to refresh whenever documents change and offers weak citation traceability compared to retrieval-time grounding.",
      },
      {
        option: "Stuffing Entire Documents Into Context",
        reason:
          "Hits token limits on large files, increases latency and inference cost, and degrades recall on details buried in long prompts.",
      },
    ],
    testingStrategy: [
      "Manual evaluation using representative questions covering direct facts, paraphrases, and out-of-scope queries",
      "Inspecting retrieved chunks independently from generated responses to isolate retrieval vs. generation issues",
      "Validating text extraction quality across clean and multi-section sample documents",
    ],
    limitations: [
      "Retrieval misses (low recall) prevent the LLM from answering accurately even when the answer exists in the document.",
      "Vector-only search can underperform on exact IDs, part numbers, or acronyms without hybrid keyword matching.",
      "The interactive RAG demonstration on this site uses a local sample document and predefined simulated responses—no paid API keys are required or exposed.",
    ],
    futureImprovements: [
      "Add hybrid retrieval combining BM25 keyword search with dense vector similarity",
      "Introduce cross-encoder reranking to boost precision of top-k chunks",
      "Build automated retrieval & faithfulness evaluation datasets",
      "Display inline source citations and chunk highlights in the Q&A interface",
    ],
  },
  // Unpublished future projects — structured and ready to publish once confirmed
  {
    slug: "vehicle-claim-processing-system",
    title: "Vehicle Claim Processing System",
    shortTitle: "Claim Processing",
    tagline: "Planned backend workflow system for insurance claim lifecycles.",
    categories: ["Backend"],
    primaryBadge: "Draft",
    featured: false,
    published: false,
    statusLabel: "Unpublished Draft",
    description:
      "Placeholder entry for documenting a vehicle claim processing architecture once implementation details and public repository links are ready.",
    highlights: [],
    techStack: ["Java", "Spring Boot", "PostgreSQL"],
    overview: "",
    problemStatement: "",
    solution: "",
    architectureSummary: "",
    architectureFlow: [],
    coreFeatures: [],
    lifecycle: [],
    challenges: [],
    decisions: [],
    alternatives: [],
    testingStrategy: [],
    limitations: [],
    futureImprovements: [],
  },
  {
    slug: "agentic-enterprise-knowledge-assistant",
    title: "Agentic Enterprise Knowledge Assistant",
    shortTitle: "Agentic Assistant",
    tagline: "Planned multi-step tool-calling assistant over enterprise docs.",
    categories: ["Generative AI"],
    primaryBadge: "Draft",
    featured: false,
    published: false,
    statusLabel: "Unpublished Draft",
    description:
      "Placeholder entry for an agentic knowledge assistant once implementation details are finalized.",
    highlights: [],
    techStack: ["Python", "LLMs", "RAG", "AI Agents"],
    overview: "",
    problemStatement: "",
    solution: "",
    architectureSummary: "",
    architectureFlow: [],
    coreFeatures: [],
    lifecycle: [],
    challenges: [],
    decisions: [],
    alternatives: [],
    testingStrategy: [],
    limitations: [],
    futureImprovements: [],
  },
  {
    slug: "llm-evaluation-observability-platform",
    title: "LLM Evaluation and Observability Platform",
    shortTitle: "LLM Eval Platform",
    tagline: "Planned evaluation harness for retrieval quality and tracing.",
    categories: ["Generative AI"],
    primaryBadge: "Draft",
    featured: false,
    published: false,
    statusLabel: "Unpublished Draft",
    description:
      "Placeholder entry for an LLM evaluation and observability platform once implementation details are finalized.",
    highlights: [],
    techStack: ["Python", "LLMs", "PostgreSQL"],
    overview: "",
    problemStatement: "",
    solution: "",
    architectureSummary: "",
    architectureFlow: [],
    coreFeatures: [],
    lifecycle: [],
    challenges: [],
    decisions: [],
    alternatives: [],
    testingStrategy: [],
    limitations: [],
    futureImprovements: [],
  },
  {
    slug: "certificate-issuance-service",
    title: "Certificate Issuance Service",
    shortTitle: "Certificate Service",
    tagline: "Java service for generating and issuing certificates.",
    categories: ["Backend"],
    primaryBadge: "Draft",
    featured: false,
    published: false,
    statusLabel: "Unpublished Draft",
    description:
      "Placeholder entry ready to be published once implementation write-up and documentation are confirmed.",
    highlights: [],
    techStack: ["Java"],
    githubUrl: "https://github.com/CharanTej11/certificate-service",
    overview: "",
    problemStatement: "",
    solution: "",
    architectureSummary: "",
    architectureFlow: [],
    coreFeatures: [],
    lifecycle: [],
    challenges: [],
    decisions: [],
    alternatives: [],
    testingStrategy: [],
    limitations: [],
    futureImprovements: [],
  },
];

export const publishedProjects = projects.filter((p) => p.published);

export function getProjectBySlug(slug: string): Project | undefined {
  return publishedProjects.find((p) => p.slug === slug);
}
