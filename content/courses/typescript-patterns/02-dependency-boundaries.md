---
title: Dependency Boundaries
summary: Depend on stable contracts so infrastructure can change without rewriting the learner experience.
duration: 13
order: 2
---

# Dependency Boundaries

High-level components should consume behavior contracts rather than concrete infrastructure.

## Repository contract

```ts
interface CourseRepository {
  getCourses(): Promise<Course[]>;
  getCourse(slug: string): Promise<Course | undefined>;
  getLesson(courseSlug: string, lessonSlug: string): Promise<Lesson | undefined>;
}
```

The current implementation reads the filesystem. A CMS implementation can satisfy the same contract later.

## Dependency direction

```mermaid
flowchart TB
  LessonRoute --> RepositoryContract
  RepositoryContract --> FileSystemRepository
  RepositoryContract -. future .-> ContentApiRepository
```

## Adapter responsibilities

| Layer | Responsibility |
| --- | --- |
| Route | Coordinate request and rendering |
| Repository | Read and validate course data |
| Parser | Convert Markdown into lessons and slides |
| Component | Render validated domain values |

## Quick check

Should a React component import `node:fs` directly?

No. Filesystem access should remain behind a repository adapter and a server boundary.
