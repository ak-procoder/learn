---
title: "Layout with Flexbox and Grid"
summary: "Arrange content on the page with normal flow, flexbox, grid and positioning, and choose the right tool for each layout."
duration: 10
order: 3
---

# Layout with Flexbox and Grid

Layout is where many beginners get stuck: why does this box sit under that one, and how do I put them side by side? Modern CSS gives you two powerful systems, flexbox and grid, that answer those questions directly. Once you understand how each one thinks, most page layouts become short, readable rules instead of fragile tricks.

## What you will learn

- Explain normal flow and how `display` changes how elements behave
- Build one-dimensional layouts with flexbox, including alignment, wrapping and sizing
- Build two-dimensional layouts with grid using tracks, `fr`, areas and `minmax`
- Decide between flexbox and grid for a given problem
- Use positioning for overlays and sticky elements, and apply common layout recipes

## Normal flow and display types

Before any layout rules, browsers lay out elements in **normal flow**. Block elements such as `p`, `div` and `h1` stack vertically, each taking the full available width. **Inline** elements such as `a`, `span` and `em` sit side by side within a line of text and wrap like words.

The `display` property decides which behavior an element has.

| Value | Behavior |
| --- | --- |
| `block` | Starts a new line and fills the width; `width` and `height` apply |
| `inline` | Flows within text; `width`, `height` and vertical margins do not apply |
| `inline-block` | Flows like text, but accepts width, height and vertical spacing |
| `flex` | Makes a flex container; its children become flex items |
| `grid` | Makes a grid container; its children become grid items |
| `none` | Removes the element from the layout entirely |

An important idea hides here. `display: flex` or `display: grid` is set on the **parent** (the container). It changes how the container arranges its **direct children**. It does not affect grandchildren. Forgetting which element is the container is one of the most common layout errors.

## Flexbox: the main and cross axis

**Flexbox** lays out items in a single line (or several wrapped lines) along an axis. You make a container with `display: flex`. The **main axis** is the direction items flow, and the **cross axis** runs perpendicular to it. By default the main axis is horizontal (`flex-direction: row`), so items sit side by side.

```css
.toolbar {
  display: flex;
  flex-direction: row;
}
```

```mermaid
flowchart LR
    subgraph row["flex-direction: row"]
        direction LR
        A1["Item 1"] --> A2["Item 2"] --> A3["Item 3"]
    end
    subgraph col["flex-direction: column"]
        direction TB
        B1["Item 1"] --> B2["Item 2"] --> B3["Item 3"]
    end
```

In the diagram, arrows follow the main axis. With `row`, items run left to right, and the cross axis is vertical. With `column`, the main axis turns vertical and the cross axis becomes horizontal. Notice that the axes swap. This is the key idea: flexbox properties are named after axes, not after left, right, top and bottom, so changing the direction changes what they do.

## Alignment: justify and align

Two families of properties position items. `justify-content` distributes items along the **main** axis. `align-items` positions them along the **cross** axis.

