import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Assertions are about content, so ignore line wrapping and quote style.
const normalize = (text: string) => text.replace(/\s+/g, " ").replace(/"/g, "'");
const source = (file: string) => normalize(readFileSync(resolve("src", file), "utf8"));
const rootSource = (file: string) => normalize(readFileSync(resolve(file), "utf8"));

describe("language scope is disclosed honestly", () => {
  it("labels the English and Spanish selector options as overviews", () => {
    const header = source("components/Header.tsx");
    expect(header).toContain("English overview");
    expect(header).toContain("Español (resumen)");
    expect(header).toContain("EN/ES : aperçus linguistiques");
  });

  it("explains the remaining French routes on the English overview", () => {
    const page = source("routes/en.tsx");
    expect(page).toContain("Language note:");
    expect(page).toContain("account or payment workflows may still be in French");
    expect(page).toContain("English overview of Ocarina Spa");
  });

  it("explains the remaining French routes on the Spanish overview", () => {
    const page = source("routes/es.tsx");
    expect(page).toContain("Nota sobre el idioma:");
    expect(page).toContain("procesos de cuenta o pago pueden seguir en francés");
    expect(page).toContain("Resumen en español de los servicios móviles");
  });

  it("monitors the two production language overviews for their scope notes", () => {
    const monitor = rootSource("scripts/verify-live-transfer-notices.mjs");
    expect(monitor).toContain("id: 'ocarina-en-overview'");
    expect(monitor).toContain("url: 'https://ocarinaspa.ca/en'");
    expect(monitor).toContain("id: 'ocarina-es-overview'");
    expect(monitor).toContain("url: 'https://ocarinaspa.ca/es'");
    expect(monitor).toContain("Language note:");
    expect(monitor).toContain("Nota sobre el idioma:");
  });

  it("does not describe generated technician artwork as a real Ocarina employee", () => {
    const home = source("routes/index.tsx");
    const english = source("routes/en.tsx");
    const spanish = source("routes/es.tsx");
    expect(home).toContain("alt='Illustration d’un technicien travaillant");
    expect(english).toContain("alt='Illustration of a technician");
    expect(spanish).toContain("alt='Ilustración de un técnico");
    expect(english).not.toContain("alt='Ocarina Spa technician");
    expect(spanish).not.toContain("alt='Técnico de Ocarina Spa");
  });
});
