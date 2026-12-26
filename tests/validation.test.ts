import { describe, expect, it } from "vitest";
import { buildMailtoHref, contactSchema } from "@/lib/validation";

describe("contactSchema validation", () => {
  it("accepts a valid contact submission", () => {
    const result = contactSchema.safeParse({
      name: "Aditi Sharma",
      email: "aditi@example.com",
      company: "Acme Engineering",
      subject: "Backend Engineer Opportunity",
      message:
        "Hi Charan, we have an opening for a Java / Spring Boot engineer and would love to chat.",
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short message", () => {
    const result = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      subject: "Hi",
      message: "Short",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("email");
      expect(fields).toContain("subject");
      expect(fields).toContain("message");
    }
  });

  it("rejects non-empty honeypot website field", () => {
    const result = contactSchema.safeParse({
      name: "Bot User",
      email: "bot@spam.example",
      subject: "Spam offer",
      message: "This message should be rejected because honeypot is filled.",
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
  });
});

describe("buildMailtoHref", () => {
  it("encodes recipient, subject, and body safely", () => {
    const href = buildMailtoHref("charantejasampangi@gmail.com", {
      name: "Rohan",
      email: "rohan@company.com",
      subject: "Hiring: Java Developer",
      message: "Interested in scheduling a call.",
    });
    expect(href).toContain("mailto:charantejasampangi@gmail.com");
    expect(href).toContain("subject=Hiring%3A%20Java%20Developer");
    expect(href).toContain("Interested%20in%20scheduling%20a%20call.");
  });
});
