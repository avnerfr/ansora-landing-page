/**
 * Vercel serverless function behind the "קבעו שיחת התאמה" dialog.
 * Emails the visitor's details through Amazon SES (same setup the old
 * send-demo function used).
 *
 * Environment variables (Vercel project settings):
 *   AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY / AWS_REGION  – SES credentials
 *   SES_FROM_EMAIL  – a sender address verified in SES (default sales@ansora.io)
 *   SES_TO_EMAIL    – optional comma-separated override of the recipients below
 */
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const ses = new SESClient({
  region: process.env.AWS_REGION ?? "us-east-1",
  credentials:
    process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
      ? { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY }
      : undefined,
});

const FROM_EMAIL = process.env.SES_FROM_EMAIL ?? "sales@ansora.io";
const TO_EMAILS = (process.env.SES_TO_EMAIL ?? "avner.fr@gmail.com,sigal.mendel@gmail.com")
  .split(",")
  .map((e) => e.trim())
  .filter(Boolean);

type Body = { name?: string; phone?: string; email?: string; company?: string; message?: string; website?: string };
type Res = {
  status: (code: number) => { json: (body: object) => void };
  setHeader: (name: string, value: string) => void;
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req: { method?: string; body?: unknown }, res: Res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body: Body;
  try {
    body = (typeof req.body === "string" ? JSON.parse(req.body) : req.body ?? {}) as Body;
  } catch {
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const message = clean(body.message, 2000);

  if (!name || !phone || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Name, phone and a valid email are required" });
  }

  const text = [
    "בקשה חדשה לשיחת התאמה (אתר אנסורה)",
    "",
    `שם: ${name}`,
    `טלפון: ${phone}`,
    `אימייל: ${email}`,
    `עסק: ${company || "—"}`,
    "",
    "הודעה:",
    message || "—",
  ].join("\n");

  try {
    await ses.send(
      new SendEmailCommand({
        Source: FROM_EMAIL,
        Destination: { ToAddresses: TO_EMAILS },
        ReplyToAddresses: [email],
        Message: {
          Subject: { Data: `בקשה לשיחת התאמה מ-${name}`, Charset: "UTF-8" },
          Body: { Text: { Data: text, Charset: "UTF-8" } },
        },
      }),
    );
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("SES send error:", err);
    return res.status(500).json({ error: "Failed to send email" });
  }
}
