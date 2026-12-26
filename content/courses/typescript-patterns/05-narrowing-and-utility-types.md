---
title: Narrowing and Utility Types
summary: Narrow union types safely, enforce exhaustive handling with never, and derive new types using built-in utility types and satisfies.
duration: 17
order: 5
---

# Narrowing and Utility Types

Generics give you flexible types; **narrowing** lets you work safely with values whose type is a union or unknown. Utility types then let you derive new shapes from existing ones instead of rewriting them.

## What narrowing is

A union such as `string | number` only allows operations valid for both members. **Narrowing** is when TypeScript refines a variable to a more specific type inside a branch, based on a runtime check.

```ts {2-3}
function formatId(id: string | number): string {
  if (typeof id === "number") {
    return id.toFixed(0).padStart(6, "0"); // id is number here
  }
  return id.toUpperCase(); // id is string here
}
```

The compiler follows your control flow. After the `if` returns, it knows `id` must be a `string`.

## typeof, in, and instanceof

Three built-in checks cover most cases.

| Check | Narrows by | Example |
| --- | --- | --- |
| `typeof x === "string"` | Primitive type | `string`, `number`, `boolean`, `undefined` |
| `"prop" in x` | Property presence | Pick one object type from a union |
| `x instanceof Class` | Class prototype | Distinguish `Error` subclasses |

```ts
type Video = { url: string };
type Article = { body: string };

function describe(item: Video | Article | Error): string {
  if (item instanceof Error) return item.message;
  if ("url" in item) return `Video at ${item.url}`;
  return `Article of ${item.body.length} characters`;
}
```

## Custom type guards

When built-in checks are not enough, write a **type guard**: a function whose return type is a type predicate.

```ts {1}
function isLesson(value: unknown): value is { title: string; order: number } {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { title?: unknown }).title === "string" &&
    typeof (value as { order?: unknown }).order === "number"
  );
}
```

The `value is ...` return type tells TypeScript that when the function returns `true`, the argument has that type. This is how you validate `unknown` data from a file or network, as in the domain model lesson. TypeScript trusts your predicate, so make sure the body is correct.

## Discriminated unions

A **discriminated union** gives every member a shared literal field, the discriminant. Checking it narrows the whole object.

```ts
type LoadState =
  | { status: "loading" }
  | { status: "ready"; lesson: { title: string } }
  | { status: "failed"; message: string };

function label(state: LoadState): string {
  switch (state.status) {
    case "loading": return "Loading...";
    case "ready": return state.lesson.title;
    case "failed": return state.message;
  }
}
```

Inside each `case`, only the properties of that member are available.

## Exhaustiveness with never

The type `never` has no values. If every union member is handled, the remaining type in a `default` branch is `never`. Assigning to `never` turns a forgotten case into a compile error.

```ts {10}
function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

function label(state: LoadState): string {
  switch (state.status) {
    case "loading": return "Loading...";
    case "ready": return state.lesson.title;
    case "failed": return state.message;
    default: return assertNever(state);
  }
}
```

If someone adds `{ status: "empty" }` to `LoadState`, `assertNever(state)` fails to compile until a case is added.

## Narrowing flow

```mermaid
flowchart TD
    A["Value: Video, Article or Error"] --> B["instanceof Error?"]
    B -->|yes| C[Error]
    B -->|no| D["url in value?"]
    D -->|yes| E[Video]
    D -->|no| F[Article]
```

Each check removes possibilities from the union until a single type remains.

## Utility types

TypeScript ships generic types that transform other types, so you avoid duplicating definitions.

| Utility | Result | Example |
| --- | --- | --- |
| `Partial<T>` | All properties optional | Update payloads |
| `Pick<T, K>` | Only the listed keys | A summary view |
| `Omit<T, K>` | Everything except the listed keys | Input without a generated id |
| `Record<K, V>` | Object with keys `K` and values `V` | Lookup tables |
| `ReturnType<F>` | The return type of function `F` | Reuse a factory's output type |

```ts
type Lesson = { id: string; title: string; order: number; duration: number };

type LessonPatch = Partial<Omit<Lesson, "id">>;
type LessonSummary = Pick<Lesson, "title" | "order">;
type LessonById = Record<string, Lesson>;
```

## ReturnType and satisfies

`ReturnType` extracts a type from a function so you do not write it twice.

```ts {8-11}
function createLesson(title: string, order: number) {
  return { id: `l-${order}`, title, order, tags: [] as string[] };
}
type CreatedLesson = ReturnType<typeof createLesson>;

type Palette = Record<string, string | number[]>;

const theme = {
  primary: "#0a7",
  accent: [10, 20, 30],
} satisfies Palette;

theme.primary.toUpperCase(); // still known to be a string
```

`satisfies` checks that a value matches a type without widening it. With `: Palette` the properties would become `string | number[]`, and `toUpperCase` would not compile.

## Quick check

What does `satisfies` do that a plain type annotation does not?

1. It checks the value against a type while keeping the value's more specific inferred type.
2. It converts the value to the new type at runtime.
3. It makes all properties optional.

**Answer:** Option 1, because `satisfies` validates the shape but preserves the precise types of each property for later use.
