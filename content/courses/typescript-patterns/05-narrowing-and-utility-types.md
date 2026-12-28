---
title: "Narrowing and Utility Types"
summary: "Use checks such as typeof, in and instanceof to narrow values, write your own type guards, and reshape types with built-in utility types and simple mapped and conditional types."
duration: 10
order: 5
---

# Narrowing and Utility Types

A value often arrives with a wide type, such as `string | number | null`, but the code that uses it needs something specific. **Narrowing** is how TypeScript follows your checks and gives you the precise type inside each branch. **Utility types** are the reverse tool: ready-made ways to reshape one type into another without retyping it.

## What you will learn

- Narrow a union with `typeof`, equality, truthiness, `in` and `instanceof`.
- Write a user-defined type guard and an assertion function for data of unknown shape.
- Narrow discriminated unions and understand why it works.
- Reshape object types with `Partial`, `Required`, `Readonly`, `Pick`, `Omit` and `Record`.
- Extract types from functions with `ReturnType`, `Parameters` and `Awaited`.
- Read simple mapped types and conditional types.

## How narrowing works

TypeScript analyses the flow of your code. At each point it knows a **declared type** for a variable, and it also tracks a **narrowed type**: what is still possible given the checks that have run so far.

```ts
function format(value: string | number | null): string {
  if (value === null) {
    return "none";
  }
  if (typeof value === "string") {
    return value.trim();
  }
  return value.toFixed(1);
}
```

At the top, `value` could be a string, a number or null. After the `null` check returns, the compiler removes `null`. After the `typeof` check returns, it removes `string`. By the last line only `number` remains, so `toFixed` is legal.

```mermaid
flowchart TD
    A["value: string | number | null"] --> B{"value === null ?"}
    B -->|"yes"| C["null: return none"]
    B -->|"no"| D["string | number"]
    D --> E{"typeof value === string ?"}
    E -->|"yes"| F["string: trim"]
    E -->|"no"| G["number: toFixed"]
```

Read the diagram as a funnel. Each question splits the remaining possibilities in two, and each branch inherits a smaller type. Nothing is cast; the compiler simply keeps count.

## typeof, equality and truthiness

The `typeof` operator returns one of a small set of strings, such as `"string"`, `"number"`, `"boolean"`, `"object"`, `"function"` and `"undefined"`. TypeScript understands comparisons against these strings and narrows accordingly.

**Equality narrowing** works when two values are compared. If they are equal, they must share a type that is possible for both.

```ts
function shout(a: string | number, b: string | boolean): string {
  if (a === b) {
    return a.toUpperCase();
  }
  return String(a);
}
```

Inside the `if`, both `a` and `b` can only be `string`, the one type they have in common, so `toUpperCase` is safe.

**Truthiness narrowing** removes values that JavaScript treats as false, such as `undefined`, `null`, `0` and the empty string.

```ts
function lengthOf(text?: string): number {
  if (text) {
    return text.length;
  }
  return 0;
}
```

Watch for the trap here. `if (count)` also rejects the valid number `0`, and `if (name)` rejects the valid empty string. When zero or empty is meaningful, compare explicitly: `count !== undefined`. Truthiness is concise but sometimes too blunt.

## The in and instanceof checks

Objects of different shapes can be told apart by what they contain. The **`in` operator** checks whether a property exists, and TypeScript narrows to the union members that have it.

```ts
type Cat = { meow(): void };
type Dog = { bark(): void };

function speak(pet: Cat | Dog): void {
  if ("meow" in pet) {
    pet.meow();
  } else {
    pet.bark();
  }
}
```

The **`instanceof` operator** checks whether a value was created by a given class or constructor. It narrows to that class type, which makes it a good fit for built-in objects like `Date` and `Error`.

```ts
function describeError(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (typeof e === "string") return e;
  return "Unknown error";
}

function show(when: Date | string): string {
  return when instanceof Date ? when.toISOString() : when;
}
```

`instanceof` checks the prototype chain at runtime, so it only works with classes, not with interfaces or type aliases, which do not exist at runtime. It can also fail across separate JavaScript contexts, such as values passed between frames, so for data coming from outside prefer checks on the shape itself.

## Discriminated union narrowing

You met this pattern in the domain models lesson, and it is narrowing too. A shared literal property lets a single equality check identify the member.

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number };

