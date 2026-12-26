import { render, screen } from "@testing-library/react";

import * as content from "@/features/about/about-content";
import { AboutHero } from "@/features/about/about-hero";
import { FactList, StepList, TagList } from "@/features/about/about-section";

/** Everything the page can display, flattened to one string. */
const publicText = JSON.stringify({
  ...content,
  platform: content.describePlatform(11, 56),
});

describe("About page content: privacy", () => {
  test.each([
    ["phone numbers", /\+?\d[\d\s().-]{8,}\d/],
    ["email addresses", /[\w.+-]+@[\w-]+\.[\w.]+/],
    ["street addresses", /\b\d{2,5}\s+\w+\s+(Blvd|Street|St|Ave|Avenue|Road|Rd|Drive|Dr|Lane|Ln)\b/i],
    ["zip codes", /\b\d{5}(-\d{4})?\b/],
    ["birthdates", /\b(0?[1-9]|1[0-2])\/(0?[1-9]|[12]\d|3[01])\/(19|20)\d{2}\b/],
  ])("contains no %s", (_label, pattern) => {
    expect(publicText).not.toMatch(pattern);
  });

  test.each([
    "visa",
    "citizen",
    "immigra",
    "financial aid",
    "Brown",
    "denied",
    "rejected",
    "Early Decision",
    "brother",
    "father",
    "mother",
    "Comcast",
  ])("never mentions %s", (word) => {
    expect(publicText.toLowerCase()).not.toContain(word.toLowerCase());
  });

  test("does not publish test scores or GPA, as the student chose", () => {
    expect(publicText).not.toMatch(/\bSAT\b|\bGPA\b|\b(4\.48|4\.00|3\.87|1530|750|780)\b/);
  });
});

describe("About page content: structure", () => {
  test("keeps an upbeat, builder tone: no revenue or deficit framing", () => {
    expect(publicText).not.toMatch(/\$\s?\d|\bearned\b|\brevenue\b|\bprofit|\bstartup\b|without (easy )?access/i);
  });

  test("has the Extracurricular Leadership & Technical Impact section the student asked for", () => {
    expect(content.leadership.title).toBe("Extracurricular Leadership & Technical Impact");
    expect(content.leadership.blocks.length).toBeGreaterThanOrEqual(4);
    for (const block of content.leadership.blocks) {
      expect(block.heading.length).toBeGreaterThan(3);
      expect(block.body.split(" ").length).toBeGreaterThan(30);
    }
  });

  test("states the AI-assisted nature of the platform honestly", () => {
    expect(content.describePlatform(11, 56)).toContain("AI tools");
    expect(content.describePlatform(11, 56)).toContain("11 courses and 56 lessons");
  });

  test("every recognition and academic entry has a title", () => {
    for (const fact of [...content.recognition, ...content.academics]) expect(fact.title.length).toBeGreaterThan(3);
  });
});

describe("About components", () => {
  test("AboutHero renders the name as the page's only h1 and each highlight as a term with its value", () => {
    render(<AboutHero {...content.profile} highlights={content.highlights} />);

    expect(screen.getByRole("heading", { level: 1, name: content.profile.name })).toBeInTheDocument();
    for (const { value, label } of content.highlights) {
      expect(screen.getByText(value)).toBeInTheDocument();
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  test("FactList shows titles, details and meta", () => {
    render(<FactList facts={[{ title: "President's List", detail: "A college", meta: "Grade 11" }]} />);

    expect(screen.getByText("President's List")).toBeInTheDocument();
    expect(screen.getByText("Grade 11")).toBeInTheDocument();
  });

  test("StepList renders a numbered, labelled walkthrough", () => {
    render(<StepList label="How it works" steps={[{ title: "Understand", detail: "Read." }, { title: "Check", detail: "Test." }]} />);

    expect(screen.getByRole("list", { name: "How it works" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Understand")).toBeInTheDocument();
  });

  test("TagList is a labelled list", () => {
    render(<TagList label="Skills" items={["Python", "C++"]} />);

    expect(screen.getByRole("list", { name: "Skills" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});
