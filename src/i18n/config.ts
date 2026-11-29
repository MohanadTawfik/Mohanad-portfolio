import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { translations } from "./translations";

export type AppLanguage = "en" | "ar";

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: translations,
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
}

export function applyDocumentLanguage(lang: AppLanguage) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  try {
    window.localStorage.setItem("portfolio-lang", lang);
  } catch {
    // Ignore storage restriction in private browsing
  }
}

export default i18n;
