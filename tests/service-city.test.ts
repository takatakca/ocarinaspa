import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { SERVICE_TYPES, type ServiceSlug } from "@/data/quebecMunicipalities";
import { cityRoute, requestService, selectedService, serviceSearch } from "@/lib/service-city";

const requestLabels = {
  "reparation-spa": "Réparation de spa",
  "entretien-spa": "Entretien de spa",
  "vente-spa": "Vente de spa",
  "installation-spa": "Installation de spa",
  "ouverture-spa": "Ouverture de spa",
  "fermeture-spa": "Fermeture de spa",
  "pieces-spa": "Pièces et accessoires",
  "hot-tub-repair": "Réparation de spa",
  "hot-tub-maintenance": "Entretien de spa",
  "ouverture-piscine": "Ouverture de piscine",
  "fermeture-piscine": "Fermeture de piscine",
  "nettoyage-piscine": "Nettoyage de piscine",
  "entretien-piscine": "Entretien de piscine",
} satisfies Record<ServiceSlug, string>;

describe("city and service selection", () => {
  it("covers the complete catalogue without duplicate slugs", () => {
    const slugs = SERVICE_TYPES.map((service) => service.slug);
    expect(slugs.sort()).toEqual(Object.keys(requestLabels).sort());
  });

  it("offers every request value in the selector and keeps the service in the cities breadcrumb", () => {
    const component = (name: string) =>
      readFileSync(resolve("src/components", name + ".tsx"), "utf8");
    const form = component("ServiceRequestForm");
    const options = form.slice(form.indexOf("const SERVICES"), form.indexOf("const URGENCY"));
    for (const { slug } of SERVICE_TYPES) {
      expect(options).toContain(`value: "${requestService(slug)}"`);
    }
    const page = component("CityServicePage");
    expect(page).toContain("defaultService={requestService(service.slug)}");
    expect(page).toContain("search={{ service: service.slug }}");
  });

  for (const service of SERVICE_TYPES) {
    const { slug } = service;
    it(`preserves ${slug} through search, local routing and the request label`, () => {
      const search = serviceSearch({ service: slug, unrelated: "ignore" });
      expect(search).toStrictEqual({ service: slug });
      const selected = selectedService(search);
      expect(selected).toBe(service);
      expect(requestService(selected.slug)).toBe(requestLabels[slug]);

      const route = cityRoute(selected.slug);
      expect(route).toBe(`/${slug}/$ville`);
      const source = readFileSync(resolve("src/routes", `${slug}.$ville.tsx`), "utf8");
      expect(source.match(/createFileRoute\(\s*["']([^"']+)["']/)?.[1]).toBe(route);
    });
  }

  it("defaults to spa repair for missing, malformed or unknown service selections", () => {
    expect(selectedService(serviceSearch({})).slug).toBe("reparation-spa");
    for (const service of [
      undefined,
      null,
      "",
      123,
      ["vente-spa"],
      { slug: "vente-spa" },
      "VENTE-SPA",
      " vente-spa ",
      "vente-spa/montreal",
      "unknown",
      "constructor",
      "__proto__",
    ]) {
      const search = serviceSearch({ service });
      expect(search).toStrictEqual({});
      expect(selectedService(search).slug).toBe("reparation-spa");
    }
  });
});
