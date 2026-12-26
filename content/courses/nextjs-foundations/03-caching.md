---
title: Rendering and Caching
summary: Align static generation, dynamic rendering, and caching with the product's update needs.
duration: 14
order: 3
---

# Rendering and Caching

A useful performance model starts with how often content changes and how personalized the response must be.

## Rendering choices

| Content characteristic | Preferred approach |
| --- | --- |
| Repository content changing on deployment | Static generation |
| Shared but periodically refreshed data | Cached server fetch |
| User-specific progress | Client storage or authenticated API |
| Highly dynamic external data | Request-time server rendering |

## Stable output

```mermaid
flowchart TD
  Markdown --> Build
  Build --> StaticLessonPages
  StaticLessonPages --> CDN
  CDN --> Learner
```

Course Markdown can become static HTML at build time. Learner progress remains separate because it is personal state.

## Cache invalidation

```ts
export function lessonCacheKey(course: string, lesson: string): string {
  return `lesson:${course}:${lesson}`;
}
```

Prefer content-aware cache keys and explicit invalidation over hidden mutable globals.

## Quick check

Should private course progress be placed into a shared static page cache?

No. Private state must remain associated with the learner and outside shared static output.
