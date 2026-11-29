import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, PROFILE, PROJECT_ITEMS } from "@/data/portfolio";
import { translations } from "@/i18n/translations";

function collectKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return collectKeys(value as Record<string, unknown>, path);
    }
    return [path];
  });
}

describe("Portfolio data & security invariants", () => {
  it("builds a valid WhatsApp wa.me link with localized pre-filled message", () => {
    const enUrl = buildWhatsAppUrl("en");
    const arUrl = buildWhatsAppUrl("ar");
    expect(enUrl).toMatch(new RegExp(`^https://wa\\.me/${PROFILE.whatsappDigits}\\?text=`));
    expect(arUrl).toMatch(new RegExp(`^https://wa\\.me/${PROFILE.whatsappDigits}\\?text=`));
    expect(enUrl).not.toBe(arUrl);
  });

  it("links public GitHub projects validly while never exposing URLs on private projects", () => {
    const openSourceProjects = PROJECT_ITEMS.filter((p) => p.status === "open_source");
    const privateProjects = PROJECT_ITEMS.filter((p) => p.status.startsWith("private_"));

    expect(openSourceProjects.length).toBeGreaterThanOrEqual(5);
    expect(privateProjects.length).toBeGreaterThanOrEqual(3);

    for (const project of openSourceProjects) {
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/MohanadTawfik\/.+/);
    }
    for (const project of privateProjects) {
      expect(project.githubUrl).toBeUndefined();
      expect(project.demoUrl).toBeUndefined();
    }
  });

  it("keeps complete EN and AR translation key parity", () => {
    const enKeys = collectKeys(translations.en.translation).sort();
    const arKeys = collectKeys(translations.ar.translation).sort();
    expect(arKeys).toEqual(enKeys);
  });
});
