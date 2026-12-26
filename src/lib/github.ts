import type {
  GitHubActivityItem,
  GitHubDataPayload,
  GitHubRepoItem,
} from "@/types";

interface RawGitHubUser {
  login: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
}

interface RawGitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    commits?: { message: string }[];
    ref_type?: string;
    action?: string;
  };
}

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

function getCacheKey(username: string): string {
  return `portfolio_github_cache_${username}`;
}

function readCached(username: string): GitHubDataPayload | null {
  try {
    const raw = window.sessionStorage.getItem(getCacheKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GitHubDataPayload;
    const age = Date.now() - new Date(parsed.fetchedAt).getTime();
    if (Number.isFinite(age) && age < CACHE_TTL_MS && parsed.status === "ok") {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeCache(username: string, payload: GitHubDataPayload): void {
  try {
    window.sessionStorage.setItem(
      getCacheKey(username),
      JSON.stringify(payload)
    );
  } catch {
    // Ignore storage quota or private mode failures
  }
}

function summarizeEvent(event: RawGitHubEvent): string {
  switch (event.type) {
    case "PushEvent": {
      const count = event.payload?.commits?.length ?? 0;
      return count > 0
        ? `Pushed ${count} commit${count === 1 ? "" : "s"}`
        : "Pushed code updates";
    }
    case "CreateEvent":
      return `Created ${event.payload?.ref_type ?? "repository resource"}`;
    case "PullRequestEvent":
      return `${event.payload?.action ? event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1) : "Updated"} a pull request`;
    case "IssuesEvent":
      return `${event.payload?.action ? event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1) : "Updated"} an issue`;
    case "WatchEvent":
      return "Starred a repository";
    case "ForkEvent":
      return "Forked a repository";
    default:
      return event.type.replace(/Event$/, "");
  }
}

export async function fetchGitHubData(
  username: string
): Promise<GitHubDataPayload> {
  if (typeof window !== "undefined") {
    const cached = readCached(username);
    if (cached) return cached;
  }

  const fetchedAt = new Date().toISOString();
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };

  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        { headers }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=10`,
        { headers }
      ),
    ]);

    if (userRes.status === 403 || reposRes.status === 403) {
      return {
        status: "rate_limited",
        profile: null,
        repos: [],
        recentActivity: [],
        fetchedAt,
      };
    }

    if (!userRes.ok || !reposRes.ok) {
      return {
        status: "error",
        profile: null,
        repos: [],
        recentActivity: [],
        fetchedAt,
      };
    }

    const userData = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    const repos: GitHubRepoItem[] = rawRepos
      .filter((r) => !r.fork && !r.archived)
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return (
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        );
      })
      .slice(0, 6)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at,
        topics: r.topics ?? [],
      }));

    let recentActivity: GitHubActivityItem[] = [];
    if (eventsRes.ok) {
      const rawEvents = (await eventsRes.json()) as RawGitHubEvent[];
      recentActivity = rawEvents.slice(0, 5).map((event) => ({
        id: event.id,
        type: event.type,
        repoName: event.repo.name.replace(`${username}/`, ""),
        summary: summarizeEvent(event),
        createdAt: event.created_at,
      }));
    }

    const payload: GitHubDataPayload = {
      status: "ok",
      profile: {
        login: userData.login,
        htmlUrl: userData.html_url,
        publicRepos: userData.public_repos,
        followers: userData.followers,
        following: userData.following,
        bio: userData.bio,
      },
      repos,
      recentActivity,
      fetchedAt,
    };

    if (typeof window !== "undefined") {
      writeCache(username, payload);
    }
    return payload;
  } catch {
    return {
      status: "error",
      profile: null,
      repos: [],
      recentActivity: [],
      fetchedAt,
    };
  }
}
