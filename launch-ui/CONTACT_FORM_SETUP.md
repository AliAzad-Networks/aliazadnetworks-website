# AliAzad Networks contact form — setup and deployment

## Implementation

The existing contact page continues to use the existing marketing layout and contact section. The form posts to the Next.js Route Handler at `/api/contact`. The handler validates the payload and sends an email through the Gmail API using a server-side OAuth refresh token.

No OAuth secret is sent to the browser. No database or separate Express/Django server is introduced.

## 1. Google OAuth setup

1. Use a Google Cloud project owned and administered by AliAzad Networks.
2. Enable the **Gmail API**.
3. Configure the OAuth consent screen according to your Google Workspace organisation's policies.
4. Create an OAuth Client ID with application type **Web application**.
5. For a one-time refresh-token setup using Google's OAuth 2.0 Playground, add `https://developers.google.com/oauthplayground` as an authorised redirect URI.
6. In OAuth Playground settings, enable **Use your own OAuth credentials**, then enter the client ID and client secret.
7. Authorise the dedicated company mailbox that will send contact notifications.
8. Request only this scope: `https://www.googleapis.com/auth/gmail.send`.
9. Exchange the authorisation code for tokens and securely copy the **refresh_token**. Google may only return a refresh token during the initial consent. If one is not returned, revoke the old grant and repeat consent.
10. Store the client ID, client secret, and refresh token in a password manager / company secrets vault. Do not put them in source code, GitHub issues, screenshots, or client-side variables.

Use a dedicated company-owned mailbox, not an employee's personal Gmail. The mailbox used during OAuth consent must match `GMAIL_FROM_EMAIL`.

## 2. Local development

Copy `.env.example` to `.env.local` and set all values:

- `GMAIL_CLIENT_ID`
- `GMAIL_CLIENT_SECRET`
- `GMAIL_REFRESH_TOKEN`
- `GMAIL_FROM_EMAIL`
- `CONTACT_TO_EMAIL`
- `CONTACT_ALLOWED_ORIGINS`

For local testing, include `http://localhost:3000` in `CONTACT_ALLOWED_ORIGINS`. Run `npm run dev`, open `/contact`, submit a test enquiry, and confirm receipt and Reply-To behaviour.

## 3. Netlify

1. Open the Netlify site for this repository.
2. Under **Site configuration → Environment variables**, add each variable above. Do not add the values to `netlify.toml`.
3. Set production variables for the production deploy context. Use a separate test mailbox / OAuth credentials for deploy previews, or do not enable sending from previews.
4. Confirm the Netlify project uses `launch-ui` as its base directory and the Next.js framework / OpenNext adapter.
5. Keep the build command `npm run build`. Do not configure `output: "export"`; a static export cannot execute the Route Handler.
6. Trigger a new deploy after adding variables.
7. Test the deployed contact form from an external email account. Check the receiving inbox, spam/quarantine, sender, and Reply-To.

The same Next.js route can run on other compatible Node.js Next.js hosting platforms. Environment variables must be configured separately on each host.

## 4. Security and operational limitations to address before high-volume production

- Server-side validation, body-size checks, origin checks, and a honeypot are included.
- The included in-memory rate limiter is only best-effort. Serverless functions may run in separate instances and restart, so this is not a global rate limiter and must not be treated as DDoS protection. Before a public high-traffic launch, configure provider-level WAF / rate limiting or add a shared rate-limit store.
- Gmail API and Google Workspace sending quotas and policies apply. This is intended for low-volume business enquiry notifications, not bulk marketing email.
- The current form does not store enquiries and does not send an automatic acknowledgement to the visitor.
- The API returns a generic service error if Gmail is unavailable. Monitor server-side function logs, but never log message bodies, access tokens, refresh tokens, or client secrets.
- Configure SPF, DKIM, and DMARC for the sending domain through Google Workspace and DNS administration. These improve authentication but cannot guarantee inbox placement.
- Test invalid input, oversized body, a filled honeypot, disallowed origin, missing credentials, expired/revoked OAuth consent, Gmail API failure, and mobile layout before release.
- Consider adding a shared queue / durable submission store if enquiry volume or business criticality grows. Gmail API success means Google accepted the send request; it does not prove final inbox delivery.

## 5. Important behaviour

The notification is sent **from** the authorised company mailbox **to** `CONTACT_TO_EMAIL`. The customer's validated address is placed in **Reply-To**, so your team can reply directly. The customer's address is not used as the From header.
