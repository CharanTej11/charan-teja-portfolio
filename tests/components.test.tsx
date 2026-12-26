import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { Projects } from "@/components/sections/Projects";
import { QueueSimulator } from "@/components/interactive/QueueSimulator";
import { RagSimulator } from "@/components/interactive/RagSimulator";
import { ResumeDropdown } from "@/components/ui/ResumeDropdown";

describe("Projects category filtering", () => {
  it("filters projects cleanly by Backend and Generative AI", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    expect(
      screen.getByText("Event-Driven GitHub Automation Bot")
    ).toBeInTheDocument();
    expect(screen.getByText("AI-Powered Document Q&A")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Generative AI" }));
    expect(
      screen.queryByText("Event-Driven GitHub Automation Bot")
    ).not.toBeInTheDocument();
    expect(screen.getByText("AI-Powered Document Q&A")).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: "Backend" }));
    expect(
      screen.getByText("Event-Driven GitHub Automation Bot")
    ).toBeInTheDocument();
    expect(
      screen.queryByText("AI-Powered Document Q&A")
    ).not.toBeInTheDocument();
  });
});

describe("QueueSimulator", () => {
  it("publishes messages, simulates failures to DLQ, and resets", async () => {
    const user = userEvent.setup();
    render(<QueueSimulator />);

    await user.click(screen.getByRole("button", { name: /publish message/i }));
    expect(screen.getByText("event.job #103")).toBeInTheDocument();

    // Fail the first pending message 3 times -> enters Failed, Retry -> Pending, fail until DLQ
    await user.click(screen.getByRole("button", { name: /simulate failure/i }));
    expect(screen.getByText("Retries: 1/2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /retry message/i }));
    await user.click(screen.getByRole("button", { name: /simulate failure/i }));
    await user.click(screen.getByRole("button", { name: /retry message/i }));
    await user.click(screen.getByRole("button", { name: /simulate failure/i }));
    expect(screen.getByText("Retries: 3/2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /reset/i }));
    expect(screen.queryByText("event.job #103")).not.toBeInTheDocument();
  });
});

describe("RagSimulator", () => {
  it("updates simulated answer when selecting a different question", async () => {
    const user = userEvent.setup();
    render(<RagSimulator />);

    expect(
      screen.getByText(/Based on Chunk 3, duplicate webhook deliveries/i)
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", {
        name: /how are incoming webhooks verified/i,
      })
    );
    expect(
      screen.getByText(/According to Chunk 1 and Chunk 4/i)
    ).toBeInTheDocument();
  });
});

describe("ResumeDropdown", () => {
  it("exposes Software Engineer resume PDF with view and download links", async () => {
    const user = userEvent.setup();
    render(<ResumeDropdown label="Resume" />);

    await user.click(screen.getByRole("button", { name: /resume/i }));

    expect(screen.getByText("Software Engineer Resume")).toBeInTheDocument();

    const downloadLink = screen.getByRole("menuitem", { name: /download/i });
    expect(downloadLink).toHaveAttribute(
      "href",
      "/resumes/Charan_Teja_Resume.pdf"
    );

    const viewLink = screen.getByRole("menuitem", { name: /view/i });
    expect(viewLink).toHaveAttribute(
      "href",
      "/resumes/Charan_Teja_Resume.pdf"
    );
  });
});
