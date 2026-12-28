---
title: "Domain Models"
summary: "Model the rules of a problem with TypeScript types so that invalid data and impossible states cannot even be written, using unions, branded types and readonly."
duration: 15
order: 1
---

# Domain Models

Every program is about something: orders, lessons, flights, bank accounts. That subject is called the **domain**, and the types you write are your chance to describe its rules to the compiler. When the types match the rules, whole categories of bugs become compile errors instead of surprises in production.

## What you will learn

- Choose between `interface` and `type` and know what each one can do that the other cannot.
- Describe a value that can be one of several shapes with a discriminated union.
- Replace piles of optional fields and booleans with types that make illegal states unrepresentable.
- Use branded types so that a learner ID cannot be passed where a lesson ID is expected.
- Use `readonly` to model data that should not change, and explain what it does not guarantee.
- Build a small lesson-progress model and update it with pure functions.

## Types are a model of the domain

A **domain model** is a description of the things in your problem and the rules that connect them. "A lesson can be not started, in progress or completed" is a rule. "A completed lesson has a completion date" is another.

Many programs model such rules loosely: one big object with a handful of optional fields and a few booleans. The rules then live only in the programmer's head and in scattered `if` statements. A new teammate, or you in six months, has to guess which combinations are valid.

Type-driven modelling flips this. You write the rules once, as types. The compiler then checks every place that touches the data. If you try to read a completion date from a lesson that is not completed, the code does not compile.

The goal is not clever types. The goal is that the shape of the type tells the truth about the shape of the data. We will build toward that with a few tools, then combine them in a worked example.

## Interfaces and type aliases

TypeScript gives you two main ways to name an object shape. An **interface** describes an object and can be extended with `extends`. A **type alias** gives a name to any type expression, including unions, tuples and primitives.

```ts
interface Point { x: number; y: number }
interface Point3D extends Point { z: number }

type Pair = { left: string; right: string };
type Id = string | number;
type Coordinates = [number, number];
```

For plain object shapes the two are almost interchangeable, so a team usually picks one convention. Only a type alias can name a union such as `Id`, so you will use aliases whenever a value has several possible shapes. Interfaces have one extra feature: two interfaces with the same name in the same scope merge into one.

```ts
interface Settings { theme: string }
interface Settings { fontSize: number }
const settings: Settings = { theme: "dark", fontSize: 14 };
```

Merging is useful for library authors who let users add fields, but it can also hide a mistake if you reuse a name by accident. A practical rule: use `interface` for object shapes that other code might extend, and `type` for everything else, especially unions.

## Literal types and unions

A **literal type** is a type that allows exactly one value, such as `"beginner"` or `42`. A **union type** combines types with `|` and means "one of these". Together they let you list the allowed values of a field instead of accepting any string.

```ts
type Difficulty = "beginner" | "intermediate" | "advanced";

function badge(level: Difficulty): string {
  return level.toUpperCase();
}

badge("beginner");
// @ts-expect-error "expert" is not one of the allowed values
badge("expert");
```

Compare this with typing the parameter as `string`. A typo such as `"begginer"` would compile and fail silently later. With the union, the compiler rejects it right where you typed it, and your editor can autocomplete the three valid choices.

Unions work because TypeScript tracks a value as the set of possibilities it could be. Inside `badge`, `level` is one of three strings, so string methods work. Later you will see how checks like `if (level === "advanced")` shrink that set. This shrinking is called narrowing, and it is the engine behind everything else in this lesson.

## Discriminated unions

A **discriminated union** is a union of object types that all share one property, the **discriminant**, whose type is a different literal in each member. The discriminant tells you which member you have, and TypeScript uses it to narrow the rest of the object.

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rect":
      return shape.width * shape.height;
  }
}
```

Inside `case "circle"`, the compiler knows `shape` is the circle member, so `radius` exists and `width` does not. In the other branch the reverse is true. You never write a cast.

The function also returns `number` on every path without a default branch. TypeScript sees that the two cases cover every member of `Shape`. If you later add a third shape and forget to handle it, the compiler complains that the function can fall through. The union is a checklist that the compiler enforces.

The name of the discriminant is a convention: `kind`, `type`, `status` and `tag` are all common. Pick one and use it everywhere.

## Making illegal states unrepresentable

Consider a common way to model data loading with a plain object.

```ts
interface LessonListLoose {
  isLoading: boolean;
  error?: string;
  titles?: string[];
}
```

How many valid combinations does this allow? `isLoading: true` with an `error` set. `isLoading: false` with neither titles nor an error. Both `error` and `titles` at once. Most of these mean nothing, yet the type permits all of them, so every function using it must defensively check for combinations that should never occur.

The fix is to list only the states that make sense, each carrying exactly the data that state needs.

```ts
type LessonListState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "failed"; message: string }
  | { status: "loaded"; titles: readonly string[] };
