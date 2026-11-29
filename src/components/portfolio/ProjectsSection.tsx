import { Button } from "@/components/ui/button";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { TiltCard3D } from "@/components/portfolio/TiltCard3D";
import {
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Github,
  Globe,
  Layers,
  Lock,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROJECT_ITEMS, type ProjectCategory, type ProjectItem } from "@/data/portfolio";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; labelKey: string }[] = [
  { value: "all", labelKey: "projects.filters.all" },
  { value: "ai", labelKey: "projects.filters.ai" },
  { value: "erp", labelKey: "projects.filters.erp" },
  { value: "fullstack", labelKey: "projects.filters.fullstack" },
  { value: "mobile", labelKey: "projects.filters.mobile" },
];

const CATEGORY_META: Record<ProjectCategory, { banner: string; Icon: typeof BrainCircuit }> = {
  ai: { banner: "project-banner-ai", Icon: BrainCircuit },
  erp: { banner: "project-banner-erp", Icon: Building2 },
  fullstack: { banner: "project-banner-fullstack", Icon: Layers },
  mobile: { banner: "project-banner-mobile", Icon: Smartphone },
};

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const { t } = useTranslation();
  const { banner, Icon } = CATEGORY_META[project.category];
  const isOpenSource = project.status === "open_source";
  const isFeatured = Boolean(project.featured);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className={isFeatured ? "md:col-span-2" : ""}
    >
      <TiltCard3D maxTilt={isFeatured ? 2.2 : 3.2} className="h-full rounded-xl">
        <div
          className={
            isFeatured
              ? "project-card project-card-hover flex h-full flex-col overflow-hidden rounded-xl border-border-strong"
              : "project-card project-card-hover flex h-full flex-col overflow-hidden rounded-xl"
          }
        >
          <div className={`${banner} relative border-b border-border px-5 py-4 sm:px-6`}>
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border-strong bg-background/80 text-accent backdrop-blur-sm">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {isFeatured && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-primary/5 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {t("projects.status.featured")}
                  </span>
                )}
                <span
                  className={
                    isOpenSource
                      ? "inline-flex items-center gap-1.5 rounded-full border border-border bg-glass px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground"
                      : "inline-flex items-center gap-1.5 rounded-full border border-border bg-background/75 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                  }
                >
                  {isOpenSource ? (
                    <Github className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
                  )}
                  {t(`projects.status.${project.status}`)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  dir="ltr"
                  className="rounded-full border border-border-strong bg-background/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-foreground backdrop-blur-sm"
                >
                  {project.metricBadge}
                </span>
                <span className="font-mono text-[11px] text-subtle-foreground">
                  {t(project.periodKey)}
                </span>
              </div>
            </div>
          </div>

          <div
            className={
              isFeatured
                ? "grid flex-1 gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-start"
                : "flex flex-1 flex-col p-5 sm:p-6"
            }
          >
            <div className={isFeatured ? "lg:col-span-7" : ""}>
              <h3 className="text-xl font-bold tracking-normal text-foreground sm:text-[1.3rem]">
                {t(project.titleKey)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                {t(project.summaryKey)}
              </p>

              {!isFeatured && (
                <ul className="mt-4 space-y-2">
                  {project.highlightKeys.map((hKey) => (
                    <li
                      key={hKey}
                      className="relative ps-4 text-sm leading-relaxed text-foreground/90 before:absolute before:start-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
                    >
                      {t(hKey)}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {isFeatured && (
              <div className="border-t border-border pt-5 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
                <ul className="space-y-2.5">
                  {project.highlightKeys.map((hKey) => (
                    <li
                      key={hKey}
                      className="relative ps-4 text-sm leading-relaxed text-foreground/95 before:absolute before:start-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
                    >
                      {t(hKey)}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div
              className={
                isFeatured
                  ? "flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5 lg:col-span-12"
                  : "mt-auto flex flex-col gap-4 pt-6"
              }
            >
              <ul className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    dir="ltr"
                    className="rounded-full border border-border bg-background/75 px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div
                className={
                  isFeatured
                    ? "flex flex-wrap items-center gap-2.5"
                    : "flex flex-wrap items-center justify-between gap-2.5 border-t border-border/70 pt-4"
                }
              >
                {project.githubUrl || project.demoUrl ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border-strong bg-glass px-4 text-xs font-semibold text-foreground transition-colors hover:border-foreground/40 hover:bg-glass-strong"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t("projects.actions.viewCode")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-cta px-4 text-xs font-semibold text-cta-foreground transition-opacity hover:opacity-90"
                      >
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t("projects.actions.liveDemo")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <Lock className="h-3.5 w-3.5 text-accent/80" aria-hidden="true" />
                    {t("projects.actions.privateNote")}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </TiltCard3D>
    </motion.article>
  );
}

export function ProjectsSection() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECT_ITEMS
      : PROJECT_ITEMS.filter((project) => project.category === activeFilter);

  const getCount = (value: FilterValue) =>
    value === "all"
      ? PROJECT_ITEMS.length
      : PROJECT_ITEMS.filter((p) => p.category === value).length;

  return (
    <section id="projects" className="border-b border-border bg-secondary/45 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <p className="section-label">{t("projects.eyebrow")}</p>
            <h2 className="section-heading">{t("projects.heading")}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t("projects.subtitle")}
            </p>
          </motion.div>

          <div
            role="group"
            aria-label={t("projects.eyebrow")}
            className="inline-flex flex-wrap gap-1 rounded-xl border border-border bg-glass p-1"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <Button
                  variant="ghost"
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? "inline-flex h-11 items-center gap-2 rounded-lg bg-cta px-3.5 text-xs font-semibold text-cta-foreground transition-colors"
                      : "inline-flex h-11 items-center gap-2 rounded-lg px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-glass-strong hover:text-foreground"
                  }
                >
                  <span>{t(filter.labelKey)}</span>
                  <span
                    dir="ltr"
                    className={
                      isActive
                        ? "rounded-full bg-cta-foreground/12 px-1.5 py-0.5 font-mono text-[10px] text-cta-foreground"
                        : "rounded-full bg-background/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                    }
                  >
                    {getCount(filter.value)}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
