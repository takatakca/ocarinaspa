import nodemailer from "nodemailer";

export type TransactionalEmail = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

function senderAddress() {
  const configured = (process.env.EMAIL_FROM ?? "").trim();
  return configured || "Ocarina Spa <factures@ocarinaspa.ca>";
}

async function sendWithSmtp(message: TransactionalEmail): Promise<boolean> {
  const host = (process.env.SMTP_HOST ?? "").trim();
  const user = (process.env.SMTP_USER ?? "").trim();
  const pass = process.env.SMTP_PASSWORD ?? "";
  const port = Number(process.env.SMTP_PORT ?? "465");
  if (!host || !user || !pass || ![465, 587].includes(port)) return false;
  const transport = nodemailer.createTransport({
    host, port, secure: port === 465, requireTLS: true,
    auth: { user, pass },
    tls: { rejectUnauthorized: true, minVersion: "TLSv1.2" },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 30000,
  });
  const result = await transport.sendMail({ from: senderAddress(), ...message });
  return result.accepted.length > 0 && result.rejected.length === 0;
}

/** SMTP acceptance is not proof of inbox delivery. False preserves caller follow-up. */
export async function enqueueTransactionalEmail(message: TransactionalEmail) {
  try {
    return await sendWithSmtp(message);
  } catch {
    console.error("[email] SMTP send failed");
    return false;
  }
}

export function escapeEmailHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
