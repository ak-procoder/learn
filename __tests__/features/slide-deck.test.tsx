import { act, fireEvent, render, screen, within } from "@testing-library/react";

import { ProgressProvider } from "@/features/progress/progress-provider";
import { SlideDeck } from "@/features/slides/slide-deck";
import type { DeckSlide } from "@/features/slides/slide-types";
import { lessonKey } from "@/lib/progress/progress";

import { makeStore } from "../support/fixtures";

const push = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => "/",
}));

const slides: DeckSlide[] = ["Alpha", "Beta", "Gamma"].map((title, index) => ({
  id: `${index + 1}-${title.toLowerCase()}`,
  title,
  type: "concept",
  markdown: `## ${title}\n\nBody of ${title}.`,
  content: <p>Body of {title}</p>,
}));

function renderDeck(options: { initialStorage?: Record<string, string>; nextLesson?: boolean } = {}) {
  const { store } = makeStore(options.initialStorage);
  render(
    <ProgressProvider store={store}>
      <SlideDeck
        courseSlug="course"
        lessonSlug="lesson"
        lessonTitle="Lesson"
        slides={slides}
        nextLesson={options.nextLesson ? { href: "/courses/course/next/slides/", title: "Next" } : undefined}
      />
    </ProgressProvider>,
  );
  return store;
}

const currentSlide = () => screen.getByRole("article");

const DECK_PATH = "/courses/course/lesson/slides/";

beforeEach(() => {
  push.mockClear();
  window.history.replaceState(null, "", DECK_PATH);
});

describe("SlideDeck", () => {
  test("starts on the first slide and steps with the buttons", async () => {
    const store = renderDeck();

    expect(currentSlide()).toHaveAccessibleName("1 of 3: Alpha");
    expect(screen.getByRole("button", { name: "Previous slide" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));

    expect(await screen.findByRole("article", { name: "2 of 3: Beta" })).toBeInTheDocument();
    expect(window.location.hash).toBe("#slide-2");
    expect(window.location.pathname).toBe(DECK_PATH);
    expect(store.getSnapshot().positions[lessonKey("course", "lesson")]).toBe(1);
  });

  test("navigates with the keyboard", async () => {
    renderDeck();

    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    expect(await screen.findByRole("article", { name: "2 of 3: Beta" })).toBeInTheDocument();

    fireEvent.keyDown(document.body, { key: " " });
    expect(await screen.findByRole("article", { name: "3 of 3: Gamma" })).toBeInTheDocument();

    fireEvent.keyDown(document.body, { key: "Home" });
    expect(await screen.findByRole("article", { name: "1 of 3: Alpha" })).toBeInTheDocument();

    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(screen.getByRole("article", { name: "1 of 3: Alpha" })).toBeInTheDocument();
  });

  test("opens at the slide named in the URL", () => {
    window.history.replaceState(null, "", `${DECK_PATH}#slide-3`);
    renderDeck();

    expect(currentSlide()).toHaveAccessibleName("3 of 3: Gamma");
  });

  test("ignores a slide hash left over from a different lesson", () => {
    // Next.js renders the next lesson before the URL changes, so the old hash is still present.
    window.history.replaceState(null, "", "/courses/course/previous-lesson/slides/#slide-3");
    renderDeck();

    expect(currentSlide()).toHaveAccessibleName("1 of 3: Alpha");
  });

  test("resumes from the saved position when there is no hash", () => {
    renderDeck({
      initialStorage: {
        "procoder:progress:v1": JSON.stringify({ completedLessons: [], positions: { "course/lesson": 1 } }),
      },
    });

    act(() => undefined);
    expect(currentSlide()).toHaveAccessibleName("2 of 3: Beta");
  });

  test("jumps to a slide from the overview grid", async () => {
    renderDeck();

    fireEvent.keyDown(document.body, { key: "g" });
    const overview = await screen.findByRole("dialog", { name: "Slide overview" });
    fireEvent.click(within(overview).getByRole("button", { name: /Gamma/ }));

    expect(await screen.findByRole("article", { name: "3 of 3: Gamma" })).toBeInTheDocument();
  });

  test("completes the lesson and moves on from the last slide", async () => {
    const store = renderDeck({ nextLesson: true });

    fireEvent.keyDown(document.body, { key: "End" });
    fireEvent.click(await screen.findByRole("button", { name: /Complete and continue/ }));

    expect(store.getSnapshot().completedLessons).toContain("course/lesson");
    expect(push).toHaveBeenCalledWith("/courses/course/next/slides/");
  });

  test("shows the keyboard shortcuts", async () => {
    renderDeck();

    fireEvent.keyDown(document.body, { key: "?" });

    expect(await screen.findByRole("dialog", { name: "Keyboard shortcuts" })).toBeInTheDocument();
  });
});
