---
title: Explicit Error Handling
summary: Turn malformed or missing content into observable, typed outcomes.
duration: 10
order: 3
---

# Explicit Error Handling

Error handling should preserve useful context without pretending that failed content loaded successfully.

## Distinguish expected absence

```ts
async function loadLesson(
  repository: CourseRepository,
  course: string,
  lesson: string,
): Promise<Lesson> {
  const result = await repository.getLesson(course, lesson);
  if (!result) throw new Error(`Lesson not found: ${course}/${lesson}`);
  return result;
}
```

Missing routes are expected outcomes. Invalid JSON, malformed YAML, and duplicate orders are configuration errors.

## Failure flow

```mermaid
flowchart LR
  File --> Parse
  Parse -->|valid| Lesson
  Parse -->|invalid| ValidationError
  ValidationError --> BuildLog
```

## Guard comparison

| Response | Meaning |
| --- | --- |
| `undefined` | A requested route/resource was not found |
| `throw` | Content or infrastructure violated an invariant |
| Empty array | The resource exists and contains no items |

## Quick check

Why avoid returning an empty array when JSON parsing fails?

An empty result hides the failure and makes a broken build look like valid empty content.
