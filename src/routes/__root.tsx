import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { pageLanguage } from "@/lib/page-language";
import { Toaster } from "@/components/ui/sonner";
import { PrivacyConsentBanner } from "@/components/PrivacyConsentBanner";
import { SITE } from "@/site.config";
import { jsonLdScript, websiteJsonLd } from "@/seo/jsonld";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La page demandée n’existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Retour à l’accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ocarina Spa Québec — Réparation de spas" },
      {
        name: "description",
        content:
          "Spécialiste en réparation, installation, ouverture, fermeture et entretien de spas. Service à domicile dans les zones desservies au Québec.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "format-detection", content: "telephone=yes" },
      { property: "og:title", content: "Ocarina Spa Québec — Réparation et installation de spas" },
      { name: "twitter:title", content: "Ocarina Spa Québec — Réparation et installation de spas" },
      {
        property: "og:description",
        content:
          "Spécialiste en réparation, installation, ouverture, fermeture et entretien de spas. Service à domicile dans les zones desservies au Québec.",
      },
      {
        name: "twitter:description",
        content:
          "Spécialiste en réparation, installation, ouverture, fermeture et entretien de spas. Service à domicile dans les zones desservies au Québec.",
      },
      { property: "og:image", content: "https://ocarinaspa.ca/ocarina-logo.png" },
      { name: "twitter:image", content: "https://ocarinaspa.ca/ocarina-logo.png" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: SITE.locale },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    // WebSite node only: pages already emit the LocalBusiness node (@id …/#business, src/lib/seo.ts).
    scripts: [jsonLdScript({ ...websiteJsonLd(), publisher: { "@id": `${SITE.url}/#business` } })],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const language = useRouterState({ select: (state) => pageLanguage(state.location.pathname) });
  return (
    <html lang={language}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <PrivacyConsentBanner />
        <Toaster />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
