import { fireEvent, render, screen } from "@testing-library/react";

import { CourseCatalog } from "@/features/catalog/course-catalog";
import { ProgressProvider } from "@/features/progress/progress-provider";

import { makeCourse, makeStore } from "../support/fixtures";

const courses = [
  makeCourse("networks", 3, "Computer Networks"),
  makeCourse("cloud", 2, "Cloud Computing"),
];

function renderCatalog(completed: string[] = []) {
  const { store } = makeStore();
  completed.forEach((key) => {
    const [course, lesson] = key.split("/");
    store.toggleLesson(course, lesson);
  });
  render(
    <ProgressProvider store={store}>
      <CourseCatalog courses={courses} />
    </ProgressProvider>,
  );
}

describe("CourseCatalog", () => {
  test("lists every course with a link to its page", () => {
    renderCatalog();

    expect(screen.getByRole("link", { name: "Computer Networks" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^\/courses\/networks\/?$/),
    );
    expect(screen.getByRole("link", { name: "Cloud Computing" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("2 courses");
  });

  test("filters as the learner types and announces the result count", () => {
    renderCatalog();

    fireEvent.change(screen.getByLabelText("Search courses and lessons"), { target: { value: "cloud" } });

    expect(screen.queryByRole("link", { name: "Computer Networks" })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 course matches “cloud”");
  });

  test("offers a way out of an empty search", () => {
    renderCatalog();

    fireEvent.change(screen.getByLabelText("Search courses and lessons"), { target: { value: "zzz" } });
    expect(screen.getByText("No courses match your search.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByRole("link", { name: "Cloud Computing" })).toBeInTheDocument();
  });

  test("shows each learner's progress on its card", () => {
    renderCatalog(["networks/01-lesson"]);

    expect(screen.getByText("1 of 3 lessons complete")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Computer Networks progress" })).toHaveAttribute(
      "aria-valuenow",
      "33",
    );
  });
});
