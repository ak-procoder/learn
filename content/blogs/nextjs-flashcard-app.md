---
title: "Build a Tiny Flashcard App with Next.js"
summary: "Make a flashcard app with Next.js, React and TypeScript: flip animation in CSS, next and previous buttons, shuffle, and progress saved in localStorage."
date: 2025-10-19
tags: [nextjs, react, typescript, web-development]
---

*One page, one client component, no extra libraries: a study tool you can finish in an afternoon and extend however you like.*

## The short answer

We will build a deck of flashcards. Click a card to flip it, move with **Previous** and **Next**, press **Shuffle** to mix the order, and come back later to find your place saved. You will practise four ideas that show up in almost every Next.js app: the App Router, server versus client components, React state, and the browser's `localStorage`.

## What we are building

| Feature | How we do it |
| --- | --- |
| Flip animation | CSS 3D transforms and a class toggled by state |
| Next and previous | An index in state that wraps around the deck |
| Shuffle | The Fisher-Yates algorithm on a list of positions |
| Saved progress | `localStorage`, read once after the page loads |

## Step 1: Create the project

In a terminal, run the project generator and answer the questions: choose **TypeScript**, the **App Router**, and **no** Tailwind to keep the styling plain.

```bash
npx create-next-app@latest flashcards
cd flashcards
npm run dev
```

Open the address that the last command prints. You now have a starter page. We will replace its code and add two files. All of our work lives in the `app` folder.

## Server and client components

In the App Router, components run on the server by default. That makes pages fast, but a server component cannot use `useState`, click handlers or `localStorage`, because those belong to the browser. A component that needs them must start with `"use client"`.

We will keep the page itself as a server component and put everything interactive into one client component. Push the client boundary down as far as you can.

## Step 2: The page

Replace everything in `app/page.tsx`:

```tsx
import Flashcards from "./Flashcards";

export default function Home() {
  return (
    <main style={{ maxWidth: 480, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Flashcards</h1>
      <Flashcards />
    </main>
  );
}
```

The starter also contains `app/page.module.css`. Nothing uses it any more, so you can delete it.

## Step 3: The deck and some helpers

Create `app/Flashcards.tsx`. The first half holds the data and two helper functions that need no React at all.

```tsx
"use client";

import { useEffect, useState } from "react";
import styles from "./flashcards.module.css";

type Card = { question: string; answer: string };

const DECK: Card[] = [
  { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
  { question: "Which symbol starts a comment in Python?", answer: "#" },
  { question: "What does Git's commit command record?", answer: "A snapshot of your staged changes" },
  { question: "What is 2 to the power of 8?", answer: "256" },
  { question: "What is a function that calls itself?", answer: "A recursive function" },
];

const STORAGE_KEY = "flashcards-progress";

type Progress = { order: number[]; index: number };

function shuffled(length: number): number[] {
  const order = Array.from({ length }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function isValid(value: unknown): value is Progress {
  const p = value as Progress;
  return (
    Array.isArray(p?.order) &&
    p.order.length === DECK.length &&
    [...p.order].sort((a, b) => a - b).every((n, i) => n === i) &&
    Number.isInteger(p.index) &&
    p.index >= 0 &&
    p.index < DECK.length
  );
}
```

Two design choices are worth noticing:

- **We shuffle positions, not cards.** `order` is a list of deck positions such as `[3, 0, 4, 1, 2]`. The deck itself never changes, and saving progress means saving only a few numbers.
- **We check saved data before trusting it.** Anything in `localStorage` could be old, edited by hand or from a different version of your app. `isValid` makes sure the order is a proper permutation and the index is in range.

## Step 4: The component

Add this below the helpers in the same file.

