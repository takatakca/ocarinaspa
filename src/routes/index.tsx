import { createFileRoute } from "@tanstack/react-router";
import { TakatakMigrationNotice } from "@/components/TakatakMigrationNotice";
import { Layout } from "@/components/Layout";
import { SpaBrands } from "@/components/SpaBrands";
import { RepairsGrid } from "@/components/RepairsGrid";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CityLinks } from "@/components/CityLinks";
import { ServiceRequestForm } from "@/components/ServiceRequestForm";
import { Link } from "@tanstack/react-router";
import { Phone, CheckCircle2, ClipboardCheck, AlertCircle } from "lucide-react";
import heroTechnician from "@/assets/hero-technicien-ocarina.jpg";
import { SITE, localBusinessSchema, faqSchema, altLinks } from "@/lib/seo";
import { trackPhoneCall, trackQuickSubmission } from "@/lib/gtag";
import { PUBLIC_PHONE } from "@/lib/public-phone";

const FAQS = [
  {
    q: "Réparez-vous toutes les marques de spas ?",
    a: "Nous travaillons sur plusieurs grandes marques présentes au Québec. Envoyez-nous la marque et le modèle pour confirmer la compatibilité.",
  },
  {
    q: "Offrez-vous le service à domicile ?",
    a: "Oui, notre service mobile se déplace dans nos zones desservies au Québec. Confirmez votre ville au moment de la demande.",
  },
  {
    q: "Que faire si mon spa ne chauffe plus ?",
    a: `Appelez-nous au ${PUBLIC_PHONE.display}. C'est l'un des problèmes les plus fréquents (chauffe-eau, sonde, débit) et souvent réparable dès le premier rendez-vous.`,
  },
  {
    q: "Faites-vous l'ouverture et la fermeture de spa ?",
    a: "Oui, nous offrons le service saisonnier d'ouverture et de fermeture (hivernation) de spa.",
  },
  {
    q: "Faites-vous l'entretien et le nettoyage de piscine ?",
    a: "Oui — ouverture, fermeture, nettoyage et entretien de piscine résidentielle.",
  },
  {
    q: "Est-ce que vous desservez ma ville ?",
    a: "Nous desservons l'ensemble du Québec. Consultez la page Villes desservies pour confirmer votre municipalité.",
  },
];

// The owner-approved November notice is the production default. An explicit "false"
// is the reversible rollback; development keeps the original service homepage.
// This survives a Coolify rebuild that forgets the VITE_ build-time flag.
const SHOW_TAKATAK_MIGRATION_NOTICE =
  import.meta.env.VITE_TAKATAK_MIGRATION_NOTICE_HOME === "true" ||
  (import.meta.env.PROD && import.meta.env.VITE_TAKATAK_MIGRATION_NOTICE_HOME !== "false");

export const Route = createFileRoute("/")({
  head: () =>
    SHOW_TAKATAK_MIGRATION_NOTICE
      ? {
          meta: [
            { title: "Notre serveur a déménagé — Ocarina Spa · TAKATAK" },
            {
              name: "description",
              content: "Demandez le transfert de votre site ou domaine vers TAKATAK.CA.",
            },
            { name: "robots", content: "noindex,follow" },
          ],
        }
      : {
          meta: [
            { title: "Ocarina Spa Québec — Réparation et vente de spas" },
            {
              name: "description",
              content: `Réparation, vente, entretien, installation, ouverture et fermeture de spas dans nos zones desservies au Québec. Service à domicile. Appelez le ${PUBLIC_PHONE.display}.`,
            },
            { property: "og:title", content: "Ocarina Spa Québec — Réparation & vente de spas" },
            {
              property: "og:description",
              content:
                "Service mobile au Québec : réparation, vente, entretien, ouverture et fermeture de spas dans les zones desservies.",
            },
            { property: "og:type", content: "website" },
            { property: "og:image", content: SITE.domain + "/ocarina-logo.png" },
            { property: "og:locale", content: "fr_CA" },
          ],
          links: altLinks({ path: "/", enPath: "/en" }),
          scripts: [
            { type: "application/ld+json", children: JSON.stringify(localBusinessSchema()) },
            { type: "application/ld+json", children: JSON.stringify(faqSchema(FAQS)) },
          ],
        },
  component: Index,
});

