---
title: CSS Selectors and the Cascade
summary: Write CSS selectors, predict which rule wins using specificity and the cascade, and size elements with the box model, custom properties, and units.
duration: 17
order: 2
---

# CSS Selectors and the Cascade

CSS controls how HTML looks. To use it with confidence you need to know how to target elements and how the browser decides between conflicting rules.

## Anatomy of a rule

A CSS rule has a **selector** that picks elements and a **declaration block** of property-value pairs.

```css
p {
  color: #333;
  line-height: 1.5;
}
```

Here `p` is the selector, `color` and `line-height` are properties, and each ends with a semicolon. CSS can live in a `<style>` element or, more commonly, in a separate file linked with `<link rel="stylesheet" href="styles.css">`.

## Common selectors

| Selector | Example | Matches |
| --- | --- | --- |
| Type | `h2` | Every `<h2>` |
| Class | `.card` | Elements with `class="card"` |
| ID | `#logo` | The element with `id="logo"` |
| Descendant | `nav a` | Links anywhere inside a `<nav>` |
| Child | `ul > li` | `<li>` directly inside a `<ul>` |
| Attribute | `[type="email"]` | Elements with that attribute value |
| Pseudo-class | `a:hover` | A link while the pointer is over it |

Classes are the workhorse of CSS. They are reusable, and an element can have several.

## Specificity

When two rules target the same element and property, the more specific selector wins. **Specificity** is scored by counting the parts of a selector.

| Selector type | Weight |
| --- | --- |
| Inline `style` attribute | Highest |
| ID selectors | High |
| Classes, attributes, pseudo-classes | Medium |
| Type selectors and pseudo-elements | Low |

So `#logo` beats `.card`, and `.card` beats `p`. If specificity is tied, the rule that appears later wins. Prefer low-specificity class selectors so your rules stay easy to override.

## The cascade

The **cascade** is the full process the browser uses to pick a winner. In order, it considers:

1. Origin and importance, where browser defaults lose to your styles, and `!important` flips the order.
2. Specificity of the selector.
3. Source order, where the last rule wins.

Reach for `!important` only as a last resort. It makes later changes harder because only another `!important` can override it.

## Inheritance

Some properties, such as `color`, `font-family`, and `line-height`, are **inherited**: children use the parent's value unless told otherwise. Layout properties such as `margin`, `border`, and `padding` are not inherited.

```css {1-4}
body {
  font-family: system-ui, sans-serif;
  color: #222;
}

.note {
  border: 1px solid #999;
}
```

Every element inside `body` picks up the font and color for free. The border applies only to `.note` and not to its children.

## The box model

Every element is a rectangular box made of four layers, from inside out: content, padding, border, and margin.

```mermaid
flowchart TD
    A[Margin] --> B[Border]
    B --> C[Padding]
    C --> D[Content]
```

Padding is space inside the border, and margin is space outside it. By default, `width` sets only the content width, so padding and border make the box larger. Most developers switch to a more intuitive model:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

With `border-box`, `width` includes padding and border.

## Custom properties

**Custom properties**, often called CSS variables, store reusable values. Names begin with two dashes and are read with `var()`.

```css {2-3,7}
:root {
  --brand: #0b5fff;
  --space: 1rem;
}

.button {
  background: var(--brand);
  padding: var(--space);
}
```

Declaring them on `:root` makes them available everywhere. Change `--brand` once and every use updates. Custom properties also inherit, so you can override them for one section of a page.

## Units

CSS offers absolute and relative units. Relative units help pages adapt to different screens and user settings.

| Unit | Relative to | Good for |
| --- | --- | --- |
| `px` | Fixed pixel | Borders, small details |
| `rem` | Root font size | Font sizes, spacing |
| `em` | Current element's font size | Spacing that scales with text |
| `%` | Parent's size | Widths inside containers |
| `vw` / `vh` | Viewport width / height | Full-screen sections |

Using `rem` for text respects a user's browser font-size preference.

## Quick check

Two rules target the same paragraph: `p { color: blue; }` and `.intro { color: green; }`. The paragraph has `class="intro"`. What color is the text?

1. Blue, because `p` appears first
2. Green, because a class is more specific than a type selector
3. Black, because the rules cancel out

**Answer:** Option 2, because a class selector has higher specificity than a type selector, regardless of the order in which they are written.
