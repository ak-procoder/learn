---
title: Responsive Design and Accessibility
summary: Make a page adapt to any screen and work for everyone by using the viewport tag, media queries, fluid sizing, responsive images, contrast, focus styles, and reduced motion.
duration: 17
order: 4
---

# Responsive Design and Accessibility

People view your pages on phones, laptops, and large monitors, with mice, touch screens, and keyboards. Responsive design and accessibility make sure your page works well in all of those situations.

## The viewport meta tag

Mobile browsers pretend to be wide and then shrink the page unless you tell them otherwise. Add this tag to the `<head>` of every page.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

It tells the browser to match the layout width to the device width. Without it, your media queries will not behave as expected on phones.

## Mobile-first with media queries

A **media query** applies CSS only when a condition is true. In a **mobile-first** approach, you write the small-screen styles first, then add rules for larger screens with `min-width`.

```css {1-4,6-11}
.cards {
  display: grid;
  gap: 1rem;
}

@media (min-width: 40rem) {
  .cards {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

On narrow screens the cards stack in one column. At `40rem` and wider, they become two columns. Mobile-first keeps the base CSS simple and avoids undoing styles later.

## Choosing breakpoints

Base breakpoints on where your content starts to look awkward, not on specific devices. Resize the browser and add a query when a line gets too long or a layout feels cramped.

| Approach | Query | Meaning |
| --- | --- | --- |
| Mobile-first | `min-width: 40rem` | Applies at 40rem and wider |
| Desktop-first | `max-width: 40rem` | Applies at 40rem and narrower |

Using `rem` for breakpoints means they respect the user's font-size setting.

## Fluid typography with clamp()

The `clamp()` function takes a minimum, a preferred value, and a maximum. The result stays within those limits.

```css
h1 {
  font-size: clamp(1.75rem, 4vw + 1rem, 3rem);
}
```

The heading grows with the viewport width but never gets smaller than `1.75rem` or larger than `3rem`. This removes the need for many font-size media queries.

## Responsive images

Images should never overflow their container. A small rule handles most cases.

```css
img {
  max-width: 100%;
  height: auto;
}
```

To serve different files for different screens, use `srcset` and `sizes`, and keep the `alt` text.

```html
<img src="photo-800.jpg"
     srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
     sizes="(min-width: 40rem) 50vw, 100vw"
     alt="A cyclist crossing a stone bridge">
```

The browser picks the smallest file that looks sharp at the displayed size.

## Color contrast

Text must stand out from its background. The Web Content Accessibility Guidelines (WCAG) set a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.

Light gray on white is a common failure. Check your color pairs with a contrast checker tool, and do not rely on color alone to carry meaning. For example, mark an error with an icon or text as well as red.

## Focus styles

Keyboard users move through a page with the Tab key, and they need to see where they are. Browsers show a default focus outline. Do not remove it unless you replace it with something just as visible.

```css {1-4}
:focus-visible {
  outline: 3px solid #0b5fff;
  outline-offset: 2px;
}

button:focus-visible {
  box-shadow: 0 0 0 4px rgba(11, 95, 255, 0.3);
}
```

The `:focus-visible` selector shows the ring for keyboard navigation without cluttering mouse clicks.

## Respecting reduced motion

Some people get dizzy or distracted by animation. The `prefers-reduced-motion` media query lets you honor their operating-system setting.

```css
.banner {
  transition: transform 0.4s ease;
}

@media (prefers-reduced-motion: reduce) {
  .banner {
    transition: none;
  }
}
```

Keep essential information available without motion, and turn off large movements, parallax, and autoplaying effects when reduce is requested.

## Putting it together

```mermaid
flowchart LR
    A[Viewport tag] --> B[Mobile-first CSS]
    B --> C[Fluid type and images]
    C --> D[Contrast and focus]
    D --> E[Reduced motion]
```

Test by resizing the window, tabbing through the page with only the keyboard, and zooming the text to 200 percent. Each check reveals problems that are hard to spot otherwise.

## Quick check

Why do you write base styles for small screens and then use `min-width` media queries?

1. It makes desktop pages load faster
2. It keeps the default CSS simple and adds complexity only as the screen grows
3. It is required for `clamp()` to work

**Answer:** Option 2, because mobile-first starts from the simplest layout and layers on enhancements for larger screens.
