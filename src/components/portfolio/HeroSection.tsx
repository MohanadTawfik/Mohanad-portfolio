import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowDownRight, Briefcase, MapPin, MessageCircle } from "lucide-react";
// import mohanadPhoto from "@/assets/mohanad.webp.asset.json";
import mohanadPhoto from "@/assets/mohanad.webp";
import { STATS, buildWhatsAppUrl } from "@/data/portfolio";
import type { AppLanguage } from "@/i18n/config";

interface HeroSectionProps {
  lang: AppLanguage;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const { t } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl(lang);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border bg-royal-radial"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <p className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span className="text-foreground/90">{t("hero.eyebrow")}</span>
            </p>

            <h1 className="mt-7 text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem]">
              {t("hero.nameFirst")}{" "}
              <span className="bg-gradient-to-b from-foreground via-foreground/85 to-muted-foreground bg-clip-text text-transparent">
                {t("hero.nameLast")}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("hero.valueProp")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {t("hero.availableBadge")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {t("hero.locationLabel")}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-cta px-6 text-sm font-semibold text-cta-foreground transition-transform hover:-translate-y-0.5"
              >
                <span>{t("hero.ctaWork")}</span>
                <ArrowDownRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="glass-panel inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-foreground transition-colors hover:border-border-strong hover:bg-glass-strong"
              >
                <span>{t("hero.ctaHire")}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-success/30 bg-success/10 px-5 text-sm font-semibold text-foreground transition-colors hover:border-success/60 hover:bg-success/20"
              >
                <MessageCircle className="h-4 w-4 text-success" aria-hidden="true" />
                <span>{t("hero.ctaWhatsApp")}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-64 sm:w-72 lg:w-80">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-primary/15 blur-3xl"
              />

              <div className="glass-panel relative rounded-[2rem] p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-border bg-surface">
                  <img
                    // src={mohanadPhoto.url}
                    src={mohanadPhoto}
                    alt={t("hero.photoAlt")}
                    width={320}
                    height={400}
                    fetchPriority="high"
                    className="size-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-primary/10"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.labelKey} className="bento-card bento-card-hover rounded-2xl p-5 sm:p-6">
              <p className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs leading-snug text-muted-foreground sm:text-sm">
                {t(stat.labelKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}