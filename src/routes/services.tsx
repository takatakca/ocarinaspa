import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { SERVICE_TYPES } from "@/data/quebecMunicipalities";
import { Stethoscope, Wrench, Sun, Snowflake, Droplets } from "lucide-react";
import { altLinks } from "@/lib/seo";

const icons: Record<string, typeof Stethoscope> = {
  "reparation-spa": Stethoscope,
  "installation-spa": Wrench,
  "ouverture-spa": Sun,
  "fermeture-spa": Snowflake,
  "entretien-spa": Droplets,
};

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services de spa au Québec — Ocarina Spa" },
      {
        name: "description",
        content:
          "Tous nos services de spa au Québec : réparation, installation, ouverture, fermeture et entretien à domicile par des experts.",
      },
      { property: "og:title", content: "Nos services de spa au Québec" },
      {
        property: "og:description",
        content:
          "Réparation, installation, ouverture, fermeture, entretien à domicile dans les zones desservies au Québec.",
      },
    ],
    links: altLinks({ path: "/services", enPath: null }),
  }),
  component: Services,
});

function Services() {
  return (
    <Layout>
      <section className="bg-surface py-16">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Nos services
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Service complet à domicile dans les zones desservies au Québec, par une équipe
            spécialisée.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICE_TYPES.map((s) => {
          const Icon = icons[s.slug] ?? Wrench;
          return (
            <Link
              key={s.slug}
              to="/villes"
              search={{ service: s.slug }}
              className="group bg-card border border-border rounded-xl p-6 hover:border-brand hover:shadow-lg transition-all"
            >
              <Icon className="w-10 h-10 text-brand" strokeWidth={1.75} />
              <h2
                lang={s.category === "spa-en" ? "en-CA" : "fr-CA"}
                className="mt-4 font-display text-xl font-semibold text-foreground"
              >
                {s.label}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Confirmez la disponibilité de ce service dans votre ville avant le rendez-vous.
              </p>
              <span className="mt-4 inline-block text-brand text-sm font-semibold group-hover:underline">
                Choisir une ville →
              </span>
            </Link>
          );
        })}
      </section>
    </Layout>
  );
}
