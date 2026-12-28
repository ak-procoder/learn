---
title: "Server and Client Boundaries"
summary: "Decide which components run on the server and which in the browser, place the use client boundary deliberately, and keep secrets and heavy work on the server."
duration: 15
order: 2
---

# Server and Client Boundaries

A modern web page is produced by two computers: a server you control and a browser you do not. Code that runs on the server can reach databases and secrets, while code that runs in the browser can react to clicks and typing. The App Router makes that split explicit, and learning where the line falls is the most important design skill in Next.js.

## What you will learn

- Describe what a Server Component and a Client Component are, and what each can and cannot do.
- Place the `"use client"` boundary and explain what it affects.
- Decide what can be passed as props across the boundary.
- Fetch data in Server Components and keep interactive state in small Client Components.
- Compose the two kinds with the `children` pattern.
- Keep secrets such as API keys on the server.

## Two places code can run

The server and the browser are different environments with different powers. The **server** is a machine under your control. It can read private environment variables, talk to a database directly and take its time. The **browser** is the visitor's device. It can show a page, respond to clicks and store state while the page is open, but anything sent to it can be read by the visitor.

Older approaches to web apps made you pick one side for the whole page, or write the same logic twice. The App Router lets you choose per component. Each component runs in one of two places, and Next.js assembles the results into one page.

A useful comparison is a restaurant. The kitchen (server) has the ingredients, the recipes and the stock room keys. The dining room (browser) has the table, where people interact. You do not hand diners the stock room keys. You prepare the meal in the kitchen and bring it to the table, and only the parts that need to happen at the table, such as adding salt, are done there.

The rest of this lesson is about deciding, component by component, which room a task belongs in.

## Server Components by default

In the App Router, components are **Server Components** unless you say otherwise. A Server Component runs on the server and sends its rendered result to the browser. Its code is not shipped to the browser as JavaScript, which keeps pages lighter.

Because it runs on the server, a Server Component can be `async` and can wait for data right in its body.

```tsx
type Course = { id: string; title: string; minutes: number };

async function getCourses(): Promise<Course[]> {
  const res = await fetch("https://api.example.com/courses");
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return (await res.json()) as Course[];
}

export default async function CoursesPage() {
  const courses = await getCourses();
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.id}>
          {c.title} ({c.minutes} min)
        </li>
      ))}
    </ul>
  );
}
```

There is no loading state variable and no effect hook. The component waits for the data, then returns finished markup. A thrown error is caught by the nearest `error.tsx` boundary from the previous lesson.

The cast on the JSON is a shortcut for the example; real code should validate data from outside, as earlier lessons showed.

## What Server Components cannot do

Server Components run once per render on the server and then they are finished. They have no ongoing presence in the browser, which defines their limits.

They cannot use state hooks such as `useState` or effect hooks such as `useEffect`, because there is no live component to hold state or run after display. They cannot attach event handlers like `onClick`, since a click happens in the browser, where this code does not exist. And they cannot use browser-only APIs such as `window`, `localStorage` or `document`.

They can, in exchange, do things the browser must never do: read secrets, query a database, call internal services, and use large libraries without adding them to the visitor's download.

| Need | Server Component | Client Component |
| --- | --- | --- |
| Read a private key or database | Yes | No |
| Use `useState` or `useEffect` | No | Yes |
| Handle a click or keypress | No | Yes |
| Use `window` or `localStorage` | No | Yes |
| Add JavaScript to the visitor's download | Little or none | Yes |

If you try to use a hook in a Server Component, Next.js reports an error telling you to add the client directive. That message is a reminder, not a failure of design. It means the component needs interactivity, so ask whether only a small piece does.

## Client Components and use client

A **Client Component** is a component that needs the browser: it holds state, reacts to events, or uses browser APIs. You mark it by putting the directive `"use client"` at the very top of its file, before the imports.

```tsx
// LikeButton.tsx
"use client";

import { useState } from "react";

export function LikeButton({ initialLikes }: { initialLikes: number }) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <button type="button" onClick={() => setLikes(likes + 1)}>
      Like ({likes})
    </button>
  );
}
```

The name is slightly misleading. Client Components are not browser-only. On the first request, Next.js still renders them on the server to produce initial HTML, so users see content quickly. Then the browser downloads their JavaScript and **hydrates** them, which means attaching the event handlers and state to the existing markup so the page becomes interactive.

The directive does not mean "run only in the browser"; it means "this code must also be available in the browser". That is why browser-only calls such as `window` must still be kept inside effects or handlers, which run only after hydration.

## The boundary is a module graph

The `"use client"` directive does not mark just one component. It marks a **boundary in the module graph**: that file and everything it imports become part of the client bundle.

```mermaid
flowchart TD
    A["layout.tsx<br/>Server"] --> B["page.tsx<br/>Server"]
    B --> C["CourseList<br/>Server"]
    B --> D["LikeButton<br/>use client"]
    D --> E["icons helper<br/>Client by import"]
    D --> F["small utility<br/>Client by import"]
```

Read the tree from the top. Everything above the boundary is a Server Component. `LikeButton` carries the directive, so it is a Client Component, and the modules it imports are pulled into the client bundle with it.

