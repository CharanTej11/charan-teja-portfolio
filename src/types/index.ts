export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ResumeOption {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  filename: string;
  href: string;
  focusAreas: string[];
}

export interface Profile {
  fullName: string;
  displayName: string;
  initials: string;
  brandMark: string;
  title: string;
  specializations: string[];
  experienceDuration: string;
  location: string;
  locationShort: string;
  availability: string;
  employmentStatus: string;
  email: string;
  phone: string;
  showPhone: boolean;
  githubUsername: string;
  social: SocialLinks;
  targetRoles: string[];
  heroDescription: string;
  aboutSubheading: string;
  aboutParagraphs: string[];
  aboutPillars: AboutPillar[];
  resumes: ResumeOption[];
}

export interface AboutPillar {
  title: string;
  description: string;
  icon: "server" | "sparkles" | "workflow" | "layers" | "code" | "compass";
  accent: "sky" | "indigo" | "emerald";
  span?: string;
}

export interface HighlightStat {
  id: string;
  value: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  ordinal?: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  totalExperience: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  type: "full-time" | "internship";
}

export type ProjectCategory =
  | "All"
  | "Backend"
  | "Full Stack"
  | "Generative AI";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  role: string;
  x: number;
  y: number;
  accent?: "sky" | "indigo" | "emerald" | "slate";
}

export interface EngineeringDecision {
  title: string;
  rationale: string;
  tradeoff: string;
}

export interface ChallengeItem {
  title: string;
  description: string;
  resolution: string;
}

export interface ProjectLifecycleStep {
  step: number;
  stage: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  categories: Exclude<ProjectCategory, "All">[];
  primaryBadge: string;
  featured: boolean;
  published: boolean;
  statusLabel: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  interactiveDemo?: "workflow" | "rag";
  overview: string;
  problemStatement: string;
  solution: string;
  architectureSummary: string;
  architectureFlow: { label: string; detail: string }[];
  secondaryArchitectureFlow?: { label: string; detail: string }[];
  secondaryArchitectureLabel?: string;
  coreFeatures: string[];
  lifecycle: ProjectLifecycleStep[];
  challenges: ChallengeItem[];
  decisions: EngineeringDecision[];
  alternatives: { option: string; reason: string }[];
  testingStrategy: string[];
  limitations: string[];
  futureImprovements: string[];
}

export type ExperienceLevel =
  | "Professional"
  | "Project"
  | "Foundational";

export interface SkillItem {
  name: string;
  iconKey?: string;
  level: ExperienceLevel;
  priority?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  duration: string;
  cgpa: string;
  location: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  highlight: string;
  highlightLabel: string;
  description: string;
  organization: string;
  icon: "trophy" | "award";
}

export interface GitHubProfileData {
  login: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  bio: string | null;
}

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
}

export interface GitHubActivityItem {
  id: string;
  type: string;
  repoName: string;
  summary: string;
  createdAt: string;
}

export interface GitHubDataPayload {
  status: "ok" | "rate_limited" | "error";
  profile: GitHubProfileData | null;
  repos: GitHubRepoItem[];
  recentActivity: GitHubActivityItem[];
  fetchedAt: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field
}
