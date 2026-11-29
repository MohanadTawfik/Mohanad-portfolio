import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { ArrowUp, Github, Languages, Linkedin, Mail, MessageCircle } from "lucide-react";
import { PROFILE, buildWhatsAppUrl } from "@/data/portfolio";
import type { AppLanguage } from "@/i18n/config";

interface FooterProps {
  lang: AppLanguage;
  onToggleLang: () => void;
}

export function Footer({ lang, onToggleLang }: FooterProps) {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(lang);

  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-xs text-muted-foreground sm:text-start">
          {t("footer.copyright", { year })}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-glass text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-glass text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-glass text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-glass text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <Button
            variant="ghost"
            type="button"
            onClick={onToggleLang}
            aria-label={t("a11y.switchLang")}
            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-glass px-3 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-glass-strong"
          >
            <Languages className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>{t("nav.langToggle")}</span>
          </Button>

          <a
            href="#hero"
            aria-label={t("footer.backToTop")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-glass text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
