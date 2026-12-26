import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(3, "Please provide a brief subject (at least 3 characters).")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a bit more detail (at least 15 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function buildMailtoHref(
  recipient: string,
  values: Partial<ContactInput>
): string {
  const subject = encodeURIComponent(
    values.subject?.trim() || "Opportunity / Inquiry via Portfolio"
  );
  const bodyLines = [
    values.name ? `Hi Charan,` : "Hi Charan,",
    "",
    values.message?.trim() || "",
    "",
    values.name ? `— ${values.name}` : "",
    values.company ? values.company : "",
    values.email ? values.email : "",
  ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""));
  const body = encodeURIComponent(bodyLines.join("\n"));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
