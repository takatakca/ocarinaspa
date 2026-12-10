/**
 * Ocarina Spa public phone number — single source for every page, email and meta tag.
 *
 * Default: the client's current line 819-913-7727 (unchanged behaviour).
 * Optional build-time override: VITE_PUBLIC_PHONE (10-digit NANP number, any common
 * format, e.g. "514-555-0123" or "+15145550123"). An invalid value is ignored and the
 * default is kept, so a typo can never publish a broken number.
 *
 * Prepared for the MIMT line cutover (docs/MIMT_APPROCHE_OCARINA.md). Do not set
 * VITE_PUBLIC_PHONE in Coolify before the client and Matt have both approved, and the
 * new line answers (voice routing configured and test-called). — Taktak
 */
export const DEFAULT_PUBLIC_PHONE_E164 = "+18199137727";

export type PublicPhone = { tel: string; display: string; paren: string };

function fromDigits(ten: string): PublicPhone {
  return {
    tel: `+1${ten}`,
    display: `${ten.slice(0, 3)}-${ten.slice(3, 6)}-${ten.slice(6)}`,
    paren: `(${ten.slice(0, 3)}) ${ten.slice(3, 6)}-${ten.slice(6)}`,
  };
}

/** NANP rule: area code and exchange both start with 2-9. */
function isValidNanp(ten: string): boolean {
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(ten);
}

export function resolvePublicPhone(raw: unknown): PublicPhone {
  const fallback = fromDigits(DEFAULT_PUBLIC_PHONE_E164.slice(2));
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  if (/[^\d\s()+.-]/.test(raw)) return fallback;
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length !== 10 || !isValidNanp(digits)) return fallback;
  return fromDigits(digits);
}

export const PUBLIC_PHONE: PublicPhone = resolvePublicPhone(import.meta.env?.VITE_PUBLIC_PHONE);
