import { filterCourses, formatDuration, getTotalMinutes } from "@/lib/courses/selectors";
import type { Course } from "@/lib/courses/types";
import { routes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

/**
 * WebMCP lets a page offer tools to an AI agent running in the browser.
 * https://github.com/webmachinelearning/webmcp
 */
interface ToolResult {
  content: { type: "text"; text: string }[];
  isError?: boolean;
}

export interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute(input: Record<string, unknown>): Promise<ToolResult>;
}

/** The slice of `navigator.modelContext` we use; absent in browsers without WebMCP. */
export interface ModelContextLike {
  registerTool(tool: WebMcpTool): unknown;
  unregisterTool?(name: string): void;
}

export type CourseSource = () => Promise<Course[]>;

const ok = (value: unknown): ToolResult => ({
  content: [{ type: "text", text: JSON.stringify(value, null, 2) }],
});
const fail = (message: string): ToolResult => ({
  content: [{ type: "text", text: message }],
  isError: true,
});

const summarize = (course: Course) => ({
  slug: course.slug,
  title: course.manifest.title,
  description: course.manifest.description,
  url: absoluteUrl(routes.course(course.slug)),
  lessons: course.lessons.length,
  duration: formatDuration(getTotalMinutes(course)),
});

export function createCatalogTools(getCourses: CourseSource): WebMcpTool[] {
  return [
    {
      name: "search_courses",
      description:
        "Search the free courses on this site by topic. Matches course titles, descriptions and lesson titles. " +
        "Leave the query empty to list every course. Returns each course with its URL.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: 'Words to look for, for example "python" or "container networking".' },
        },
      },
      annotations: { readOnlyHint: true },
      async execute(input) {
        const query = typeof input.query === "string" ? input.query : "";
        const matches = filterCourses(await getCourses(), query);
        return ok({ query, count: matches.length, courses: matches.map(summarize) });
      },
    },
    {
      name: "get_course_outline",
      description:
        "Get the ordered lessons of one course, each with its summary, length and URL. " +
        "Use search_courses first to find the course slug.",
      inputSchema: {
        type: "object",
        properties: { slug: { type: "string", description: 'Course slug, for example "devops".' } },
        required: ["slug"],
      },
      annotations: { readOnlyHint: true },
      async execute(input) {
        const courses = await getCourses();
        const course = courses.find((candidate) => candidate.slug === input.slug);
        if (!course) {
          return fail(`Unknown course "${String(input.slug)}". Valid slugs: ${courses.map((c) => c.slug).join(", ")}.`);
        }

        return ok({
          ...summarize(course),
          prerequisites: course.manifest.prerequisites ?? [],
          outline: course.lessons.map((lesson) => ({
            order: lesson.order,
            title: lesson.title,
            summary: lesson.summary,
            minutes: lesson.duration,
            url: absoluteUrl(routes.lesson(course.slug, lesson.slug)),
          })),
        });
      },
    },
  ];
}

/** Wraps a tool so a failure comes back to the agent as an error result instead of a thrown promise. */
function guarded(tool: WebMcpTool): WebMcpTool {
  return {
    ...tool,
    async execute(input) {
      try {
        return await tool.execute(input);
      } catch {
        return fail("The course catalog could not be loaded. Try again in a moment.");
      }
    },
  };
}

/**
 * Registers tools when the browser supports WebMCP and does nothing otherwise.
 * Returns a cleanup function, so repeated mounts never register a name twice.
 */
export function registerWebMcpTools(
  modelContext: ModelContextLike | undefined,
  tools: WebMcpTool[],
): () => void {
  if (!modelContext || typeof modelContext.registerTool !== "function") return () => undefined;

  const handles = new Map<string, unknown>();
  for (const tool of tools) {
    try {
      modelContext.unregisterTool?.(tool.name);
    } catch {
      // Nothing was registered under that name yet.
    }
    try {
      handles.set(tool.name, modelContext.registerTool(guarded(tool)));
    } catch {
      // A browser that rejects one tool should not stop the others.
    }
  }

  return () => {
    for (const [name, handle] of handles) {
      try {
        const unregister = (handle as { unregister?: () => void } | undefined)?.unregister;
        if (typeof unregister === "function") unregister.call(handle);
        else modelContext.unregisterTool?.(name);
      } catch {
        // Already gone.
      }
    }
  };
}
