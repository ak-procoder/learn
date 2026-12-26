import {
  createCatalogTools,
  registerWebMcpTools,
  type ModelContextLike,
  type WebMcpTool,
} from "@/features/agents/web-mcp";

import { makeCourse } from "../support/fixtures";

const courses = [makeCourse("networks", 3, "Computer Networks"), makeCourse("cloud", 2, "Cloud Computing")];

const tools = (source = async () => courses) => createCatalogTools(source);
const byName = (list: WebMcpTool[], name: string) => list.find((tool) => tool.name === name)!;
const text = async (result: Promise<{ content: { text: string }[] }>) => JSON.parse((await result).content[0].text);

function fakeModelContext() {
  const registered = new Map<string, WebMcpTool>();
  const modelContext: ModelContextLike = {
    registerTool(tool) {
      if (registered.has(tool.name)) throw new Error(`duplicate tool ${tool.name}`);
      registered.set(tool.name, tool);
    },
    unregisterTool: (name) => void registered.delete(name),
  };
  return { modelContext, registered };
}

describe("catalog tools", () => {
  test("every tool is complete: name, description, schema, and a read-only hint", () => {
    for (const tool of tools()) {
      expect(tool.name).toMatch(/^[a-z_]+$/);
      expect(tool.description.length).toBeGreaterThan(20);
      expect(tool.inputSchema).toMatchObject({ type: "object" });
      expect(tool.annotations?.readOnlyHint).toBe(true);
      expect(typeof tool.execute).toBe("function");
    }
  });

  test("search_courses filters by query and returns absolute URLs", async () => {
    const result = await text(byName(tools(), "search_courses").execute({ query: "cloud" }));

    expect(result.count).toBe(1);
    expect(result.courses[0]).toMatchObject({ slug: "cloud", lessons: 2 });
    expect(result.courses[0].url).toMatch(/^https:\/\/.+\/courses\/cloud\/$/);
  });

  test("search_courses lists everything for an empty or missing query", async () => {
    expect((await text(byName(tools(), "search_courses").execute({}))).count).toBe(2);
  });

  test("get_course_outline returns ordered lessons with URLs", async () => {
    const result = await text(byName(tools(), "get_course_outline").execute({ slug: "networks" }));

    expect(result.outline.map((lesson: { order: number }) => lesson.order)).toEqual([1, 2, 3]);
    expect(result.outline[0].url).toMatch(/\/courses\/networks\/01-lesson\/$/);
  });

  test("get_course_outline reports an unknown slug as an error that lists valid ones", async () => {
    const result = await byName(tools(), "get_course_outline").execute({ slug: "nope" });

    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain("networks, cloud");
  });
});

describe("registerWebMcpTools", () => {
  test("registers every tool when WebMCP is available", () => {
    const { modelContext, registered } = fakeModelContext();

    registerWebMcpTools(modelContext, tools());

    expect([...registered.keys()]).toEqual(["search_courses", "get_course_outline"]);
  });

  test("does nothing, and does not throw, when the browser has no WebMCP", () => {
    expect(() => registerWebMcpTools(undefined, tools())()).not.toThrow();
    expect(() => registerWebMcpTools({} as ModelContextLike, tools())()).not.toThrow();
  });

  test("survives being mounted twice, as React Strict Mode does", () => {
    const { modelContext, registered } = fakeModelContext();

    const cleanup = registerWebMcpTools(modelContext, tools());
    cleanup();
    registerWebMcpTools(modelContext, tools());

    expect(registered.size).toBe(2);
  });

  test("re-registers over a stale tool of the same name", () => {
    const { modelContext, registered } = fakeModelContext();

    registerWebMcpTools(modelContext, tools());
    expect(() => registerWebMcpTools(modelContext, tools())).not.toThrow();
    expect(registered.size).toBe(2);
  });

  test("cleanup uses the handle's own unregister when the browser provides one", () => {
    const unregister = jest.fn();
    const modelContext: ModelContextLike = { registerTool: () => ({ unregister }) };

    registerWebMcpTools(modelContext, tools())();

    expect(unregister).toHaveBeenCalledTimes(2);
  });

  test("one rejected tool does not stop the others", () => {
    const seen: string[] = [];
    const modelContext: ModelContextLike = {
      registerTool(tool) {
        if (tool.name === "search_courses") throw new Error("rejected");
        seen.push(tool.name);
      },
    };

    registerWebMcpTools(modelContext, tools());

    expect(seen).toEqual(["get_course_outline"]);
  });

  test("a failing catalog load becomes an error result, not an exception", async () => {
    const { modelContext, registered } = fakeModelContext();
    registerWebMcpTools(modelContext, tools(() => Promise.reject(new Error("offline"))));

    const result = await registered.get("search_courses")!.execute({ query: "x" });

    expect(result.isError).toBe(true);
  });
});