function perimeter(shape: Shape): number {
  if (shape.kind === "circle") {
    return 2 * Math.PI * shape.radius;
  }
  return 2 * (shape.width + shape.height);
}
```

The comparison `shape.kind === "circle"` is just equality narrowing, applied to a property. Because each member has a different literal for `kind`, the compiler can tell which one you have, and the `else` path is the other member.

Discriminated unions are usually the cleanest way to model alternatives because the check is cheap, obvious and exhaustive. If you find yourself writing long chains of `in` checks to tell shapes apart, consider adding a discriminant property instead.

## User-defined type guards

Sometimes the built-in checks are not enough. Data parsed from JSON or received from a form has type `unknown`, and no single `typeof` proves it matches your interface. A **type guard** is a function whose return type is a **type predicate**, written `value is Type`.

```ts
interface Lesson {
  id: string;
  title: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isLesson(value: unknown): value is Lesson {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.title === "string"
  );
}
```

The predicate `value is Lesson` is a promise: "when this function returns `true`, the argument is a `Lesson`." The compiler trusts the promise and narrows at the call site.

```ts
const raw: unknown[] = [{ id: "a", title: "One" }, 42, null];
const lessons: Lesson[] = raw.filter(isLesson);
```

Passing a guard to `filter` gives a correctly typed array. The danger is that TypeScript does not check your function body against the predicate. A guard that returns `true` for everything compiles fine and defeats the type system, so test guards carefully.

## Assertion functions

A type guard returns a boolean you branch on. An **assertion function** instead throws when the check fails, and narrows everything after the call when it succeeds. Its return type is written `asserts value is Type`.

```ts
function assertLesson(value: unknown): asserts value is Lesson {
  if (!isLesson(value)) {
    throw new Error("Value is not a lesson");
  }
}

function titleOf(input: unknown): string {
  assertLesson(input);
  return input.title;
}
```

After `assertLesson(input)` returns normally, `input` is a `Lesson`. If the data is wrong, the function throws and `titleOf` never reaches the next line.

Choose between the two by how you want failure handled. A guard suits "if it is a lesson, do this, otherwise do that." An assertion suits "this must be a lesson; anything else is a bug or a request I will reject." Remember the earlier lesson: for expected failures, returning a result is usually friendlier than throwing.

Assertion functions have one syntactic rule: the compiler must be able to see the explicit `asserts` type at the call. Function declarations, as above, always satisfy this. A function stored in a variable needs an explicit type annotation on that variable.

## Utility types for objects

A **utility type** is a generic type provided by TypeScript that builds a new type from an existing one. They save you from duplicating an interface and letting the copies drift apart.

```ts
interface Course {
  id: string;
  title: string;
  minutes: number;
  published: boolean;
}

type CourseDraft = Partial<Course>;
type CourseCard = Pick<Course, "id" | "title">;
type NewCourse = Omit<Course, "id">;
type FrozenCourse = Readonly<Course>;
type Options = { retries?: number; verbose?: boolean };
type FullOptions = Required<Options>;
```

`Partial<T>` makes every property optional. `Required<T>` does the opposite and removes optionality. `Readonly<T>` marks every property `readonly`. `Pick<T, Keys>` keeps only the named properties. `Omit<T, Keys>` keeps everything except the named ones.

```mermaid
flowchart LR
    C["Course<br/>id, title, minutes, published"] -->|"Partial"| P["all optional"]
    C -->|"Pick id, title"| K["id, title"]
    C -->|"Omit id"| O["title, minutes, published"]
    C -->|"Readonly"| R["same, read-only"]
```

Each arrow derives a new type. If `Course` gains a field, the derived types follow automatically, which is the main benefit: one source of truth.

## Record and a practical update function

`Record<Keys, Value>` builds an object type whose keys are `Keys` and whose values are all `Value`. With a union of literals as keys, it forces you to cover every key.

```ts
type Difficulty = "beginner" | "intermediate" | "advanced";

const minutesByLevel: Record<Difficulty, number> = {
  beginner: 10,
  intermediate: 20,
  advanced: 30,
};

type CourseById = Record<string, Course>;
```

Leave out `advanced` and the compiler complains. `Record<string, Course>` is the usual way to type a dictionary keyed by arbitrary strings.

Utility types combine well. Here is an update function that allows changing any field except the identifier.

```ts
function updateCourse(
  course: Course,
  changes: Partial<Omit<Course, "id">>,
): Course {
  return { ...course, ...changes };
}

const base: Course = { id: "c1", title: "Types", minutes: 15, published: false };
const updated = updateCourse(base, { published: true });
```

`Omit` removes `id`, and `Partial` makes what remains optional. Passing `{ id: "c2" }` would be a compile error, which protects an invariant that a plain `Partial<Course>` would not.

## Extracting types from functions

Sometimes a type exists only as the result of code. You can ask TypeScript for it instead of writing it out again. `typeof fn` gives the type of a function value, and the utility types take it apart.

```ts
async function fetchCourse(id: string): Promise<Course> {
  return { id, title: "Loaded", minutes: 10, published: true };
}

