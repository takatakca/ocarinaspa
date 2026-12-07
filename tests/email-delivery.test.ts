import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { enqueueTransactionalEmail } from "@/lib/email-queue.server";

const { createTransport, sendMail } = vi.hoisted(() => ({ createTransport: vi.fn(), sendMail: vi.fn() }));
vi.mock("nodemailer", () => ({ default: { createTransport } }));
const message = { to: "test@example.invalid", subject: "Test", html: "<p>Test</p>", text: "Test" };
describe("transactional SMTP delivery", () => {
  beforeEach(() => {
    vi.stubEnv("SMTP_HOST", "smtp.example.invalid");
    vi.stubEnv("SMTP_USER", "test");
    vi.stubEnv("SMTP_PASSWORD", "placeholder");
    vi.stubEnv("SMTP_PORT", "465");
    vi.stubEnv("EMAIL_FROM", "Test <test@example.invalid>");
    createTransport.mockReturnValue({ sendMail });
    sendMail.mockResolvedValue({ accepted: [message.to], rejected: [] });
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); vi.resetAllMocks(); });
  it("fails closed without credentials", async () => {
    vi.stubEnv("SMTP_PASSWORD", "");
    expect(await enqueueTransactionalEmail(message)).toBe(false);
    expect(createTransport).not.toHaveBeenCalled();
  });
  it.each([465, 587])("requires verified TLS on port %s", async (port) => {
    vi.stubEnv("SMTP_PORT", String(port));
    expect(await enqueueTransactionalEmail(message)).toBe(true);
    expect(createTransport).toHaveBeenCalledWith(expect.objectContaining({
      port, secure: port === 465, requireTLS: true,
      tls: { rejectUnauthorized: true, minVersion: "TLSv1.2" },
    }));
    expect(sendMail).toHaveBeenCalledWith({ from: "Test <test@example.invalid>", ...message });
  });
  it("rejects unsupported ports", async () => {
    vi.stubEnv("SMTP_PORT", "25");
    expect(await enqueueTransactionalEmail(message)).toBe(false);
    expect(createTransport).not.toHaveBeenCalled();
  });
  it("reports rejected recipients", async () => {
    sendMail.mockResolvedValue({ accepted: [], rejected: [message.to] });
    expect(await enqueueTransactionalEmail(message)).toBe(false);
  });
  it("does not log private provider errors", async () => {
    sendMail.mockRejectedValue(new Error("PRIVATE_PROVIDER_BODY"));
    expect(await enqueueTransactionalEmail(message)).toBe(false);
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain("PRIVATE_PROVIDER_BODY");
  });
});
