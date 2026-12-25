import net from "node:net";
import tls from "node:tls";
import os from "node:os";

export type TransactionalEmail = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

type SmtpSocket = net.Socket | tls.TLSSocket;

function env(name: string) {
  return (process.env[name] ?? "").trim();
}

function smtpPort() {
  const port = Number(env("SMTP_PORT") || "587");
  return Number.isInteger(port) && port >= 1 && port <= 65535 ? port : null;
}

export function isSmtpConfigured() {
  return Boolean(env("SMTP_HOST") && env("SMTP_USER") && env("SMTP_PASSWORD") && smtpPort());
}

function senderAddress() {
  return env("SMTP_FROM") || env("EMAIL_FROM") || "Ocarina Spa <factures@ocarinaspa.ca>";
}

function mailbox(value: string) {
  if (value.includes(String.fromCharCode(13)) || value.includes(String.fromCharCode(10)))
    throw new Error("invalid mail header");
  const angle = value.match(/<([^<>]+)>/);
  const address = (angle?.[1] ?? value).trim();
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(address)) throw new Error("invalid mailbox");
  return address;
}

function header(value: string) {
  if (value.includes(String.fromCharCode(13)) || value.includes(String.fromCharCode(10)))
    throw new Error("invalid mail header");
  return value;
}

function readResponse(socket: SmtpSocket): Promise<{ code: number; lines: string[] }> {
  return new Promise((resolve, reject) => {
    let buffer = "";
    const cleanup = () => {
      socket.off("data", onData);
      socket.off("error", onError);
      socket.off("close", onClose);
    };
    const onError = (error: Error) => {
      cleanup();
      reject(error);
    };
    const onClose = () => {
      cleanup();
      reject(new Error("smtp connection closed"));
    };
    const onData = (chunk: Buffer) => {
      buffer += chunk.toString("utf8");
      const parts = buffer.split(/\r?\n/);
      if (parts.length < 2) return;
      const complete = parts.slice(0, -1);
      const last = complete[complete.length - 1] ?? "";
      const match = last.match(/^(\d{3})\s/);
      if (!match) return;
      cleanup();
      resolve({ code: Number(match[1]), lines: complete });
    };
    socket.on("data", onData);
    socket.once("error", onError);
    socket.once("close", onClose);
  });
}

async function command(socket: SmtpSocket, value: string, expected: number | number[]) {
  const wait = readResponse(socket);
  socket.write(value + "\r\n");
  const response = await wait;
  const allowed = Array.isArray(expected) ? expected : [expected];
  if (!allowed.includes(response.code)) throw new Error(`smtp command failed [${response.code}]`);
  return response;
}

function connectPlain(host: string, port: number) {
  return new Promise<net.Socket>((resolve, reject) => {
    const socket = net.createConnection({ host, port });
    socket.setTimeout(20_000, () => socket.destroy(new Error("smtp timeout")));
    socket.once("connect", () => resolve(socket));
    socket.once("error", reject);
  });
}

function connectTls(host: string, port: number) {
  return new Promise<tls.TLSSocket>((resolve, reject) => {
    const socket = tls.connect({ host, port, servername: host, rejectUnauthorized: true });
    socket.setTimeout(20_000, () => socket.destroy(new Error("smtp timeout")));
    socket.once("secureConnect", () => resolve(socket));
    socket.once("error", reject);
  });
}

function upgradeTls(socket: net.Socket, host: string) {
  return new Promise<tls.TLSSocket>((resolve, reject) => {
    const secure = tls.connect({ socket, servername: host, rejectUnauthorized: true });
    secure.setTimeout(20_000, () => secure.destroy(new Error("smtp timeout")));
    secure.once("secureConnect", () => resolve(secure));
    secure.once("error", reject);
  });
}

function base64Lines(value: string) {
  return (
    Buffer.from(value, "utf8")
      .toString("base64")
      .match(/.{1,76}/g)
      ?.join("\r\n") ?? ""
  );
}

function mime(message: TransactionalEmail) {
  const from = header(senderAddress());
  const to = mailbox(message.to);
  const subject = header(message.subject);
  const boundary = "ocarina-" + Date.now().toString(36);
  const encodedSubject = `=?UTF-8?B?${Buffer.from(subject, "utf8").toString("base64")}?=`;
  const body = [
    `From: ${from}`,
    `To: ${to}`,
    `Subject: ${encodedSubject}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    base64Lines(message.text),
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    base64Lines(message.html),
    `--${boundary}--`,
    "",
  ].join("\r\n");
  return body.replace(/^\./gm, "..");
}

async function sendWithSmtp(message: TransactionalEmail): Promise<boolean> {
  const host = env("SMTP_HOST");
  const user = env("SMTP_USER");
  const password = env("SMTP_PASSWORD");
  const port = smtpPort();
  if (!isSmtpConfigured() || !port) return false;

  const implicitTls = env("SMTP_SECURE").toLowerCase() === "true" || port === 465;
  let socket: SmtpSocket = implicitTls
    ? await connectTls(host, port)
    : await connectPlain(host, port);
  try {
    const banner = await readResponse(socket);
    if (banner.code !== 220) throw new Error(`smtp banner failed [${banner.code}]`);

    const clientName = os.hostname().replace(/[^a-zA-Z0-9.-]/g, "") || "ocarinaspa";
    let hello = await command(socket, `EHLO ${clientName}`, 250);

    if (!implicitTls) {
      if (!hello.lines.some((line) => /STARTTLS/i.test(line)))
        throw new Error("smtp server does not offer STARTTLS");
      await command(socket, "STARTTLS", 220);
      socket = await upgradeTls(socket as net.Socket, host);
      hello = await command(socket, `EHLO ${clientName}`, 250);
    }

    if (!hello.lines.some((line) => /AUTH(?:=|\s)/i.test(line)))
      throw new Error("smtp server does not advertise AUTH");
    await command(socket, "AUTH LOGIN", 334);
    await command(socket, Buffer.from(user, "utf8").toString("base64"), 334);
    await command(socket, Buffer.from(password, "utf8").toString("base64"), 235);

    await command(socket, `MAIL FROM:<${mailbox(senderAddress())}>`, 250);
    await command(socket, `RCPT TO:<${mailbox(message.to)}>`, [250, 251]);
    await command(socket, "DATA", 354);

    const wait = readResponse(socket);
    socket.write(mime(message) + ".\r\n");
    const accepted = await wait;
    if (accepted.code !== 250) throw new Error(`smtp DATA failed [${accepted.code}]`);

    try {
      await command(socket, "QUIT", 221);
    } catch {
      // Delivery was already accepted with SMTP 250; QUIT failure does not undo it.
    }
    return true;
  } finally {
    socket.destroy();
  }
}

/**
 * Returns false when SMTP is not configured or refuses the message, so callers record a follow-up
 * instead of assuming delivery.
 */
export async function enqueueTransactionalEmail(message: TransactionalEmail) {
  try {
    return await sendWithSmtp(message);
  } catch (error) {
    console.error(
      "[email] smtp send failed",
      error instanceof Error ? error.message : String(error),
    );
    return false;
  }
}

export function escapeEmailHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
