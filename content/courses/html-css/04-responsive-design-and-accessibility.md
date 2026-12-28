---
title: "Responsive Design and Accessibility"
summary: "Build pages that adapt to any screen and any user, and test them for keyboard use, contrast, focus and meaningful names."
duration: 10
order: 4
---

# Responsive Design and Accessibility

Your page will be opened on phones, tablets, laptops and huge monitors, by people using a mouse, a finger, a keyboard or a screen reader, in bright sun or a dark room. You cannot know which. **Responsive design** makes a page adapt to the device, and **accessibility** makes it usable by people with different abilities and preferences. Both come from the same habit: build flexible pages on solid HTML, instead of locking in one perfect situation.

## What you will learn

- Explain why the viewport meta tag is needed and how mobile-first CSS works
- Write media queries and choose breakpoints based on content
- Make type, spacing and images respond to the available space
- Respect user preferences for motion and color scheme
- Make a page operable by keyboard with clear focus, enough contrast and meaningful names
- Use ARIA only when native HTML cannot do the job, and run a testing checklist

## The viewport meta tag

Phones were first used on a web built for desktop screens. To cope, mobile browsers render a page as if the screen were much wider than it really is, then scale the result down. That keeps old fixed-width sites readable, but it makes a responsive site look tiny.

The viewport meta tag tells the browser to stop pretending.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

`width=device-width` sets the layout width to the real screen width, and `initial-scale=1` starts with no zoom. Put it in the `head` of every page. Without it, your media queries will not behave as expected on phones, because the browser reports a wide virtual width instead of the actual one.

One caution: do not add `user-scalable=no` or `maximum-scale=1`. They stop people from pinching to zoom, which low-vision users depend on.

## Mobile-first thinking

**Mobile-first** means you write the styles for the smallest screen first, as the default, then add rules for larger screens. The small layout is usually the simplest: a single column. Larger screens then enhance it.

```mermaid
flowchart LR
    A["Base styles<br/>small screens"] --> B["min-width: 40em<br/>adds columns"]
    B --> C["min-width: 64em<br/>adds sidebar"]
```

The diagram shows layers, not separate designs. Each step builds on the previous one, and a wide screen receives all three. This is why mobile-first uses `min-width` queries: "from this width upward, also apply these rules".

Why prefer it? It keeps the default CSS short, so the weakest devices need to process the least. It forces you to prioritise content, because a phone has no room for clutter. And it avoids the awkward overriding that happens when you start with a desktop layout and then undo it for small screens. Many layouts need no query at all: block elements already stack in one column, so you only add rules when the extra space becomes useful.

## Media queries and breakpoints

A **media query** applies CSS only when a condition is true, such as a minimum width.

```css
.layout {
  display: grid;
  gap: 1rem;
}

@media (min-width: 40em) {
  .layout {
    grid-template-columns: 1fr 1fr;
  }
}
```

On narrow screens there is one column. Once the viewport is at least `40em` wide, two equal columns appear. A **breakpoint** is the width at which the layout changes.

Choose breakpoints by watching your content, not by memorising device sizes. Drag your browser window narrower and wider, and add a breakpoint at the point where the design starts to look cramped or stretched. Devices change constantly, but your content's needs do not. Using `em` in queries means the breakpoint also respects a reader's chosen text size, so a user with larger text gets the roomier layout sooner.

Queries can be combined: `(min-width: 40em) and (max-width: 60em)` targets a band, and `(orientation: landscape)` targets screen shape. Keep the number of breakpoints small. Two or three is usually enough when the layout is already flexible.

## Fluid type and spacing

Breakpoints make sudden jumps. **Fluid** values change smoothly with the viewport, so fewer breakpoints are needed. The `clamp()` function takes a minimum, a preferred value and a maximum.

```css
h1 {
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
}

.section {
  padding-block: clamp(1.5rem, 5vw, 4rem);
}
```

The browser calculates the middle value, then holds the result between the outer two. On a small screen, `1.2rem + 2.5vw` is small, so the minimum `1.75rem` applies. As the window grows, the middle value takes over and the heading scales. Finally the maximum stops it from becoming absurdly large.

