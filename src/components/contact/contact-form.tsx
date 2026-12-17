"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  BUDGET_RANGES,
  contactFormSchema,
  PROJECT_TYPES,
  type ContactFormValues,
} from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm() {
  const [serverState, setServerState] = React.useState<{
    status: "idle" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      projectType: "SaaS Development",
      budget: "",
      message: "",
      websiteTrap: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerState({ status: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setServerState({
          status: "error",
          message:
            data.error ||
            "Something went wrong while sending your message. Please try again.",
        });
        return;
      }

      setServerState({
        status: "success",
        message:
          data.message ||
          "Your message has been delivered. I'll review the details and get back to you soon.",
      });
      reset();
    } catch {
      setServerState({
        status: "error",
        message:
          "Network error while submitting form. Please check your connection or send an email directly.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-xl border border-border bg-card p-6 sm:p-8"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="websiteTrap">Leave this field blank</label>
        <input
          id="websiteTrap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("websiteTrap")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="space-y-2">
          <Label htmlFor="fullName">
            Full Name <span className="text-accent">*</span>
          </Label>
          <Input
            id="fullName"
            placeholder="Jane Doe"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" className="text-xs text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-2">
          <Label htmlFor="email">
            Email Address <span className="text-accent">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Company / Organization */}
        <div className="space-y-2">
          <Label htmlFor="company">
            Company / Organization{" "}
            <span className="font-mono text-xs text-muted-foreground">
              (Optional)
            </span>
          </Label>
          <Input
            id="company"
            placeholder="Acme Corp"
            autoComplete="organization"
            {...register("company")}
          />
          {errors.company && (
            <p className="text-xs text-red-500">{errors.company.message}</p>
          )}
        </div>

        {/* Project Type */}
        <div className="space-y-2">
          <Label htmlFor="projectType">
            Project Type <span className="text-accent">*</span>
          </Label>
          <select
            id="projectType"
            aria-invalid={Boolean(errors.projectType)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
            {...register("projectType")}
          >
            {PROJECT_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="text-xs text-red-500">
              {errors.projectType.message}
            </p>
          )}
        </div>
      </div>

      {/* Budget (Optional) */}
      <div className="space-y-2">
        <Label htmlFor="budget">
          Estimated Budget{" "}
          <span className="font-mono text-xs text-muted-foreground">
            (Optional)
          </span>
        </Label>
        <select
          id="budget"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
          {...register("budget")}
        >
          <option value="">Select a range (optional)</option>
          {BUDGET_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message">
          Project Details or Opportunity <span className="text-accent">*</span>
        </Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Describe your product goals, architectural challenges, timeline, or engineering role..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-red-500">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Status Feedback */}
      {serverState.status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverState.message}</span>
        </div>
      )}

      {serverState.status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverState.message}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="font-mono text-[11px] text-muted-foreground">
          Protected with Zod schema validation &amp; rate limiting.
        </p>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="min-w-[170px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
