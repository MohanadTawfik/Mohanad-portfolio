import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { I18nextProvider, useTranslation } from "react-i18next";
import i18n, { applyDocumentLanguage, type AppLanguage } from "@/i18n/config";
import { PROFILE } from "@/data/portfolio";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { GithubSection } from "@/components/portfolio/GithubSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgressBar } from "@/components/portfolio/ScrollProgressBar";

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "#person",
      name: PROFILE.fullNameEn,
      jobTitle: "Full-Stack Developer — AI Agents & Automation",
      email: `mailto:${PROFILE.email}`,
      telephone: `+${PROFILE.whatsappDigits}`,
      sameAs: [PROFILE.linkedinUrl, PROFILE.githubUrl],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Taiz University",
        department: "Faculty of Computer and Information Technology",
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: PROFILE.countryCode,
      },
      knowsLanguage: ["ar", "en"],
      knowsAbout: [
        "Full-Stack Development",
        "AI Agents",
        "Workflow Automation",
        "Arabic NLP",
        "REST APIs",
        "Python",
        "React.js",
        "Laravel",
        "FastAPI",
        "Flutter",
      ],
      award:
        "2nd Place Winner — Front-end Web Hackathon 2 (National UI/UX Competition, Yemen, 2024)",
    },
    {
      "@type": "ProfilePage",
      "@id": "#profile",
      mainEntity: { "@id": "#person" },
      inLanguage: ["en", "ar"],
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mohanad Tawfik Sultan Abdulaziz — Full-Stack Developer & AI Automation" },
      {
        name: "description",
        content:
          "Portfolio of Mohanad Tawfik Sultan Abdulaziz, Full-Stack Developer & Software Engineer building production web apps, REST APIs, ERP systems, and AI agent automation pipelines.",
      },
      { name: "geo.region", content: "YE" },
      { name: "geo.placename", content: "Taiz, Yemen" },
      {
        property: "og:title",
        content: "Mohanad Tawfik Sultan Abdulaziz — Full-Stack Developer",
      },
      {
        property: "og:description",
        content:
          "Full-Stack Developer & Software Engineer shipping AI automation pipelines, REST APIs, ERP suites, and scalable web/mobile systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "twitter:title",
        content: "Mohanad Tawfik Sultan Abdulaziz — Full-Stack Developer",
      },
      {
        name: "twitter:description",
        content:
          "Full-Stack Developer specializing in AI agents, Arabic NLP, REST APIs, and production web & mobile systems.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(PERSON_JSON_LD),
      },
    ],
  }),
  component: PortfolioRoute,
});

function PortfolioContent() {
  const { t } = useTranslation();
  const [lang, setLang] = useState<AppLanguage>("en");

  useEffect(() => {
    let initial: AppLanguage = "en";
    try {
      const saved = window.localStorage.getItem("portfolio-lang");
      if (saved === "ar" || saved === "en") {
        initial = saved;
      }
    } catch {
      // Default to English
    }
    setLang(initial);
    void i18n.changeLanguage(initial);
    applyDocumentLanguage(initial);
  }, []);

  function handleToggleLang() {
    const next: AppLanguage = lang === "en" ? "ar" : "en";
    setLang(next);
    void i18n.changeLanguage(next);
    applyDocumentLanguage(next);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t("a11y.skipToContent")}
      </a>

      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection lang={lang} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <GithubSection />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} onToggleLang={handleToggleLang} />
    </div>
  );
}

function PortfolioRoute() {
  return (
    <I18nextProvider i18n={i18n}>
      <MotionConfig reducedMotion="user">
        <PortfolioContent />
      </MotionConfig>
    </I18nextProvider>
  );
}
