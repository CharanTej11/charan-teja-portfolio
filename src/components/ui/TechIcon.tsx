import {
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siGit,
  siGithub,
  siGithubcopilot,
  siHibernate,
  siHtml5,
  siJavascript,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPython,
  siRabbitmq,
  siReact,
  siSpring,
  siSpringboot,
  siSwagger,
} from "simple-icons";
import {
  Bot,
  Boxes,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Grid2x2,
  Layers,
  Network,
  Search,
  Sparkles,
  Terminal,
  Waypoints,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

const SIMPLE_ICON_MAP: Record<string, { path: string; title: string }> = {
  java: siOpenjdk,
  python: siPython,
  javascript: siJavascript,
  cplusplus: siCplusplus,
  c: siC,
  springboot: siSpringboot,
  spring: siSpring,
  hibernate: siHibernate,
  postgresql: siPostgresql,
  rabbitmq: siRabbitmq,
  react: siReact,
  html5: siHtml5,
  css3: siCss,
  docker: siDocker,
  git: siGit,
  github: siGithub,
  swagger: siSwagger,
  postman: siPostman,
  githubcopilot: siGithubcopilot,
};

interface TechIconProps {
  iconKey?: string;
  className?: string;
}

export function TechIcon({ iconKey = "", className = "h-4 w-4" }: TechIconProps) {
  const brand = SIMPLE_ICON_MAP[iconKey];
  if (brand) {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d={brand.path} />
      </svg>
    );
  }

  switch (iconKey) {
    case "sqlserver":
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={className} aria-hidden="true" />;
    case "api":
      return <Waypoints className={className} aria-hidden="true" />;
    case "microservices":
      return <Boxes className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "rag":
      return <FileCode2 className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "vector":
      return <Network className={className} aria-hidden="true" />;
    case "search":
      return <Search className={className} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "bot":
      return <Bot className={className} aria-hidden="true" />;
    case "protocol":
      return <GitBranch className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "async":
      return <Zap className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "grid":
      return <Grid2x2 className={className} aria-hidden="true" />;
    case "spec":
      return <FileCode2 className={className} aria-hidden="true" />;
    case "check":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
