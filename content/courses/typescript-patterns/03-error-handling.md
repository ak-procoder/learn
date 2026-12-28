---
title: "Explicit Error Handling"
summary: "Treat failure as ordinary data: return a Result type with typed error variants, narrow it safely, and let the compiler check that every failure is handled."
duration: 10
order: 3
---

# Explicit Error Handling

Things go wrong in every program: a user types letters where a number belongs, a server does not answer, a file is missing. How you represent these failures decides whether they are handled carefully or discovered by accident. In this lesson you will make failure visible in the types, so the compiler reminds you about it.

## What you will learn

- Explain why thrown exceptions are invisible to the type checker, and when they are still the right tool.
- Write and use a `Result<T, E>` type as a discriminated union.
- Model failures as typed error variants and handle them exhaustively with `never`.
- Chain several fallible steps without a pyramid of `if` statements.
- Decide where errors should be caught and where they should be turned into messages.
- Handle errors in asynchronous code, including rejected promises.

## How exceptions work

An **exception** is a way to abort normal execution. `throw` creates one, and the program jumps out of the current function, then the caller, then the caller's caller, until it finds a `try`/`catch` that handles it. If nothing does, the program (or the current task) fails.

```ts
function parsePort(text: string): number {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 1 || n > 65535) {
    throw new Error(`Invalid port: ${text}`);
  }
  return n;
}
```

This works and is short. The signature, though, says `number` and nothing else. The fact that it can fail is hidden. A caller can use the result as if failure were impossible, and the compiler has nothing to say.

Exceptions are powerful because they skip all the code between the throw and the catch. That same power is the risk: any function you call might throw, and you cannot see which ones from the types alone. You must read the code, or the documentation, or find out in production.

None of this makes exceptions bad. It means they suit some situations better than others, which the next sections make clear.

## The problem with catch

Even when you do catch an exception, TypeScript cannot tell you what was thrown. In strict mode the variable in a `catch` clause has type `unknown`, because JavaScript lets you throw anything: an `Error`, a string, a number, even `undefined`.

```ts
function safePort(text: string): number | undefined {
  try {
    return parsePort(text);
  } catch (e) {
    if (e instanceof Error) {
      console.log(e.message);
    } else {
      console.log("Something that is not an Error was thrown:", e);
    }
    return undefined;
  }
}
```

You must narrow `e` before using it, and a catch block cannot say "I only handle invalid ports" because all failures look alike. If `parsePort` had a typo that threw a `TypeError`, this block would swallow that bug along with the genuine invalid-input case.

Compare this to a function whose return type lists every way it can fail. Then the failures are part of its contract, the way parameters are. That is the idea behind a result type.

```mermaid
flowchart LR
    A["Function call"] --> B{"Throws?"}
    B -->|"no"| C["Normal value"]
    B -->|"yes"| D["Unwinds the call stack"]
    D --> E["Nearest catch, type unknown"]
```

Read it left to right. A throwing call has two exits, but only the first one is written in the type. The second path is invisible to the compiler.

## The Result type

A **result type** represents either success or failure as an ordinary value. In TypeScript it is a discriminated union, the pattern from the domain models lesson.

```ts
type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });
```

`T` and `E` are **type parameters**: placeholders for "the success type" and "the error type". The next lesson covers them in detail; for now read `Result<number, string>` as "a number on success, a string on failure".

The discriminant is `ok`. When `ok` is `true` the object has a `value`; when it is `false` it has an `error`. You cannot read `value` without first checking `ok`, because the compiler will not let you.

The helper `ok` returns `Result<T, never>`. The type `never` means "no value can exist here", so an `ok` result can never contain an error. Likewise `err` returns `Result<never, E>`. Both are assignable to any `Result<T, E>`, which is why you can return them from a function with a fuller signature.

## Writing a fallible function

Here is the port parser again, rewritten so that failure is part of the signature. Each way it can go wrong gets its own **error variant**, a member of a union that carries just the data that failure needs.

```ts
type PortError =
  | { readonly kind: "empty" }
  | { readonly kind: "not-a-number"; readonly input: string }
  | { readonly kind: "out-of-range"; readonly value: number };

function parsePortResult(text: string): Result<number, PortError> {
  const trimmed = text.trim();
  if (trimmed === "") return err({ kind: "empty" });
  const n = Number(trimmed);
  if (!Number.isInteger(n)) return err({ kind: "not-a-number", input: text });
  if (n < 1 || n > 65535) return err({ kind: "out-of-range", value: n });
  return ok(n);
}
```

