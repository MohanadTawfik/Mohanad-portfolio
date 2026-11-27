import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, ExternalLink, GitFork, Github, Globe, Star } from "lucide-react";
import {
  GITHUB_REPO_DESCRIPTIONS,
  PROFILE,
  PUBLIC_GITHUB_FALLBACK,
  type PublicRepoFallback,
} from "@/data/portfolio";

interface GithubUserStats {
  public_repos: number;
  followers: number;
}

interface GithubRepoApi {
  name: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  private?: boolean;
  size?: number;
}

function getLanguageDotClass(language: string | null): string {
  switch (language) {
    case "C#":
      return "bg-chart-1";
    case "PHP":
      return "bg-chart-4";
    case "Dart":
      return "bg-chart-2";
    case "JavaScript":
    case "TypeScript":
      return "bg-chart-3";
    default:
      return "bg-chart-5";
  }
}

function formatPushedDate(iso: string | undefined, lang: "en" | "ar"): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-YE" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function GithubSection() {
  const { t, i18n } = useTranslation();
  const lang: "en" | "ar" = i18n.language === "ar" ? "ar" : "en";
  const [repos, setRepos] = useState<PublicRepoFallback[]>(PUBLIC_GITHUB_FALLBACK);
  const [stats, setStats] = useState<GithubUserStats | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5500);

    async function loadPublicGithub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=30`,
            { signal: controller.signal },
          ),
        ]);

        if (userRes.ok) {
          const userData = (await userRes.json()) as Partial<GithubUserStats>;
          if (typeof userData.public_repos === "number") {
            setStats({
              public_repos: userData.public_repos,
              followers: userData.followers ?? 0,
            });
          }
        }

        if (reposRes.ok) {
          const repoList = (await reposRes.json()) as GithubRepoApi[];
          const publicOwn = repoList
            .filter((repo) => !repo.fork && !repo.private && (repo.size ?? 1) > 0)
            .slice(0, 6)
            .map((repo) => ({
              name: repo.name,
              language: repo.language,
              description: repo.description,
              homepage: repo.homepage,
              stargazers_count: repo.stargazers_count,
              forks_count: repo.forks_count,
              pushed_at: repo.pushed_at,
            }));
          if (publicOwn.length > 0) {
            setRepos(publicOwn);
            setUsedFallback(false);
            return;
          }
        }
        setUsedFallback(true);
      } catch {
        setUsedFallback(true);
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    void loadPublicGithub();
    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return (
    <section id="github" className="border-b border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <p className="glass-panel inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-accent">
              {t("github.eyebrow")}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {t("github.heading")}
            </h2>
            <p className="mt-4 text-sm text-muted-foreground sm:text-base">
              {t("github.subtitle")}
            </p>
          </motion.div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold text-foreground transition-colors hover:border-border-strong hover:bg-glass-strong"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>{t("github.viewProfile")}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Public Contribution Graph + Profile Stats */}
        <div className="bento-card mt-10 rounded-3xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              {t("github.contributionTitle")}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {stats && (
                <>
                  <span className="rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-xs text-foreground">
                    {t("github.reposLabel")}: {stats.public_repos}
                  </span>
                  <span className="rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-xs text-foreground">
                    {t("github.followersLabel")}: {stats.followers}
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-background/80 p-4">
            <img
              src={`https://ghchart.rshah.org/a970ff/${PROFILE.githubUsername}`}
              alt={t("github.contributionAlt")}
              loading="lazy"
              className="mx-auto min-w-[640px] rounded-md opacity-95 invert-[0.91] hue-rotate-180"
            />
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => {
            const curatedDesc = GITHUB_REPO_DESCRIPTIONS[repo.name]?.[lang];
            const summary =
              curatedDesc ??
              (repo.description && repo.description.length > 16
                ? repo.description
                : t("github.visitRepo"));
            const updatedDate = formatPushedDate(repo.pushed_at, lang);

            return (
              <article
                key={repo.name}
                className="project-card project-card-hover group flex flex-col rounded-xl p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={`${PROFILE.githubUrl}/${encodeURIComponent(repo.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-accent hover:underline"
                  >
                    <span>{repo.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-success/35 bg-success/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-success transition-colors hover:bg-success/20"
                    >
                      <Globe className="h-2.5 w-2.5" aria-hidden="true" />
                      {t("github.liveLabel")}
                    </a>
                  )}
                </div>

                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 font-mono text-[11px] text-muted-foreground">
                  <div dir="ltr" className="flex flex-wrap items-center gap-3">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 text-foreground/90">
                        <span
                          className={`h-2 w-2 rounded-full ${getLanguageDotClass(repo.language)}`}
                          aria-hidden="true"
                        />
                        {repo.language}
                      </span>
                    )}
                    {typeof repo.stargazers_count === "number" && (
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                    )}
                    {typeof repo.forks_count === "number" && (
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    )}
                  </div>
                  {updatedDate && (
                    <span className="text-[10px] text-muted-foreground/90">{updatedDate}</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {usedFallback && (
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            {t("github.fallbackNotice")}
          </p>
        )}
      </div>
    </section>
  );
}