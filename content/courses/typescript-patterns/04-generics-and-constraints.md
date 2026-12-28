---
title: "Generics and Constraints"
summary: "Write functions, types and classes that work for many types while staying type-safe, and use constraints, keyof and defaults to say exactly what is allowed."
duration: 10
order: 4
---

# Generics and Constraints

Sometimes the same logic applies to many kinds of data: taking the first item of a list, wrapping a value in a container, looking up a property. Writing one copy per type is tedious, and using `any` throws away safety. **Generics** let you write the logic once and keep the types precise.

## What you will learn

- Explain what a type parameter is and why generics are better than `any` or copy-paste.
- Write generic functions and let TypeScript infer the type arguments.
- Restrict a type parameter with `extends` so the function can use what it needs.
- Use `keyof` and indexed access types to write safe property helpers.
- Define generic interfaces, type aliases and classes, with default type arguments.
- Recognise common mistakes such as unnecessary type parameters and unsafe casts.

## The problem generics solve

Suppose you want a function that returns the first element of an array. For numbers you could write one version, for strings another. Both would have identical bodies.

You could write one function using `any`:

```ts
function firstAny(items: any[]): any {
  return items[0];
}

const x = firstAny([1, 2, 3]);
x.toUpperCase();
```

This compiles, yet `x` is really a number, so the last line fails at runtime. The type `any` switches off checking, so the compiler cannot help.

What we want is to say: "Whatever type of item goes in, that same type comes out." The input and output are **linked** by a type that is not decided until the function is used. Generics express exactly that link.

Think of a generic function as a template with a blank to fill in. A labelled storage box might say "holds: ____". The box works for books or tools, but once you decide it holds books, only books go in. The blank is the type parameter, and filling it is what happens when you call the function.

## Generic functions

A **type parameter** is a name for a type, written in angle brackets after the function name. By convention it is a single capital letter such as `T`, or a descriptive name like `TItem`.

```ts
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const n: number | undefined = first([10, 20, 30]);
const s: string | undefined = first(["a", "b"]);
```

Read the signature as: "for any type `T`, take a read-only array of `T` and return a `T` or `undefined`." The same `T` appears in the parameter and the result, and that repetition creates the link.

When the function is called with an array of numbers, `T` becomes `number` for that call, and the result type is `number | undefined`. With an array of strings, `T` becomes `string`. Each call gets its own `T`.

Type parameters exist only at compile time. TypeScript erases them, so the generated JavaScript is the ordinary function body with no trace of `<T>`. This is also why you cannot write `new T()` or `typeof T` at runtime: there is no `T` left to use.

## Type inference

You rarely write `first<number>(...)` yourself. TypeScript **infers** the type argument from the values you pass. It looks at the arguments, works out what `T` must be to make them fit, and uses that for the result.

```mermaid
flowchart LR
    A["Call: first([10, 20])"] --> B["Look at argument: number[]"]
    B --> C["Match against T[]"]
    C --> D["Infer T = number"]
    D --> E["Check any constraint on T"]
    E --> F["Result type: number or undefined"]
```

The chain runs left to right. The argument's type is matched against the parameter's pattern `T[]`, which pins `T` down. If `T` had a constraint, which comes next, the compiler checks that the inferred type satisfies it. Finally the return type is computed with `T` filled in.

You can still supply the argument by hand when inference cannot decide, or when you want to widen on purpose.

```ts
function identity<T>(value: T): T {
  return value;
}

const fixed = identity("hi");
let loose = identity("hi");
const typed = identity<string | number>("hi");
```

Here `fixed` has the literal type `"hi"`, `loose` has type `string` because `let` allows reassignment, and `typed` is `string | number` because we said so. Inference is helpful, but it is not magic; reading what it chose by hovering in your editor is a good habit.

## Constraints with extends

An unconstrained `T` could be anything, so inside the function you can do almost nothing with it. You cannot read `.length` on a value that might be a number. A **constraint** narrows what `T` may be, using the keyword `extends`.

```ts
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

longest("abc", "de");
longest([1, 2, 3], [4]);
// @ts-expect-error a number has no length property
longest(10, 20);
```

`T extends { length: number }` reads as "`T` can be any type that has at least a numeric `length`." Strings and arrays qualify; numbers do not, so the last call is rejected at compile time.

The constraint does two jobs. It lets the function body use `length`. And it protects callers, because wrong types are rejected with a clear message at the call site.

