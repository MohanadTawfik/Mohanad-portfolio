import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Check, Clock, Copy, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { PROFILE, buildWhatsAppUrl } from "@/data/portfolio";
import type { AppLanguage } from "@/i18n/config";

interface ContactSectionProps {
  lang: AppLanguage;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>("--:--");
  const whatsappUrl = buildWhatsAppUrl(lang);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat(lang === "ar" ? "ar-YE" : "en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: PROFILE.timezone,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime("UTC+3");
      }
    };
    updateClock();
    const intervalId = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(intervalId);
  }, [lang]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-royal-radial py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="glass-panel rounded-[2rem] p-6 sm:p-12"
        >
          <div className="max-w-2xl">
            <p className="glass-panel inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-accent">
              {t("contact.eyebrow")}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {t("contact.heading")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t("contact.subtitle")}
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Prominent WhatsApp Direct CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-2xl bg-cta px-6 py-5 text-cta-foreground transition-transform hover:-translate-y-1 md:col-span-2 lg:col-span-1"
            >
              <div className="flex items-center justify-between">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span dir="ltr" className="font-mono text-xs font-semibold">
                  {PROFILE.phoneDisplay}
                </span>
              </div>
              <div className="mt-6">
                <p className="inline-flex items-center gap-1.5 text-base font-bold">
                  <span>{t("contact.whatsappCta")}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </p>
                <p className="mt-1 text-xs font-medium opacity-75">
                  {t("contact.whatsappSub")}
                </p>
              </div>
            </a>

            {/* Email Card with one-click copy */}
            <div className="bento-card bento-card-hover flex flex-col justify-between rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t("a11y.copyEmail")}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-glass px-3 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-glass-strong"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                      <span>{t("contact.copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t("contact.copyAction")}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="mt-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-subtle-foreground">
                  {t("contact.emailLabel")}
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  dir="ltr"
                  className="mt-1.5 block break-all font-mono text-xs font-semibold text-foreground hover:text-accent"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card bento-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <Linkedin className="h-5 w-5 text-accent" aria-hidden="true" />
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </div>
              <div className="mt-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-subtle-foreground">
                  {t("contact.linkedinLabel")}
                </p>
                <p dir="ltr" className="mt-1.5 font-mono text-xs font-semibold text-foreground">
                  {PROFILE.linkedinDisplay}
                </p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card bento-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <Github className="h-5 w-5 text-accent" aria-hidden="true" />
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </div>
              <div className="mt-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-subtle-foreground">
                  GitHub
                </p>
                <p dir="ltr" className="mt-1.5 font-mono text-xs font-semibold text-foreground">
                  @{PROFILE.githubUsername}
                </p>
              </div>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
            <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>{t("contact.localTime")}:</span>
            <strong dir="ltr" className="text-foreground">
              {localTime}
            </strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}