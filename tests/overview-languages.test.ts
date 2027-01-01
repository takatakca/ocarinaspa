import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { pageLanguage } from "@/lib/page-language";

function source(file: string) {
  return readFileSync(resolve("src", file), "utf8")
    .replace(/"/g, "'")
    .replace(/\s+/g, " ")
    .replace(/\s*([=:+])\s*/g, "$1");
}

describe("overview reading languages", () => {
  it("uses the routed pathname for both the document and the language indicator", () => {
    const shell = source("routes/__root.tsx");
    expect(shell).toContain("<html lang={language}>");
    for (const file of [shell, source("components/Header.tsx")]) {
      expect(file).toMatch(/useRouterState\(\{ select:.*?pageLanguage\(\w+\.location\.pathname\)/);
    }
  });

  it("assigns English and Spanish only to the exact overview paths", () => {
    for (const path of ["/en", "/en/"]) expect(pageLanguage(path)).toBe("en-CA");
    for (const path of ["/es", "/es/"]) expect(pageLanguage(path)).toBe("es");
    for (const path of ["/", "/entretien", "/espace", "/en/contact", "/es/contact", "/spa/en"]) {
      expect(pageLanguage(path)).toBe("fr-CA");
    }
  });

  it.each([
    ["en", "/es", "es"],
    ["es", "/en", "en-CA"],
  ])("links the %s overview to %s in metadata and page content", (locale, target, lang) => {
    const page = source(`routes/${locale}.tsx`);
    const entries = page.match(/\{[^{}]*\}/g) ?? [];
    const href = `href:SITE.domain+'${target}'`;
    const alt = entries.find((item) => item.includes(href) && item.includes("rel:'alternate'"));
    expect(alt).toContain(`hreflang:'${lang}'`);
    const link = page.match(/<Link\b[^>]*>/g)?.find((tag) => tag.includes(` to='${target}'`));
    expect(link).toContain(` lang='${lang}'`);
    expect(link).toContain(` hrefLang='${lang}'`);
  });

  it.each([
    ["Header", "header"],
    ["Footer", "footer"],
    ["StickyCallButton", "div"],
    ["PrivacyConsentBanner", "aside"],
  ])("marks the shared %s content as French", (component, tag) => {
    const markup = source(`components/${component}.tsx`);
    const container = markup.match(new RegExp(`<${tag}\\b[^>]*>`))?.[0];
    expect(container).toContain(" lang='fr-CA'");
  });
});
