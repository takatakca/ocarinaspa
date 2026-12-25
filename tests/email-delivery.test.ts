import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  enqueueTransactionalEmail,
  escapeEmailHtml,
  isSmtpConfigured,
} from "@/lib/email-queue.server";

const message = { to: "test@example.invalid", subject: "Test", html: "<p>Test</p>", text: "Test" };

describe("transactional SMTP configuration", () => {
  beforeEach(() => {
    for (const key of [
      "SMTP_HOST",
      "SMTP_PORT",
      "SMTP_SECURE",
      "SMTP_USER",
      "SMTP_PASSWORD",
      "SMTP_FROM",
      "EMAIL_FROM",
    ]) {
      vi.stubEnv(key, "");
    }
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("does not pretend to deliver when SMTP is not configured", async () => {
    expect(isSmtpConfigured()).toBe(false);
    expect(await enqueueTransactionalEmail(message)).toBe(false);
  });

  it("requires host, user, password and a valid port", () => {
    vi.stubEnv("SMTP_HOST", "smtp.example.invalid");
    vi.stubEnv("SMTP_USER", "user");
    vi.stubEnv("SMTP_PASSWORD", "secret");
    vi.stubEnv("SMTP_PORT", "587");
    expect(isSmtpConfigured()).toBe(true);
    vi.stubEnv("SMTP_PORT", "70000");
    expect(isSmtpConfigured()).toBe(false);
  });

  it("escapes untrusted values used in HTML email bodies", () => {
    expect(escapeEmailHtml(`<&>"'`)).toBe("&lt;&amp;&gt;&quot;&#039;");
  });
});