```css
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

The common `justify-content` values are `flex-start`, `flex-end`, `center`, `space-between` (equal gaps between items, none at the edges) and `space-around` or `space-evenly`. The common `align-items` values are `stretch` (the default, which makes items as tall as the line), `flex-start`, `flex-end`, `center` and `baseline`.

A reliable memory trick: justify is main, align is cross. If your items will not center vertically, check whether the container has any extra height to center within. A flex container is only as tall as its content unless you give it a height, so there may be nothing to align against.

To override one item, use `align-self` on that item. To push one item away from the rest, give it `margin-left: auto`: auto margins absorb all free space in a flex container, which is a neat way to put a logo left and a menu right.

## Wrapping and gaps

By default, flex items stay on one line, even if that squeezes them. Adding `flex-wrap: wrap` lets items move to a new line when they run out of room.

The `gap` property sets the space between items, without adding space at the outside edges. It replaces older margin tricks.

```css
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}
```

With two values, the first is the row gap and the second is the column gap. Wrapped flex lines behave as separate flex lines, so each line distributes its own free space independently. That means an incomplete last row will not line up with the rows above it. If you want items to align in strict columns, that is a signal to use grid instead.

## Grow, shrink and basis

Three properties control how items share space on the main axis. `flex-basis` is the item's starting size. `flex-grow` says how much of any leftover space the item takes, as a share. `flex-shrink` says how willingly the item gets smaller when there is not enough room. The shorthand is `flex: grow shrink basis`.

The common value `flex: 1` means `1 1 0%`: start from zero, grow equally, and shrink equally. Items with `flex: 1` therefore end up the same width regardless of their content.

Here is the mechanism. First the browser adds up all the basis sizes. If the total is less than the container, the leftover is free space, and it is divided among items in proportion to `flex-grow`. If the total is more, the overflow is removed from items in proportion to `flex-shrink` (weighted by their basis). Items never shrink below their minimum content size unless you permit it, for instance with `min-width: 0`, which is a frequent fix for text that overflows.

## A worked flex example

Take a 600px container with three items, each with `flex-basis: 100px`, and `flex-grow` values of 1, 1 and 2.

```css
.row { display: flex; width: 600px; }
.a, .b, .c { flex-basis: 100px; }
.a { flex-grow: 1; }
.b { flex-grow: 1; }
.c { flex-grow: 2; }
```

The bases total 300px, leaving 300px of free space. The grow values total 4, so each share is 75px. Item A gets one share, B gets one, and C gets two.

```text
A: 100 + 75       = 175px
B: 100 + 75       = 175px
C: 100 + 2 x 75   = 250px
Total             = 600px
```

Now the shrink case. In a 300px container with three items of `flex-basis: 150px` and default `flex-shrink: 1`, the bases total 450px, so 150px must be removed. Because everything is equal, each item loses 50px and ends at 100px. If one item had `flex-shrink: 0`, it would keep its 150px and the others would absorb the loss. This is how you protect an icon or avatar from being squashed.

## Grid: tracks and the fr unit

**CSS Grid** arranges items in rows and columns at once, so it is two-dimensional. You define **tracks** (columns and rows) on the container, and the **grid lines** between them number the positions. Items fall into cells automatically, in order.

```css
.layout {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;
  gap: 20px;
}
```

The **`fr` unit** means a fraction of the remaining space. Here the first column is fixed at 200px. In an 800px container the two gaps use 40px, leaving 560px after the first column, which is split between two `1fr` tracks: 280px each. With `1fr 2fr`, the second track would get twice as much as the first.

Rows are created automatically as needed. You can size them with `grid-template-rows`, or use `grid-auto-rows` to size the implicit ones, for example `grid-auto-rows: minmax(100px, auto)`. A helper, `repeat(3, 1fr)`, avoids writing `1fr 1fr 1fr`.

## Grid areas

Grid can describe a layout as a picture. You name regions with `grid-template-areas`, then assign each element to a name using `grid-area`.

```css
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "nav    main"
    "footer footer";
  gap: 1rem;
}
.page > header { grid-area: header; }
.page > nav    { grid-area: nav; }
.page > main   { grid-area: main; }
.page > footer { grid-area: footer; }
```

Each quoted string is a row, and each word is a cell. Repeating a name makes that region span several cells, so `header` covers both columns. Areas must form rectangles. The big advantage is that the CSS now looks like the layout. To rearrange the page for a narrow screen, you can rewrite the area strings without touching the HTML. The visual order can differ from the source order, so keep the HTML in a logical reading order, because keyboard and screen reader users follow the source.

## Responsive grids with auto-fit and minmax

A very useful pattern makes a grid of cards that adapts without media queries.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}
```

Read it from the inside out. `minmax(200px, 1fr)` means each track is at least 200px wide and at most one fraction of the free space. `repeat(auto-fit, ...)` tells the browser to create as many such tracks as fit in the row. In a 700px container with a 1rem gap, three tracks fit, so you get three equal columns. Narrow the container to 500px and two fit; narrow it below 416px and you get one column.

The difference between `auto-fit` and `auto-fill`: both create as many tracks as fit, but with few items `auto-fit` collapses the empty tracks so the existing items stretch to fill the row, while `auto-fill` keeps the empty tracks and leaves blank space.

## Choosing flexbox or grid

Flexbox and grid are not rivals. They answer different questions, and you will often nest one inside the other.

```mermaid
flowchart TD
    A["What are you laying out?"] --> B{"One row or one column?"}
    B -->|"Yes"| C["Flexbox"]
    B -->|"No, rows and columns together"| D["Grid"]
    C --> E{"Content decides the sizes?"}
    E -->|"Yes"| F["Flexbox fits well"]
    E -->|"No, you want a strict structure"| D
```

