---
title: "Routing and Route Boundaries"
summary: "Map folders and special files to URLs in the App Router, wrap routes in layouts and boundaries, handle dynamic segments safely, and navigate between pages."
duration: 15
order: 1
---

# Routing and Route Boundaries

A **route** is the connection between a URL in the browser and the code that produces the page. Next.js lets you describe routes by arranging folders and files, so the structure of your project is the map of your website. Understanding this map, and the boundaries that protect each part of it, is the foundation for everything else in the framework.

## What you will learn

- Explain how folders and `page` files in the `app` directory become URLs.
- Use layouts to share a persistent shell between pages.
- Use `loading`, `error` and `not-found` files as route boundaries.
- Build dynamic, catch-all and grouped routes, and treat parameters as untrusted input.
- Navigate with the `Link` component and with the router, and know when to use each.

## Routes from folders

In the **App Router**, the `app` directory is the root of your site. Each folder inside it is a **route segment**, one piece of the URL path between slashes. A segment only becomes a reachable page when its folder contains a file named `page`.

```text
app/
  layout.tsx            wraps every page
  page.tsx              the URL /
  courses/
    page.tsx            the URL /courses
    [slug]/
      page.tsx          the URL /courses/anything
```

So the folder path `app/courses/[slug]` corresponds to the URL path `/courses/<slug>`. The file name `page.tsx` is not part of the URL; it marks "this folder has a page".

This design is called **file-system routing**. You do not register routes in a configuration table. Adding a folder adds a route, and deleting it removes the route. The benefit is that you can find the code for any URL by reading the address, and the code for a folder by reading the folder name.

A folder without a `page` file is still useful. It can hold layouts, components or nested routes, but visiting its URL alone gives a not-found result.

## Request flow

When someone visits a URL, Next.js matches the path to a folder, then assembles the output from the files along the way. This diagram shows the idea for the URL `/courses/typescript`.

```mermaid
flowchart LR
    A["Request /courses/typescript"] --> B["Match folders<br/>app, courses, [slug]"]
    B --> C["Collect layouts<br/>from outside in"]
    C --> D["Run the page<br/>with slug = typescript"]
    D --> E["HTML for the browser"]
```

Read left to right. The path is split into segments and matched against folders. Layouts for each matched segment are gathered, outermost first. The page runs last, receiving the dynamic part of the URL as a parameter. The layouts wrap the page's output into one document.

Notice that the page is only the innermost layer. Much of what a user sees, such as navigation bars and sidebars, comes from layouts that surround it.

## Pages and layouts

A **page** is a component, exported as the default export of `page.tsx`, that is unique to a route. A **layout** is a component that wraps pages and receives them as `children`. The top-level layout, the **root layout**, is required and must contain the `html` and `body` tags.

```tsx
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>Learn</header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

The `children` prop is whatever sits inside: either a nested layout or the page. A page for the home route might be as small as this:

```tsx
export default function HomePage() {
  return <h1>Welcome</h1>;
}
```

The important behaviour of layouts is persistence. When a user moves between two pages that share a layout, the layout stays in place and keeps its state; only the part that changed is updated. This is why a sidebar can keep its scroll position or an open menu as you navigate. A layout is the right home for anything that should not reset between pages.

## Nested layouts

Layouts nest. A folder can have its own `layout.tsx`, which wraps all pages beneath it, and it in turn is wrapped by its parent's layout.

```mermaid
flowchart TD
    A["Root layout<br/>app/layout.tsx"] --> B["Courses layout<br/>app/courses/layout.tsx"]
    B --> C["Course page<br/>app/courses/[slug]/page.tsx"]
    A --> D["About page<br/>app/about/page.tsx"]
```

Follow an arrow to see what contains what. The root layout wraps everything, including the About page. The courses layout wraps only pages inside `/courses`. So a course sidebar defined in `app/courses/layout.tsx` appears on every course page and nowhere else.

This is the main benefit of nesting: shared structure sits at the lowest common folder. Putting a sidebar in the root layout would show it on the About page too, and copying it into every course page would duplicate code and reset its state on each navigation.

A common beginner question is how a layout knows which page to show. It does not need to. Next.js passes the correct next layer as `children`.

## Loading, error and not-found files

Besides `page` and `layout`, a few reserved file names describe what to show when things are not ready or go wrong. Each one acts as a **boundary**: a region of the UI that handles a specific situation for everything inside it.

| File | Shown when | Notes |
| --- | --- | --- |
| `loading.tsx` | The page is still preparing | Appears immediately while the page loads |
| `error.tsx` | Something inside throws | Must be a Client Component |
| `not-found.tsx` | The route or resource is missing | Triggered by `notFound()` or an unmatched URL |

The value of boundaries is containment. Without them, a failure deep in one page could break the whole screen. With them, a failing course page shows its error message while the header and sidebar from the layout remain usable.

The `loading` file is a fallback built on React's Suspense feature. While the page waits for data, users see the loading UI instead of a blank screen, and the layout shell is already visible.

Each boundary file applies to its own folder and everything below it. A closer boundary takes priority over a more distant one, so you can place a specific `error.tsx` deep in the tree and keep a general one at the top.

## How boundaries nest

Inside a segment, the layout is on the outside and the boundaries wrap the page. The nesting looks roughly like this.

```mermaid
flowchart TD
    L["layout.tsx"] --> E["error.tsx boundary"]
    E --> S["loading.tsx fallback"]
    S --> N["not-found.tsx boundary"]
    N --> P["page.tsx"]
