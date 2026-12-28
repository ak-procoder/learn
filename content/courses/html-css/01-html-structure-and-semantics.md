---
title: "HTML Structure and Semantics"
summary: "Write well-structured HTML that describes what your content means, and understand how a browser turns your markup into a page."
duration: 15
order: 1
---

# HTML Structure and Semantics

Every web page you have ever used starts as HTML. Styling, scripts and animations all sit on top of it. If the HTML is well structured, the page works for search engines, screen readers, phones and future developers. If it is a pile of anonymous boxes, everything built on top of it becomes harder and more fragile.

## What you will learn

- Explain what HTML is and how a browser turns it into the DOM
- Write a complete, valid document skeleton
- Choose semantic elements instead of generic containers, and say why it matters
- Build accessible links, images, lists, tables and forms
- Use simple validation habits to catch mistakes early

## What HTML is

**HTML** (HyperText Markup Language) is a language for describing the structure and meaning of content. It is a **markup** language, not a programming language. It does not calculate or make decisions. Instead, it labels pieces of text: "this is a heading", "this is a list", "this is a link to another page".

Think of a printed textbook. The author does not only write words. They mark chapter titles, captions, footnotes and tables of contents so readers can navigate. HTML does the same for a web page. The labels are called **elements**, and they are what let software, not just humans, understand a page.

HTML does not decide how things look. A heading is a heading whether it is big and blue or small and grey. Appearance is the job of CSS, which you will meet in the next lesson. Keeping meaning in HTML and appearance in CSS is the most important separation in web development.

## What the browser does with your HTML

A browser never shows your HTML text directly. It reads it and builds a live model of the page in memory. This happens in stages: the browser downloads the bytes, decodes them into characters, splits the characters into **tokens** (start tags, end tags, text), and assembles the tokens into a tree called the **DOM**, the Document Object Model.

```mermaid
flowchart LR
    A["HTML bytes<br/>from the network"] --> B["Characters"]
    B --> C["Tokens<br/>(tags and text)"]
    C --> D["DOM tree"]
    E["CSS rules"] --> F["Style information"]
    D --> G["Render tree"]
    F --> G
    G --> H["Layout and paint"]
```

Read the diagram left to right. The top row turns text into a tree. CSS is processed separately and then merged with the DOM into a render tree, which the browser uses to work out sizes and positions (layout) and to draw pixels (paint). Notice that the DOM is not your source file. It is what the browser makes of it. If your HTML has a mistake, the browser quietly repairs it using fixed rules, which is why broken markup can still appear to "work".

## The DOM is a tree

Elements nest inside other elements, so the result is a **tree**. The element that contains others is the **parent**, the contained ones are its **children**, and children of the same parent are **siblings**. CSS selectors and JavaScript both navigate this tree, so thinking in trees pays off quickly.

```html
<body>
  <h1>Trails</h1>
  <p>Pick a <em>route</em>.</p>
</body>
```

```mermaid
flowchart TD
    body["body"] --> h1["h1"]
    body --> p["p"]
    h1 --> t1["text: Trails"]
    p --> t2["text: Pick a "]
    p --> em["em"]
    p --> t3["text: ."]
    em --> t4["text: route"]
```

In the diagram, `body` is the parent of `h1` and `p`. The paragraph has three children: some text, an `em` element, and a final period. Even plain text becomes a node. Every nested pair of tags in your source becomes a branch here, which is why correct nesting matters: the tree can only represent nesting, never overlap.

## Anatomy of a document

Every HTML page follows the same skeleton. The `<!DOCTYPE html>` line tells the browser to use modern standards behavior rather than old compatibility quirks. The `html` element is the **root** of the tree. Inside it, `head` holds information about the page, and `body` holds what people see.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Trail Guide</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <h1>Trail Guide</h1>
  </body>
