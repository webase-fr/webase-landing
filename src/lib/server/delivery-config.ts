import "server-only";
export function mailReady() {
  const env = process.env;
  const transport = env.MAIL_TRANSPORT || "resend";
  const smtp =
    transport === "smtp" &&
    env.SMTP_HOST &&
    ((env.SMTP_USER && env.SMTP_PASSWORD) ||
      (env.NODE_ENV !== "production" && env.SMTP_HOST === "127.0.0.1"));
  return Boolean(
    env.MAIL_FROM &&
    (smtp || (transport === "resend" && env.RESEND_API_KEY)) &&
    (env.NODE_ENV !== "production" || (env.UPSTASH_REDIS_REST_TOKEN && env.UPSTASH_REDIS_REST_URL)),
  );
}
