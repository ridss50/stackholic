import { z } from "zod";
import { emailField, nameField, phoneField } from "./shared";

export const contactFormSchema = z.object({
  name: nameField,
  email: emailField,
  phone: phoneField,
  company: z.string().trim().max(120, "Company name is too long").optional(),
  message: z
    .string()
    .trim()
    .min(1, "Tell us a little about your project")
    .max(5000, "Please keep it under 5,000 characters"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
