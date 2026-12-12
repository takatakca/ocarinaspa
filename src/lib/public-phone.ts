/**
 * Ocarina Spa public phone number — single source for application code.
 *
 * Default: the client's current line 819-913-7727 (unchanged behaviour).
 * Optional build-time override: VITE_PUBLIC_PHONE (10-digit NANP number, common
 * formats accepted). Invalid values fall back to the current number.
 *
 * Keep the override unset until a future authorized, tested number cutover.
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
