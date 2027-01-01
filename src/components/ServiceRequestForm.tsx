import { useEffect, useId, useRef, useState } from "react";
import { invalidFields, requestSchema, type RequestField } from "@/lib/service-request-validation";
import { requestMessages } from "@/lib/service-request-messages";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { trackFormSubmit } from "@/lib/gtag";
import { PUBLIC_PHONE } from "@/lib/public-phone";

export type ServiceRequestLocale = "fr" | "en" | "es";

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
    validation: "Corrigez les champs indiqués avant d’envoyer votre demande.",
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
    validation: "Correct the marked fields before sending your request.",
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
    validation: "Corrija los campos indicados antes de enviar su solicitud.",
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
  const [errors, setErrors] = useState<RequestField[]>([]);
  const formId = useId();
  const focusAfterSubmit = useRef<HTMLElement | null>(null);
  const c = COPY[locale];

  // Wait for aria-describedby and its message to exist before moving focus.
  useEffect(() => {
    focusAfterSubmit.current?.focus();
    focusAfterSubmit.current = null;
  }, [errors]);

  function field(name: RequestField) {
    const id = formId + "-" + name;
    const error = errors.includes(name)
      ? { id: id + "-error", text: requestMessages[locale][name] }
      : undefined;
    return { name, id, error };
  }

  function onCorrection(event: React.FormEvent<HTMLFormElement>) {
    const control = event.target;
    if (
      !(control instanceof HTMLInputElement) &&
      !(control instanceof HTMLSelectElement) &&
      !(control instanceof HTMLTextAreaElement)
    )
      return;
    const name = errors.find((key) => key === control.name);
    if (!name || !control.validity.valid) return;
    const value = new FormData(event.currentTarget).get(name);
    if (requestSchema.shape[name].safeParse(value).success) {
      setErrors((current) => current.filter((key) => key !== name));
    }
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const parsed = requestSchema.safeParse(data);
    // Some native errors (e.g. a partially typed optional date) serialize as "".
    const nativeErrors = Array.from(
      form.querySelectorAll(":invalid"),
      (control) => control.getAttribute("name") ?? "",
    );
    const invalid = invalidFields(parsed.success ? [] : parsed.error.issues, nativeErrors);
    if (!parsed.success || invalid.length) {
      const first = form.elements.namedItem(invalid[0]);
      focusAfterSubmit.current = first instanceof HTMLElement ? first : null;
      setErrors(invalid);
      return;
    }
    setErrors([]);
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
  const description = field("problem_description");
  const consent = field("consent");

  return (
    <form
      lang={locale}
      noValidate
      onChange={onCorrection}
      onSubmit={onSubmit}
      className="grid gap-4 bg-card p-6 md:p-8 rounded-xl border border-border shadow-sm [&_[aria-invalid=true]]:scroll-mt-28 [&_[aria-invalid=true]]:border-destructive"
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
      {errors.length > 0 && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {c.validation}
        </p>
      )}
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label={c.fullName} {...field("full_name")} autoComplete="name" required />
        <Field label={c.phone} {...field("phone")} type="tel" autoComplete="tel" required />
        <Field label={c.email} {...field("email")} type="email" autoComplete="email" required />
        <Field label={c.city} {...field("city")} defaultValue={defaultCity} required />
        <Field label={c.postal} {...field("postal_code")} autoComplete="postal-code" />
        <Select
          label={c.service}
          {...field("service_type")}
          defaultValue={defaultService}
          required
          options={serviceOptions}
          choose={c.choose}
        />
        <Field label={c.brand} {...field("spa_brand")} />
        <Field label={c.model} {...field("spa_model")} />
        <Select
          label={c.urgency}
          {...field("urgency")}
          options={urgencyOptions}
          choose={c.choose}
        />
        <Field label={c.preferredDate} {...field("preferred_date")} type="date" />
      </div>
      <label className="grid gap-1.5">
        <span className="text-sm font-medium text-foreground">{c.description}</span>
        <textarea
          id={description.id}
          name={description.name}
          aria-invalid={description.error ? true : undefined}
          aria-describedby={description.error?.id}
          rows={4}
          maxLength={1500}
          className="border border-input bg-background rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
        />
      </label>
      <FieldError error={description.error} />
      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          id={consent.id}
          name={consent.name}
          required
          aria-invalid={consent.error ? true : undefined}
          aria-describedby={consent.error?.id}
          className="mt-1 accent-[var(--brand)]"
        />
        <span>
          {c.consent}{" "}
          <a href="/confidentialite" className="text-brand underline">
            {c.privacy}
          </a>
          .
        </span>
      </label>
      <FieldError error={consent.error} />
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

type ErrorInfo = { id: string; text: string };

function FieldError({ error }: { error?: ErrorInfo }) {
  if (!error) return null;
  return (
    <span id={error.id} className="text-sm font-medium text-destructive">
      {error.text}
    </span>
  );
}

function Field({
  label,
  error,
  ...props
}: { label: string; error?: ErrorInfo } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={props.id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        {...props}
        aria-invalid={error ? true : undefined}
        aria-describedby={error?.id}
        className="border border-input bg-background rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand"
      />
      <FieldError error={error} />
    </div>
  );
}

function Select({
  label,
  id,
  error,
  name,
  options,
  defaultValue,
  required,
  choose,
}: {
  label: string;
  id: string;
  error?: ErrorInfo;
  name: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  required?: boolean;
  choose: string;
}) {
  return (
    <div className="grid content-start gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <select
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error?.id}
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
      <FieldError error={error} />
    </div>
  );
}