</html>
```

The `lang` attribute lets screen readers choose the right pronunciation and lets browsers offer translation. The `charset` declaration makes accented letters and symbols display correctly. The `title` appears in the browser tab, in bookmarks and in search results, so every page needs a meaningful one. The viewport line matters for phones, and the fourth lesson explains it.

## Elements and attributes

An element usually has an opening tag, content and a closing tag: `<p>Hello</p>`. Some elements are **void**, meaning they cannot have content and have no closing tag, such as `<br>`, `<img>`, `<input>` and `<meta>`.

**Attributes** add extra information to an element. They live inside the opening tag as name and value pairs: `<a href="/about" class="nav-link">About</a>`. Here `href` says where the link goes and `class` gives CSS a hook to select it. Quote attribute values; it is always safe and required when a value contains spaces.

Some attributes are **boolean**: their presence alone turns them on. Writing `<input type="checkbox" checked>` means "checked", and the attribute `disabled` works the same way. Writing `disabled="false"` does not turn it off, because the attribute is still present. To turn it off, remove the attribute.

Two attributes appear everywhere. `id` gives an element a unique name within the page, useful for links to a section and for connecting labels to inputs. `class` can be shared by many elements and is the main way CSS targets groups.

## Semantic elements versus div soup

A **semantic** element tells you what its content is, not just how it looks. The elements `div` and `span` are generic containers with no meaning. A page built entirely from them is sometimes called **div soup**: it may look fine, but to software it is an undifferentiated blob.

```html
<!-- Div soup -->
<div class="top">
  <div class="menu">...</div>
</div>

<!-- Semantic -->
<header>
  <nav>...</nav>
</header>
```

Why does this matter? First, **accessibility**: screen readers expose landmarks like navigation and main content so users can jump straight to them. Second, **search engines** use structure to understand which text is a heading and which is a footer. Third, **maintainability**: a developer reading `<nav>` knows the purpose instantly, while `<div class="menu">` relies on naming convention. Semantic elements also come with free behavior: a `button` can be focused and activated with the keyboard, but a `div` cannot unless you rebuild all of that by hand.

## Headings and landmarks

Headings `h1` to `h6` form an outline of the page. Use one `h1` for the main topic, then `h2` for major sections, `h3` for subsections inside them, and so on. Do not skip levels or choose a level because of its font size. Size is a CSS decision. Screen reader users often navigate by jumping between headings, so the outline is their table of contents.

**Landmarks** are semantic elements that mark the large regions of a page.

| Element | Purpose |
| --- | --- |
| `header` | Introductory content for the page or a section |
| `nav` | A block of navigation links |
| `main` | The unique main content; use one per page |
| `section` | A themed group of content, usually with a heading |
| `article` | Self-contained content that makes sense alone, like a post |
| `aside` | Related but secondary content, such as a sidebar |
| `footer` | Closing information for the page or a section |

Choosing between `section` and `article` is a common puzzle. Ask: could this piece be republished somewhere else and still make sense? If yes, it is an `article`. If it is simply one part of a larger page, use `section`.

## Links and images

A link is an `a` element with an `href`. Link text should make sense out of context, because screen reader users often list all links on a page. "Read the trail safety guide" is useful; "click here" is not. Use `a` for navigation to a place, and `button` for an action on the current page.

```html
<a href="safety.html">Read the trail safety guide</a>
<a href="https://example.com" target="_blank" rel="noopener">Partner site</a>
```

Images use `img`, which needs `src` (the file) and `alt` (alternative text). The `alt` text is read aloud when the image cannot be seen, and displayed if the file fails to load. Describe the purpose of the image, not every pixel. If an image is purely decorative, use an empty `alt=""` so assistive technology skips it. Omitting the attribute entirely is different and worse: the reader may announce the file name instead.

```html
<img src="lake.jpg" alt="Hikers resting beside a mountain lake" width="600" height="400">
```

Giving `width` and `height` lets the browser reserve space before the image loads, which prevents the page jumping around.

## Lists

Use lists whenever items belong together. A browser, a screen reader and a search engine all understand a list as a group, announcing something like "list, three items". There are three kinds.

- `ul` is an unordered list, where order does not matter.
- `ol` is an ordered list, where sequence matters, such as steps.
- `dl` is a description list of terms and their definitions.

Only `li` elements may be direct children of `ul` and `ol`. A common technique is to build navigation menus as lists of links, because a menu really is a list of destinations.

```html
<nav aria-label="Main">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/trails">Trails</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
```

The bullets you see by default are only styling. CSS can remove them or replace them completely without changing the fact that this is a list. That is the separation of meaning and appearance in action. The `aria-label` gives the navigation landmark a name, which helps when a page has more than one.

## Tables are for data

A **table** shows data that has relationships along two dimensions, like a timetable. Tables are not a layout tool. Early websites used them to position things on the page, and that practice damaged accessibility and flexibility. Today, CSS handles layout and tables stay with data.

```html
<table>
  <caption>Trail lengths</caption>
  <thead>
    <tr><th scope="col">Trail</th><th scope="col">Length (km)</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Lake Loop</th><td>4</td></tr>
    <tr><th scope="row">Ridge Walk</th><td>9</td></tr>
  </tbody>