A practical guide: if the layout comes from the content, flowing and wrapping naturally, such as a navigation bar, a row of buttons or a tag list, flexbox is the right tool. If the layout comes from a plan you draw first, such as a page frame, a gallery or a dashboard, use grid. When you find yourself fighting flexbox to align items across rows, switch to grid. When grid feels heavy for a simple row, switch to flexbox. A card in a grid can itself be a flex column that pushes its button to the bottom.

## Positioning basics

The `position` property takes elements out of normal behavior for special cases. It is not for general layout.

| Value | Behavior |
| --- | --- |
| `static` | The default; offsets such as `top` are ignored |
| `relative` | Stays in flow; offsets move it visually and its original space is kept |
| `absolute` | Removed from flow; placed relative to the nearest positioned ancestor |
| `fixed` | Removed from flow; placed relative to the viewport |
| `sticky` | Acts normal until it reaches a set offset, then sticks |

The rule that confuses learners is `absolute`. It looks for the nearest ancestor with any position other than `static`. If none exists it uses the page. So the standard pattern is to give the parent `position: relative` and the child `position: absolute; top: 0; right: 0`, which pins a badge to the parent's corner. A sticky header needs an offset: `position: sticky; top: 0`. Use `z-index` to control which positioned element appears on top.

## Common layout recipes

Most real pages use a handful of recipes.

```css
/* Center anything, both directions */
.center { display: grid; place-items: center; }

/* Header left, links right */
.bar { display: flex; justify-content: space-between; align-items: center; }

/* Sticky footer: footer sits at the bottom of short pages */
body { min-height: 100vh; display: grid; grid-template-rows: auto 1fr auto; }

/* Sidebar that keeps its width, main that takes the rest */
.with-sidebar { display: grid; grid-template-columns: 16rem 1fr; gap: 1.5rem; }
```

In the sticky footer rule, the middle row is `1fr`, so it absorbs all spare height and pushes the footer down, which requires the three direct children to be header, main and footer. To center a single item, `place-items: center` on a grid is the shortest option, and `margin: 0 auto` with a set `max-width` centers a block horizontally. Combine recipes: a grid for the page frame, flexbox for the toolbar inside the header, and `auto-fit` cards inside main.

## Common mistakes

- **Putting `display: flex` on the wrong element.** It must be on the parent of the items you want to arrange.
- **Mixing up justify and align.** Justify is the main axis, align is the cross axis, and the axes swap in a column.
- **Expecting equal widths from `flex: 1` items with wide content.** Content with a long unbreakable word can force a minimum size; add `min-width: 0` or allow wrapping.
- **Using `position: absolute` for page layout.** It removes the element from flow, so neighbors ignore it. Use grid or flexbox.
- **Rearranging visual order with grid areas without matching the source.** Keyboard focus follows the HTML, so keep it logical.

## Quick check

1. Which element gets `display: flex`: the container or the items?

**Answer:** The container. It then arranges its direct children.

2. In a 500px flex row, two items have `flex-basis: 100px`, and grow values 1 and 3. What are their widths?

**Answer:** Free space is 300px, split into four shares of 75px. The items are 175px and 325px.

3. What does `repeat(auto-fit, minmax(200px, 1fr))` do?

**Answer:** It creates as many columns of at least 200px as fit, and lets them share the remaining space equally, so the grid adapts to the container width.

4. Which `position` value pins a child to a corner of its parent, and what does the parent need?

**Answer:** `absolute`; the parent needs a position other than `static`, typically `relative`.

## Key takeaways

- Normal flow stacks blocks and wraps inline content; `display` changes that behavior.
- `display: flex` and `display: grid` are set on the container and affect its direct children.
- Flexbox is one-dimensional: `justify-content` works on the main axis and `align-items` on the cross axis.
- `flex-grow`, `flex-shrink` and `flex-basis` decide how items share or lose space.
- Grid is two-dimensional: define tracks with `fr`, name regions with areas, and adapt with `auto-fit` and `minmax`.
- Use flexbox when content shapes the layout, grid when you plan the structure, and combine them freely.
- Reserve positioning for overlays, badges and sticky elements, not page layout.