In generics, `extends` means "is assignable to", not "inherits from". An object with extra properties also satisfies the constraint, because it still has `length`. The function returns the same type `T` it received, not just `{ length: number }`, so a caller who passes an array gets an array back, with all its methods.

## keyof and indexed access

Two operators let you talk about the keys of an object type. **`keyof T`** produces a union of the key names of `T`. An **indexed access type** `T[K]` gives the type of the property named `K`.

```ts
interface Lesson {
  id: string;
  title: string;
  minutes: number;
}

type LessonKey = keyof Lesson;
type Minutes = Lesson["minutes"];
type TitleOrMinutes = Lesson["title" | "minutes"];

const key: LessonKey = "title";
const mins: Minutes = 15;
const either: TitleOrMinutes = "Intro";
```

`LessonKey` is `"id" | "title" | "minutes"`. `Minutes` is `number`. `TitleOrMinutes` is `string | number`, because indexing with a union gives a union of the property types.

This is the same square-bracket idea you use on a real object: `lesson["title"]` fetches a value, and `Lesson["title"]` fetches a type. The difference is only that one happens at run time and the other in the type system.

Together these let you write functions that accept only valid property names, and whose return type depends on which property was named. The next section does exactly that.

## A safe property getter

Combine a constraint with `keyof` to relate two type parameters: the object and one of its keys.

```ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const lesson: Lesson = { id: "l1", title: "Generics", minutes: 15 };

const title = getProp(lesson, "title");
const minutes = getProp(lesson, "minutes");
// @ts-expect-error "duration" is not a key of Lesson
getProp(lesson, "duration");
```

`K extends keyof T` says: "`K` must be one of the keys of whatever `T` turns out to be." When you pass `lesson` and `"title"`, `T` becomes `Lesson` and `K` becomes `"title"`. The return type `T[K]` then evaluates to `string`.

Notice that the result type is precise per call. `title` is a `string` and `minutes` is a `number`, even though one function handled both. With `any` you would lose that, and with a union return you would have to narrow every time.

This pattern, one parameter constrained by another, is the heart of many practical generic helpers. Whenever two arguments must agree in a way a plain type cannot express, think about a second type parameter that extends something derived from the first.

## Generic types and interfaces

Type parameters are not limited to functions. Interfaces and type aliases can take them too, so you can describe a family of shapes.

```ts
interface Box<T> {
  readonly value: T;
}

type Pair<A, B> = readonly [A, B];

interface Repository<T extends { id: string }> {
  get(id: string): T | undefined;
  add(item: T): void;
  list(): readonly T[];
}

const numberBox: Box<number> = { value: 42 };
const entry: Pair<string, number> = ["intro", 15];
```

`Box<number>` is a box whose `value` is a number. `Pair<string, number>` is a two-element tuple. `Repository<T>` describes a store for any item type that has a string `id`, linking this lesson to the ports of the previous one.

When you use a generic type, you must supply its type arguments in angle brackets, since there is no call to infer them from. The exception is when a type is used as an inferred class or function parameter; then the compiler works them out.

Constraints work the same way as on functions. Without `extends { id: string }`, the repository could not promise that `get` can look items up by `id`.

## Default type arguments

A type parameter can have a **default**, used when the caller does not provide one. This keeps common uses short while allowing customisation.

```ts
type Page<T, Cursor = string> = {
  readonly items: readonly T[];
  readonly next?: Cursor;
};

const textPage: Page<Lesson> = {
  items: [lesson],
  next: "abc",
};

const numberPage: Page<Lesson, number> = {
  items: [lesson],
  next: 2,
};
```

`Page<Lesson>` uses the default, so `next` is a `string`. `Page<Lesson, number>` overrides it. Parameters with defaults must come after those without, just like optional function parameters.

Defaults are useful for library-style types where one detail, here the shape of the cursor, usually has a sensible value but must sometimes vary. Do not add defaults to every parameter by reflex. A default that hides a decision a caller should make explicitly can cause confusion later.

A constraint and a default can be combined: `T extends object = {}` means "must be an object, and is an empty object type if unspecified."

## Generic classes

Classes can be generic too. The type parameter is available throughout the class: in fields, method parameters and return types.

```ts
class Stack<T> {
  private readonly items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  get size(): number {
    return this.items.length;
  }
}

const numbers = new Stack<number>();
numbers.push(1);
// @ts-expect-error a string cannot go on a stack of numbers
numbers.push("two");
```

