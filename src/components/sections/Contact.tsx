import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";
import {
  buildMailtoHref,
  contactSchema,
  type ContactInput,
} from "@/lib/validation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; showMailtoFallback?: boolean };

export function Contact() {
  const [copied, setCopied] = React.useState(false);
  const [submitState, setSubmitState] = React.useState<SubmitState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const watchedValues = watch();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (values: ContactInput) => {
    const endpoint = import.meta.env.VITE_CONTACT_API_URL?.trim();

    if (!endpoint) {
      setSubmitState({
        status: "error",
        message:
          "Automated email delivery is not configured on this static React deployment yet. Please send your message directly using the pre-filled email link below.",
        showMailtoFallback: true,
      });
      return;
    }

    setSubmitState({ status: "submitting" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && payload.ok !== false) {
        setSubmitState({
          status: "success",
          message:
            payload.message ||
            "Your message has been sent. Thanks for reaching out!",
        });
        reset();
        return;
      }

      setSubmitState({
        status: "error",
        message:
          payload.error ||
          "Unable to deliver your message right now. Please email me directly.",
        showMailtoFallback: true,
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. You can send it directly via email below.",
        showMailtoFallback: true,
      });
    }
  };

  const mailtoHref = buildMailtoHref(profile.email, watchedValues);

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-[var(--border)]"
    >
      <div className="portfolio-container">
        <Reveal>
          <SectionHeading
            eyebrow="09 · Contact & Resumes"
            title="Let's work together."
            description="I'm currently exploring opportunities in backend development, full-stack engineering, and Generative AI. If you're hiring or would like to discuss a project, I'd be happy to connect."
          />
        </Reveal>

        {/* Resume Card(s) */}
        <Reveal delay={0.04} className="mb-10">
          <div
            className={cn(
              "grid grid-cols-1 gap-4",
              profile.resumes.length > 1 && "md:grid-cols-2"
            )}
          >
            {profile.resumes.map((resume) => (
              <div
                key={resume.id}
                className="surface-card surface-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                      {resume.label}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {resume.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={resume.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    View
                  </a>
                  <a
                    href={resume.href}
                    download={resume.filename}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-white dark:text-[#080B12] hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left info column */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-6 space-y-5">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-success)]/30 bg-[var(--accent-success)]/10 px-3 py-1 text-xs font-medium text-[var(--accent-success)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-success)]" aria-hidden="true" />
                  <span>{profile.availability} · Immediate Joiner</span>
                </div>
                <p className="flex items-center gap-2 text-sm text-[var(--text-secondary)] pt-1">
                  <MapPin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  {profile.location}
                </p>
                {profile.showPhone ? (
                  <p className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <Phone className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[var(--text-primary)]"
                    >
                      {profile.phone}
                    </a>
                  </p>
                ) : null}
              </div>

              {/* Email + Copy button */}
              <div className="pt-4 border-t border-[var(--border)]">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2.5">
                  <a
                    href={profile.social.email}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] truncate"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                      copied
                        ? "border-[var(--accent-success)]/40 bg-[var(--accent-success)]/10 text-[var(--accent-success)]"
                        : "border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-2">
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]/50 transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]/50 transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right contact form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-7 space-y-4"
            >
              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Name <span className="text-[var(--accent-primary)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    {...register("name")}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  />
                  {errors.name ? (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Email <span className="text-[var(--accent-primary)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    {...register("email")}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  />
                  {errors.email ? (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Company{" "}
                    <span className="text-[var(--text-muted)] font-normal">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company or team"
                    {...register("company")}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                  >
                    Subject <span className="text-[var(--accent-primary)]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Role inquiry / Project discussion"
                    aria-invalid={Boolean(errors.subject)}
                    {...register("subject")}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  />
                  {errors.subject ? (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.subject.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--text-primary)] mb-1.5"
                >
                  Message <span className="text-[var(--accent-primary)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share details about the opportunity, team, or engineering problem you'd like to discuss."
                  aria-invalid={Boolean(errors.message)}
                  {...register("message")}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors resize-y"
                />
                {errors.message ? (
                  <p role="alert" className="mt-1 text-xs text-rose-500">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {submitState.status === "success" ? (
                <div
                  role="status"
                  className="rounded-xl border border-[var(--accent-success)]/40 bg-[var(--accent-success)]/10 p-3.5 flex items-start gap-2.5 text-xs text-[var(--accent-success)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.status === "error" ? (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300 space-y-2"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitState.message}</span>
                  </div>
                  {submitState.showMailtoFallback ? (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:opacity-80"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open pre-filled email in your mail client
                    </a>
                  ) : null}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white dark:text-[#080B12] hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                >
                  {submitState.status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>

                <a
                  href={mailtoHref}
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] underline underline-offset-4"
                >
                  Prefer email directly?
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
