# ProCoder Learning

A multi-course learner portal built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Shiki, and Mermaid. Every Markdown lesson can be viewed as readable documentation or as an animated slide deck.

## Features

- Typed filesystem-backed course repository
- Multiple courses and ordered Markdown lessons
- Markdown slide chunking at `---` separators and level-two headings
- Reading mode with table of contents, syntax highlighting, tables, and lesson navigation
- Slide mode with keyboard navigation, fullscreen, overview grid, progress, and motion presets
- Mermaid diagrams rendered as SVG
- Light and dark themes
- Local completion and slide-position persistence
- Provider-neutral AI enhancement service and current-slide-aware tutor drawer

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Quality commands:

```bash
npm run lint
npx tsc --noEmit
npm test -- --runInBand
npm run build
```

## Course structure

```text
content/courses/
└── my-course/
    ├── course.json
    ├── 01-foundations.md
    └── 02-architecture.md
```

`course.json`:

```json
{
  "title": "My Course",
  "description": "A concise course description.",
  "order": 1,
  "icon": "Layers",
  "prerequisites": ["Basic web knowledge"]
}
```

Lesson Markdown:

````md
---
title: Foundations
summary: Learn the core concepts.
duration: 12
order: 1
---

# Foundations

## First concept

Lesson prose and examples.

---

## Code walkthrough

```ts
export const ready = true;
```

````

Slugs must contain lowercase letters, numbers, and hyphens. Lesson filenames become route slugs. Lesson `order` values must be unique within a course.

Fenced code blocks, lists, and tables remain intact while `src/lib/markdown-to-slides.ts` creates slide chunks. Supported inferred slide types are:

- `concept`
- `code-walkthrough`
- `comparison`
- `architecture`
- `quiz`

Add a `type` field to lesson frontmatter to set the default slide type.

## Keyboard shortcuts

In Slide View:

- `←` / `→`: previous or next slide
- `Space`: next slide
- `F`: fullscreen
- `G`: slide overview
- `Esc`: close overview or tutor drawer

## Architecture

- Server route and content orchestration: `src/app/courses`
- Filesystem content adapter: `src/lib/courses/content-repository.ts`
- Markdown parsing and chunking: `src/lib/markdown-to-slides.ts`
- Progress abstraction: `src/lib/progress`
- Learning UI: `src/components/learning`
- Content: `content/courses`

The UI depends on repository interfaces rather than filesystem calls. Presentation, parsing, progress persistence, and infrastructure remain separate.

## Deployment

`npm run build` creates a static deployment in `out/`. The GitHub Actions workflow pushes
that directory to the `build` branch for Hostinger publishing.

Set the GitHub Actions repository variable `SITE_URL` to the canonical public origin,
for example `https://procoder.work`. The build falls back to that domain when
the variable is not configured.

Hostinger must publish the entire `out/` directory, including `.htaccess` and nested
course directories. Legacy URLs such as `/computer-networks/` redirect to
`/courses/computer-networks/` through `.htaccess`; they also contain a complete static
course page if the host does not support rewrite rules.

The AI Tutor is deterministic and runs locally today. Connect a production model through
a secure server adapter before using it as a generative provider; API credentials must
never be exposed to the browser.

## AI-readable resources

- `/sitemap.xml`
- `/robots.txt`
- `/llms.txt`
- `/llms-full.txt`

Canonical URLs, Organization/WebSite/Course/LearningResource JSON-LD, content signals,
same-as profiles, Markdown discovery, and legal pages are generated as part of the build.
