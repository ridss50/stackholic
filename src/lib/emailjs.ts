import emailjs from "@emailjs/browser";
import type { ContactFormValues } from "@/lib/validations/contact";

// NEXT_PUBLIC_* values must be referenced literally so Next.js can inline them.
const config = {
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
  contactTemplateId: process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID ?? "",
  careersTemplateId: process.env.NEXT_PUBLIC_EMAILJS_CAREERS_TEMPLATE_ID ?? "",
};

function assertConfigured(templateId: string) {
  if (!config.publicKey || !config.serviceId || !templateId) {
    throw new Error("EmailJS is not configured. Set the NEXT_PUBLIC_EMAILJS_* variables in .env.local.");
  }
}

export async function sendContactEmail(values: ContactFormValues) {
  assertConfigured(config.contactTemplateId);
  // Parameter names match the existing EmailJS template ({{number}} is kept for backwards compatibility).
  return emailjs.send(
    config.serviceId,
    config.contactTemplateId,
    {
      name: values.name,
      email: values.email,
      phone: values.phone,
      number: values.phone,
      company: values.company ?? "",
      message: values.message,
    },
    { publicKey: config.publicKey },
  );
}

/**
 * Sends the careers form element as-is so EmailJS can forward the resume
 * <input type="file" name="resume"> as an attachment (attachments must be
 * enabled on the template; the free plan caps them at 50 KB).
 */
export async function sendCareersApplication(form: HTMLFormElement) {
  assertConfigured(config.careersTemplateId);
  return emailjs.sendForm(config.serviceId, config.careersTemplateId, form, { publicKey: config.publicKey });
}
