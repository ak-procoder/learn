---
title: "Rendering and Caching"
summary: "Choose between static and dynamic rendering for each page, understand the layers of caching in a Next.js app, and track down stale data."
duration: 15
order: 3
---

# Rendering and Caching

Every page has to be built from data at some moment. You can build it once, ahead of time, and hand out copies, or you can build it fresh for every visitor. That choice is the heart of rendering strategy, and caching is how copies are stored and reused. Getting it right makes pages fast; getting it wrong shows visitors old information.

## What you will learn

- Explain the difference between static and dynamic rendering and when each happens.
- Describe what makes Next.js treat a route as dynamic.
- Use `generateStaticParams` and understand the idea of a static export.
- Name the common layers of caching in a Next.js application and what each one stores.
- Choose a rendering strategy for different kinds of pages.
- Follow a step-by-step process for debugging stale data.

## Rendering means building the page

**Rendering** is the work of turning components and data into the HTML and data that the browser needs. It involves running your components, waiting for data, and producing output. The question is *when* that work happens.

There are two broad answers. In **static rendering**, the work happens ahead of time, usually when you build the app. The result is saved and served to everyone. In **dynamic rendering**, the work happens when each request arrives, so the page can depend on who is asking and what is true right now.

An analogy is a bakery. A static page is a loaf baked in the morning and sold all day: fast to hand over, identical for everyone, and slightly out of date by evening. A dynamic page is a sandwich made to order: fresh and customised, but the customer waits while it is made, and the kitchen is busier.

Neither is better in general. Pages that are the same for everyone suit static rendering. Pages that depend on the visitor or on rapidly changing data suit dynamic rendering. Most real sites mix both, and Next.js lets you choose per route.

## Static rendering

When a route is rendered statically, Next.js runs its components during the build, with no particular visitor in mind, and stores the resulting output. When a request arrives, the server, or a network of servers close to the visitor, simply sends the saved result.

The advantages are speed and cost. Sending a saved file takes far less work than running code and querying a database. A page that thousands of people request costs about the same to serve as one that a single person requests. Saved output can also be handed to a **CDN**, a content delivery network, which keeps copies on servers around the world so that each visitor gets one nearby.

The limitation is that the content is fixed at build time. If the course catalogue changes after the build, visitors keep seeing the old version until the page is built again or refreshed by a mechanism described later in this lesson.

---

Static pages also cannot know anything about the visitor. They have no access to the visitor's cookies at build time, because there is no visitor yet. If a page must show "Hello, Ada", the personal part has to come from somewhere else, such as a Client Component that fetches it in the browser, or the page must be dynamic.

## Dynamic rendering

With **dynamic rendering**, Next.js runs the route's components on the server for each request. The page can read information about that request: the cookies the browser sent, the headers, the search terms in the URL. It can also fetch data that is always current.

The price is time and server work. Each visit must wait for the components to run and for any data to arrive. Under heavy traffic, that work is repeated for every visitor, so the server must keep up.

```tsx
import { cookies } from "next/headers";

export default async function DashboardPage() {
  const jar = await cookies();
  const theme = jar.get("theme")?.value ?? "light";

  return <p>Your theme is {theme}.</p>;
}
```

This page reads a cookie, which only exists when a real request arrives. That makes it impossible to build ahead of time, so the route is dynamic.

How `cookies` is called has varied between releases; some versions return the value directly instead of a promise. The idea is stable, so check your version's documentation for the exact form.

Dynamic does not mean slow by definition. A well-written dynamic page with fast data is often perfectly responsive. The point is that the work is done per visit, so you should do it only for pages that need it.

## How Next.js decides

You rarely declare a route static or dynamic by hand. Next.js looks at what the route does and picks the cheapest option that stays correct. The general rule is that a route is rendered statically unless something in it requires information that only exists at request time.

```mermaid
flowchart TD
    A["Route to render"] --> B{"Reads cookies, headers<br/>or search params?"}
    B -->|"yes"| D["Dynamic: render per request"]
    B -->|"no"| C{"Uses data that must<br/>be fresh on every request?"}
    C -->|"yes"| D
    C -->|"no"| E["Static: render ahead of time"]
```

Read the diagram as a series of tests. Anything that depends on the incoming request, such as cookies or headers or query parameters, forces dynamic rendering, because those values do not exist at build time. Data that is configured to be fresh each time has the same effect.

Otherwise the route can be built once. You can also give an explicit instruction using route configuration, for example by exporting a setting that forces dynamic behaviour. The names and defaults of such settings and of data fetching behaviour differ between Next.js releases, so rely on your version's documentation and on the build output rather than memory.

The build output is the most reliable signal. After a production build, Next.js lists your routes and marks which are static and which are dynamic. Check it whenever you wonder what a page is doing.

## Static pages for many URLs

