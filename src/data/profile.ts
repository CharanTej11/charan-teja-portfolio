import type { HighlightStat, Profile } from "@/types";

export const profile: Profile = {
  fullName: "Sampangi Charan Teja",
  displayName: "Charan Teja",
  initials: "CT",
  brandMark: "Charan.dev",
  title: "Software Engineer",
  specializations: [
    "Java Backend Developer",
    "Full Stack Developer",
    "Generative AI Engineer",
  ],
  experienceDuration: "1 Year 4 Months",
  location: "Hyderabad, Telangana, India",
  locationShort: "Hyderabad, India",
  availability: "Available for opportunities",
  employmentStatus: "Open to Opportunities · Immediate Joiner",
  email: "charantejasampangi@gmail.com",
  phone: "+91 9542556551",
  showPhone: import.meta.env.VITE_SHOW_PHONE === "true",
  githubUsername: "CharanTej11",
  social: {
    github: "https://github.com/CharanTej11",
    linkedin: "https://linkedin.com/in/charan-teja-7035b8235",
    email: "mailto:charantejasampangi@gmail.com",
  },
  targetRoles: [
    "Software Engineer",
    "Backend Developer",
    "Java Developer",
    "Full Stack Developer",
    "Generative AI Engineer",
    "AI Application Developer",
  ],
  heroDescription:
    "I build backend services, event-driven applications, and AI-powered tools using Java, Spring Boot, Python, and React. At Solera, I contributed to four enterprise modules and developed and enhanced more than 50 REST API endpoints.",
  aboutSubheading: "Building reliable software and exploring applied AI.",
  aboutParagraphs: [
    "I'm a Software Engineer based in Hyderabad with 1 year and 4 months of professional experience at Solera Holdings LLC.",
    "My primary interest lies in backend engineering. I enjoy designing REST APIs, implementing business logic, working with relational databases, and building asynchronous workflows using Java, Spring Boot, and RabbitMQ.",
    "I also have experience developing frontend features with React and integrating them with backend services.",
    "Beyond enterprise application development, I build Generative AI applications using Python, large language models, embeddings, vector search, and Retrieval-Augmented Generation.",
    "I enjoy understanding how systems work internally, exploring design trade-offs, and solving practical engineering problems.",
  ],
  aboutPillars: [
    {
      title: "Backend Engineering",
      description: "Java, Spring Boot, REST APIs, Microservices",
      icon: "server",
      accent: "sky",
    },
    {
      title: "Generative AI",
      description: "LLMs, RAG, Embeddings, Vector Search",
      icon: "sparkles",
      accent: "indigo",
    },
    {
      title: "Event-Driven Systems",
      description: "RabbitMQ, Asynchronous Processing, Idempotency",
      icon: "workflow",
      accent: "emerald",
    },
    {
      title: "Full Stack Development",
      description: "React, JavaScript, API Integration",
      icon: "layers",
      accent: "sky",
    },
    {
      title: "Problem Solving",
      description: "Data Structures, Algorithms, Object-Oriented Design",
      icon: "code",
      accent: "indigo",
    },
    {
      title: "Currently Exploring",
      description: "Distributed Systems, Agentic AI, System Design",
      icon: "compass",
      accent: "emerald",
    },
  ],
  resumes: [
    {
      id: "software-engineer",
      label: "Software Engineer Resume",
      shortLabel: "Resume (PDF)",
      description:
        "Full resume covering Java, Spring Boot, REST APIs, RabbitMQ, SQL Server, React, Python, RAG, and Generative AI.",
      filename: "Charan_Teja_Resume.pdf",
      href: "/resumes/Charan_Teja_Resume.pdf",
      focusAreas: ["Java & Spring Boot", "REST APIs & RabbitMQ", "Python & RAG"],
    },
  ],
};

export const highlights: HighlightStat[] = [
  {
    id: "experience",
    value: "1 Yr 4 Mo",
    label: "Professional Experience",
    detail: "Enterprise software engineering at Solera Holdings LLC",
  },
  {
    id: "apis",
    value: "50+",
    numericTarget: 50,
    suffix: "+",
    label: "REST API Endpoints",
    detail: "Developed and enhanced across backend modules",
  },
  {
    id: "modules",
    value: "4",
    numericTarget: 4,
    label: "Enterprise Modules",
    detail: "Backend, database, messaging & UI contributions",
  },
  {
    id: "rank",
    value: "297th",
    numericTarget: 297,
    ordinal: "th",
    label: "Smart Interviews Rank",
    detail: "Competitive DSA & problem-solving leaderboard",
  },
  {
    id: "participants",
    value: "35,000+",
    numericTarget: 35000,
    suffix: "+",
    label: "Smart Interviews Participants",
    detail: "Total cohort benchmarked against",
  },
];