</table>
```

The `caption` names the table. The `th` elements are header cells, and `scope` says whether a header applies to a column or a row. A screen reader uses these to announce "Ridge Walk, Length, 9" as the user moves through cells, so numbers never float without context. A `tr` is a row, and `td` is a data cell.

## Forms and labels

Forms collect input. A `form` wraps controls, and each control should have a **label**. A label is not decoration. It gives the control an accessible name, and clicking the label focuses its input, which makes small targets easier to hit.

```html
<form action="/subscribe" method="post">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>

  <label for="level">Experience</label>
  <select id="level" name="level">
    <option value="new">Beginner</option>
    <option value="pro">Experienced</option>
  </select>

  <button type="submit">Subscribe</button>
</form>
```

The label's `for` value must match the input's `id`. The `name` is what gets sent to the server. The `type="email"` makes mobile devices show a suitable keyboard and lets the browser check the format, while `required` stops an empty submission. Do not use `placeholder` as a replacement for a label: it disappears as soon as you type and is often low contrast. Browser checks are a convenience; a real server must always validate again.

## Validation habits

Because browsers repair broken HTML silently, mistakes can hide. Build a few habits to find them.

Run your page through an HTML validator such as the W3C Nu Html Checker. It reports unclosed tags, bad nesting, duplicate `id` values and missing required attributes. Check the browser developer tools too: the Elements panel shows the DOM the browser built, which can differ from your source and reveals repairs. Indent child elements consistently, so structure is visible at a glance. Close what you open, and do it in reverse order.

A quick mental checklist before you save: one `h1`, headings in order, landmarks in place, every image has `alt`, every input has a label, and every `id` is unique. Small habits like these are cheaper than fixing a tangled page later, and they are exactly what accessibility audits look for.

## Common mistakes

- **Choosing headings by size.** Use heading levels for structure, and adjust size with CSS.
- **Using `div` for everything.** Reach for `header`, `nav`, `main`, `button` and friends first, and use `div` only when no element fits.
- **Missing or useless `alt` text.** Describe the image's purpose, and use `alt=""` for decoration.
- **Inputs without labels.** A placeholder is not a label. Connect `label for` to the input `id`.
- **Using tables for layout.** Reserve tables for real data and use CSS for positioning.

## Quick check

1. What is the difference between the HTML source file and the DOM?

**Answer:** The source is the text you wrote. The DOM is the tree of objects the browser builds from it, including any repairs it made to bad markup.

2. Why is `<button>` usually better than `<div class="button">`?

**Answer:** A button is focusable and works with the keyboard and assistive technology automatically. A div has no meaning or behavior until you add it yourself.

3. When should an `img` have `alt=""`?

**Answer:** When the image is purely decorative and adds no information, so screen readers skip it.

4. How do you connect a label to its input?

**Answer:** Give the input an `id` and set the label's `for` attribute to the same value, or nest the input inside the label.

## Key takeaways

- HTML describes structure and meaning; CSS handles appearance.
- The browser parses HTML into a DOM tree, repairing mistakes silently.
- Every page needs a doctype, a `lang` attribute, a `charset`, a `title` and a `body`.
- Prefer semantic elements over `div` and `span` for accessibility, search and maintainability.
- Use headings as an ordered outline and landmarks to mark page regions.
- Give images useful `alt` text, controls a visible label, and data tables headers.
- Validate often and inspect the DOM in developer tools.
