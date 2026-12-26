import { NextResponse } from "next/server";

import { enhanceLesson } from "@/lib/ai/lesson-enhancer";

const MAX_MARKDOWN_LENGTH = 250_000;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isRequestBody(body)) {
    return NextResponse.json(
      { error: "Expected a non-empty 'markdown' string and optional 'question'." },
      { status: 400 },
    );
  }

  if (body.markdown.length > MAX_MARKDOWN_LENGTH) {
    return NextResponse.json(
      { error: `Markdown must be at most ${MAX_MARKDOWN_LENGTH} characters.` },
      { status: 413 },
    );
  }

  return NextResponse.json(enhanceLesson(body.markdown, body.question));
}

function isRequestBody(
  value: unknown,
): value is { markdown: string; question?: string } {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const body = value as Record<string, unknown>;

  return (
    typeof body.markdown === "string" &&
    body.markdown.trim().length > 0 &&
    (body.question === undefined || typeof body.question === "string")
  );
}
