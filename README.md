# ProCoder Learning

An open, multi-course learning portal. Every lesson is a Markdown file that students can **read** as an article or **present** as an animated slide deck. Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion, and exported as a static site.

## Features

- **Reading mode**: typographic article, auto-generated table of contents with scroll-spy, reading-progress bar, copyable syntax-highlighted code, Mermaid diagrams, previous/next navigation.
- **Slide mode**: keyboard, touch and button navigation, slide overview grid, fullscreen, per-slide-type motion, shareable `#slide-N` URLs, study assistant panel.
- **Progress**: completion and slide position saved in the browser; "Continue where you left off" on the home page; the course page switches between Start, Continue and Review.
- **Search**: filter the catalog by course or lesson title.
- **Accessible by default**: skip link, landmarks, labelled progress bars, native dialogs with focus trapping, reduced-motion support, WCAG-checked light and dark palettes.
- **AI-readable**: `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, JSON-LD, canonical URLs.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Quality gates (all must pass before merging):

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build      # static export to out/
```

## Adding a course

```text
content/courses/my-course/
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

`icon` must be a name registered in `src/features/catalog/course-icon.tsx` (unknown names fall back to a book icon).

A lesson:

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

```ts {2}
const first = 1;
const focused = 2; // only line 2 is highlighted; the rest are dimmed
```

## Architecture

```mermaid
flowchart LR
  Request --> Response
```
````

Rules:

- Folder and file names use lowercase letters, numbers and hyphens; they become URLs.
- `order` must be unique within a course.
- **Slides** are cut at `---` rules and `##` headings (never inside code fences). Tables, lists and code stay whole.
- Slide types are inferred (`concept`, `code-walkthrough`, `comparison`, `architecture`, `quiz`). Set `type:` in frontmatter to change the default.
- ` ```lang {1,3-5} ` focuses those lines and dims the rest.

No code change is needed: new courses appear in the catalog, sidebar, sitemap and `llms.txt` automatically.

### Checking lesson quality

```bash
npm run validate:content                 # every lesson
npm run validate:content -- python       # one course folder
```

The validator (`scripts/validate-content.mjs`) fails on: invalid frontmatter, a filename prefix that does not match `order`, fewer than 1,200 prose words, fewer than 6 slides, fewer than 2 Mermaid diagrams, Mermaid diagrams that do not parse, Python snippets with syntax errors, unclosed code fences and placeholder text. It warns about slides longer than about 210 words, code blocks over 30 lines, and missing "Quick check" or "Key takeaways" sections. It runs in the deploy workflow, so a lesson that fails does not ship.

A strong lesson explains why before how, gives a worked example, includes diagrams where a picture helps, and ends with common mistakes, a quick check and key takeaways.

## Adding a blog post

Create `content/blogs/<slug>.md`:

```md
---
title: Why I started with chess engines
summary: One or two sentences shown in the list and in search results.
date: 2026-03-14        # YYYY-MM-DD, newest first
tags: [programming, chess]   # optional
draft: true             # optional; hidden everywhere until removed
---

Write in Markdown. Code blocks, tables and `##` headings work as in lessons.
```

The post appears at `/blogs/<slug>/`, in the blog list and in the sitemap. Until the first post exists, `/blogs/` shows an empty state.

## Keyboard shortcuts (slide mode)

| Key | Action |
| --- | --- |
| `→` / `Space` | Next slide |
| `←` | Previous slide |
| `Home` / `End` | First / last slide |
| `G` | Slide overview |
| `T` | Study assistant |
| `F` | Fullscreen |
| `?` | Show shortcuts |
| `Esc` | Close a panel or leave fullscreen |

## Architecture

The code is organised so each module has one reason to change and depends on abstractions rather than details.

```text
src/
├── app/                  Routes: fetch data, set metadata, compose features. No logic.
├── features/             One folder per product capability
│   ├── catalog/          Course cards, search, icon registry
│   ├── blog/             Post list, post meta, empty state
│   ├── course/           Course overview parts
│   ├── lesson/           Sidebar, toolbar, reading view, table of contents
│   ├── markdown/         Server-rendered Markdown, Shiki code blocks, Mermaid
│   ├── progress/         Progress provider and hooks, status indicators
│   ├── slides/           Deck, stage, motion presets, overview, hash-synced index
│   └── tutor/            Study assistant panel and service contract
├── components/
│   ├── ui/               Design-system primitives (Button, Dialog, ProgressBar, ...)
│   └── layout/           Header, footer, page frames
├── hooks/                Generic hooks (hotkeys, fullscreen, swipe)
└── lib/                  Framework-free domain logic, fully unit-tested
    ├── courses/          Types, repository, selectors
    ├── blogs/            Types, filesystem repository, date formatting
    ├── progress/         Progress model, selectors, storage-backed store
    ├── markdown-to-slides.ts, headings.ts, routes.ts, site.ts
    └── ai/               Offline lesson enhancer
```

### How SOLID shows up

| Principle | Where |
| --- | --- |
| **Single responsibility** | `lib/` splits repository, parser, selectors and progress; `SlideDeck` only wires `useSlideIndex`, `useHotkeys`, `useFullscreen`, `useSwipe` and the panels together. |
| **Open / closed** | New slide type: add it to `SlideType` and one entry in `features/slides/motion-presets.ts`. New course icon: one line in `course-icon.tsx`. No renderer changes. |
| **Liskov substitution** | `CourseRepository`, `ProgressStore` and `TutorService` have interchangeable implementations (filesystem / CMS, `localStorage` / API, offline / model-backed). |
| **Interface segregation** | `ProgressReader` and `ProgressWriter` are separate; components take minimal shapes (`CourseRef`) rather than whole courses. |
| **Dependency inversion** | UI depends on `ProgressStore` via `<ProgressProvider store>` and on `TutorService` via a prop. `lib/courses/index.ts` is the single composition root that picks the filesystem repository. |

### Rendering model

- Markdown, Shiki highlighting and slide chunking run **on the server at build time**; the browser receives HTML. Only the copy button, Mermaid, progress, and the deck are client code.
- The Read and Slides views are separate static routes (`/courses/<course>/<lesson>/` and `.../slides/`) sharing one layout, so switching keeps the sidebar and is shareable.
- The current slide lives in the URL hash (scoped to its own lesson path) and falls back to the saved position.

## Deployment

`npm run build` writes a static site to `out/`. The GitHub Actions workflow lints, tests, builds, verifies the exported routes, and publishes `out/` to the `build` branch for Hostinger.

Set the repository variable `SITE_URL` to the canonical origin (default `https://procoder.work`). Publish the whole `out/` directory including `.htaccess`: it redirects legacy `/<course>/` URLs to `/courses/<course>/` (those legacy pages also contain a meta-refresh fallback).

## Study assistant

The assistant is deterministic and runs offline in the browser. To use a real model, implement `TutorService` (`features/tutor/tutor-service.ts`) against a server-side adapter that keeps credentials off the client, and pass it to `SlideDeck`.