```

The practical consequence is worth remembering: an error boundary protects the page and the segments below it, but **not the layout in the same folder**. The layout sits outside the boundary, so if a layout throws, the error is caught by the `error.tsx` of the parent segment instead.

This explains why a root `error.tsx` cannot catch problems in the root layout, and why Next.js offers a special global variant for that case.

A good habit is to place `error.tsx` at the level of a feature, such as `app/courses/error.tsx`. A problem on one course page then replaces only the content area, not the entire site.

## Writing the boundary files

Here are the three files for the courses area. Note the `"use client"` line at the top of the error file: error boundaries rely on browser-side React features, so the file must be a Client Component, which the next lesson explains in detail.

```tsx
"use client";

export default function CoursesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert">
      <h2>Something went wrong</h2>
      <p>{error.message}</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
```

The `reset` function asks React to try rendering the segment again, which helps with temporary failures. Do not show raw error messages to real users in production; they may reveal internal details. Show a friendly message and log the details elsewhere.

```tsx
export default function Loading() {
  return <p>Loading courses...</p>;
}
```

```tsx
export default function NotFound() {
  return <p>We could not find that course.</p>;
}
```

The `NotFound` component renders when your code calls `notFound()`, which you will see in the next section.

## Dynamic segments

Many pages share one layout but differ by data: every course has the same page design. A **dynamic segment** is a folder whose name is wrapped in square brackets, like `[slug]`. It matches any value in that position and passes it to the page as a parameter.

```tsx
import { notFound } from "next/navigation";

const titles = new Map([
  ["typescript-patterns", "TypeScript and Patterns"],
  ["nextjs-foundations", "Next.js Foundations"],
]);

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = titles.get(slug);
  if (title === undefined) notFound();
  return <h1>{title}</h1>;
}
```

The folder name `[slug]` decides the key in `params`. Visiting `/courses/nextjs-foundations` runs this page with `slug` equal to `"nextjs-foundations"`.

Depending on your setup, the `params` object is delivered as a promise, so the page is `async` and uses `await`. Check the documentation for your installed version, but the idea stays the same: the page receives the matched URL pieces.

The call to `notFound()` stops rendering and shows the nearest `not-found.tsx`. Its type tells TypeScript the code never continues, so `title` is a string after that line.

## Params are external input

The most important habit with dynamic routes is to remember who chooses the value. The **URL is controlled by whoever types it**. Anyone can visit `/courses/anything-at-all`, so `params` is **external input**: untrusted, unvalidated and always arriving as strings.

Treat it as you would form data. Check that it has the expected format, look it up in a trusted source, and respond with `notFound()` when it does not match. The earlier example did the lookup in a map and returned not-found for unknown values.

```ts
const SLUG = /^[a-z0-9-]+$/;

export function parseSlug(raw: string): string | null {
  return SLUG.test(raw) ? raw : null;
}
```

Never use a parameter directly to build a file path, a database query or HTML. Validate it first, then use the validated value, ideally with a branded type like the one from the TypeScript lessons.

Also remember encoding. A URL may contain percent-encoded characters, such as `%20` for a space, so a parameter can hold characters you did not expect. Do not assume a parameter is tidy just because it came through the router.

The types are honest about this too: a dynamic parameter is a `string`, never a number. Convert and validate numbers yourself.

## Catch-all segments

A **catch-all segment** uses three dots, as in `[...path]`, and matches one or more segments at once. The parameter then arrives as an array of strings. A double-bracket version, `[[...path]]`, is **optional** catch-all, which also matches the parent URL with no extra segments.

```tsx
export default async function DocsPage({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path } = await params;
  return <p>Document path: {path.join(" / ")}</p>;
}
```

A page at `app/docs/[...path]/page.tsx` handles `/docs/a`, `/docs/a/b` and `/docs/a/b/c`, giving `["a"]`, `["a", "b"]` and `["a", "b", "c"]`. It does not match `/docs` alone; the optional form does, and in that case `path` may be missing.

Catch-all routes are handy for documentation trees or file browsers where the depth is not fixed. They are also broad: they match many URLs you may not have planned for. Validate each piece, and keep more specific routes in their own folders, since specific folders win over catch-alls.

## Route groups

Sometimes you want to organise folders, or give different areas different layouts, without changing URLs. A **route group** is a folder wrapped in parentheses, such as `(marketing)`. The parentheses mean the name is left out of the URL.

```text
app/
  (marketing)/
    layout.tsx          marketing shell
    about/page.tsx      the URL /about
  (learning)/
    layout.tsx          learning shell
    courses/page.tsx    the URL /courses