Two consequences follow. First, you do not add `"use client"` to every file below the boundary; one directive at the entry is enough. Second, a boundary placed high in the tree drags a lot of code into the browser. If you put the directive on a whole page, all its imports ship to the visitor, and you lose the benefits of server rendering for that page.

The guideline is to **push the boundary down**: keep Server Components near the top and put the directive on small interactive leaves, like buttons and inputs.

## What can cross the boundary

When a Server Component renders a Client Component, it passes props. These props travel from the server to the browser, so they must be **serialisable**: convertible into a plain, transmittable form.

| Can be passed | Cannot be passed |
| --- | --- |
| Strings, numbers, booleans | Ordinary functions |
| `null` and `undefined` | Class instances with methods |
| Arrays and plain objects of such values | Values holding open connections or handles |
| Other components as `children` | Secrets you do not want visitors to read |

Passing a plain function from a server file to a client file does not work, because a function's code and the variables it captured cannot be sent over the network. There is a special mechanism, Server Actions, which lets you mark a function so that the browser can call back to the server, but ordinary functions are not allowed.

```tsx
// Toolbar.tsx
"use client";

export function Toolbar({ onSave }: { onSave: () => void }) {
  return (
    <button type="button" onClick={onSave}>
      Save
    </button>
  );
}
```

```tsx
import { Toolbar } from "./Toolbar";

export default function EditPage() {
  return <Toolbar onSave={() => console.log("saved")} />;
}
```

The second file type-checks, yet fails when Next.js renders it, because the server cannot serialise the arrow function. TypeScript does not model the boundary, so you must remember the rule. Fix it by moving the handler into the Client Component, or by passing plain data and letting the client decide what to do.

## Fetching data on the server

Fetching data in Server Components is usually the best default, for several reasons. The server is close to the data, often in the same network as the database, so requests are fast. Secrets stay on the server. The browser receives finished markup instead of a spinner followed by a second round trip. And the libraries you use to fetch and shape data never become part of the visitor's download.

A common mistake is fetching things one after another when they do not depend on each other. Each `await` pauses the function, so two independent requests in sequence take the sum of their times. Start them together instead.

```tsx
type Lesson = { id: string; title: string };
type Course = { id: string; title: string };

declare function getCourse(id: string): Promise<Course>;
declare function getLessons(courseId: string): Promise<Lesson[]>;

export default async function CourseDetail({ id }: { id: string }) {
  const [course, lessons] = await Promise.all([getCourse(id), getLessons(id)]);

  return (
    <section>
      <h1>{course.title}</h1>
      <p>{lessons.length} lessons</p>
    </section>
  );
}
```

`Promise.all` starts both requests immediately and waits for both. If one rejects, the whole `await` throws, which the route's error boundary handles.

Fetch only what the screen needs. Anything you pass to a Client Component becomes visible to the visitor, so send the fields the UI uses, not an entire database record.

## Interactivity and state

Interactivity needs the browser, so it lives in Client Components. The key skill is isolating it. Suppose a course page needs a like button. The page itself is static content: title, description, lessons. Only the button has state.

If you made the whole page a Client Component, everything on it would be sent to the browser as JavaScript. Instead, keep the page on the server and import only the button, as the earlier tree showed.

```tsx
import { LikeButton } from "./LikeButton";

export default async function LessonPage() {
  const lesson = { title: "Server boundaries", likes: 3 };

  return (
    <article>
      <h1>{lesson.title}</h1>
      <LikeButton initialLikes={lesson.likes} />
    </article>
  );
}
```

Notice the data flow. The server reads the current like count and passes it as a plain number prop. The client component takes it as an **initial value**, then owns the state from there on.

The server does not know about later clicks. If the count must be saved, the button has to call back to the server, for example through a Server Action or a request to an API route. Until it does, the number is only in the visitor's memory. Be clear about which side owns each piece of data.

## Composition with children

Because the boundary follows imports, a Client Component cannot import a Server Component and keep it on the server: an import across the boundary pulls that module into the client bundle. There is a clean way around this. A Client Component can accept **`children`**, and a Server Component can pass server-rendered content into that slot.

```tsx
// Modal.tsx
"use client";

import { useState, type ReactNode } from "react";

export function Modal({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "Close" : title}
      </button>
      {open && <section>{children}</section>}
    </div>
  );
}
```

```tsx
import { Modal } from "./Modal";

async function CourseDetails({ id }: { id: string }) {
  return <p>Details for {id}, rendered on the server.</p>;
}

export default function Page() {
  return (
    <Modal title="Show details">
      <CourseDetails id="c1" />
    </Modal>
  );
}
```

`Page` is a Server Component. It creates `CourseDetails` itself and hands it to `Modal` as `children`. The modal only decides whether to display that slot; it never imports the server code, so `CourseDetails` stays on the server and can use secrets and databases.

This works because the server renders `children` before the client component is involved, then passes the result into the slot.

## Providers and shared state

Tools such as theme switches and shopping carts often use React **context**, which makes a value available to many components below it. Context needs state and hooks, so the **provider** component must be a Client Component.

