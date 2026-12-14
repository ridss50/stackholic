"use client";

import { useId, useLayoutEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations/contact";
import { sendContactEmail } from "@/lib/emailjs";
import { trackEvent } from "@/lib/analytics";
import site from "@/content/site.json";
import { SubmissionDialog, type SubmissionStatus } from "./submission-dialog";
import { fieldControlClass, fieldLabelClass, textareaControlClass } from "./form-styles";

const defaultValues: ContactFormValues = { name: "", email: "", phone: "", company: "", message: "" };

export function ContactForm() {
  // Unique ids: Cache Components keeps hidden routes in the DOM, so fixed ids could collide.
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<SubmissionStatus>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  // Close the result dialog if the user navigates away while it is open.
  useLayoutEffect(() => () => setStatus(null), []);

  const onSubmit = async (values: ContactFormValues) => {
    try {
      await sendContactEmail(values);
      trackEvent("generate_lead", { form_name: "contact" });
      reset(defaultValues);
      setStatus("success");
    } catch (error) {
      console.error("Contact form send failed:", error);
      setStatus("error");
    }
  };

  const fieldError = (name: keyof ContactFormValues) => {
    const error = errors[name];
    return {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? id(`${name}-error`) : undefined,
    };
  };

  return (
    <>
      <form
        id="contact-form"
        noValidate
        aria-label="Contact form"
        onSubmit={handleSubmit(onSubmit)}
        className="scroll-mt-32"
      >
        <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={id("name")} className={fieldLabelClass}>
              Your name <span className="text-brand">*</span>
            </FieldLabel>
            <Input
              id={id("name")}
              placeholder="Jane Doe"
              autoComplete="name"
              className={fieldControlClass}
              {...fieldError("name")}
              {...register("name")}
            />
            <FieldError id={id("name-error")} errors={[errors.name]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor={id("email")} className={fieldLabelClass}>
              Email <span className="text-brand">*</span>
            </FieldLabel>
            <Input
              id={id("email")}
              type="email"
              placeholder="jane@company.com"
              autoComplete="email"
              className={fieldControlClass}
              {...fieldError("email")}
              {...register("email")}
            />
            <FieldError id={id("email-error")} errors={[errors.email]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor={id("phone")} className={fieldLabelClass}>
              Phone <span className="text-brand">*</span>
            </FieldLabel>
            <Input
              id={id("phone")}
              type="tel"
              placeholder="+91 00000 00000"
              autoComplete="tel"
              className={fieldControlClass}
              {...fieldError("phone")}
              {...register("phone")}
            />
            <FieldError id={id("phone-error")} errors={[errors.phone]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.company}>
            <FieldLabel htmlFor={id("company")} className={fieldLabelClass}>
              Company
            </FieldLabel>
            <Input
              id={id("company")}
              placeholder="Company name"
              autoComplete="organization"
              className={fieldControlClass}
              {...fieldError("company")}
              {...register("company")}
            />
            <FieldError id={id("company-error")} errors={[errors.company]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.message} className="sm:col-span-2">
            <FieldLabel htmlFor={id("message")} className={fieldLabelClass}>
              Project details <span className="text-brand">*</span>
            </FieldLabel>
            <Textarea
              id={id("message")}
              placeholder="A few lines about your SaaS idea or software project, your timeline and budget range…"
              className={textareaControlClass}
              {...fieldError("message")}
              {...register("message")}
            />
            <FieldError id={id("message-error")} errors={[errors.message]} className="text-xs" />
          </Field>
        </div>

        <Button type="submit" variant="brand" size="cta" className="mt-6 w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <ArrowRight />
            </>
          )}
        </Button>
        <p className="mt-2.5 text-[11.5px] text-subtle">
          By submitting, you agree to be contacted about your enquiry. Your details are kept confidential and never
          shared.
        </p>
      </form>

      <SubmissionDialog
        status={status}
        onClose={() => setStatus(null)}
        success={{
          title: "Message sent",
          description: "Thanks for reaching out. We'll get back to you within one business day.",
        }}
        error={{
          title: "Something went wrong",
          description: (
            <>
              We couldn&apos;t send your message right now. Please email us directly at{" "}
              <a href={`mailto:${site.email.info}`}>{site.email.info}</a>.
            </>
          ),
        }}
      />
    </>
  );
}