Mixing `rem` with `vw` in the preferred value is deliberate. A value in pure `vw` would ignore the user's font size setting and can make zooming ineffective. Adding a `rem` part keeps text responsive to zoom. Also set a readable line length: `max-width: 65ch` on text containers keeps lines from stretching across a wide monitor, where long lines are tiring to read.

## Responsive images

Images are often the heaviest part of a page, so sending a huge file to a small phone wastes time and data. First make sure images never overflow their container.

```css
img {
  max-width: 100%;
  height: auto;
}
```

Then offer several sizes and let the browser choose. `srcset` lists the files with their real widths, and `sizes` tells the browser how wide the image will be displayed.

```html
<img
  src="hero-800.jpg"
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1600.jpg 1600w"
  sizes="(min-width: 60em) 50vw, 100vw"
  alt="Runners crossing a stone bridge"
  width="800" height="450">
```

Here `sizes` says: on screens at least `60em` wide the image fills half the viewport; otherwise it fills all of it. The browser combines that with the screen's pixel density and picks a suitable file. Use `picture` when you want a different crop or format, not only a different size: it holds several `source` elements with media conditions and a fallback `img`. Keep `width` and `height` so the browser can reserve space and avoid layout shift. Always keep `alt` on the inner `img`.

## Respecting user preferences

Operating systems let users express preferences, and CSS can read them through media features. Respecting them is both a courtesy and an accessibility need.

`prefers-reduced-motion` tells you the user wants less animation. Large movements can cause dizziness or nausea for some people with vestibular disorders.

```css
.card { transition: transform 0.3s; }
.card:hover { transform: translateY(-4px); }

@media (prefers-reduced-motion: reduce) {
  .card { transition: none; }
}
```

`prefers-color-scheme` reports a light or dark preference. With custom properties, switching themes takes only a few lines.

```css
:root {
  color-scheme: light dark;
  --bg: #ffffff;
  --text: #1a1a1a;
}

@media (prefers-color-scheme: dark) {
  :root { --bg: #121212; --text: #eeeeee; }
}

body { background: var(--bg); color: var(--text); }
```

The `color-scheme` property tells the browser that both schemes are supported, so built-in controls and scrollbars match too. After switching, recheck contrast in both themes.

## Keyboard navigation and focus

Many people never use a mouse: those with motor impairments, screen reader users, and anyone with a broken trackpad. Everything you can do with a pointer must be doable with the keyboard. Users press **Tab** to move through interactive elements, **Enter** or **Space** to activate them, and **Shift + Tab** to go back.

This is where semantic HTML pays off. Links, buttons, inputs and selects are focusable and respond to keys by default. A `div` with a click handler is invisible to the keyboard. Tab order follows the order of the HTML, so write the source in a logical sequence. Do not use positive `tabindex` values, which scramble that order. `tabindex="0"` adds an element to the order and `tabindex="-1"` allows focus by script only.

**Focus** must be visible, so users know where they are. Never write `outline: none` without a replacement.

```css
:focus-visible {
  outline: 3px solid #1a5fb4;
  outline-offset: 2px;
}
```

The `:focus-visible` pseudo-class shows the ring mostly for keyboard users, and not for every mouse click. Add a **skip link** as the first element in `body`, so keyboard users can jump past repeated navigation.

```html
<a class="skip-link" href="#main">Skip to main content</a>
<main id="main">...</main>
```

Hide it off-screen with CSS and reveal it with `.skip-link:focus`.

## Contrast and not relying on color

**Contrast** is the difference in brightness between text and its background. Low contrast is hard to read for everyone, especially in sunlight, and nearly impossible for people with low vision. The WCAG accessibility guidelines set minimum contrast ratios for the AA level: 4.5 to 1 for normal text, and 3 to 1 for large text and for interface components such as input borders.

You do not need to calculate it by hand. Browser developer tools show the ratio when you inspect a color, and many free contrast checkers exist. Light grey text on white is the most common failure, followed by text placed on top of photos.

Do not rely on color alone to carry meaning. A form that marks errors only by turning a border red is unusable for a color-blind user, and a link that differs from the text only by hue can be missed. Add a second cue: an error message in words, an icon with text, or an underline on links. Also make touch targets large enough to tap comfortably, with space around small controls.

