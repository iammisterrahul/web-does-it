import "server-only";

import { Resend } from "resend";
import { siteConfig } from "@/data/site";
import {
  labelForBudget,
  labelForProjectType,
  type ContactInput,
} from "@/lib/validations";

/**
 * Transactional email. The API key never leaves the server — this module is
 * marked `server-only` so an accidental client import fails the build rather
 * than shipping the secret to a browser.
 */
const apiKey = process.env.RESEND_API_KEY;
const toAddress = process.env.CONTACT_EMAIL ?? siteConfig.email;
const fromAddress =
  process.env.CONTACT_FROM_EMAIL ?? "Web Does It <onboarding@resend.dev>";

/** Escapes user input before it goes anywhere near an HTML email body. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Header injection guard for anything interpolated into a header value. */
function sanitizeHeaderValue(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, 200);
}

type SendResult = { ok: true } | { ok: false; reason: string };

export async function sendContactEnquiry(
  data: ContactInput,
  meta: { submittedAt: Date; ip?: string },
): Promise<SendResult> {
  if (!apiKey) {
    // Not configured yet. Log it so nothing is silently lost in development,
    // and let the caller decide what to tell the visitor.
    console.warn(
      "[contact] RESEND_API_KEY is not set — enquiry was not emailed.",
      { name: data.name, email: data.email },
    );
    return { ok: false, reason: "not-configured" };
  }

  const resend = new Resend(apiKey);

  const rows: Array<[string, string]> = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone || "Not provided"],
    ["Company", data.company || "Not provided"],
    ["Project type", labelForProjectType(data.projectType)],
    ["Budget", labelForBudget(data.budget)],
    ["Submitted", meta.submittedAt.toISOString()],
  ];

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;background:#f5f9ff;padding:32px">
      <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dce7f5;border-radius:16px;overflow:hidden">
        <div style="background:#071426;padding:20px 28px">
          <p style="margin:0;color:#ffffff;font-size:16px;font-weight:700">New project enquiry</p>
          <p style="margin:4px 0 0;color:#8fa3bd;font-size:13px">via ${escapeHtml(siteConfig.url)}</p>
        </div>
        <table role="presentation" style="width:100%;border-collapse:collapse">
          ${rows
            .map(
              ([label, value]) => `
            <tr>
              <td style="padding:12px 28px;border-bottom:1px solid #eef5ff;color:#667085;font-size:13px;width:150px">${escapeHtml(label)}</td>
              <td style="padding:12px 28px;border-bottom:1px solid #eef5ff;color:#172033;font-size:14px;font-weight:600">${escapeHtml(value)}</td>
            </tr>`,
            )
            .join("")}
        </table>
        <div style="padding:22px 28px">
          <p style="margin:0 0 8px;color:#667085;font-size:13px">Message</p>
          <div style="white-space:pre-wrap;color:#172033;font-size:14px;line-height:1.65">${escapeHtml(data.message)}</div>
        </div>
      </div>
    </div>`;

  const text = [
    "New project enquiry",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    data.message,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: data.email,
      subject: sanitizeHeaderValue(
        `New enquiry — ${data.name} (${labelForProjectType(data.projectType)})`,
      ),
      html,
      text,
    });

    if (error) {
      console.error("[contact] Resend rejected the message", error);
      return { ok: false, reason: "provider-error" };
    }

    return { ok: true };
  } catch (error) {
    console.error("[contact] Failed to send enquiry", error);
    return { ok: false, reason: "provider-error" };
  }
}