```

Now `message` exists only when `status` is `"failed"`, and `titles` only when it is `"loaded"`. There is nothing to forget to check. This design principle is called **making illegal states unrepresentable**: if a state cannot happen, the type should not be able to describe it.

## Modelling a state machine

Most domain objects with a lifecycle are **state machines**: they sit in one state at a time and move between states through allowed transitions. A discriminated union describes the states. The transitions are the functions that take one state and return another.

Drawing the machine before writing the types keeps you honest. This diagram shows the lifecycle of one learner's progress on one lesson.

```mermaid
stateDiagram-v2
    [*] --> NotStarted
    NotStarted --> InProgress : start
    InProgress --> InProgress : finish a slide
    InProgress --> Completed : finish last slide
    Completed --> [*]
```

Read the diagram from the start marker. A lesson begins as `NotStarted`. Only the `start` action leaves that state. `InProgress` can loop back to itself, because finishing a slide that is not the last keeps you in the same state with a bigger counter. Only finishing the last slide moves to `Completed`.

Notice what is absent. There is no arrow from `NotStarted` straight to `Completed`, and none out of `Completed`. Those missing arrows are rules. When we write the types, each state becomes a union member, and the transition functions refuse the missing arrows.

## Branded types for identifiers

Identifiers are a quiet source of bugs. A learner ID and a lesson ID are both strings, so TypeScript happily lets you pass one where the other is expected. TypeScript compares types by structure, not by name, so two aliases of `string` are the same type.

A **branded type** (also called an opaque type) adds a phantom property that exists only in the type system, which makes two string-like types incompatible.

```ts
type LearnerId = string & { readonly __brand: "LearnerId" };
type LessonId = string & { readonly __brand: "LessonId" };

declare function loadLesson(id: LessonId): void;
declare const learner: LearnerId;

// @ts-expect-error a LearnerId is not a LessonId
loadLesson(learner);
```

At runtime a `LearnerId` is just a string; the `__brand` property is never really there. You pay no cost in memory or speed. The brand only changes what the compiler accepts.

The trade-off is that you need a way to create branded values. Casting everywhere defeats the purpose, so you create them in one place, which the next section covers.

## Smart constructors and validation

A **smart constructor** is a function that is the only place allowed to create a branded value, and it checks the rules first. Because every other part of the program receives a branded value, it can trust that the check already happened.

```ts
function toLessonId(raw: string): LessonId {
  if (!/^[a-z0-9-]+$/.test(raw)) {
    throw new Error(`Invalid lesson id: ${raw}`);
  }
  return raw as LessonId;
}

const intro = toLessonId("intro-to-types");
loadLesson(intro);
```

The `as LessonId` cast is deliberate and contained. It says "I have verified this string", and the lines above it do the verifying. Nothing else in the codebase needs a cast.

This is a key idea for domain modelling: validate at the edge, then use precise types inside. Data entering your program from a form, a URL or a network response has no trustworthy type. You convert it once into a domain type, and from then on the compiler guards it. Throwing is the simplest way to report failure; a later lesson shows how to return an explicit result instead.

```mermaid
flowchart LR
    A["Raw input<br/>string, unknown"] --> B["Smart constructor<br/>validates"]
    B -->|"valid"| C["Domain type<br/>LessonId"]
    B -->|"invalid"| D["Reject with an error"]
    C --> E["Domain logic<br/>trusts the type"]
```

The diagram shows a one-way gate. Untrusted values enter on the left and only validated ones reach the domain logic on the right.

## Readonly and immutability

Data that changes in place is hard to reason about, because any function holding a reference can alter it. **Immutability** means you never modify a value; you create a new one instead. TypeScript supports this with the `readonly` modifier.

```ts
interface Lesson {
  readonly id: LessonId;
  readonly title: string;
  readonly tags: readonly string[];
}

