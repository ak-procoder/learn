---
title: Domain Models
summary: Represent valid application states with TypeScript types instead of scattered booleans.
duration: 11
order: 1
---

# Domain Models

Types become valuable when they encode the rules of the domain rather than merely mirroring runtime values.

## Avoid impossible states

```ts {2-3}
type LessonView =
  | { mode: "reading"; scrollPosition: number }
  | { mode: "slides"; slideIndex: number };
```

This model makes combinations such as reading mode with an active slide unavailable at compile time.

## Unions in navigation

```mermaid
flowchart LR
  Lesson --> Reading
  Lesson --> Slides
  Slides --> Previous
  Slides --> Next
  Slides --> Overview
```

## Model comparison

| Shape | Risk |
| --- | --- |
| Independent booleans | Invalid combinations are possible |
| Discriminated union | Allowed states are explicit |
| `unknown` boundary data | Validation is required before use |

## Quick check

What is the immediate advantage of a discriminated union?

It makes invalid states impossible or visibly exceptional in the code.
