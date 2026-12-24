import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mailReady } from "../src/lib/server/delivery-config";
import { sendLeadEmail } from "../src/lib/server/lead-email";
import { contact } from "./fixtures";
beforeEach(() => {
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("MAIL_FROM", "Webase <hello@example.test>");
  vi.stubEnv("MAIL_TRANSPORT", "resend");
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://redis.example.test");
});
afterEach(() => vi.unstubAllEnvs());
describe("Choix du mode de transmission", () => {
  it("détecte le blocage observé avant de demander les coordonnées", () => {
    expect(mailReady()).toBe(true);
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    expect(mailReady()).toBe(false);
    vi.stubEnv("NODE_ENV", "development");
    expect(mailReady()).toBe(true);
    vi.stubEnv("RESEND_API_KEY", "");
    expect(mailReady()).toBe(false);
  });
  it("interdit un SMTP de capture en production", async () => {
    vi.stubEnv("MAIL_TRANSPORT", "smtp");
    vi.stubEnv("SMTP_HOST", "127.0.0.1");
    vi.stubEnv("SMTP_PASSWORD", "");
    vi.stubEnv("SMTP_USER", "");
    expect(mailReady()).toBe(false);
    await expect(sendLeadEmail(contact)).rejects.toThrow("MAIL_NOT_CONFIGURED");
    vi.stubEnv("NODE_ENV", "development");
    expect(mailReady()).toBe(true);
  });
  it("ne bascule pas sur un autre prestataire en cas de configuration incorrecte", async () => {
    vi.stubEnv("MAIL_TRANSPORT", "autre");
    expect(mailReady()).toBe(false);
    await expect(sendLeadEmail(contact)).rejects.toThrow("MAIL_NOT_CONFIGURED");
  });
});