`Stack<number>` is a stack that only accepts and returns numbers. The same class serves strings, lessons or anything else, with no loss of precision.

A class can also implement a generic interface and add its own constraint:

```ts
class MemoryRepository<T extends { id: string }> implements Repository<T> {
  private readonly byId = new Map<string, T>();

  get(id: string): T | undefined {
    return this.byId.get(id);
  }
  add(item: T): void {
    this.byId.set(item.id, item);
  }
  list(): readonly T[] {
    return [...this.byId.values()];
  }
}
```

One implementation now stores lessons, learners or anything with an `id`.

## Generics in a diagram

Generic code is easier to picture as one blueprint producing many concrete types. This class diagram shows an interface with several implementations, each fixed to a type.

```mermaid
classDiagram
    class Repository~T~ {
        +get(id) T
        +add(item T) void
        +list() T[]
    }
    class MemoryRepository~T~
    class LessonRepository
    Repository~T~ <|.. MemoryRepository~T~
    MemoryRepository~T~ <.. LessonRepository : "T = Lesson"
```

Read it from the top. `Repository<T>` is the abstract contract with a blank. `MemoryRepository<T>` fills in the behaviour but still leaves the type blank. `LessonRepository` is a specific use where `T` is `Lesson`.

The takeaway is layering: the blank stays open as long as the logic does not care what it is, and gets closed where a concrete type is known.

## Pitfalls to avoid

Generics are easy to overuse. A type parameter that appears only once in a signature adds nothing, because it creates no link between types.

```ts
function logValue<T>(value: T): void {
  console.log(value);
}

function logBetter(value: unknown): void {
  console.log(value);
}
```

`logBetter` is simpler and equivalent. Reach for a type parameter when it appears at least twice, linking an input to an output or one input to another.

Another trap is a lying return type. If a function returns `T` but cannot actually produce one, a cast hides the problem.

```ts
function makeDefault<T>(): T {
  return {} as T;
}

const lesson2 = makeDefault<Lesson>();
```

This compiles, but `lesson2.title` is `undefined` at runtime. The compiler believes you. If you find yourself casting to `T`, the function probably should take a factory, or a sample value, as a parameter.

Finally, if TypeScript cannot infer a type parameter from any argument, it falls back to `unknown`. `new Stack()` with no hint gives a `Stack<unknown>`. Supply the type argument yourself when there is nothing to infer from.

## Common mistakes

- **Using `any` instead of a type parameter.** `any` breaks the link between input and output. Use `T` so the result keeps its type.
- **A type parameter used only once.** If it does not relate two positions, use `unknown` or a concrete type instead.
- **Forgetting the constraint.** Reading `.length` or another member on an unconstrained `T` fails. Add `extends` with the minimum shape the function needs.
- **Casting to `T`.** `{} as T` silences the compiler without producing a valid value. Accept a factory or a real value instead.
- **Over-constraining.** Demanding a concrete class when only one property is needed makes the function harder to reuse. Constrain to the smallest shape that works.

## Quick check

1. What is the advantage of `function first<T>(items: T[]): T | undefined` over using `any`?

**Answer:** It links input and output: an array of numbers gives back a number or `undefined`, so the compiler keeps checking the result.

2. What does `K extends keyof T` mean?

**Answer:** `K` must be one of the property names of `T`, so the function can only be called with valid keys.

3. Are type parameters available at runtime?

**Answer:** No. They are erased when TypeScript compiles to JavaScript, so you cannot use `T` in expressions like `new T()`.

4. When is a default type argument useful?

**Answer:** When a parameter has a sensible usual value, so callers can write `Page<Lesson>` and only override it, as in `Page<Lesson, number>`, when needed.

## Key takeaways

- Generics link types together: the same type parameter in several positions says "these must match".
- TypeScript usually infers type arguments from the values you pass; supply them by hand when it cannot.
- `extends` constrains a type parameter to a minimum shape, enabling safe use of its members.
- `keyof T` and `T[K]` let helpers accept only valid keys and return the matching property type.
- Interfaces, type aliases and classes can all be generic, and type parameters can have defaults.
- Type parameters vanish at runtime, so they cannot create values.
- Use a type parameter only when it relates two or more types, and never cast to `T` to hide a problem.
