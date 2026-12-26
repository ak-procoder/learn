"use client";

import { useEffect } from "react";

import { createCatalogTools, registerWebMcpTools, type ModelContextLike } from "./web-mcp";
import type { Course } from "@/lib/courses/types";

let cached: Promise<Course[]> | undefined;

/** Loaded on first use, so visitors who never use an agent never download it. */
function loadCourses(): Promise<Course[]> {
  cached ??= fetch("/catalog.json")
    .then((response) => {
      if (!response.ok) throw new Error(`catalog.json returned ${response.status}`);
      return response.json() as Promise<Course[]>;
    })
    .catch((error: unknown) => {
      cached = undefined;
      throw error;
    });
  return cached;
}

/** Offers the course search tools to in-browser agents. Renders nothing. */
export function WebMcpTools() {
  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContextLike }).modelContext;
    return registerWebMcpTools(modelContext, createCatalogTools(loadCourses));
  }, []);

  return null;
}
