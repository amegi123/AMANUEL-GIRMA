import { z } from "zod";

export const PROJECT_TYPES = [
  "SaaS Development",
  "Enterprise Software",
  "Web Application",
  "Mobile Application",
  "AI & Automation",
  "Technical Consulting",
  "Employment Opportunity",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Not Applicable / Employment",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $35,000",
  "$35,000+",
  "To Be Discussed",
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Organization name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  projectType: z.enum(PROJECT_TYPES, {
    errorMap: () => ({ message: "Please select an inquiry or project type." }),
  }),
  budget: z
    .string()
    .trim()
    .max(80, "Budget selection is too long.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Please provide at least 20 characters describing your project or opportunity.")
    .max(4000, "Message must be 4,000 characters or fewer."),
  // Honeypot anti-spam field (must remain empty)
  websiteTrap: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
