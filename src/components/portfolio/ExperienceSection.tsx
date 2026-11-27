import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";

export function ExperienceSection() {
  const { t } = useTranslation();

  return (
    <section id="experience" className="border-b border-border bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="glass-panel inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-accent">
            {t("experience.eyebrow")}
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {t("experience.heading")}
          </h2>
        </motion.div>

        <div className="relative mt-12 max-w-4xl space-y-5 before:absolute before:bottom-4 before:start-3 before:top-4 before:w-px before:bg-border-strong sm:ps-9">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="bento-card bento-card-hover relative rounded-3xl p-6 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="hidden h-3 w-3 rounded-full border-2 border-primary bg-background shadow-royal-glow sm:absolute sm:-start-[2.625rem] sm:top-8 sm:block"
              />

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-lg font-bold text-foreground">{t(item.roleKey)}</h3>
                  {item.badgeKey && (
                    <span className="rounded-full border border-primary/35 bg-primary/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                      {t(item.badgeKey)}
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-subtle-foreground">{t(item.periodKey)}</span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-foreground/80">{t(item.orgKey)}</p>

              <ul className="mt-4 space-y-2">
                {item.bulletKeys.map((bulletKey) => (
                  <li
                    key={bulletKey}
                    className="relative ps-4 text-sm leading-relaxed text-muted-foreground before:absolute before:start-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
                  >
                    {t(bulletKey)}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}