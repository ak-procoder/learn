---
title: Server and Client Boundaries
summary: Choose where rendering, interactivity, secrets, and effects belong.
duration: 15
order: 2
---

# Server and Client Boundaries

Server Components are the default. Client Components are used where browser APIs, event handlers, or client state are required.

## Comparison

| Server Component | Client Component |
| --- | --- |
| Reads content and databases | Handles browser interaction |
| Keeps secrets on the server | Receives serializable props |
| Cannot use React event handlers | Can use state and effects |
| Reduces client JavaScript | Adds JavaScript to the boundary |

---

## Boundary pattern

```mermaid
sequenceDiagram
  participant Server
  participant Browser
  participant Reader
  Server->>Server: Read and parse Markdown
  Server->>Browser: Send serializable lesson
  Reader->>Browser: Change view
  Browser->>Browser: Render slide interaction
```

## Small interactive island

```tsx
"use client";

import { useState } from "react";

export function ViewToggle() {
  const [view, setView] = useState<"reading" | "slides">("reading");

  return (
    <button onClick={() => setView(view === "reading" ? "slides" : "reading")}>
      {view === "reading" ? "Open slides" : "Open reading view"}
    </button>
  );
}
```

Keep the client boundary narrow. The lesson repository stays on the server and returns only the required data.

## Quick check

Where should filesystem access live in a Next.js application?

- In the reusable server-side repository
- In a client effect
- In a presentation component

**Answer:** Filesystem access belongs in the server-side repository.
