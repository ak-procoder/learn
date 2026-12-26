import { enhanceLesson } from "@/lib/ai/lesson-enhancer";

describe("lesson enhancer", () => {
  test("returns structured slides, layout hints, and speaker notes", () => {
    const result = enhanceLesson(`## Request flow
\`\`\`mermaid
flowchart LR
  A --> B
\`\`\``);

    expect(result.slides).toHaveLength(1);
    expect(result.slides[0]).toMatchObject({
      type: "architecture",
      layoutHint: "diagram",
      mermaid: "flowchart LR\n  A --> B",
    });
    expect(result.slides[0].speakerNotes).toHaveLength(2);
    expect(result.slides[0].takeaway).toBeTruthy();
  });

  test("adds a deterministic tutor answer when requested", () => {
    const result = enhanceLesson(
      "## Boundaries\nKeep infrastructure behind an interface.",
      "Why use an interface?",
    );

    expect(result.answer).toContain("Why use an interface?");
    expect(result.answer).toContain("interface");
  });
});
