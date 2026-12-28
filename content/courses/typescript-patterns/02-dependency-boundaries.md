---
title: "Dependency Boundaries"
summary: "Keep business rules free of frameworks and input/output by putting interfaces at the boundary, injecting implementations, and testing with simple fakes."
duration: 15
order: 2
---

# Dependency Boundaries

Real programs talk to databases, networks, clocks and user interfaces. If your business rules reach out and touch those things directly, every rule becomes slow to test and painful to change. A **dependency boundary** is a deliberate line in your code: rules on one side, the messy outside world on the other, connected only through small interfaces.

## What you will learn

- Explain what a dependency is and why the direction of imports matters.
- Define an interface as a **port** and write an **adapter** that implements it.
- Apply dependency inversion with constructor injection and with plain function parameters.
- Write a fake implementation and use it to test a service without a database or network.
- Organise modules so that imports always point toward the domain.
- Separate pure decision logic from input and output.

## What a dependency is

Code A **depends on** code B when A cannot work, or cannot be understood, without B. In TypeScript the visible sign is an `import`, or a call to a global such as `fetch` or `new Date()`.

Dependencies are normal and necessary. The trouble starts when the *important* code depends directly on *unimportant, unstable* details. Your rule "a lesson is complete when every slide is finished" is important and rarely changes. Which database stores the result, or which web framework serves it, is a detail that may change often.

If the rule calls the database library directly, three things hurt. Tests need a real database. Swapping the database means editing the rule. And a reader cannot tell the business logic from the plumbing.

An everyday comparison helps. A lamp does not contain a wire running into the wall. It has a plug, a standard shape that any socket can accept. The lamp depends on the plug shape, not on the building's wiring. Interfaces in code play the role of the plug.

## Ports: interfaces as plugs

A **port** is an interface that describes what your core code needs from the outside world, written in the core's own vocabulary. It says what, never how.

```ts
interface ProgressEntry {
  readonly learnerId: string;
  readonly lessonId: string;
  readonly completedSlides: number;
  readonly totalSlides: number;
  readonly updatedAt: string;
}

interface ProgressStore {
  load(learnerId: string, lessonId: string): Promise<ProgressEntry | undefined>;
  save(entry: ProgressEntry): Promise<void>;
}

interface Clock {
  now(): Date;
}
```

Two ports appear here. `ProgressStore` stands for "somewhere progress is remembered" and `Clock` for "something that knows the time". Neither mentions SQL, HTTP or `Date.now`.

Notice that the time is a dependency too. A function that calls `new Date()` is secretly reading from the outside world, and its result changes from one call to the next. Hiding that behind a port makes it controllable.

Good ports are small and shaped by what the core needs, not by what the database can do. Ask "what does my rule need to ask for?" rather than copying a database API.

## Dependency inversion

The **dependency inversion principle** says that high-level policy should not depend on low-level detail. Both should depend on an abstraction, and the abstraction is owned by the high-level side.

Without it, imports flow from rules down to details. With it, the detail imports the port from the core and implements it. The arrow flips, which is why it is called inversion.

```mermaid
flowchart LR
    subgraph before ["Without inversion"]
        A1["Business rules"] --> B1["Database library"]
    end
    subgraph after ["With inversion"]
        A2["Business rules"] --> P["Port: ProgressStore"]
        B2["Database adapter"] --> P
    end
```

Read each box as "this module imports that one". On the left the rules import the database library, so they cannot exist without it. On the right the rules import only the port. The database adapter also imports the port, because it must implement it.

Notice that the port sits with the rules, not with the database code. That placement is the whole trick. The core defines the shape it wants, and the outside world has to conform. TypeScript makes this cheap, because interfaces vanish at runtime and cost nothing.

## Constructor injection

**Dependency injection** means a piece of code receives its dependencies from outside instead of creating them. The most common form is **constructor injection**: the class asks for what it needs as constructor parameters.

```ts
class ProgressService {
  constructor(
    private readonly store: ProgressStore,
    private readonly clock: Clock,
  ) {}

  async finishSlide(
    learnerId: string,
    lessonId: string,
    totalSlides: number,
  ): Promise<ProgressEntry> {
    const current = await this.store.load(learnerId, lessonId);
    const done = Math.min((current?.completedSlides ?? 0) + 1, totalSlides);
    const next = {
      learnerId,
      lessonId,
      completedSlides: done,
      totalSlides,
      updatedAt: this.clock.now().toISOString(),
    };
    await this.store.save(next);
    return next;
  }
}
```

The service never says `new SqlStore()`. It simply uses whatever `ProgressStore` it was given. That makes its needs visible: reading the constructor tells you exactly what the class depends on.

