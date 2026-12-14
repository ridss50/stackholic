import { z } from "zod";

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Accepts +, spaces, hyphens, dots and parentheses; digit count is checked separately.
const PHONE_RE = /^[+]?[\d\s().-]{7,}$/;

const digitCount = (value: string) => (value.match(/\d/g) ?? []).length;

export const nameField = z
  .string()
  .trim()
  .min(1, "Please enter your name")
  .min(2, "Please enter your full name")
  .max(80, "Name is too long");

export const emailField = z
  .string()
  .trim()
  .min(1, "Please enter your email")
  .max(120, "Email is too long")
  .regex(EMAIL_RE, "Enter a valid email address");

export const phoneField = z
  .string()
  .trim()
  .min(1, "Please enter your phone number")
  .refine(
    (value) => PHONE_RE.test(value) && digitCount(value) >= 7 && digitCount(value) <= 15,
    "Enter a valid phone number",
  );
