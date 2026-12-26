import * as React from "react";
import {
  Activity,
  ExternalLink,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import { profile } from "@/data/profile";
import type { GitHubDataPayload } from "@/types";
import { fetchGitHubData } from "@/lib/github";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { formatRelativeDate } from "@/lib/utils";

export function GitHubActivity() {
  const [data, setData] = React.useState<GitHubDataPayload | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    fetchGitHubData(profile.githubUsername)
      .then((payload) => {
        if (active) {
          setData(payload);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setData({
            status: "error",
            profile: null,
            repos: [],
            recentActivity: [],
            fetchedAt: new Date().toISOString(),
          });
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const hasRepos = data?.status === "ok" && data.repos.length > 0;

  return (
    <section
      id="github"
      className="py-20 sm:py-24 border-t border-[var(--border)] bg-[var(--bg-secondary)]/35"
    >
      <div className="portfolio-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <Reveal>
            <SectionHeading
              eyebrow="06 · Open Source & GitHub"
              title="Public GitHub Activity"
              description={`Live snapshot from github.com/${profile.githubUsername}, cached in session storage with automatic fallback.`}
              className="mb-0"
            />
          </Reveal>

          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--card)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>@{profile.githubUsername}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
          </a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" aria-busy="true" aria-label="Loading GitHub repositories">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="surface-card rounded-2xl p-5 h-32 animate-pulse"
              >
                <div className="h-3.5 w-2/5 rounded bg-[var(--border-strong)]" />
                <div className="mt-3 h-2.5 w-4/5 rounded bg-[var(--border)]" />
                <div className="mt-2 h-2.5 w-3/5 rounded bg-[var(--border)]" />
              </div>
            ))}
          </div>
        ) : hasRepos && data?.profile ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card surface-card-hover rounded-2xl p-5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors break-words">
                        {repo.name}
                      </h3>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] opacity-60 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {repo.description || "Public repository on GitHub."}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                    <div className="flex items-center gap-3">
                      {repo.language ? (
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                          <span
                            className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      ) : null}
                      {repo.stars > 0 ? (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      ) : null}
                      {repo.forks > 0 ? (
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      ) : null}
                    </div>
                    <span>{formatRelativeDate(repo.updatedAt)}</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="surface-card rounded-2xl p-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Profile Snapshot
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3">
                    <p className="font-heading text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                      {data.profile.publicRepos}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Public Repos
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3">
                    <p className="font-heading text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                      {data.profile.followers}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Followers
                    </p>
                  </div>
                </div>
              </div>

              {data.recentActivity.length > 0 ? (
                <div className="surface-card rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Activity
                      className="h-3.5 w-3.5 text-[var(--accent-success)]"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Recent Public Events
                    </p>
                  </div>
                  <ul className="space-y-3">
                    {data.recentActivity.map((event) => (
                      <li
                        key={event.id}
                        className="text-xs leading-snug border-l-2 border-[var(--border-strong)] pl-3"
                      >
                        <p className="text-[var(--text-primary)] font-medium">
                          {event.summary}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          {event.repoName} · {formatRelativeDate(event.createdAt)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="surface-card rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                {data?.status === "rate_limited"
                  ? "GitHub API rate limit reached"
                  : "Live GitHub feed temporarily unavailable"}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                You can browse all public repositories and recent activity directly on my GitHub profile.
              </p>
            </div>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#080B12] hover:brightness-110 whitespace-nowrap"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Open GitHub Profile
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