declare const lesson: Lesson;
// @ts-expect-error readonly property cannot be assigned
lesson.title = "New title";
// @ts-expect-error readonly arrays have no push method
lesson.tags.push("typescript");
```

`readonly string[]` is an array type without mutating methods such as `push`. To change data, you build a copy: `{ ...lesson, title: "New title" }` or `[...lesson.tags, "typescript"]`.

Be clear about what `readonly` is. It is a compile-time check only. It does not freeze the object at runtime, and code that bypasses types, such as a cast or plain JavaScript, can still change it. `Object.freeze` does enforce at runtime, but only one level deep. Treat `readonly` as a strong signal and a safety net, not a lock.

## Worked example: lesson progress

Now we combine the tools. We model a learner's progress with a union of three states, each carrying only its own data.

```ts
type Progress =
  | { readonly status: "not-started" }
  | {
      readonly status: "in-progress";
      readonly completedSlides: number;
      readonly startedAt: Date;
    }
  | {
      readonly status: "completed";
      readonly completedAt: Date;
    };
```

The structure mirrors the state diagram. A completion date exists only on `"completed"`, and a slide counter only on `"in-progress"`. There is no `completedSlides` on a completed lesson to drift out of sync, and no way to be "completed" without a date.

A record that ties it together uses the branded identifiers:

```ts
interface LessonProgress {
  readonly learner: LearnerId;
  readonly lesson: LessonId;
  readonly progress: Progress;
}
```

Because every field is `readonly`, a `LessonProgress` is a snapshot. Changing progress means producing a new snapshot, which is what transition functions do.

## Transitions as pure functions

A **pure function** returns a result based only on its inputs and changes nothing outside itself. Transitions written this way are easy to test: pass a state in, check the state that comes out.

```ts
function start(p: Progress, now: Date): Progress {
  if (p.status !== "not-started") return p;
  return { status: "in-progress", completedSlides: 0, startedAt: now };
}

function finishSlide(p: Progress, total: number, now: Date): Progress {
  if (p.status !== "in-progress") return p;
  const done = p.completedSlides + 1;
  if (done >= total) return { status: "completed", completedAt: now };
  return { ...p, completedSlides: done };
}
```

Each function first checks the current state. After `p.status !== "in-progress"` returns early, the compiler narrows `p`, so `p.completedSlides` is legal. Calling `start` on a completed lesson simply returns it unchanged, which encodes the missing arrows from the diagram.

Passing `now` in, rather than calling `new Date()` inside, keeps the function pure and makes tests deterministic. The next lesson builds on that idea of pushing the outside world to the edges.

## Common mistakes

- **Optional fields for state-specific data.** Writing `completedAt?: Date` on one big object lets invalid combinations exist. Use a discriminated union so each state carries its own fields.
- **Using `string` for everything.** Plain strings for IDs and statuses invite mix-ups. Use literal unions for fixed sets of values and brands for identifiers.
- **Casting instead of validating.** Writing `value as LessonId` all over the code removes the protection. Cast only inside one smart constructor, after a real check.
- **Believing `readonly` is enforced at runtime.** It is erased when the code is compiled. If you must guarantee it, freeze the object or copy defensively at the boundary.
- **Forgetting the exhaustiveness benefit.** Adding a default branch that silently returns something hides new union members. Let the compiler complain when you add a state.

## Quick check

1. Why can a type alias describe a union while an interface cannot?

**Answer:** A type alias names any type expression, including unions, tuples and primitives. An interface describes only an object shape, though that shape can be extended or merged.

2. What does "making illegal states unrepresentable" mean?

**Answer:** Designing types so that combinations that should never occur, such as "loading and failed at once", cannot be written at all, so no code has to check for them.

3. A function takes a `LessonId` and you pass a `LearnerId`, both branded strings. What happens?

**Answer:** The compiler reports an error, because the brands make the types incompatible, even though both are plain strings at runtime.

4. Does `readonly` stop code from changing an object while the program runs?

**Answer:** No. It is checked only at compile time. Code that bypasses types, or plain JavaScript, can still mutate the object.

## Key takeaways

- Types are a description of domain rules; the more truthfully they match the rules, the more bugs the compiler catches.
- Use `type` for unions and `interface` for extensible object shapes; both describe objects.
- A discriminated union gives each state its own fields and lets the compiler narrow by the discriminant.
- Replace loose booleans and optional fields with a union of valid states.
- Brand identifiers and create them in a single validating smart constructor.
- Prefer `readonly` data and transitions that return new values; remember `readonly` is not a runtime lock.
- Model lifecycles as state machines: states are union members, transitions are pure functions.