```tsx
// ThemeProvider.tsx
"use client";

import { createContext, useState, type ReactNode } from "react";

export const ThemeContext = createContext<{ dark: boolean; toggle: () => void }>({
  dark: false,
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(!dark) }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

You can place this provider in a layout, which is a Server Component, and wrap `children` in it. The provider is the client boundary, but the page content inside `children` remains server-rendered unless it is imported by client code. This is the same pattern as the modal.

Only components that actually read the context need to be Client Components. A typical shape is a layout on the server, a small provider near the top, a few client leaves that read it, and plenty of server content between them.

## Keeping secrets on the server

Anything that reaches the browser can be read by the visitor, including code, props and variables. An API key sent to the browser is public, no matter how well it is hidden in the code.

Next.js helps with a naming rule for environment variables. Variables whose names start with `NEXT_PUBLIC_` are deliberately included in browser code. Variables without that prefix stay on the server.

```text
MAIL_API_KEY=<set-in-your-hosting-settings>
NEXT_PUBLIC_SITE_NAME=Learn
```

Here the mail key is private, and the site name is safe for anyone to read. Never give a prefix to something sensitive just to make an error disappear; that publishes it.

To guard against accidents, mark server-only modules with the small `server-only` package. Importing such a module from client code then fails the build instead of leaking data.

```ts
// mail.ts
import "server-only";

export function getMailKey(): string {
  const key = process.env.MAIL_API_KEY;
  if (!key) throw new Error("MAIL_API_KEY is not set");
  return key;
}
```

A leak also happens through props. If you load a user record with a password hash and pass the whole object to a Client Component, the hash is sent to the browser. Pick the fields you need first.

## What happens during a request

Putting the pieces together, this sequence shows how a page with both kinds of component reaches the screen.

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    B->>S: Request the page
    S->>S: Render Server Components and fetch data
    S->>S: Pre-render Client Components to HTML
    S-->>B: HTML plus a description of the component tree
    B->>B: Show the HTML immediately
    B->>B: Download JavaScript for Client Components
    B->>B: Hydrate so buttons and state work
```

Read it top to bottom. The server does the heavy lifting first: data fetching and rendering. The visitor sees real content as soon as the HTML arrives. The browser then loads only the JavaScript that the Client Components need and attaches interactivity to the markup that is already on screen.

This is why a page can be readable before it is fully interactive, and why shrinking the set of Client Components makes pages faster to become usable.

## Choosing where code runs

A short decision process covers most cases. Start with a Server Component. Move to a Client Component only for a concrete browser need.

```mermaid
flowchart TD
    A["New component"] --> B{"Needs state, effects,<br/>events or browser APIs?"}
    B -->|"no"| C["Server Component"]
    B -->|"yes"| D{"Can the interactive part<br/>be a small leaf?"}
    D -->|"yes"| E["Client leaf inside a Server Component"]
    D -->|"no"| F["Client Component with children slots"]
```

If nothing in the component needs the browser, leave it on the server. If something does, ask whether only a small part is interactive. Usually the answer is yes: extract the button or input into its own file with the directive.

When the whole region really needs state, such as a rich editor, make it a Client Component and use `children` or props to keep as much content as possible on the server around it.

## Common mistakes

- **Putting `"use client"` at the top of every file.** This pulls large parts of the app into the browser. Start on the server and add the directive only to interactive leaves.
- **Passing functions from a Server Component to a Client Component.** Ordinary functions cannot be serialised. Move the handler into the client file or pass plain data.
- **Importing a Server Component into a Client Component.** It becomes client code. Pass it as `children` instead.
- **Prefixing sensitive variables with `NEXT_PUBLIC_`.** That publishes them to every visitor. Keep secrets unprefixed and use `server-only` modules.
- **Sending whole records as props.** Everything passed to a Client Component can be read in the browser. Select only the fields the UI needs.

## Quick check

1. Which components run by default in the App Router?

**Answer:** Server Components. A file becomes a Client Component only when it starts with the `"use client"` directive.

2. Does `"use client"` mean a component never runs on the server?

**Answer:** No. Client Components are also pre-rendered on the server for the first HTML, then hydrated in the browser.

3. How can a Client Component show content that is rendered on the server?

**Answer:** Through `children` (or another prop slot) passed in by a Server Component, so the server content is not imported by the client file.

4. Why is `NEXT_PUBLIC_API_SECRET` a bad name?

**Answer:** The `NEXT_PUBLIC_` prefix includes the value in browser code, so a secret with that name is readable by every visitor.

## Key takeaways

- Server Components are the default; they can fetch data and use secrets but have no state, effects or event handlers.
- Client Components start with `"use client"`, run in the browser (and are pre-rendered on the server), and handle interactivity.
- The directive marks a boundary in the module graph: the file and everything it imports join the client bundle.
- Push the boundary down by keeping interactive pieces small and pages on the server.
- Props crossing the boundary must be serialisable; ordinary functions and class instances cannot cross.
- Use `children` to place server-rendered content inside client wrappers such as modals and providers.
- Secrets stay unprefixed and in server-only modules; anything in props or `NEXT_PUBLIC_` variables is public.