Every `return` is either `ok(...)` or `err(...)`. There is no hidden exit.

Typed variants beat plain strings. A message string like `"invalid port"` is for humans; code cannot reliably branch on it. A `kind` field is for code, and extra fields such as `value` carry exactly the details a caller needs to build a good message or decide what to do.

The error type is a union, so it can grow. Adding a new failure means adding a new member, and the compiler then points to every place that must account for it.

## Narrowing a Result

To use a result you must check `ok`. After the check, TypeScript narrows the union, so only the matching field is accessible.

```ts
const result = parsePortResult("8080");

if (result.ok) {
  console.log(`Listening on ${result.value}`);
} else {
  console.log(`Could not parse port: ${result.error.kind}`);
}
```

In the first branch `result` is the success member, so `value` is a `number`. In the second it is the failure member, so `error` is a `PortError`. Writing `result.value` outside the `if` is a compile error.

A common style is the **early return**: handle failure first and continue on the happy path.

```ts
function describePort(text: string): string {
  const result = parsePortResult(text);
  if (!result.ok) return "No usable port";
  return `Port ${result.value}`;
}
```

After the `if (!result.ok) return`, the compiler knows `result.ok` is `true`, and `result.value` is available without an `else`.

This is the main benefit of the pattern: forgetting to handle failure is no longer easy. The easy path to the value goes through a check.

## Exhaustive handling with never

Because the error type is a union, you can write a function that handles each variant and have the compiler prove nothing was missed. The key is the type **never**, the type of values that cannot exist.

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled variant: ${JSON.stringify(value)}`);
}

function portMessage(e: PortError): string {
  switch (e.kind) {
    case "empty":
      return "Enter a port number.";
    case "not-a-number":
      return `"${e.input}" is not a whole number.`;
    case "out-of-range":
      return `${e.value} is outside 1 to 65535.`;
    default:
      return assertNever(e);
  }
}
```

After the three cases, TypeScript has removed every member of the union from `e`, so in the `default` branch `e` has type `never`. Passing a `never` to `assertNever` is fine.

Now suppose someone adds a fourth variant to `PortError` and forgets to update this function. In `default`, `e` is no longer `never`, and the call stops compiling. The error appears at the exact function that needs the update.

```ts
function incomplete(e: PortError): string {
  switch (e.kind) {
    case "empty":
      return "Enter a port number.";
    default:
      // @ts-expect-error the other variants are not handled yet
      return assertNever(e);
  }
}
```

The `assertNever` body throws as a last-resort guard in case bad data sneaks in at runtime.

## Chaining fallible steps

Real operations have several steps that can each fail. Checking `ok` after each step quickly becomes noisy. Two small helper functions let you chain results instead.

```ts
function map<T, U, E>(r: Result<T, E>, f: (value: T) => U): Result<U, E> {
  return r.ok ? ok(f(r.value)) : r;
}

function andThen<T, U, E, F>(
  r: Result<T, E>,
  f: (value: T) => Result<U, F>,
): Result<U, E | F> {
  return r.ok ? f(r.value) : r;
}

const label = map(parsePortResult("443"), (port) => `port-${port}`);
```

`map` transforms the success value and leaves failures untouched. `andThen` runs a second step that may itself fail, and combines the error types: `E | F`. If the first step fails, the second never runs.

The combined error type is the useful part. It records, in the type, every way the whole pipeline can fail.

Do not feel pressured to chain everything. For two steps, plain `if (!r.ok) return r;` lines are often the clearest, and they work well for beginners. Add helpers only when they shorten code without hiding the flow. Libraries exist that provide richer result tools, but the pattern is small enough to write yourself.

## Wrapping code that throws

Libraries and built-in functions throw. `JSON.parse` throws on malformed text, for instance. The boundary where you meet such code is the place to convert the exception into a result, once.

```ts
type JsonError = { readonly kind: "bad-json"; readonly message: string };

function parseJson(text: string): Result<unknown, JsonError> {
  try {
    return ok(JSON.parse(text));
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return err({ kind: "bad-json", message });
  }
}
```

Keep the `try` block tiny. Only the single call that can throw belongs inside it. A large `try` block catches errors from unrelated lines, and mistakes get mislabelled as `bad-json`.

