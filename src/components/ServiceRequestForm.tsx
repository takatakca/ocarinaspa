import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { trackFormSubmit } from "@/lib/gtag";
import { PUBLIC_PHONE } from "@/lib/public-phone";

export type ServiceRequestLocale = "fr" | "en" | "es";

const schema = z.object({
  full_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(255),
  city: z.string().trim().min(2).max(100),
  postal_code: z.string().trim().max(10).optional().or(z.literal("")),
  service_type: z.string().min(1),
  spa_brand: z.string().trim().max(80).optional().or(z.literal("")),
  spa_model: z.string().trim().max(80).optional().or(z.literal("")),
  problem_description: z.string().trim().max(1500).optional().or(z.literal("")),
  urgency: z.string().optional().or(z.literal("")),
  preferred_date: z.string().optional().or(z.literal("")),
  consent: z.literal("on"),
});

const SERVICES = [
  {
    value: "Réparation de spa",
    fr: "Réparation de spa",
    en: "Hot tub repair",
    es: "Reparación de spa",
  },
  {
    value: "Entretien de spa",
    fr: "Entretien de spa",
    en: "Hot tub maintenance",
    es: "Mantenimiento de spa",
  },
  { value: "Vente de spa", fr: "Vente de spa", en: "Spa sales", es: "Venta de spa" },
  {
    value: "Installation de spa",
    fr: "Installation de spa",
    en: "Spa installation",
    es: "Instalación de spa",
  },
  { value: "Ouverture de spa", fr: "Ouverture de spa", en: "Spa opening", es: "Apertura de spa" },
  { value: "Fermeture de spa", fr: "Fermeture de spa", en: "Spa closing", es: "Cierre de spa" },
  {
    value: "Pièces et accessoires",
    fr: "Pièces et accessoires",
    en: "Parts and accessories",
    es: "Piezas y accesorios",
  },
  {
    value: "Entretien de piscine",
    fr: "Entretien de piscine",
    en: "Pool maintenance",
    es: "Mantenimiento de piscina",
  },
  {
    value: "Nettoyage de piscine",
    fr: "Nettoyage de piscine",
    en: "Pool cleaning",
    es: "Limpieza de piscina",
  },
  {
    value: "Ouverture de piscine",
    fr: "Ouverture de piscine",
    en: "Pool opening",
    es: "Apertura de piscina",
  },
  {
    value: "Fermeture de piscine",
    fr: "Fermeture de piscine",
    en: "Pool closing",
    es: "Cierre de piscina",
  },
  { value: "Autre", fr: "Autre", en: "Other", es: "Otro" },
] as const;

const URGENCY = [
  { value: "Standard", fr: "Standard", en: "Standard", es: "Estándar" },
  { value: "Sous 48h", fr: "Sous 48h", en: "Within 48 hours", es: "Dentro de 48 horas" },
  {
    value: "Urgent — aujourd'hui",
    fr: "Urgent — aujourd'hui",
    en: "Urgent — today",
    es: "Urgente — hoy",
  },
] as const;