Dynamic segments such as `[slug]` create a puzzle. A static build cannot render a page for a URL it has never heard of. The function `generateStaticParams` answers by listing the values to build ahead of time.

```tsx
type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return [{ slug: "typescript-patterns" }, { slug: "nextjs-foundations" }];
}

export default async function CoursePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  return <h1>Course: {slug}</h1>;
}
```

At build time, Next.js calls `generateStaticParams`, receives the list of parameter objects, and renders the page once for each. In real code you would load the list from your data source, such as every course in a database.

This keeps the benefits of static pages on a data-driven site. A thousand course pages can all be ready before the first visitor arrives.

A natural question is what happens to a slug that was not in the list. The behaviour depends on your configuration and version: such a page may be rendered when first requested, or may produce a not-found result. Read the documentation for the behaviour you want, and combine it with the parameter validation from the routing lesson.

## Static export

A **static export** takes the static idea to its limit. Instead of a server that sends saved pages, the build produces a folder of plain files: HTML, JavaScript, CSS and assets. You can upload them to any hosting that serves files, with no Next.js server running at all.

You switch it on in the configuration file.

```ts
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
```

Everything must then be knowable at build time. Features that need a server at request time cannot work, such as reading cookies per visitor, or pages that must be freshly rendered on demand. Dynamic routes need `generateStaticParams` so the build knows every URL to create.

This approach suits documentation sites, portfolios, course sites and blogs where content changes only when you republish. It is simple to host and very fast, and exposes a small attack surface because no application server runs.

The trade-off is that updating content means rebuilding and redeploying. If editors expect changes to appear within seconds, or if pages depend on the visitor, you need a server and the other techniques in this lesson.

## The layers of caching

A **cache** is a saved copy of something expensive to produce, kept so that it can be reused. A Next.js application can have several caches stacked on top of each other, each saving a different kind of work.

```mermaid
flowchart LR
    A["Browser<br/>router cache, HTTP cache"] --> B["CDN or proxy"]
    B --> C["Server<br/>saved route output"]
    C --> D["Server<br/>saved data results"]
    D --> E["Source of truth<br/>database or API"]
```

Read the picture from left to right as the path of a request. Each box is a place where an answer might already be saved. If the left-most layer has a copy, nothing further to the right is even asked.

In general terms, Next.js applications can have these layers:

- **Request memoization**: within one render, repeated identical requests for the same data are combined into one.
- **Data cache**: a server-side store of data results, kept across requests.
- **Route output cache**: the finished output of statically rendered routes.
- **Router cache**: in the browser, a memory of routes already visited or prefetched, which makes navigation quick.
- **HTTP caches**: ordinary browser and CDN caches, controlled by response headers.

The exact names, defaults and behaviours of these layers differ between Next.js releases, so this lesson describes the ideas and not the settings. The key lesson is that each layer is a place where old data can hide.

## Request memoization

The smallest layer is easy to see. Suppose a page, its header and its sidebar all need the current course. You would rather write each component to fetch what it needs than pass data down by hand. The cost is that three components then ask for the same thing.

**Request memoization** combines such duplicates within a single render, so the work happens once. For your own data functions, such as database queries, React offers a `cache` wrapper that does the same.

```ts
import { cache } from "react";

type Course = { id: string; title: string };

async function loadCourse(id: string): Promise<Course> {
  return { id, title: `Course ${id}` };
}

export const getCourse = cache(loadCourse);
```

Calling `getCourse("c1")` from several components during one render runs `loadCourse` once and shares the result. The next request starts fresh, so this layer never serves old data to the next visitor. It exists only to avoid doing duplicate work.

That distinction is useful when debugging. Memoization is short-lived and rarely the cause of stale data, while layers that survive between requests are the usual suspects.

## Revalidation ideas

Saved copies go stale. **Revalidation** is the process of refreshing a saved copy so it matches the source again. There are two main strategies, and sites often use both.

**Time-based revalidation** says "this copy is good for a period; after that, rebuild it." Visitors get saved pages quickly, and the content refreshes at most once per period. Depending on your setup, you can configure it with a route setting such as an exported `revalidate` value, or with options on individual data requests.

**On-demand revalidation** says "rebuild this copy now, because something changed." It is triggered by your code after an update, for example when an editor publishes a course.

```ts
"use server";

import { revalidatePath } from "next/cache";

declare function saveCourse(id: string): Promise<void>;

export async function publishCourse(id: string): Promise<void> {
  await saveCourse(id);
  revalidatePath(`/courses/${id}`);
}
```

After saving, the function tells Next.js that the saved output for that path is out of date. The next request builds a fresh copy. Some versions also let you label data with tags and refresh everything with a tag at once.

A common pattern serves a saved page immediately while rebuilding it in the background, so the next visitor sees the update. The idea is called **stale-while-revalidate**.

## A stale-while-revalidate timeline

Here is how time-based revalidation looks from the viewpoint of three visitors. The saved page is considered fresh for a period, then stale.