type FetchPromise = ReturnType<typeof fetchCourse>;
type Loaded = Awaited<FetchPromise>;
type FetchArgs = Parameters<typeof fetchCourse>;
```

`ReturnType` gives `Promise<Course>`. `Awaited` unwraps promises, so `Awaited<Promise<Course>>` is `Course`. `Parameters` gives the argument list as a tuple, here `[id: string]`.

The benefit is that these types track the function. If you change what `fetchCourse` returns, `Loaded` changes with it. Without that link, a hand-written duplicate would quietly go out of date.

Use this when the function is the source of truth, such as a library function you do not control. If you control both, it is often clearer to name the type first and have the function use it.

## Mapped types

You can build your own utility types with a **mapped type**. It loops over the keys of a type and defines each property of the result.

```ts
type Nullable<T> = { [K in keyof T]: T[K] | null };
type Flags<T> = { [K in keyof T]: boolean };

type NullableCourse = Nullable<Course>;
type CourseFlags = Flags<Course>;
```

Read `[K in keyof T]` as "for each key `K` of `T`." For `Nullable`, each property keeps its name and its type becomes the old type or `null`. For `Flags`, every property becomes a `boolean`, handy for something like "which fields changed".

`Partial` itself is essentially a mapped type with a question mark added:

```ts
type MyPartial<T> = { [K in keyof T]?: T[K] };
```

You do not need to write mapped types often. Knowing how to read them makes the built-in utilities feel like ordinary code instead of magic, and the keyof and indexed access ideas from the previous lesson do all the work.

## Conditional types

A **conditional type** chooses between two types based on a check, using the form `T extends U ? X : Y`. It reads like the ternary operator, but at the type level.

```ts
type ElementOf<T> = T extends readonly (infer U)[] ? U : T;

type A = ElementOf<string[]>;
type B = ElementOf<number>;
type C = ElementOf<string[] | number>;
type Circle = Extract<Shape, { kind: "circle" }>;
```

The word `infer` introduces a new type variable captured from the match. Here, if `T` is an array of something, call that something `U` and return it. So `A` is `string`, and `B` is `number` because a number is not an array.

When `T` is a union, a conditional type is applied to each member separately, so `C` becomes `string | number`. Built-in utilities such as `Extract` and `NonNullable` are conditional types of this kind; `Extract<Shape, { kind: "circle" }>` picks the circle member of the union.

Conditional types are the most advanced tool in this lesson. For everyday code, narrowing plus the built-in utility types cover most needs. Reach for custom conditional types only when a simpler option fails.

## Common mistakes

- **Using truthiness when zero or empty is valid.** `if (count)` rejects `0`. Compare explicitly with `!== undefined` or `!== null`.
- **Using `instanceof` on interfaces.** Interfaces do not exist at runtime, so there is nothing to test. Use a type guard or a discriminant instead.
- **Writing a guard that lies.** TypeScript trusts a predicate such as `value is Lesson` without verifying the body. Check every property the type promises, and test the guard.
- **Reaching for `Partial` when you mean "everything but one field".** `Partial<Course>` lets callers change `id`. Combine `Omit` and `Partial` to protect fields.
- **Casting with `as` instead of narrowing.** A cast silences the compiler without checking anything. Prefer a real check.

## Quick check

1. After `if (typeof value === "string") return ...;`, what has been removed from the type of `value` in the rest of the function?

**Answer:** `string`. The compiler narrows the remaining code to the other members of the union.

2. What is the difference between a type guard and an assertion function?

**Answer:** A guard returns a boolean you branch on (`value is T`). An assertion throws if the check fails and narrows the code after the call (`asserts value is T`).

3. What does `Pick<Course, "id" | "title">` produce?

**Answer:** An object type containing only the `id` and `title` properties of `Course`, with their original types.

4. Given `async function f(): Promise<number>`, what is `Awaited<ReturnType<typeof f>>`?

**Answer:** `number`. `ReturnType` gives `Promise<number>`, and `Awaited` unwraps the promise.

## Key takeaways

- Narrowing follows your checks: `typeof`, equality, truthiness, `in`, `instanceof` and discriminants each shrink a union.
- Truthiness checks remove `0` and the empty string too, so use explicit comparisons when those are meaningful.
- A type guard (`value is T`) and an assertion function (`asserts value is T`) teach the compiler about your own checks, and must be written honestly.
- Data of type `unknown` should be validated by a guard before it is treated as a domain type.
- `Partial`, `Required`, `Readonly`, `Pick`, `Omit` and `Record` derive new object types from existing ones, keeping a single source of truth.
- `ReturnType`, `Parameters` and `Awaited` pull types out of functions so they never go stale.
- Mapped types loop over keys and conditional types choose between types; both are useful to read, and rarely needed to write.
