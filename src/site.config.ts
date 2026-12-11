/**
 * Public site facts used by the SEO + consent kit.
 * Unknown facts stay undefined; do not invent provider, social or business claims.
 */
import { SITE as BRAND } from "@/lib/seo";

export type SchemaType =
  "Organization" | "LocalBusiness" | "Restaurant" | "NGO" | "SportsOrganization" | "Event";

export type PostalAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
};

export type SiteConfig = {
  /** Public business name. */
  name: string;
  /** Legal name if different. */
  legalName?: string | undefined;
  /** Real production origin, no trailing slash. */
  url: string;
  /** <html lang>. French first (Québec). */
  lang: "fr-CA";
  /** Open Graph locale. */
  locale: "fr_CA";
  defaultTitle: string;
  defaultDescription: string;
  /** Default share image: path under /public or absolute URL. */
  ogImage?: string | undefined;
  /** Logo: path under /public or absolute URL. */
  logo?: string | undefined;
  schemaType: SchemaType;
  email?: string | undefined;
  /** E.164 telephone. */
  phone?: string | undefined;
  address?: PostalAddress | undefined;
  /** Real social profile URLs only. */
  sameAs: string[];
  /** Privacy policy route. */
  privacyPath?: string | undefined;
  /** Law 25 privacy officer. */
  privacyOfficer: { name?: string | undefined; email?: string | undefined };
};

export const SITE: SiteConfig = {
  name: BRAND.name,
  legalName: BRAND.legalName,
  url: BRAND.domain,
  lang: "fr-CA",
  locale: "fr_CA",
  defaultTitle: "Ocarina Spa Québec — Réparation de spas",
  defaultDescription:
    "Spécialiste en réparation, installation, ouverture, fermeture et entretien de spas. Service à domicile dans les zones desservies au Québec.",
  ogImage: "/ocarina-logo.png",
  logo: "/ocarina-logo.png",
  schemaType: "LocalBusiness",
  email: BRAND.email,
  phone: BRAND.phoneTel,
  address: {
    streetAddress: BRAND.address.street,
    addressLocality: BRAND.address.city,
    addressRegion: BRAND.address.region,
    postalCode: BRAND.address.postalCode,
    addressCountry: BRAND.address.country,
  },
  sameAs: [],
  privacyPath: "/confidentialite",
  privacyOfficer: { name: "Pierre Lévesque", email: BRAND.email },
};