## Accessible names and ARIA

Every interactive element needs an **accessible name**, the text a screen reader announces, such as "Search, button". The browser works it out from the content or label: a button's text, a link's text, an input's `label`, an image's `alt`. When all of those are present, you are done.

Sometimes the visible content is only an icon. Then supply a name.

```html
<button type="button" aria-label="Close">
  <span aria-hidden="true">&times;</span>
</button>
```

**ARIA** (Accessible Rich Internet Applications) is a set of attributes that add meaning for assistive technology. The first rule of ARIA is to use native HTML when it exists. ARIA changes only what is announced; it adds no behavior or keyboard support. A `div role="button"` still needs focus handling and key events, while a plain `button` has them all.

```mermaid
flowchart TD
    A["Need an interactive control"] --> B{"Native element exists?"}
    B -->|"Yes"| C["Use button, a, input, select"]
    B -->|"No"| D["Build with ARIA"]
    D --> E["Add role, name, state"]
    E --> F["Add keyboard support"]
```

Use ARIA for what HTML cannot express, such as `aria-expanded` to show whether a menu is open (which your script must update), `aria-current="page"` for the current link in navigation, and `aria-label` to name a landmark. Incorrect ARIA is worse than none, because it makes false promises to screen reader users.

## A testing checklist

Automated tools find only a portion of problems, so combine them with quick manual checks. Run through this list before you publish.

| Check | How |
| --- | --- |
| Zoom | Increase text size and zoom the page to a large level; nothing should be cut off or overlap |
| Resize | Drag the window from phone width to wide; no horizontal scrolling appears |
| Keyboard | Put the mouse aside: Tab through the page, and confirm order, visible focus and working controls |
| Contrast | Inspect text and control colors in both light and dark themes |
| Screen reader | Listen to a page with a built-in screen reader, and check headings, links and form labels |
| Motion | Turn on the reduced motion setting and confirm animations calm down |
| Images | Every meaningful image has `alt`, decorative ones use `alt=""` |
| Audit | Run a browser audit or an accessibility checker, then fix what it flags |

Test on a real phone if you can, because emulators miss touch and performance realities. Treat testing as a habit, not a final step: a quick keyboard pass after each new component catches issues while they are cheap to fix.

## Common mistakes

- **Forgetting the viewport meta tag.** Phones will show a shrunken desktop layout. Add it to every page.
- **Designing breakpoints around devices.** Add them where the content breaks, and keep layouts flexible so few are needed.
- **Removing the focus outline.** Keyboard users become lost. Style `:focus-visible` instead of removing it.
- **Using ARIA instead of native elements.** Prefer `button`, `a` and `label`. Add ARIA only when HTML has no equivalent.
- **Relying on color or placeholder text.** Add text, icons or underlines, and use real labels.

## Quick check

1. Why do mobile-first stylesheets use `min-width` media queries?

**Answer:** The base styles serve small screens, and each `min-width` query adds enhancements from that width upward.

2. What does `clamp(1rem, 2vw + 0.5rem, 2rem)` do?

**Answer:** It computes the middle value, but never lets the result go below `1rem` or above `2rem`, so the size scales smoothly within limits.

3. A button shows only an icon. How does a screen reader get a name for it?

**Answer:** Add an `aria-label` (or visually hidden text) to the button, and hide the decorative icon from assistive technology.

4. Which CSS rule respects a user's request for less animation?

**Answer:** A `@media (prefers-reduced-motion: reduce)` block that removes or shortens transitions and animations.

## Key takeaways

- Add the viewport meta tag so phones use their real width.
- Write small-screen styles first, then enhance with `min-width` queries at points where the content needs it.
- Use `clamp()`, relative units and `max-width` to make type, spacing and images fluid.
- Serve suitable images with `srcset` and `sizes`, and always provide `alt`, `width` and `height`.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.
- Keep everything keyboard-operable, with visible focus, a logical order and enough contrast.
- Prefer native HTML for names and behavior, and use ARIA only to fill genuine gaps.
- Test by resizing, zooming, tabbing, and listening with a screen reader.
