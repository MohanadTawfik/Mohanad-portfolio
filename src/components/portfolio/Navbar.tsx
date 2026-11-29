import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { Languages, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import type { AppLanguage } from "@/i18n/config";

interface NavbarProps {
  lang: AppLanguage;
  onToggleLang: () => void;
}

const NAV_ITEMS = [
  { href: "#about", key: "nav.about" },
  { href: "#skills", key: "nav.skills" },
  { href: "#experience", key: "nav.experience" },
  { href: "#projects", key: "nav.projects" },
  { href: "#github", key: "nav.github" },
  { href: "#contact", key: "nav.contact" },
] as const;

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mobileOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  return (
    <header className="sticky -top-1 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="glass-pill flex h-14 items-center justify-between gap-3 rounded-full px-3 sm:px-4">
          <a
            href="#hero"
            className="group flex min-w-0 items-center gap-2.5 text-foreground "
            aria-label={PROFILE.fullNameEn}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface-elevated font-mono text-[11px] font-semibold tracking-normal text-foreground transition-colors group-hover:border-primary/60 group-hover:text-muted-foreground">
              {PROFILE.initials}
            </span>
            <span className="hidden truncate font-display text-sm font-semibold tracking-normal sm:inline">
              {lang === "ar" ? "مهند عبدالعزيز" : PROFILE.shortNameEn}
            </span>
          </a>

          <nav aria-label={t("a11y.primaryNav")} className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-glass-strong hover:text-foreground"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              variant="ghost"
              type="button"
              onClick={onToggleLang}
              aria-label={t("a11y.switchLang")}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-glass px-3 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-glass-strong"
            >
              <Languages className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <span>{t("nav.langToggle")}</span>
            </Button>

            <a
              href="#contact"
              className="hidden h-9 items-center rounded-full bg-cta px-4 text-xs font-semibold text-cta-foreground transition-opacity hover:opacity-90 sm:inline-flex"
            >
              {t("nav.hireMe")}
            </a>

            <Button
              variant="ghost"
              type="button"
              ref={menuButton}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? t("a11y.closeMenu") : t("a11y.openMenu")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-glass text-foreground lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label={t("a11y.mobileNav")}
            className="glass-pill absolute inset-x-3 top-full mt-2 max-h-[70vh] overflow-y-auto rounded-xl p-2 sm:inset-x-6 lg:hidden"
          >
            <div className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-glass-strong"
                >
                  {t(item.key)}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
