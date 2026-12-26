---
title: Generics and Constraints
summary: Write reusable generic functions and types, constrain them with extends, and recognize when generics add no value.
duration: 15
order: 4
---

# Generics and Constraints

The earlier lessons modeled one domain precisely. Generics let you reuse the same logic across many types without giving up type safety. This lesson builds from a simple generic function to reusable interfaces such as `Result<T, E>` and `Repository<T>`.

## The problem generics solve

Without generics, a reusable function must either repeat itself for every type or fall back to `any`.

```ts
function firstAny(items: any[]): any {
  return items[0];
}

const lesson = firstAny(["a", "b"]); // type is any, so mistakes go unnoticed
lesson.toFixed(); // compiles, then fails at runtime
```

Using `any` switches off checking. We want the function to say that the element type that goes in is the same type that comes out.

## Generic functions

A **type parameter** is a placeholder for a type, written in angle brackets.

```ts {1}
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const title = first(["Domain Models", "Dependency Boundaries"]); // string | undefined
const order = first([1, 2, 3]); // number | undefined
```

TypeScript **infers** `T` from the argument, so callers rarely write `first<string>(...)` explicitly. The return type `T | undefined` also correctly admits an empty array.

## Constraints with extends

Sometimes a function needs to assume something about `T`. A **constraint** uses `extends` to require a minimum shape.

```ts {1}
function sortByOrder<T extends { order: number }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order);
}

sortByOrder([{ order: 2, title: "B" }, { order: 1, title: "A" }]); // keeps title
sortByOrder([{ title: "No order" }]); // error: no 'order' property
```

Because the return type is `T[]`, not `{ order: number }[]`, callers keep every other property of their objects.

## Constraining one parameter by another

`keyof` pairs well with constraints. It produces the union of an object type's property names.

```ts
function pluck<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}

const lesson = { title: "Generics", order: 4 };
const title = pluck(lesson, "title"); // string
const order = pluck(lesson, "order"); // number
pluck(lesson, "duration"); // error: not a key of lesson
```

`T[K]` is an **indexed access type**: the type of property `K` on `T`. The result type depends on which key you pass.

## Generic types and interfaces

Type aliases and interfaces can also take type parameters. A `Result<T, E>` describes either a success value or a failure, which connects to the explicit error handling lesson.

```ts
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function parsePort(text: string): Result<number, string> {
  const port = Number(text);
  return Number.isInteger(port) && port > 0
    ? { ok: true, value: port }
    : { ok: false, error: `Invalid port: ${text}` };
}
```

The `= Error` is a **default type parameter**: if you write `Result<number>`, the error type is `Error`.

## A generic repository

In the dependency-boundaries lesson you hid storage behind an interface. Generics let one interface describe any entity with an identifier.

```ts {1-5}
interface Repository<T extends { id: string }> {
  findById(id: string): Promise<T | undefined>;
  save(item: T): Promise<void>;
  list(): Promise<T[]>;
}

class MemoryRepository<T extends { id: string }> implements Repository<T> {
  private items = new Map<string, T>();
  async findById(id: string) { return this.items.get(id); }
  async save(item: T) { this.items.set(item.id, item); }
  async list() { return [...this.items.values()]; }
}
```

`MemoryRepository<Lesson>` and `MemoryRepository<Course>` share one implementation, each fully typed.

## Where type parameters appear

| Place | Example | Meaning |
| --- | --- | --- |
| Function | `function first<T>(items: T[])` | Inferred per call |
| Type alias | `type Result<T, E = Error>` | Supplied where the type is used |
| Interface | `interface Repository<T>` | Shared shape for many entities |
| Class | `class Stack<T>` | One type for the whole instance |
| Constraint | `<T extends { id: string }>` | `T` must have at least this shape |
| Default | `<E = Error>` | Used when the caller omits it |

## When not to use generics

Generics add abstraction, and abstraction has a cost. Skip them when:

- The type parameter appears only once in a signature. `function log<T>(value: T): void` is no safer than `value: unknown`.
- Only one concrete type is ever used. A plain `Lesson` is clearer than `Repository<Lesson>` behind a single-use helper.
- You are guessing at future reuse. Wait until a second case appears.

A good test is whether the type parameter links two or more positions, such as an input and an output. If it links nothing, remove it.

## Quick check

Which signature correctly links the input array and the returned element type?

1. `function last(items: any[]): any`
2. `function last<T>(items: T[]): T | undefined`
3. `function last<T>(items: unknown[]): T`

**Answer:** Option 2, because `T` ties the element type of the input to the return type, so callers get precise types without casts.