```

Both `about` and `courses` live at the top level of the URL space, yet each uses its own layout. Without groups you could not give them different shells unless you also added a segment to the path.

Groups have two common uses. One is purely tidy folder organisation, so a large app is easy to browse. The other is attaching a layout to only some routes. The one thing to avoid is two groups that produce the same URL, such as `(a)/about` and `(b)/about`, because both would claim `/about`.

## Navigating with Link

Plain HTML links reload the entire page. The **`Link` component** from `next/link` renders a real anchor, but intercepts the click and updates only what changed, so shared layouts stay in place and navigation feels instant.

```tsx
import Link from "next/link";

export function CourseNav({ slug }: { slug: string }) {
  return (
    <nav>
      <Link href="/courses">All courses</Link>
      <Link href={`/courses/${encodeURIComponent(slug)}`}>This course</Link>
    </nav>
  );
}
```

`Link` can also load the destination in advance, so that clicking feels fast. Next.js handles the details of when this happens; you only need to use `Link` for internal navigation to benefit.

Because the output is a genuine `<a href>` element, links work for keyboard users, screen readers and search engines. Prefer `Link` over a button with a click handler whenever the action is "go to another page". The `encodeURIComponent` call in the second link keeps unusual characters from changing the meaning of the URL.

## Navigating with the router

Sometimes navigation is the result of an action rather than a click on a link: a form finishes saving, a search is submitted, a timer expires. For this the App Router provides `useRouter`, imported from `next/navigation`.

```tsx
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push(`/search?q=${encodeURIComponent(query)}`);
      }}
    >
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <button type="submit">Search</button>
    </form>
  );
}
```

`router.push` adds a history entry, so the Back button returns to the previous page. `router.replace` swaps the current entry instead, which suits redirects where going back should skip the step. `router.back()` goes back, and `router.refresh()` asks for fresh server data for the current route.

The hook works only in Client Components, because it depends on browser state. In server code, use the `redirect` function from `next/navigation` instead, which sends the browser to another URL before the page is shown. Choose between the three tools by asking where the code runs and whether the user clicked a link.

## Common mistakes

- **Forgetting the `page` file.** A folder without `page.tsx` is not a page. Visiting its URL gives a not-found result.
- **Trusting `params`.** A dynamic segment is user input. Validate it and call `notFound()` when it is unknown, instead of assuming the value is valid.
- **Expecting `error.tsx` to catch layout errors.** The boundary sits inside the layout of its own segment. Errors in that layout are handled one level up.
- **Using plain anchors or `window.location` for internal links.** These reload the page and lose layout state. Use `Link` or the router.
- **Forgetting `"use client"` for router hooks.** `useRouter` and error boundaries need a Client Component. Without the directive, the code fails.

## Quick check

1. Which URL does `app/courses/[slug]/page.tsx` handle?

**Answer:** Any URL of the form `/courses/<something>`, such as `/courses/nextjs-foundations`, with the last part supplied as `slug`.

2. Why is a layout a better home for a sidebar than each page?

**Answer:** A layout persists between pages that share it, keeping its state and avoiding repeated code, whereas each page would duplicate the sidebar and reset it on navigation.

3. What does `notFound()` do?

**Answer:** It stops rendering the current route and shows the nearest `not-found` boundary, which is the right response to an unknown parameter.

4. When should you prefer `useRouter` over `Link`?

**Answer:** When navigation happens as a result of code, such as after a form submits. For ordinary clickable links, use `Link`.

## Key takeaways

- Folders under `app` are route segments, and a `page` file makes a segment reachable.
- Layouts wrap pages, nest by folder, and keep their state across navigation.
- `loading`, `error` and `not-found` files are boundaries that contain problems to part of the screen.
- An `error.tsx` boundary does not cover the layout in its own segment.
- Dynamic, catch-all and optional catch-all segments pass URL pieces as string parameters.
- Parameters come from the URL, so validate them and use `notFound()` for unknown values.
- Route groups organise folders and layouts without changing URLs.
- Use `Link` for ordinary navigation and `useRouter` or `redirect` when navigation follows an action.