const COPY = {
  fr: {
    title: "Demande de service",
    intro: "Trois étapes simples pour nous aider à préparer le bon suivi.",
    steps: [
      [
        "1. Identifiez le spa",
        "Indiquez la marque, le modèle et, si accessible, les informations de la plaque signalétique.",
      ],
      [
        "2. Décrivez la panne",
        "Ajoutez le code affiché, les symptômes et ce que vous avez déjà observé.",
      ],
      [
        "3. Ocarina confirme",
        "Notre équipe examine la demande et vous contacte pour confirmer la prochaine étape.",
      ],
    ],
    fullName: "Nom complet *",
    phone: "Téléphone *",
    email: "Courriel *",
    city: "Ville *",
    postal: "Code postal",
    service: "Type de service *",
    brand: "Marque du spa",
    model: "Modèle (si connu)",
    urgency: "Urgence",
    preferredDate: "Date souhaitée",
    description: "Décrivez le problème, le code affiché et ce que vous observez",
    consent: "J'accepte d'être contacté par Ocarina Spa au sujet de ma demande.",
    privacy: "Politique de confidentialité",
    choose: "Choisir...",
    submit: "Envoyer ma demande",
    submitting: "Envoi en cours...",
    validation: "Veuillez vérifier les champs obligatoires.",
    success: "Demande envoyée ! Nous vous contactons rapidement.",
    error: `Une erreur est survenue. Appelez-nous au ${PUBLIC_PHONE.display}.`,
  },
  en: {
    title: "Service request",
    intro: "Three simple steps help us prepare the right follow-up.",
    steps: [
      [
        "1. Identify the spa",
        "Provide the brand, model and, when accessible, the nameplate information.",
      ],
      [
        "2. Describe the issue",
        "Include any displayed error code, symptoms and what you have already observed.",
      ],
      [
        "3. Ocarina confirms",
        "Our team reviews the request and contacts you to confirm the next step.",
      ],
    ],
    fullName: "Full name *",
    phone: "Phone *",
    email: "Email *",
    city: "City *",
    postal: "Postal code",
    service: "Service type *",
    brand: "Spa brand",
    model: "Model (if known)",
    urgency: "Urgency",
    preferredDate: "Preferred date",
    description: "Describe the issue, displayed error code and what you observe",
    consent: "I agree to be contacted by Ocarina Spa about my request.",
    privacy: "Privacy policy",
    choose: "Choose...",
    submit: "Send my request",
    submitting: "Sending...",
    validation: "Please check the required fields.",
    success: "Request sent! We will contact you shortly.",
    error: `Something went wrong. Call us at ${PUBLIC_PHONE.display}.`,
  },
  es: {
    title: "Solicitud de servicio",
    intro: "Tres pasos simples nos ayudan a preparar el seguimiento adecuado.",
    steps: [
      [
        "1. Identifique el spa",
        "Indique la marca, el modelo y, si está accesible, la información de la placa de identificación.",
      ],
      [
        "2. Describa el problema",
        "Incluya el código de error, los síntomas y lo que ya ha observado.",
      ],
      [
        "3. Ocarina confirma",
        "Nuestro equipo revisa la solicitud y se comunica con usted para confirmar el siguiente paso.",
      ],
    ],
    fullName: "Nombre completo *",
    phone: "Teléfono *",
    email: "Correo electrónico *",
    city: "Ciudad *",
    postal: "Código postal",
    service: "Tipo de servicio *",
    brand: "Marca del spa",
    model: "Modelo (si se conoce)",
    urgency: "Urgencia",
    preferredDate: "Fecha deseada",
    description: "Describa el problema, el código mostrado y lo que observa",
    consent: "Acepto que Ocarina Spa se comunique conmigo sobre mi solicitud.",
    privacy: "Política de privacidad",
    choose: "Elegir...",
    submit: "Enviar mi solicitud",
    submitting: "Enviando...",
    validation: "Revise los campos obligatorios.",
    success: "¡Solicitud enviada! Nos comunicaremos con usted pronto.",
    error: `Ocurrió un error. Llámenos al ${PUBLIC_PHONE.display}.`,
  },
} as const;

export function ServiceRequestForm({
  defaultCity = "",
  defaultService = "",
  locale = "fr",
}: {
  defaultCity?: string;
  defaultService?: string;
  locale?: ServiceRequestLocale;
}) {
  const [submitting, setSubmitting] = useState(false);
  const c = COPY[locale];

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(c.validation);
      return;
    }
    setSubmitting(true);
    const { consent: _c, ...rest } = parsed.data;
    const payload = {
      ...rest,
      source_url: typeof window !== "undefined" ? window.location.href : null,
    };
    try {
      const res = await fetch("/api/public/service-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text());
      toast.success(c.success);
      trackFormSubmit();
      form.reset();
    } catch (err) {
      console.error(err);
      toast.error(c.error);
    } finally {
      setSubmitting(false);
    }
  };

  const serviceOptions = SERVICES.map((item) => ({ value: item.value, label: item[locale] }));
  const urgencyOptions = URGENCY.map((item) => ({ value: item.value, label: item[locale] }));

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 bg-card p-6 md:p-8 rounded-xl border border-border shadow-sm"
    >
      <div>
        <h3 className="font-display text-2xl font-bold text-foreground">{c.title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{c.intro}</p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {c.steps.map(([title, text]) => (
            <li key={title} className="rounded-lg border border-border bg-background/60 p-3">
              <strong className="block text-sm text-foreground">{title}</strong>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">{text}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label={c.fullName} name="full_name" required />
        <Field label={c.phone} name="phone" type="tel" required />
        <Field label={c.email} name="email" type="email" required />
        <Field label={c.city} name="city" defaultValue={defaultCity} required />
        <Field label={c.postal} name="postal_code" />
        <Select
          label={c.service}
          name="service_type"
          defaultValue={defaultService}
          required
          options={serviceOptions}
          choose={c.choose}
        />
        <Field label={c.brand} name="spa_brand" />
        <Field label={c.model} name="spa_model" />
        <Select label={c.urgency} name="urgency" options={urgencyOptions} choose={c.choose} />
        <Field label={c.preferredDate} name="preferred_date" type="date" />
      </div>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium text-foreground">{c.description}</span>
        <textarea
          name="problem_description"
          rows={4}
          maxLength={1500}
          className="border border-input bg-background rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
        />
      </label>
      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input type="checkbox" name="consent" required className="mt-1 accent-[var(--brand)]" />
        <span>
          {c.consent}{" "}
          <a href="/confidentialite" className="text-brand underline">
            {c.privacy}
          </a>
          .
        </span>
      </label>
      <button
        type="submit"
        disabled={submitting}
        className="bg-brand text-brand-foreground font-semibold py-3.5 rounded-md hover:bg-brand-dark transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {submitting ? c.submitting : c.submit}
      </button>
    </form>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <input
        {...props}
        className="border border-input bg-background rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
  defaultValue,
  required,
  choose,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  required?: boolean;
  choose: string;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        className="border border-input bg-background rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
      >
        <option value="">{choose}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
