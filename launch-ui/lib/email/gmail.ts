import type { ContactPayload } from "@/lib/contact/validation";

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}
function base64Url(value: string) {
  return Buffer.from(value, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function getAccessToken() {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: requiredEnv("GMAIL_CLIENT_ID"),
      client_secret: requiredEnv("GMAIL_CLIENT_SECRET"),
      refresh_token: requiredEnv("GMAIL_REFRESH_TOKEN"),
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Google OAuth failed (${response.status}): ${(await response.text()).slice(0, 250)}`);
  const data = await response.json() as { access_token?: string };
  if (!data.access_token) throw new Error("Google did not return an access token.");
  return data.access_token;
}

export async function sendContactEmail(data: ContactPayload) {
  const from = requiredEnv("GMAIL_FROM_EMAIL");
  const to = requiredEnv("CONTACT_TO_EMAIL");
  const accessToken = await getAccessToken();
  // Keep user-controlled values out of mail headers. Customer identity is carried
  // in the body and Reply-To, which has been validated as a single-line address.
  const subject = "New business enquiry from AliAzad Networks website";
  const textBody = [
    "New business enquiry from the AliAzad Networks website", "",
    `Name: ${data.name}`, `Email: ${data.email}`, `Company: ${data.company}`,
    `Service: ${data.service}`, `Budget: ${data.budget || "Not specified"}`, "",
    "Requirement:", data.message,
  ].join("\n");
  const htmlBody = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#171717;line-height:1.6">
    <h2>New business enquiry</h2><p>Submitted through the AliAzad Networks website.</p>
    <p><b>Name:</b> ${escapeHtml(data.name)}<br><b>Email:</b> ${escapeHtml(data.email)}<br>
    <b>Company:</b> ${escapeHtml(data.company)}<br><b>Service:</b> ${escapeHtml(data.service)}<br>
    <b>Budget:</b> ${escapeHtml(data.budget || "Not specified")}</p>
    <h3>Requirement</h3><p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p></body></html>`;
  const boundary = `aliazad_${crypto.randomUUID().replace(/-/g, "")}`;
  const mime = [
    `From: AliAzad Networks <${from}>`, `To: ${to}`, `Reply-To: ${data.email}`,
    `Subject: ${subject}`, "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`, "",
    `--${boundary}`, 'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit", "", textBody,
    `--${boundary}`, 'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit", "", htmlBody, `--${boundary}--`,
  ].join("\r\n");

  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: base64Url(mime) }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Gmail API failed (${response.status}): ${(await response.text()).slice(0, 250)}`);
}


import type { FeedbackPayload } from "@/lib/contact/validation";

export async function sendFeedbackEmail(data: FeedbackPayload) {
  const from = requiredEnv("GMAIL_FROM_EMAIL");
  const to = requiredEnv("CONTACT_TO_EMAIL");
  const accessToken = await getAccessToken();

  const subject = "New feedback from AliAzad Networks website";
  const textBody = [
    "New feedback from the AliAzad Networks website", "",
    `Email: ${data.email}`, "",
    "Feedback:", data.message,
  ].join("\n");

  const htmlBody = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#171717;line-height:1.6">
    <h2>New feedback</h2><p>Submitted through the AliAzad Networks website.</p>
    <p><b>Email:</b> ${escapeHtml(data.email)}</p>
    <h3>Feedback</h3><p>${escapeHtml(data.message).replace(/\n/g, "<br>")}</p>
    </body></html>`;

  const boundary = `aliazad_${crypto.randomUUID().replace(/-/g, "")}`;
  const mime = [
    `From: AliAzad Networks <${from}>`, `To: ${to}`, `Reply-To: ${data.email}`,
    `Subject: ${subject}`, "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`, "",
    `--${boundary}`, 'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit", "", textBody,
    `--${boundary}`, 'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: 8bit", "", htmlBody, `--${boundary}--`,
  ].join("\r\n");

  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw: base64Url(mime) }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Gmail API failed (${response.status}): ${(await response.text()).slice(0, 250)}`);
}