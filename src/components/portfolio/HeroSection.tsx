import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowDownRight, Briefcase, MapPin, MessageCircle } from "lucide-react";
import mohanadPhoto from "@/assets/mohanad.webp.asset.json";
import { Button } from "@/components/ui/button";
import { STATS, buildWhatsAppUrl } from "@/data/portfolio";
import type { AppLanguage } from "@/i18n/config";
import { HeroCanvasWrapper } from "@/components/portfolio/HeroCanvasWrapper";
import { TiltCard3D } from "@/components/portfolio/TiltCard3D";

interface HeroSectionProps {
  lang: AppLanguage;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const { t } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl(lang);

  return (
    <section id="hero" className="relative overflow-hidden border-b border-border bg-royal-radial">
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60"
        aria-hidden="true"
      />
      <HeroCanvasWrapper />

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-normal text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span className="text-foreground/90">{t("hero.eyebrow")}</span>
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-normal text-foreground sm:text-[3.25rem] lg:text-[3.75rem]">
              {t("hero.nameFirst")}{" "}
              <span className="bg-gradient-to-b from-foreground via-foreground/95 to-foreground/75 bg-clip-text text-transparent">
                {t("hero.nameLast")}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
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

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Button asChild variant="premium" className="h-12 rounded-full px-6 font-semibold">
                <a href="#projects">
                  <span>{t("hero.ctaWork")}</span>
                  <ArrowDownRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="glass" className="h-12 rounded-full px-6 font-semibold">
                <a href="#contact">
                  <span>{t("hero.ctaHire")}</span>
                </a>
              </Button>
              <Button asChild variant="glass" className="h-12 rounded-full px-5 font-semibold">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span>{t("hero.ctaWhatsApp")}</span>
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-52 sm:w-64 lg:w-72">
              <TiltCard3D maxTilt={6} className="rounded-xl">
                <div className="card-surface shadow-royal-glow relative overflow-hidden rounded-xl p-1.5">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface">
                    <img
                      src={mohanadPhoto.url}
                      alt={t("hero.photoAlt")}
                      width={320}
                      height={400}
                      fetchPriority="high"
                      className="size-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </TiltCard3D>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 lg:mt-12 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.labelKey}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard3D maxTilt={4} className="h-full rounded-xl">
                <div className="bento-card bento-card-hover h-full rounded-xl p-4 sm:p-5">
                  <p className="font-display text-3xl font-semibold tracking-normal text-foreground sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs leading-snug text-muted-foreground sm:text-sm">
                    {t(stat.labelKey)}
                  </p>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