function Index() {
  if (SHOW_TAKATAK_MIGRATION_NOTICE) return <TakatakMigrationNotice />;
  return (
    <Layout>
      {/* 1. Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10rem] w-[40rem] h-[40rem] rounded-full bg-brand/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[-12rem] left-[-8rem] w-[30rem] h-[30rem] rounded-full bg-gold/10 blur-3xl"
        />
        <div className="relative container mx-auto px-4 pt-16 pb-24 md:pt-24 md:pb-32 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              Techniciens spécialisés • Québec
            </p>
            <h1 className="mt-6 font-display text-6xl md:text-7xl lg:text-[6.5rem] leading-[0.92] text-foreground">
              L'art de la <span className="text-water">réparation</span>
              <br />
              de <span className="text-water">spas</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Service mobile haut de gamme : diagnostic, réparation, ouverture, fermeture, pièces et
              installation. Balboa, Gecko, Waterway, LX.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={`tel:${SITE.phoneTel}`}
                onClick={trackPhoneCall}
                className="group inline-flex items-center gap-2 bg-brand text-brand-foreground px-7 py-4 rounded-full font-semibold text-lg shadow-glow hover:scale-[1.03] transition-transform"
              >
                <Phone className="w-5 h-5" /> Appeler maintenant
              </a>
              <Link
                to="/contact"
                onClick={trackQuickSubmission}
                className="inline-flex items-center gap-2 glass text-foreground px-7 py-4 rounded-full font-semibold text-lg hover:border-brand hover:text-brand transition-colors"
              >
                Soumission rapide
              </Link>
              <Link
                to="/diagnostic"
                className="inline-flex items-center gap-2 text-foreground px-5 py-4 font-semibold text-lg underline-offset-8 hover:underline hover:text-gold transition-colors"
              >
                <ClipboardCheck className="w-5 h-5" /> Pré-diagnostic
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {[
                "Service mobile",
                "Diagnostic sur place",
                "Pièces courantes",
                "Service hivernal",
                "Suivi après intervention",
              ].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold" /> {b}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden
              className="absolute inset-0 rounded-[2.5rem] border border-brand/40 animate-ripple"
            />
            <div className="relative animate-float-slow">
              <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-br from-glow via-brand to-gold opacity-60 blur-md" />
              <img
                src={heroTechnician}
                alt="Illustration d’un technicien travaillant sur le bloc électronique d’un spa en hiver au Québec"
                width={1600}
                height={1067}
                className="relative w-full aspect-[4/5] rounded-[2.5rem] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 glass rounded-2xl px-5 py-4 shadow-glow">
                <div className="font-display text-4xl text-gold leading-none">24/7</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  Urgence hiver
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Urgence Spa 24/7 — compact, single occurrence */}
      <EmergencyBanner />

      {/* 3. Réparations effectuées */}
      <RepairsGrid />

      {/* 4. Marques de spas réparées */}
      <SpaBrands compact />

      {/* 5. Avant / Après */}
      <BeforeAfter />

      {/* 6. Codes d'erreur — teaser */}
      <section className="bg-surface">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-brand font-semibold uppercase text-sm tracking-wide">
                Codes d'erreur de spa
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
                FLO, OH, DR, SN… que signifie le code sur votre panneau ?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Notre guide bilingue regroupe les codes d'erreur les plus fréquents sur les spas
                Balboa, Gecko, Jacuzzi, Hydropool, Arctic Spas, Beachcomber, Sundance et plus.
                Repérez rapidement les causes possibles avant de demander une intervention.
              </p>
              <Link
                to="/codes-erreur"
                className="mt-6 inline-flex items-center gap-2 bg-brand text-brand-foreground px-5 py-3 rounded-md font-semibold hover:bg-brand-dark transition-colors"
              >
                <AlertCircle className="w-5 h-5" /> Consulter les codes d'erreur
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { code: "FLO", msg: "Pas de débit d'eau" },
                { code: "OH", msg: "Surchauffe détectée" },
                { code: "DR", msg: "Niveau d'eau bas" },
                { code: "SN", msg: "Sonde défectueuse" },
              ].map((c) => (
                <div
                  key={c.code}
                  className="bg-card border border-border rounded-xl p-4 text-center"
                >
                  <div className="font-display text-3xl font-bold text-brand">{c.code}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{c.msg}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Pré-diagnostic — teaser */}
      <section className="bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/30 px-3 py-1.5 rounded-full text-sm text-brand font-semibold">
              <ClipboardCheck className="w-4 h-4" /> Pré-diagnostic technique
            </div>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-foreground">
              Décrivez le problème et obtenez un pré-diagnostic
            </h2>
            <p className="mt-4 text-muted-foreground">
              Remplissez le formulaire — la demande est enregistrée pour le suivi Ocarina Spa et la
              compatibilité est confirmée selon la marque, le modèle et les composantes.
            </p>
            <Link
              to="/diagnostic"
              className="mt-6 inline-flex items-center gap-2 bg-brand text-brand-foreground px-6 py-3.5 rounded-md font-semibold text-lg hover:bg-brand-dark transition-colors shadow-lg shadow-brand/30"
            >
              <ClipboardCheck className="w-5 h-5" /> Démarrer le pré-diagnostic
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Zones desservies */}
      <CityLinks />

      {/* 8b. SEO local */}
      <section className="bg-background">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="bg-surface border border-border rounded-xl p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Réparation de spas dans le Grand Montréal et plusieurs secteurs du Québec
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Ocarina Spa offre la réparation de spas et hot tubs notamment à{" "}
              <strong>
                Bécancour, Laval, Montréal, Terrebonne, Blainville, Repentigny, Mascouche,
                Saint-Jérôme, Longueuil, Trois-Rivières et Québec
              </strong>
              , selon la disponibilité et la zone d’intervention. Notre équipe mobile intervient à
              domicile pour le diagnostic, la réparation de pompes, de chauffe-eau, de packs
              électroniques, de fuites et la résolution des codes d'erreur (FLO, OH, DR, SN).
              Service d'urgence 24/7 en hiver pour éviter le gel des canalisations.
            </p>
          </div>
        </div>
      </section>

      {/* 9. FAQ + 10. Contact */}
      <section className="bg-surface">
        <div className="container mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-brand font-semibold uppercase text-sm tracking-wide">
              Questions fréquentes
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
              FAQ — Spa & piscine au Québec
            </h2>
            <div className="mt-6 space-y-3">
              {FAQS.map((f) => (
                <details key={f.q} className="group border border-border rounded-lg bg-card p-5">
                  <summary className="font-semibold text-foreground cursor-pointer">{f.q}</summary>
                  <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <ServiceRequestForm />
        </div>
      </section>
    </Layout>
  );
}