```tsx
export default function Flashcards() {
  // null until saved progress has been read, so the server and browser HTML match.
  const [progress, setProgress] = useState<Progress | null>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    let start: Progress = { order: DECK.map((_, i) => i), index: 0 };
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (isValid(saved)) start = saved;
    } catch {
      // Ignore unreadable saved data and start from the beginning.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(start);
  }, []);

  useEffect(() => {
    if (progress) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress]);

  if (!progress) return <p>Loading…</p>;

  const { order, index } = progress;
  const card = DECK[order[index]];

  function go(step: number) {
    setFlipped(false);
    setProgress({ order, index: (index + step + DECK.length) % DECK.length });
  }

  function shuffle() {
    setFlipped(false);
    setProgress({ order: shuffled(DECK.length), index: 0 });
  }

  return (
    <section>
      <p aria-live="polite">
        Card {index + 1} of {DECK.length}
      </p>
      <progress value={index + 1} max={DECK.length} style={{ width: "100%" }} />

      <button
        type="button"
        className={`${styles.card} ${flipped ? styles.flipped : ""}`}
        onClick={() => setFlipped((f) => !f)}
      >
        <span className={`${styles.face} ${styles.front}`}>{card.question}</span>
        <span className={`${styles.face} ${styles.back}`}>{card.answer}</span>
      </button>

      <div className={styles.controls}>
        <button type="button" onClick={() => go(-1)}>Previous</button>
        <button type="button" onClick={shuffle}>Shuffle</button>
        <button type="button" onClick={() => go(1)}>Next</button>
      </div>
    </section>
  );
}
```

Let's walk through the tricky parts.

**Why start with `null`?** The server cannot see `localStorage`. If we rendered saved progress on the first pass, the HTML from the server would differ from what the browser produces, and React would warn about a mismatch. So we render a short "Loading…" message, read the saved data inside `useEffect` (which only runs in the browser), and then show the real card. The `eslint-disable` comment silences a lint rule that is usually right but does not fit this one-time load.

**Why a second effect?** Whenever `progress` changes, the second effect writes it to storage. Because it checks for `null`, the loading state can never overwrite your saved place.

**How does Next wrap around?** `(index + step + DECK.length) % DECK.length` works for both directions. Going back from card 0 gives `(0 - 1 + 5) % 5 = 4`, the last card. The extra `+ DECK.length` stops the result from going negative.

**Why flip back on every move?** `go` and `shuffle` call `setFlipped(false)`, so every card shows its question first.

## Step 5: The flip animation

Create `app/flashcards.module.css`. A CSS module keeps these class names private to this component.

```css
.card {
  position: relative;
  display: block;
  width: 100%;
  height: 200px;
  margin: 1rem 0;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  perspective: 800px;
  font: inherit;
}

.face {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border: 2px solid #4f46e5;
  border-radius: 12px;
  background: #eef2ff;
  color: #1e1b4b;
  font-size: 1.25rem;
  text-align: center;
  backface-visibility: hidden;
  transition: transform 0.5s;
}

.front { transform: rotateY(0deg); }

.back {
  background: #4f46e5;
  color: #ffffff;
  transform: rotateY(180deg);
}

.flipped .front { transform: rotateY(-180deg); }
.flipped .back { transform: rotateY(0deg); }

.controls {
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
}

.controls button {
  flex: 1;
  padding: 0.6rem;
  font: inherit;
  cursor: pointer;
}
```

The trick is two faces stacked on top of each other. `backface-visibility: hidden` hides a face while it is turned away from you. The back starts rotated half a turn, and the `flipped` class spins both faces so the back comes round to the front. The `transition` makes the turn smooth. The card is a real `<button>`, so the keyboard works too.

## Step 6: Try it and check it

With `npm run dev` running, click the card, move through the deck, shuffle, then refresh the page. You should land on the same card in the same order. Before you share the project, make sure it compiles and type-checks:

```bash
npx tsc --noEmit
npx next build
```

Both should finish without errors.

## Ideas to extend it

- Let the user type their own cards into a form.
- Track which cards you got right, and show the missed ones more often.
- Add arrow-key shortcuts with a `keydown` listener.

## Takeaway

A flashcard app packs a lot of real Next.js into a small space: a server page wrapping a client component, state that drives both the UI and the saved data, and a careful read of `localStorage` after the page loads so the server and browser agree. Keep the interactive part small, validate anything you load from storage, and let CSS handle the animation. Once this works, you have the pattern for most small interactive apps.
