---
title: "How I Built This Site: A Markdown-Powered Learning Platform"
summary: "The architecture behind ProCoder Learning, from Markdown files to slide decks, and an honest account of where AI tools helped."
date: 2026-09-06
tags: [nextjs, typescript, architecture, markdown]
---

*A static site where every lesson is a Markdown file that can be read as an article or presented as slides.*

## The goal

I wanted a place to learn technical topics that felt calm and fast: no accounts, no pop-ups, and no waiting. Two rules shaped everything else:

1. **Content is just files.** Adding a lesson should mean adding a Markdown file, not changing code.
2. **One lesson, two views.** The same text should work as a clean article and as a slide deck.

## The big picture

```mermaid
flowchart LR
    M["Markdown lessons<br/>with frontmatter"] --> R["Content repository"]
    R --> P["Slide splitter"]
    R --> W["Reading view"]
    P --> S["Slide deck"]
    W --> B["Static build"]
    S --> B
    B --> H["Static files on a web host"]
```

Everything is generated at build time into plain HTML, CSS and JavaScript files. A visitor's browser never talks to a database or an application server.

## Content as files

Each course is a folder with a `course.json` file and numbered lessons:

```text
content/courses/computer-networks/
├── course.json
├── 01-introduction.md
└── 02-addressing.md
```

A lesson begins with frontmatter that describes it, followed by ordinary Markdown:

```md
---
title: Routing and Route Boundaries
summary: How requests find the right page.
duration: 12
order: 1
---

## First concept
...
```

## Turning one file into slides

The slide view is just a different way to cut the same text. A new slide starts at a horizontal rule (`---`) or a level-2 heading (`##`). The only tricky part is code blocks: a `---` or `##` inside a fenced block must not start a new slide. The splitter tracks whether it is inside a fence:

```ts
export function splitIntoSlides(markdown: string): string[] {
  const slides: string[] = [];
  let current: string[] = [];
  let fence: string | null = null; // the marker of the code block we are inside

  const flush = () => {
    const text = current.join("\n").trim();
    if (text) slides.push(text);
    current = [];
  };

  for (const line of markdown.split("\n")) {
    const marker = line.match(/^\s*(```|~~~)/)?.[1];
    if (marker) fence = fence === marker ? null : (fence ?? marker);

    if (!fence && !marker) {
      if (/^---+\s*$/.test(line)) {
        flush();
        continue;
      }
      if (/^##\s+/.test(line) && current.some((l) => l.trim())) flush();
    }
    current.push(line);
  }
  flush();
  return slides;
}
```

This is a simplified version of the real function, which also detects slide types such as code walkthroughs, comparisons and diagrams.

## Keeping the code easy to change

I organised the code around the SOLID principles so each part has one reason to change:

| Idea | How it shows up |
| --- | --- |
| Single responsibility | Routes only fetch data and compose features. Logic lives in `features/` and `lib/`. |
| Open/closed | New courses and blog posts need no code changes, only new files. |
| Dependency inversion | Pages depend on a small `Repository` interface, not on the file system. Tests can swap it. |
| Interface segregation | Progress storage, the study assistant and content loading are separate small interfaces. |

For example, learner progress is saved through a tiny interface with a browser-storage implementation, so nothing personal ever leaves the visitor's device.

## What runs where

- **At build time:** reading Markdown, splitting slides, and highlighting code with Shiki so code blocks ship as ready-made HTML.
- **In the browser:** the slide deck's keyboard controls, Mermaid diagrams, the light and dark theme, and saved progress.

Doing the heavy work at build time keeps pages fast and keeps the JavaScript each visitor downloads small.

## Where AI tools helped, and where they did not

I used AI tools to help build and draft this site, and I think it matters to say so plainly:

- **They helped with** scaffolding, repetitive code, first drafts of lessons, and test ideas.
- **They did not replace** choosing the architecture, deciding what the site should feel like, or checking the result. AI-written lessons can be wrong in confident ways, so every code sample has to be run and every claim has to be checked.
- **The rule I follow:** if I cannot explain a piece of the code or a lesson, it does not ship.

## What I would improve next

- Better search across courses and lessons.
- More interactive exercises inside lessons.
- Closer review of the older lessons for accuracy.

## Takeaway

A learning site does not need a database or a complicated stack. Treat content as files, build it once into static pages, and put your effort into making the reading experience good. Keeping the code small and well-separated is what makes it easy to keep improving.