The result is `Result<unknown, ...>`. `JSON.parse` returns data of unknown shape, so honest typing says `unknown`. Checking its shape is another step that can fail, and it belongs in the same chain.

This is a pattern: **catch once at the edge, convert to a typed value, and let the inside of your program use only results**. Code deeper in the program then never needs a `try`.

## Where to catch

An error should be handled by the code that has enough information to do something useful. A low-level function usually knows what failed but not what to do about it. A high-level one knows what to do but not the details. Results carry the details upward until someone can act.

```mermaid
flowchart TD
    A["Adapter: fetch, parse, files"] -->|"catches exceptions, returns Result"| B["Domain logic"]
    B -->|"returns Result with typed errors"| C["Application layer"]
    C -->|"maps errors to messages or status"| D["User interface"]
    E["Top-level handler"] -->|"logs unexpected exceptions"| F["Safe failure page"]
```

The upper chain handles failures you expect: bad input, missing records, a failed request. They flow as values and end up as a message the user can read.

The separate top-level handler is for things you did not expect, such as a genuine bug. It logs the problem and shows a generic failure page. Do not turn every bug into a tidy `Result`; a null pointer mistake should be noisy, not routine.

A useful rule: use results for **expected failures** that a caller can reasonably handle, and exceptions for **bugs and impossible states** that should stop the current operation. Never catch an exception just to ignore it.

## Async errors

An `async` function returns a promise. If it throws inside, the promise **rejects**. The caller sees the failure only if they `await` it in a `try` or attach `.catch`.

```ts
type LoadError =
  | { readonly kind: "network"; readonly message: string }
  | { readonly kind: "http"; readonly status: number };

async function loadText(url: string): Promise<Result<string, LoadError>> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return err({ kind: "network", message });
  }
  if (!res.ok) return err({ kind: "http", status: res.status });
  return ok(await res.text());
}
```

The return type is `Promise<Result<...>>`: the outer promise is for waiting, the inner result for expected failure. This matters, because `fetch` only rejects when the network fails. A response with status 404 still resolves, so you must check `res.ok` yourself.

Be careful with promises you start and never await. A rejected promise that nobody handles becomes an unhandled rejection, which can crash a program or vanish into a log. Always `await` the promise, return it, or attach a `.catch`.

When running several promises, `Promise.allSettled` gives each outcome as a union with `status: "fulfilled"` or `"rejected"`, a discriminated union you already know how to narrow.

## Common mistakes

- **Catching and ignoring.** An empty `catch {}` hides real bugs. At minimum log, or convert the failure into a result with context.
- **Returning strings as errors.** `Result<T, string>` cannot be branched on safely. Use variants with a `kind` field and put messages in a single mapping function.
- **Giant try blocks.** Wrapping many lines in one `try` mislabels unrelated failures. Wrap only the call that throws.
- **Forgetting that `fetch` resolves on HTTP errors.** Check `res.ok`; a 404 or 500 does not reject the promise.
- **Using a `default` that returns something quiet.** A silent fallback in a `switch` hides new variants. End with `assertNever` so the compiler tells you when a case is missing.

## Quick check

1. Why does the type signature `function f(): number` say nothing about exceptions?

**Answer:** TypeScript does not track what a function may throw. Failure through `throw` is outside the type, so callers cannot see it or be forced to handle it.

2. In `Result<T, E>`, how do you get the value safely?

**Answer:** Check the `ok` field. When `ok` is `true`, TypeScript narrows the type and the `value` field becomes available.

3. What does `assertNever` in a `default` branch achieve?

**Answer:** If every union member is handled, the leftover type is `never` and the code compiles. If a variant is missing, the call fails to compile, flagging the incomplete handler.

4. Does `fetch` reject its promise when the server responds with status 404?

**Answer:** No. It resolves, and you check `res.ok` or `res.status`. It rejects only for failures such as a network error.

## Key takeaways

- Exceptions skip code and are invisible in types; `catch` variables are `unknown` and must be narrowed.
- A `Result<T, E>` union makes failure part of a function's signature.
- Typed error variants with a `kind` field let code branch and carry the details a message needs.
- Narrow with `if (!result.ok) return ...` and continue on the happy path.
- Use `never` and an `assertNever` helper so adding a variant breaks every incomplete handler.
- Convert thrown errors into results at the boundary, keep `try` blocks small, and keep results inside.
- Use results for expected failures and let exceptions represent bugs, handled by a top-level safety net.
