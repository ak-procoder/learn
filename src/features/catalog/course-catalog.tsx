"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Course } from "@/lib/courses";
import { filterCourses } from "@/lib/courses/selectors";

import { CourseCard } from "./course-card";

export function CourseCatalog({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => filterCourses(courses, query), [courses, query]);

  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor="course-search" className="sr-only">
          Search courses and lessons
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="course-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search courses and lessons"
          autoComplete="off"
          className="h-11 w-full rounded-xl border bg-surface pr-4 pl-10 text-sm placeholder:text-muted-foreground"
        />
      </div>

      <p role="status" className="mt-4 text-sm text-muted-foreground">
        {query.trim()
          ? `${results.length} ${results.length === 1 ? "course matches" : "courses match"} “${query.trim()}”`
          : `${courses.length} courses`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((course) => (
            <li key={course.slug} className="flex">
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed p-10 text-center">
          <p className="font-medium">No courses match your search.</p>
          <p className="mt-1 text-sm text-muted-foreground">Try a broader term such as “cloud” or “routing”.</p>
          <Button variant="outline" className="mt-5" onClick={() => setQuery("")}>
            Clear search
          </Button>
        </div>
      )}
    </div>
  );
}
