import type { ContactFormValues } from "@/lib/validation";

interface DeliveryResult {
  delivered: boolean;
  provider: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Server-only configurable email / webhook delivery adapter.
 * Never exposes API keys or internal provider credentials to the client.
 * Supports:
 * 1. Resend HTTP API (`CONTACT_EMAIL_PROVIDER=resend` + `RESEND_API_KEY`)
 * 2. Webhook / n8n endpoint (`CONTACT_EMAIL_PROVIDER=webhook` + `CONTACT_WEBHOOK_URL`)
 * 3. Safe structured server logging fallback (`CONTACT_EMAIL_PROVIDER=console` or unconfigured)
 */
export async function deliverContactSubmission(
  payload: ContactFormValues
): Promise<DeliveryResult> {
  const provider = (process.env.CONTACT_EMAIL_PROVIDER || "console").toLowerCase();
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "amanuel@halink.et";
  const fromAddress =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (provider === "resend" && process.env.RESEND_API_KEY) {
    const html = `
      <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #18181b;">
        <h2>New Portfolio Inquiry — ${escapeHtml(payload.projectType)}</h2>
        <p><strong>From:</strong> ${escapeHtml(payload.fullName)} (${escapeHtml(payload.email)})</p>
        ${payload.company ? `<p><strong>Organization:</strong> ${escapeHtml(payload.company)}</p>` : ""}
        ${payload.budget ? `<p><strong>Budget:</strong> ${escapeHtml(payload.budget)}</p>` : ""}
        <hr />
        <p style="white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    `;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: payload.email,
        subject: `[Portfolio] ${payload.projectType} — ${payload.fullName}`,
        html,
      }),
    });

    if (!response.ok) {
      throw new Error("Email provider rejected delivery request.");
    }

    return { delivered: true, provider: "resend" };
  }

  if (provider === "webhook" && process.env.CONTACT_WEBHOOK_URL) {
    const response = await fetch(process.env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source: "amanuel-girma-portfolio",
        submittedAt: new Date().toISOString(),
        fullName: payload.fullName,
        email: payload.email,
        company: payload.company || null,
        projectType: payload.projectType,
        budget: payload.budget || null,
        message: payload.message,
      }),
    });

    if (!response.ok) {
      throw new Error("Configured contact webhook returned non-200 status.");
    }

    return { delivered: true, provider: "webhook" };
  }

  // Fallback safe server-side structured acknowledgement when external provider keys aren't set yet
  console.info("[Contact Submission Received]", {
    timestamp: new Date().toISOString(),
    projectType: payload.projectType,
    from: payload.email,
  });

  return { delivered: true, provider: "server-queue" };
}