Beginners often ask whether a special framework is needed for this. It is not. Injection is just passing arguments. Frameworks that automate it exist, but the idea works with plain code.

## Function injection

You do not need classes to invert dependencies. In TypeScript, a function can receive its dependencies as an argument, often grouped in one object.

Better still, you can pull the decision itself out into a pure function that needs no dependencies at all.

```ts
function nextEntry(
  current: ProgressEntry | undefined,
  input: { learnerId: string; lessonId: string; totalSlides: number },
  now: Date,
): ProgressEntry {
  const done = Math.min((current?.completedSlides ?? 0) + 1, input.totalSlides);
  return { ...input, completedSlides: done, updatedAt: now.toISOString() };
}

async function finishSlide(
  deps: { store: ProgressStore; clock: Clock },
  input: { learnerId: string; lessonId: string; totalSlides: number },
): Promise<ProgressEntry> {
  const current = await deps.store.load(input.learnerId, input.lessonId);
  const next = nextEntry(current, input, deps.clock.now());
  await deps.store.save(next);
  return next;
}
```

`nextEntry` holds the rule and takes plain values, including the current time. It can be tested with no setup. `finishSlide` is a thin coordinator that loads, decides, and saves. This split of a pure core and an effectful shell is a pattern you will use constantly.

## Adapters: the real implementations

An **adapter** is a concrete class or function that implements a port using a specific technology. You can have many adapters for one port.

```ts
class InMemoryProgressStore implements ProgressStore {
  private readonly rows = new Map<string, ProgressEntry>();

  async load(learnerId: string, lessonId: string) {
    return this.rows.get(`${learnerId}:${lessonId}`);
  }

  async save(entry: ProgressEntry) {
    this.rows.set(`${entry.learnerId}:${entry.lessonId}`, entry);
  }
}
```

The same port can also be implemented over the network.

```ts
class HttpProgressStore implements ProgressStore {
  constructor(private readonly baseUrl: string) {}

  async load(learnerId: string, lessonId: string) {
    const res = await fetch(`${this.baseUrl}/progress/${learnerId}/${lessonId}`);
    if (res.status === 404) return undefined;
    if (!res.ok) throw new Error(`Load failed with status ${res.status}`);
    return (await res.json()) as ProgressEntry;
  }

  async save(entry: ProgressEntry) {
    const res = await fetch(`${this.baseUrl}/progress`, {
      method: "PUT",
      body: JSON.stringify(entry),
    });
    if (!res.ok) throw new Error(`Save failed with status ${res.status}`);
  }
}
```

The `implements` keyword makes the compiler check that the class provides every method of the port. Adapters are where technology-specific work happens: URLs, status codes, serialisation.

The `as ProgressEntry` cast trusts the server. At a real boundary you would validate the data first, as the domain models lesson showed.

## Testing with fakes

A **fake** is a simple, working stand-in for a dependency. The `InMemoryProgressStore` above is one: it behaves like a store but needs no server. A **mock** is a different tool, an object set up to record calls and verify them. Fakes check outcomes; mocks check interactions. Outcomes usually make for sturdier tests.

```ts
class FixedClock implements Clock {
  constructor(private readonly at: Date) {}
  now(): Date {
    return this.at;
  }
}

async function testFinishSlide(): Promise<void> {
  const store = new InMemoryProgressStore();
  const service = new ProgressService(store, new FixedClock(new Date(0)));

  await service.finishSlide("ada", "intro", 2);
  const second = await service.finishSlide("ada", "intro", 2);
  const third = await service.finishSlide("ada", "intro", 2);

  console.assert(second.completedSlides === 2, "two slides done");
  console.assert(third.completedSlides === 2, "capped at the total");
  console.assert(second.updatedAt === new Date(0).toISOString(), "fixed time");
}
```

The test runs instantly, touches no network, and gives the same answer every time, because the clock is frozen. Compare that with a test that needs a running server and the right time of day.

A fake can also simulate failure. Write a store whose `save` always throws, and you can test how the service behaves when storage breaks, something nearly impossible with a real database.

## The composition root

If every class receives its dependencies, someone must create them. That place is the **composition root**: one spot, near the program's entry point, where the real adapters are chosen and wired together.

```ts
const store = new HttpProgressStore("/api");
const clock: Clock = { now: () => new Date() };
export const progressService = new ProgressService(store, clock);
```

Everything else receives its dependencies without caring where they came from. Notice that the clock is a plain object. TypeScript checks interfaces by structure, so any object with a `now` method fits. No class is required.

Keep construction in one place. If `new HttpProgressStore` appears in ten files, you have lost the main benefit, because swapping it again means ten edits. The composition root is the only module allowed to know about every concrete piece.

