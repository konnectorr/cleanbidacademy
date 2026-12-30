import { newId, sql } from "./db";

export type EmailSequence = "A" | "B" | "C" | "D" | "E" | "F" | "G";

const SUBJECTS: Record<string, string> = {
  welcome: "Welcome to CleanBid",
  starter_access: "Your free Starter track is open",
  purchase_receipt: "Your CleanBid receipt",
  enrollment_open: "Your course access is ready",
  exam_received: "We received your exam",
  exam_result: "Your exam result",
  certificate_issued: "Your CleanBid certificate",
  refund_processed: "Your refund was processed",
  lead_nurture: "A practical next step for your cleaning business",
  password_notice: "Your CleanBid account",
  support_received: "We received your support request",
  unsubscribe_confirm: "You are unsubscribed from marketing email",
};

export async function sendSandboxEmail(input: {
  sequence: EmailSequence;
  template: string;
  to: string;
  subject?: string;
  body: string;
  marketing?: boolean;
}): Promise<void> {
  const consent = await sql<{ unsubscribed: boolean; marketing: boolean }>(
    "select unsubscribed, marketing from email_consent where email = $1",
    [input.to.toLowerCase()],
  );
  if (input.marketing && consent[0]?.unsubscribed) return;
  if (input.marketing && consent[0] && !consent[0].marketing) return;
  await sql(
    `insert into email_log (id, sequence, template, to_email, subject, body, status)
     values ($1,$2,$3,$4,$5,$6,'sandbox_logged')`,
    [
      newId("eml"),
      input.sequence,
      input.template,
      input.to.toLowerCase(),
      input.subject ?? SUBJECTS[input.template] ?? "CleanBid",
      input.body,
    ],
  );
}

export function brandedEmail(title: string, paragraphs: string[]): string {
  return [
    "CleanBid",
    "Learn the business behind the clean.",
    "",
    title,
    "",
    ...paragraphs,
    "",
    "This message was logged in sandbox mode. No external email was sent.",
    "CleanBid certificates are certificates of completion, not government licenses.",
  ].join("\n");
}
