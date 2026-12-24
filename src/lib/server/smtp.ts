import "server-only";
import { createTransport } from "nodemailer";

type Envelope = {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
};
// Local capture is explicit and can never be selected in a production build.
export async function sendSmtp(envelope: Envelope, id: string) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER,
    pass = process.env.SMTP_PASSWORD;
  const local = process.env.NODE_ENV !== "production" && host === "127.0.0.1";
  if (!host || (!local && (!user || !pass)) || !Number.isInteger(port) || port < 1 || port > 65535)
    return null;
  const transport = createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: !local && port !== 465,
    auth: local ? undefined : { user, pass },
    connectionTimeout: 7000,
    greetingTimeout: 7000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  const info = await transport.sendMail({ ...envelope, messageId: `<${id}@webase.fr>` });
  if (info.accepted.length !== 1 || info.rejected.length !== 0 || !info.messageId)
    throw new Error("SMTP_REJECTED");
  return info.messageId;
}
