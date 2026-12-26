---
title: Layout with Flexbox and Grid
summary: Arrange page content using normal flow, Flexbox for one-dimensional layouts, and Grid for two-dimensional layouts, and choose the right tool for each job.
duration: 16
order: 3
---

# Layout with Flexbox and Grid

Modern CSS gives you two powerful layout systems. Knowing how normal flow works, and when to reach for Flexbox or Grid, covers most layouts you will build.

## Normal flow

Without any layout CSS, the browser uses **normal flow**. **Block** elements such as `<p>` and `<div>` stack vertically and fill the available width. **Inline** elements such as `<a>` and `<span>` sit side by side within a line of text.

Layout properties change this behavior. The `display` property is the main switch: `display: flex` and `display: grid` turn an element into a layout container whose direct children are arranged by new rules.

## Flexbox basics

**Flexbox** lays out items along one axis, either a row or a column. Apply `display: flex` to the container, and its direct children become flex items.

```css {2-4}
.toolbar {
  display: flex;
  flex-direction: row;
  gap: 1rem;
}
```

The main axis follows `flex-direction`. The cross axis runs perpendicular to it. The `gap` property adds space between items without needing margins on each one.

## Flexbox alignment

Two properties handle most alignment. `justify-content` distributes items along the main axis, and `align-items` positions them on the cross axis.

```css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav .spacer {
  flex: 1;
}
```

Common `justify-content` values are `flex-start`, `center`, `flex-end`, and `space-between`. The `flex: 1` shorthand tells an item to grow and take up any leftover space.

## Flexbox wrapping and sizing

By default, flex items stay on one line and shrink to fit. Add `flex-wrap: wrap` to let them flow onto new lines.

```css
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  flex: 0 0 auto;
}
```

The three values in `flex` are grow, shrink, and basis. Here the tag does not grow or shrink and uses its natural size.

## Grid basics

**CSS Grid** arranges items in rows and columns at the same time. You define the tracks on the container, and items fill the cells.

```css {2-3}
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
```

The `fr` unit is a fraction of the free space, so this creates three equal columns. Rows are added automatically as needed. The same `gap` property works here for both row and column spacing.

## Grid areas and responsive columns

Grid can name regions of a page, which makes the layout easy to read.

```css
.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "header header"
    "sidebar content"
    "footer footer";
}

.page > header { grid-area: header; }
.page > aside  { grid-area: sidebar; }
```

For a card grid that adapts without media queries, use `repeat(auto-fit, minmax(14rem, 1fr))` for the columns.

## Choosing between Flexbox and Grid

```mermaid
flowchart TD
    A[Need to lay out items] -->     B["Rows and columns together?"]
    B -->|Yes| C[Use Grid]
    B -->|No| D[Use Flexbox]
```

A good rule: Flexbox works from the content out, and Grid works from the layout in. They combine well. A grid can define the page regions, and each region can use Flexbox for its inner content.

## Comparing the two systems

| Question | Flexbox | Grid |
| --- | --- | --- |
| Dimensions | One at a time | Rows and columns together |
| Driven by | Content size | Defined tracks |
| Typical use | Navigation bars, button groups, centering | Page layouts, galleries, dashboards |
| Alignment | `justify-content`, `align-items` | Same properties, plus `justify-items` and `place-items` |
| Spacing | `gap` | `gap` |

Neither is better overall. Pick the one that matches the shape of the problem.

## Quick check

You need a navigation bar with a logo on the left and links on the right, all in a single row. Which tool is the best fit?

1. Flexbox with `justify-content: space-between`
2. Grid with named areas for rows and columns
3. Floating each element

**Answer:** Option 1, because this is a one-dimensional row where Flexbox distributes space along a single axis.
