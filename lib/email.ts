import "server-only";

type Email = { to: string; subject: string; text: string };
export function canSendEmail() {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export async function sendEmail({ to, subject, text }: Email) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) throw new Error("Email delivery is not configured.");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, text }),
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok)
    throw new Error(`Email provider rejected delivery (${response.status}).`);
}

export async function sendSubmissionEmails(kind: string, email: string) {
  if (!canSendEmail()) return;

  const teamInbox = process.env.INQUIRY_NOTIFICATION_EMAIL;
  const messages = [
    sendEmail({
      to: email,
      subject: "We received your SOLVYN7 submission",
      text: "Thanks for getting in touch with SOLVYN7. We received your submission and will review it.",
    }),
  ];
  if (teamInbox) {
    messages.push(
      sendEmail({
        to: teamInbox,
        subject: "New SOLVYN7 website submission",
        text: `A new ${kind} submission was saved. Review it in the studio dashboard when available.`,
      }),
    );
  }
  const results = await Promise.allSettled(messages);
  if (results.some(({ status }) => status === "rejected")) {
    console.error("One or more SOLVYN7 submission emails failed.");
  }
}
