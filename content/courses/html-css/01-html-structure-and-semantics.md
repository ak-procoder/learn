---
title: HTML Structure and Semantics
summary: Build a well-structured, accessible HTML page using semantic elements, headings, links, images, lists, and labeled forms.
duration: 15
order: 1
---

# HTML Structure and Semantics

HTML describes the meaning and structure of content. Choosing the right element for each piece of content makes pages easier to read, style, search, and navigate with assistive technology.

## The anatomy of a document

Every HTML page follows the same skeleton. The `<head>` holds information about the page, and the `<body>` holds what people see.

```html {1,2,4}
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My First Page</title>
  </head>
  <body>
    <p>Hello, world.</p>
  </body>
</html>
```

The doctype turns on standards mode, `lang` tells browsers and screen readers the page language, and `charset` makes sure text displays correctly.

## Elements, attributes, and nesting

An **element** is a pair of tags around content, such as `<p>text</p>`. An **attribute** adds extra information inside the opening tag, such as `lang="en"` or `href="/about"`.

Elements must be nested properly: close the inner element before closing the outer one. Some elements, like `<img>` and `<br>`, are **void elements** and have no closing tag.

Browsers are forgiving and will try to repair mistakes, but the repaired result may not be what you intended. Write clean markup from the start.

## Semantic elements

**Semantic** elements describe their purpose, unlike generic `<div>` and `<span>` containers. Use them to outline the page.

| Element | Purpose |
| --- | --- |
| `<header>` | Introductory content for a page or section |
| `<nav>` | A group of navigation links |
| `<main>` | The main content, used once per page |
| `<article>` | A self-contained piece, such as a blog post |
| `<section>` | A themed group of content, usually with a heading |
| `<footer>` | Closing content such as copyright or contact links |

## A semantic page layout

Here is how the pieces fit together on a simple blog page.

```html
<body>
  <header>
    <h1>Trail Notes</h1>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
    </nav>
  </header>
  <main>
    <article>
      <h2>Climbing Mount Tam</h2>
      <p>We started before sunrise.</p>
    </article>
  </main>
  <footer>Written by the Trail Notes team.</footer>
</body>
```

## Headings form an outline

Headings run from `<h1>` to `<h6>`. They create an outline of the page, and screen reader users often jump from heading to heading to scan it.

Use one `<h1>` for the page topic, then `<h2>` for major sections and `<h3>` for subsections. Do not skip levels, and do not pick a heading because of its size. Size is a job for CSS; the level is about structure.

## Links

The `<a>` element creates a hyperlink using the `href` attribute. Link text should make sense on its own, because people often scan a list of links.

```html
<a href="https://example.com/guide">Read the setup guide</a>
<a href="#contact">Jump to contact details</a>
<a href="mailto:hello@example.com">Email us</a>
```

Avoid vague text such as "click here". An absolute URL points to another site, a relative URL points within your own, and `#id` points to an element on the same page.

## Images and alt text

The `<img>` element needs a `src` and an `alt` attribute. The **alt text** is read aloud by screen readers and shown if the image fails to load.

```html
<img src="summit.jpg" alt="Hikers resting at the summit at sunrise" width="600" height="400">
<img src="divider.png" alt="">
```

Describe what the image communicates, not just what it is. If an image is purely decorative, use an empty `alt=""` so assistive technology skips it. Setting `width` and `height` lets the browser reserve space and avoid layout jumps.

## Lists

Use lists when content is a series of related items, instead of separate paragraphs or manual dashes.

| Element | Use it for |
| --- | --- |
| `<ul>` with `<li>` | Items where order does not matter |
| `<ol>` with `<li>` | Steps or rankings where order matters |
| `<dl>` with `<dt>` and `<dd>` | Terms and their descriptions |

A `<nav>` is often a `<ul>` of links, because a menu is really a list of destinations.

## Forms and labels

Forms collect input. Every control needs a `<label>` linked to it, so users know what to type and can click the label to focus the field.

```html {2-3}
<form action="/subscribe" method="post">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Subscribe</button>
</form>
```

The label's `for` value must match the input's `id`. The `type="email"` and `required` attributes give you built-in validation and the right mobile keyboard. Never use placeholder text as a replacement for a label, because it disappears when typing.

## Quick check

Which element is the best choice for the site's primary group of navigation links?

1. `<div class="links">`
2. `<nav>`
3. `<section>`

**Answer:** Option 2, because `<nav>` is the semantic element that tells browsers and assistive technology the links are site navigation.
