import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Cpu, Database, Layout, Server, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

const CATEGORY_ICONS: Record<SkillCategory["id"], typeof Layout> = {
  frontend: Layout,
  backend: Server,
  ai: Cpu,
  databases: Database,
  devops: Wrench,
};

export function SkillsSection() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="border-b border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="glass-panel inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-accent">
            {t("skills.eyebrow")}
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {t("skills.heading")}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("skills.subtitle")}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            const spanClass = idx < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`bento-card bento-card-hover rounded-3xl p-6 sm:p-7 ${spanClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-glass text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-foreground">{t(category.titleKey)}</h3>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      dir="ltr"
                      className="rounded-full border border-border bg-background/75 px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}