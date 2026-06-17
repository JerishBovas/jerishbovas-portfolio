/**
 * EmailJS configuration.
 *
 * Values are read from environment variables (see `.env.local`). They are
 * NEXT_PUBLIC_ vars because EmailJS sends from the browser — the public key is
 * meant to be public.
 *
 * Your EmailJS email template must reference these variables:
 *   {{name}}  {{email}}  {{message}}
 *
 * If the template ID or public key are missing, the contact form falls back to
 * opening the visitor's mail client (mailto:).
 */
export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
};

export const emailjsReady =
  emailjsConfig.serviceId.length > 0 &&
  emailjsConfig.templateId.length > 0 &&
  emailjsConfig.publicKey.length > 0;
