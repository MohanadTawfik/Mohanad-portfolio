import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="border-b border-border bg-secondary/40 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <p className="section-label">{t("about.eyebrow")}</p>
          <h2 className="section-heading">{t("about.heading")}</h2>
        </motion.div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="bento-card bento-card-hover flex flex-col justify-between rounded-xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <p className="text-base leading-relaxed text-foreground">{t("about.summary")}</p>
              <div className="mt-7 border-t border-border pt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-normal text-accent">
                  {t("about.differentiatorTitle")}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {t("about.differentiatorBody")}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-6">
              <span className="rounded-full border border-border bg-glass px-3.5 py-1.5 text-xs font-medium text-foreground">
                {t("about.langArabic")}
              </span>
              <span className="rounded-full border border-border bg-glass px-3.5 py-1.5 text-xs font-medium text-foreground">
                {t("about.langEnglish")}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="bento-card bento-card-hover rounded-xl p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-accent">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-glass">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-normal">
                  {t("about.educationLabel")}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">{t("about.degree")}</h3>
              <p className="mt-1 text-sm font-medium text-foreground/85">{t("about.university")}</p>
              <p className="mt-2 text-sm text-muted-foreground">{t("about.specialization")}</p>
              <p className="mt-3 font-mono text-xs text-subtle-foreground">
                {t("about.eduPeriod")}
              </p>
            </div>

            <div className="bento-card bento-card-hover rounded-xl border-border p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-accent">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-primary/5">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-normal">
                  {t("about.awardLabel")}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">{t("about.awardTitle")}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{t("about.awardMeta")}</p>
            </div>
          </motion.div>
        </div>

        <div className="bento-card mt-5 rounded-xl p-6 sm:p-7">
          <div className="flex items-center gap-2.5 text-accent">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-normal">
              {t("about.certsLabel")}
            </h3>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert.titleKey}
                className="flex items-baseline justify-between gap-3 border-b border-border px-0 py-3 text-sm"
              >
                <span className="text-foreground/90">{t(cert.titleKey)}</span>
                <span className="shrink-0 font-mono text-xs text-subtle-foreground">
                  {cert.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
