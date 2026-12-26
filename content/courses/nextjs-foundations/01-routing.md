---
title: Routing and Route Boundaries
summary: Understand how folders, layouts, pages, and dynamic segments become application routes.
duration: 12
order: 1
---

# Routing and Route Boundaries

The App Router maps directories and route files to URLs. A route is a composition boundary, not only a browser location.

## Route anatomy

| File | Responsibility |
| --- | --- |
| `layout.tsx` | Persistent shell shared by child routes |
| `page.tsx` | Public route entry point |
| `loading.tsx` | Route-level pending state |
| `error.tsx` | Recoverable route error boundary |
| `not-found.tsx` | Missing route or resource |

---

## Request flow

```mermaid
flowchart LR
  Request --> Layout
  Layout --> Page
  Page --> Response
  Page -.-> Loading
  Page -.-> Error
```

Layouts preserve state during navigation. Pages enter and leave as route boundaries change.

## Dynamic segments

```tsx
export default async function LessonPage({
  params,
}: {
  params: Promise<{ course: string; lesson: string }>;
}) {
  const { course, lesson } = await params;
  return <Lesson courseSlug={course} lessonSlug={lesson} />;
}
```

Treat route parameters as external input: validate them before file access or database queries.

## Quick check

Which file should own navigation shared by all lessons in a course?

1. Each lesson page
2. The nearest layout
3. The global stylesheet

**Answer:** The nearest layout keeps the shared shell stable.
