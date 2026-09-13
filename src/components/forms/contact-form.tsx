"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  budgetRanges,
  contactSchema,
  projectTypes,
  type ContactInput,
} from "@/lib/validations";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  Input,
  Label,
  Select,
  Textarea,
} from "@/components/ui/field";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

export function ContactForm({
  defaultProjectType,
}: {
  defaultProjectType?: string;
}) {
  const [status, setStatus] = React.useState<Status>({ state: "idle" });
  const statusRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      projectType: defaultProjectType ?? "",
      budget: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactInput) => {
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result: {
        ok: boolean;
        message: string;
        fieldErrors?: Record<string, string>;
      } = await response.json();

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            setError(field as keyof ContactInput, { type: "server", message });
          }
        }
        setStatus({
          state: "error",
          message: result.message ?? "Something went wrong. Please try again.",
        });
        return;
      }

      reset();
      setStatus({ state: "success", message: result.message });
    } catch {
      setStatus({
        state: "error",
        message:
          "We couldn't reach the server. Check your connection, or email us directly.",
      });
    }
  };

  // Move focus to the outcome message so it is announced and reachable.
  React.useEffect(() => {
    if (status.state === "success" || status.state === "error") {
      statusRef.current?.focus();
    }
  }, [status.state]);

  const busy = isSubmitting || status.state === "submitting";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border-border shadow-card rounded-[var(--radius-card-lg)] border bg-white p-6 sm:p-8"
    >
      {/* Live region for the submission outcome. */}
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className="focus-visible:outline-none"
      >
        {status.state === "success" ? (
          <p className="mb-6 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4.5 shrink-0"
            />
            {status.message}
          </p>
        ) : null}

        {status.state === "error" ? (
          <p className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4.5 shrink-0" />
            <span>
              {status.message}{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold underline underline-offset-2"
              >
                {siteConfig.email}
              </a>
            </span>
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field>
          <Label htmlFor="name" required>
            Name
          </Label>
          <Input
            id="name"
            autoComplete="name"
            placeholder="Your full name"
            invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          <FieldError id="name-error">{errors.name?.message}</FieldError>
        </Field>

        <Field>
          <Label htmlFor="email" required>
            Email
          </Label>
          <Input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="email-error">{errors.email?.message}</FieldError>
        </Field>

        <Field>
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          <FieldError id="phone-error">{errors.phone?.message}</FieldError>
        </Field>

        <Field>
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            autoComplete="organization"
            placeholder="Your company or project name"
            invalid={!!errors.company}
            aria-describedby={errors.company ? "company-error" : undefined}
            {...register("company")}
          />
          <FieldError id="company-error">{errors.company?.message}</FieldError>
        </Field>

        <Field>
          <Label htmlFor="projectType" required>
            Project type
          </Label>
          <Select
            id="projectType"
            defaultValue={defaultProjectType ?? ""}
            invalid={!!errors.projectType}
            aria-describedby={
              errors.projectType ? "projectType-error" : undefined
            }
            {...register("projectType")}
          >
            <option value="" disabled>
              Choose one…
            </option>
            {projectTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </Select>
          <FieldError id="projectType-error">
            {errors.projectType?.message}
          </FieldError>
        </Field>

        <Field>
          <Label htmlFor="budget">Budget</Label>
          <Select
            id="budget"
            invalid={!!errors.budget}
            aria-describedby={errors.budget ? "budget-error" : undefined}
            {...register("budget")}
          >
            <option value="">Prefer not to say</option>
            {budgetRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </Select>
          <FieldError id="budget-error">{errors.budget?.message}</FieldError>
        </Field>

        <Field className="sm:col-span-2">
          <Label htmlFor="message" required>
            Message
          </Label>
          <Textarea
            id="message"
            placeholder="What are you building, who is it for, and what does success look like? Rough notes are fine."
            invalid={!!errors.message}
            aria-describedby={
              errors.message ? "message-error" : "message-hint"
            }
            {...register("message")}
          />
          {errors.message ? (
            <FieldError id="message-error">{errors.message.message}</FieldError>
          ) : (
            <p id="message-hint" className="text-muted text-xs">
              The more context you give, the more useful our first reply will be.
            </p>
          )}
        </Field>
      </div>

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <Field className="mt-6">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            type="checkbox"
            className="accent-brand border-border mt-0.5 size-4.5 shrink-0 rounded"
            aria-describedby={errors.consent ? "consent-error" : undefined}
            {...register("consent")}
          />
          <label htmlFor="consent" className="text-muted text-sm leading-relaxed">
            I agree to be contacted about this enquiry and accept the{" "}
            <a
              href="/privacy"
              className="text-brand font-semibold underline underline-offset-2"
            >
              privacy policy
            </a>
            .
          </label>
        </div>
        <FieldError id="consent-error">{errors.consent?.message}</FieldError>
      </Field>

      <Button type="submit" size="lg" disabled={busy} className="mt-7 w-full sm:w-auto">
        {busy ? (
          <>
            <Loader2 aria-hidden="true" className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Enquiry
            <Send aria-hidden="true" />
          </>
        )}
      </Button>

      <p className="text-muted mt-4 text-xs">
        We reply to every enquiry within one business day. No newsletters, no
        sales sequences.
      </p>
    </form>
  );
}