In a web framework, the composition root might be a small module that creates the service once and exports it, while page and handler code simply imports the ready-made service.

## Keeping the domain free of frameworks and IO

The **domain layer** holds your rules and ports. A practical test for it: could it run, unchanged, in a plain script with no browser, no web framework and no network? If yes, it is clean.

That means no imports from framework packages, no `fetch`, no `process.env`, no direct reading of the clock, and no logging calls scattered in the rules. Anything the rule needs from the outside arrives through an argument or a port.

Why bother? Frameworks change, and your rules should outlast them. Rules without IO are fast to test, so you run them constantly. And a domain with no framework in it is easier for a beginner to read, because it is only logic.

This does not mean frameworks are bad. It means they belong in the outer layer, where they translate: an HTTP request becomes a plain function call, and the returned value becomes an HTTP response. The framework code is thin, and the rule inside is untouched.

A small habit catches most violations: look at the import lines at the top of a domain file. If you see a framework, a database client or a Node-specific module, something is on the wrong side of the line.

## Module boundaries and import direction

Boundaries need to show up in your folder structure, or they will erode. A simple layout has three zones: `domain` for rules and ports, `infra` for adapters, and `app` for framework and user-interface code.

```mermaid
flowchart TD
    app["app/<br/>pages, handlers, UI"] --> domain["domain/<br/>rules and ports"]
    infra["infra/<br/>database, HTTP adapters"] --> domain
    main["main.ts<br/>composition root"] --> app
    main --> infra
```

Each arrow means "imports from". Look at where arrows end: every one eventually points at `domain`, and nothing leaves it. The domain imports nothing from `app` or `infra`. Only the composition root sees both sides.

Rules to remember:

- `domain` may import only from itself and the standard language features.
- `infra` and `app` may import `domain`, but not each other.
- Only the composition root imports concrete adapters.

Breaking these rules creates cycles, where A needs B and B needs A, and cycles make code hard to load and test. Many teams enforce import direction with a lint rule or a dependency-checking tool, so a wrong import fails the build rather than waiting for a code review.

## A call, step by step

Here is one request flowing through the layers, as a sequence. Nothing in it is unusual; the value comes from knowing who may call whom.

```mermaid
sequenceDiagram
    participant UI as Page handler
    participant S as ProgressService
    participant P as ProgressStore port
    participant A as HttpProgressStore
    UI->>S: finishSlide(ada, intro, 2)
    S->>P: load(ada, intro)
    P->>A: same call, real adapter
    A-->>S: current entry
    S->>P: save(next)
    P->>A: same call, real adapter
    A-->>S: done
    S-->>UI: next entry
```

The service only talks to the port. At runtime the call lands on the adapter, but the service cannot tell. In a test, the same line lands on the in-memory fake, and the sequence is identical with the network removed.

## Common mistakes

- **Putting the port next to the adapter.** If the interface lives in the infrastructure folder, the domain must import infrastructure and the inversion is lost. Keep ports with the domain.
- **Ports that copy a vendor API.** A port with twenty methods mirroring a database client leaks that technology into your rules. Write ports in terms of what your core needs.
- **Creating dependencies inside classes.** A `new HttpProgressStore()` inside the service hides the dependency and blocks testing. Receive it through the constructor.
- **Mocking everything.** Tests that assert exact call sequences break whenever you refactor. Prefer fakes and check results.
- **Over-abstracting too early.** Not every function needs a port. Add one where there is real IO, real variation or a need for a controlled test.

## Quick check

1. In dependency inversion, who owns the interface: the rule or the detail?

**Answer:** The rule (high-level code) owns it. The detail imports the interface and implements it, which flips the import direction.

2. Why is `new Date()` inside a business rule a dependency?

**Answer:** It reads from the outside world, and its value changes between calls, so tests cannot control it. A `Clock` port or a `now` parameter makes it controllable.

3. What is the difference between a fake and a mock?

**Answer:** A fake is a simple working substitute, such as an in-memory store, used to check results. A mock records calls so a test can verify interactions.

4. Where should the real adapters be chosen and created?

**Answer:** In the composition root, a single place near the program entry point.

## Key takeaways

- A dependency boundary separates stable rules from unstable details such as databases, networks and frameworks.
- A port is an interface written in the core's vocabulary; an adapter implements it with a specific technology.
- Inject dependencies through constructors or function parameters; no framework is required.
- Pull decisions into pure functions and keep the effectful shell thin.
- Fakes make tests fast and deterministic; treat time as a dependency too.
- Imports should all point toward the domain, and only the composition root knows every concrete piece.
- Add abstractions where real IO or variation exists, not everywhere.
