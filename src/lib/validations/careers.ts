import { z } from "zod";
import { emailField, nameField, phoneField } from "./shared";

export const RESUME_MAX_BYTES = 2 * 1024 * 1024; // 2 MB
export const RESUME_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const RESUME_EXT_RE = /\.(pdf|docx?)$/i;

// Letters from any script, plus spaces, apostrophes, periods and hyphens.
const PERSON_NAME_RE = /^[\p{L}\s'.-]+$/u;
const URL_LIKE_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;

/** Validates the first file of a FileList without referencing FileList (absent on the server). */
export function resumeError(files: unknown): string | null {
  const file = (files as { 0?: File } | undefined)?.[0];
  if (!file) return null;
  if (!RESUME_EXT_RE.test(file.name)) return "Only PDF, DOC or DOCX files are allowed";
  if (file.size > RESUME_MAX_BYTES) return "File is too large (max 2 MB)";
  return null;
}

export const careersFormSchema = z.object({
  name: nameField.regex(
    PERSON_NAME_RE,
    "Name can only contain letters, spaces, hyphens, apostrophes and periods",
  ),
  email: emailField,
  phone: phoneField,
  linkedin: z
    .string()
    .trim()
    .max(200, "Link is too long")
    .refine((value) => value === "" || URL_LIKE_RE.test(value), "Enter a valid profile URL")
    .optional(),
  message: z.string().trim().max(2000, "Please keep it under 2,000 characters").optional(),
  resume: z
    .custom<FileList | undefined>()
    .optional()
    .superRefine((files, ctx) => {
      const error = resumeError(files);
      if (error) ctx.addIssue({ code: "custom", message: error });
    }),
});

export type CareersFormValues = z.infer<typeof careersFormSchema>;