```mermaid
sequenceDiagram
    participant A as Visitor A
    participant S as Server
    participant D as Data source
    A->>S: Request page (saved copy is fresh)
    S-->>A: Saved copy
    Note over S: Time passes, copy becomes stale
    A->>S: Request page again
    S-->>A: Saved copy (stale)
    S->>D: Rebuild in the background
    D-->>S: Fresh data
    Note over S: New copy saved
    A->>S: Next request
    S-->>A: New copy
```

Read from top to bottom. While the copy is fresh, the server answers straight from the saved version. Once it is stale, the next visitor still receives the saved copy so they do not wait, but this triggers a rebuild. The visitor after that sees fresh content.

Notice what this means: someone sees old data after the period ends. Time-based revalidation trades a little freshness for speed. If that is not acceptable, use on-demand revalidation or dynamic rendering.

## Choosing a strategy

Match the strategy to how the page behaves, using two questions. How often does the content change? And does it differ per visitor?

| Page | Changes | Per visitor? | Good fit |
| --- | --- | --- | --- |
| Marketing or about page | Rarely | No | Static |
| Documentation or course lessons | On publish | No | Static, rebuilt on deploy or on demand |
| Blog index | Several times a week | No | Static with revalidation |
| Product or course catalogue | Occasionally | No | Static with on-demand revalidation |
| Account dashboard | Constantly | Yes | Dynamic |
| Search results | Every query | No, but depends on the URL | Dynamic |

A single page can combine strategies. A mostly static course page might include a small Client Component that fetches the signed-in visitor's progress in the browser. The expensive shared content is saved, and the personal part arrives separately.

Start with the cheapest approach that is correct. Static is the simplest to reason about and the fastest to serve. Move toward dynamic only when a real requirement forces it, such as personalisation or data that must never be old.

## Debugging stale data

When a page shows old information, resist the urge to guess. Walk the layers in order, from the source outward. Each question rules out one layer.

```mermaid
flowchart TD
    A["Page shows old data"] --> B{"Is the source<br/>itself up to date?"}
    B -->|"no"| C["Fix the data or the write"]
    B -->|"yes"| D{"Static or dynamic<br/>in the build output?"}
    D -->|"static"| E["Saved output or data cache:<br/>revalidate after changes"]
    D -->|"dynamic"| F["Check data caching,<br/>then CDN and browser"]
```

First confirm the source. Query the database or API directly; many "cache bugs" are really failed writes. Next, check whether the route is static or dynamic in the build output. A static route needs a revalidation step after changes, so confirm your update code calls it with the right path.

Then look outside Next.js. Test in a private window to bypass the browser, and inspect response headers, which reveal caching instructions.

```bash
curl -s -D - -o /dev/null https://example.com/courses
```

Look at headers such as `cache-control` and, if present, `age`. Finally, remember that development mode and production behave differently with caching, so reproduce the problem with a production build before you change code.

## Common mistakes

- **Assuming a page is dynamic because the data changes.** Static output is built once. Without revalidation, it keeps the old data. Check the build output and add revalidation.
- **Forgetting to revalidate after a write.** A saved page does not know the database changed. Call `revalidatePath` or the equivalent in the code that saves.
- **Making everything dynamic to avoid cache bugs.** It works but throws away speed and raises cost. Find the layer that is stale and fix it.
- **Reading cookies or headers in a page that should be static.** One such read makes the whole route dynamic. Move the personal part into a small client-side component.
- **Debugging only in development.** Caching behaviour differs in production. Reproduce with a production build.

## Quick check

1. What is the difference between static and dynamic rendering?

**Answer:** Static rendering builds the page ahead of time and reuses the saved result for everyone. Dynamic rendering builds it on each request, so it can depend on the visitor or on current data.

2. Name two things that make a route dynamic.

**Answer:** Reading request-specific information such as cookies, headers or search parameters, or using data that must be fresh on every request.

3. What does `generateStaticParams` do?

**Answer:** It returns the list of parameter values for a dynamic route, so those pages can be built ahead of time.

4. A static page keeps showing a course's old title after an edit. What is the first thing to check?

**Answer:** Whether the source data was actually updated; then whether the code that saved the edit triggers revalidation of the saved page.

## Key takeaways

- Rendering is the work of building a page; the choice is whether it happens ahead of time or on each request.
- Static pages are fast and cheap but fixed until rebuilt; dynamic pages are fresh and personal but cost work per visit.
- Reading cookies, headers or search parameters pushes a route toward dynamic rendering, and the build output shows the result.
- `generateStaticParams` lets dynamic segments be built statically, and a static export produces plain files with no server.
- A request can pass through several caches, from memoization to data and route output caches to the browser and CDN; names and defaults vary by release.
- Revalidate by time for steady content and on demand after changes for immediate updates.
- Debug stale data by checking the source first, then each cache layer in order, using a production build.
