import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { SlideViewer } from "@/components/learning/slide-viewer";
import type { Lesson } from "@/lib/courses/types";

jest.mock("@/components/learning/markdown/markdown-renderer", () => ({
  MarkdownRenderer: ({ markdown }: { markdown: string }) => (
    <h1>{markdown.match(/^#{1,2}\s+(.+)$/m)?.[1]}</h1>
  ),
}));

const lesson: Lesson = {
  slug: "01-foundations",
  courseSlug: "example-course",
  title: "Foundations",
  summary: "Core ideas",
  duration: 10,
  order: 1,
  markdown: "",
  slides: [
    {
      id: "1-first",
      title: "First idea",
      type: "concept",
      markdown: "# First idea\n\nStart here.",
    },
    {
      id: "2-second",
      title: "Second idea",
      type: "quiz",
      markdown: "## Second idea\n\nWhat is the key concept?",
    },
  ],
};

describe("SlideViewer", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test("supports button and keyboard slide navigation", async () => {
    render(<SlideViewer lesson={lesson} />);

    expect(screen.getByRole("heading", { name: "First idea" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(
      await screen.findByRole("heading", { name: "Second idea" }),
    ).toBeInTheDocument();

    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(
      await screen.findByRole("heading", { name: "First idea" }),
    ).toBeInTheDocument();
  });

  test("opens the overview grid with G", async () => {
    render(<SlideViewer lesson={lesson} />);

    fireEvent.keyDown(document.body, { key: "g" });
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /1 First idea concept/i })).toBeInTheDocument();
  });
});
