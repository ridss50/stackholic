"use client";

import { useId, useLayoutEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  RESUME_ACCEPT,
  careersFormSchema,
  resumeError,
  type CareersFormValues,
} from "@/lib/validations/careers";
import { sendCareersApplication } from "@/lib/emailjs";
import { trackEvent } from "@/lib/analytics";
import site from "@/content/site.json";
import { SubmissionDialog, type SubmissionStatus } from "./submission-dialog";
import { fieldControlClass, fieldLabelClass, textareaControlClass } from "./form-styles";

const defaultValues: CareersFormValues = { name: "", email: "", phone: "", linkedin: "", message: "", resume: undefined };

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export function CareersForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<SubmissionStatus>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<CareersFormValues>({
    resolver: zodResolver(careersFormSchema),
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const resumeFiles = useWatch({ control, name: "resume" });
  const resumeFile = resumeFiles?.[0];
  const hasValidFile = !!resumeFile && !resumeError(resumeFiles);

  useLayoutEffect(() => () => setStatus(null), []);

  const onSubmit = async (_values: CareersFormValues, event?: React.BaseSyntheticEvent) => {
    // The submit event's target is the <form>; sendForm reads it live, including
    // the resume file and the hidden routing field.
    const form = event?.target;
    if (!(form instanceof HTMLFormElement)) return;
    try {
      await sendCareersApplication(form);
      trackEvent("job_application", { form_name: "careers", has_resume: !!resumeFile });
      form.reset();
      reset(defaultValues);
      setStatus("success");
    } catch (error) {
      console.error("Careers form send failed:", error);
      setStatus("error");
    }
  };

  const fieldError = (name: keyof CareersFormValues) => {
    const error = errors[name];
    return {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? id(`${name}-error`) : undefined,
    };
  };

  return (
    <>
      <form
        noValidate
        aria-label="Careers application form"
        encType="multipart/form-data"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={id("name")} className={fieldLabelClass}>
              Your name <span className="text-brand">*</span>
            </FieldLabel>
            <Input
              id={id("name")}
              placeholder="Jane Doe"
              autoComplete="name"
              maxLength={80}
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
              placeholder="jane@example.com"
              autoComplete="email"
              maxLength={120}
              className={fieldControlClass}
              {...fieldError("email")}
              {...register("email")}
            />
            <FieldError id={id("email-error")} errors={[errors.email]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor={id("phone")} className={fieldLabelClass}>
              Phone number <span className="text-brand">*</span>
            </FieldLabel>
            <Input
              id={id("phone")}
              type="tel"
              placeholder="+91 00000 00000"
              autoComplete="tel"
              maxLength={22}
              className={fieldControlClass}
              {...fieldError("phone")}
              {...register("phone")}
            />
            <FieldError id={id("phone-error")} errors={[errors.phone]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.linkedin}>
            <FieldLabel htmlFor={id("linkedin")} className={fieldLabelClass}>
              LinkedIn profile <span className="ml-1.5 text-[0.8em] font-medium normal-case">(optional)</span>
            </FieldLabel>
            <Input
              id={id("linkedin")}
              type="url"
              placeholder="linkedin.com/in/your-profile"
              autoComplete="url"
              maxLength={200}
              className={fieldControlClass}
              {...fieldError("linkedin")}
              {...register("linkedin")}
            />
            <FieldError id={id("linkedin-error")} errors={[errors.linkedin]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.message} className="sm:col-span-2">
            <FieldLabel htmlFor={id("message")} className={fieldLabelClass}>
              Why do you want to join Stackholic?{" "}
              <span className="ml-1.5 text-[0.8em] font-medium normal-case">(optional)</span>
            </FieldLabel>
            <Textarea
              id={id("message")}
              maxLength={2000}
              placeholder="A few lines about your experience, the role you're applying for, and what excites you about Stackholic…"
              className={textareaControlClass}
              {...fieldError("message")}
              {...register("message")}
            />
            <FieldError id={id("message-error")} errors={[errors.message]} className="text-xs" />
          </Field>

          <Field data-invalid={!!errors.resume} className="sm:col-span-2">
            <span className={fieldLabelClass} id={id("resume-label")}>
              Attach your resume <span className="ml-1.5 text-[0.8em] font-medium normal-case">(optional)</span>
            </span>
            <label
              htmlFor={id("resume")}
              className={cn(
                "flex cursor-pointer items-center gap-3.5 rounded-lg border-[1.5px] border-dashed border-line bg-soft px-4 py-3.5 transition hover:border-brand hover:bg-brand-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand",
                hasValidFile && "border-solid border-brand bg-brand-soft",
                errors.resume && "border-[#d12a2a] bg-[#fff5f5]",
              )}
            >
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-brand transition",
                  hasValidFile && "border-brand bg-brand text-white",
                )}
                aria-hidden="true"
              >
                <Upload className="size-[18px]" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <b className="truncate text-[14.5px] font-semibold text-navy">
                  {resumeFile ? resumeFile.name : "Choose your resume"}
                </b>
                <span className="text-[12.5px] text-subtle">
                  {resumeFile ? `${formatSize(resumeFile.size)} · click to change` : "PDF, DOC or DOCX · max 2 MB"}
                </span>
              </span>
              <input
                id={id("resume")}
                type="file"
                accept={RESUME_ACCEPT}
                className="sr-only"
                aria-labelledby={id("resume-label")}
                {...fieldError("resume")}
                {...register("resume", { onChange: () => trigger("resume") })}
              />
            </label>
            <FieldError id={id("resume-error")} errors={[errors.resume]} className="text-xs" />
          </Field>

          {/* Routes the application to HR in the EmailJS template ({{to_email}}). */}
          <input type="hidden" name="to_email" value={site.careers.applicationRoutingEmail} />
        </div>

        <Button type="submit" variant="brand" size="cta" className="mt-6 w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Submit application <ArrowRight />
            </>
          )}
        </Button>
        <p className="mt-2.5 text-[11.5px] text-subtle">
          By submitting, you agree to be contacted regarding your application. Your details remain confidential and
          are used only for recruitment.
        </p>
      </form>

      <SubmissionDialog
        status={status}
        onClose={() => setStatus(null)}
        success={{
          title: "Application received",
          description: "Thanks for applying. Our HR team will review your resume and get back within one business day.",
        }}
        error={{
          title: "Something went wrong",
          description: (
            <>
              We couldn&apos;t submit your application right now. Please email your resume directly to{" "}
              <a href={`mailto:${site.careers.applicationRoutingEmail}`}>{site.careers.applicationRoutingEmail}</a>.
            </>
          ),
        }}
      />
    </>
  );
}
