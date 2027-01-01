import { findServiceBySlug, SERVICE_TYPES, type ServiceSlug } from "@/data/quebecMunicipalities";

type ServiceSearch = { service?: ServiceSlug };

// Only catalogue values may select a destination. Direct /villes links keep
// their previous repair destination, even with an obsolete query parameter.
export function serviceSearch(input: Record<string, unknown>): ServiceSearch {
  const service = typeof input.service === "string" && findServiceBySlug(input.service);
  return service ? { service: service.slug } : {};
}

export function selectedService(search: ServiceSearch) {
  return findServiceBySlug(search.service ?? "reparation-spa") ?? SERVICE_TYPES[0];
}

export function cityRoute(service: ServiceSlug) {
  return `/${service}/$ville` as const;
}

// Requests use the same French option values regardless of display language.
export function requestService(service: ServiceSlug) {
  switch (service) {
    case "hot-tub-repair":
      return "Réparation de spa";
    case "hot-tub-maintenance":
      return "Entretien de spa";
    case "pieces-spa":
      return "Pièces et accessoires";
    default:
      return selectedService({ service }).label;
  }
}
