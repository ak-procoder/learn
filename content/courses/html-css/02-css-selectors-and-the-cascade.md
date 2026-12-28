---
title: "CSS Selectors and the Cascade"
summary: "Target elements precisely with selectors, predict which rule wins using specificity and the cascade, and debug styles that refuse to apply."
duration: 10
order: 2
---

# CSS Selectors and the Cascade

CSS looks simple: pick something, then say how it should look. The difficulty appears when many rules compete for the same element and the browser has to choose one. Learners often describe this as "CSS ignoring me". In reality CSS follows exact rules, and once you know them you can predict the result before you save the file.

## What you will learn

- Attach CSS to a page and write rules using the main selector types
- Calculate specificity step by step and use it to predict the winning rule
- Explain the cascade and inheritance, and how they differ
- Use custom properties to keep values consistent
- Describe the box model and choose sensible units
- Debug a style that is not applying using a repeatable process

## How CSS attaches to HTML

**CSS** (Cascading Style Sheets) is a set of rules. Each rule has a **selector** that picks elements and a **declaration block** of property and value pairs that say what to change.

```css
h1 {
  color: navy;
  font-size: 2rem;
}
```

There are three ways to attach CSS. An **external stylesheet** is linked from the head with `<link rel="stylesheet" href="styles.css">`. This is the normal choice, because one file can style many pages and the browser can cache it. A **style element** holds CSS inside the page, which suits small demos. An **inline style** uses a `style` attribute on one element, for example `<p style="color: red">`. Inline styles are hard to reuse and very hard to override, so avoid them except for values that are computed by a script.

The browser reads all of these, builds one set of rules, and decides for every element which declarations apply. Your job is to understand how it decides.

## Selectors that pick elements

The simplest selectors are by type, class or id. An **element selector** like `p` matches every paragraph. A **class selector** like `.card` matches any element with `class="card"`. An **id selector** like `#main-nav` matches the one element with that `id`.

**Attribute selectors** match elements by their attributes. They are written in square brackets.

```css
input[type="email"] { border-color: teal; }
a[href^="https"] { text-decoration: underline; }
img[alt=""] { opacity: 0.8; }
```

The first matches inputs whose `type` is exactly `email`. The second uses `^=`, meaning "starts with". Others include `$=` (ends with) and `*=` (contains).

A **pseudo-class** selects an element in a particular state or position. It starts with one colon: `a:hover`, `input:focus`, `li:first-child`, `li:nth-child(2n)`. A **pseudo-element** targets a part of an element and uses two colons: `p::first-line`, `.note::before`.

In practice most CSS uses classes. They are reusable, easy to read and have a moderate, predictable weight in the cascade, which you will see shortly.

## Combinators

A **combinator** describes a relationship between elements in the DOM tree, so you can select based on where something sits. This is why you learned about parents and children.

| Combinator | Example | Matches |
| --- | --- | --- |
| Descendant (space) | `nav a` | Any `a` anywhere inside `nav` |
| Child (`>`) | `ul > li` | An `li` that is a direct child of `ul` |
| Adjacent sibling (`+`) | `h2 + p` | A `p` immediately after an `h2` |
| General sibling (`~`) | `h2 ~ p` | Any later `p` sharing the same parent as the `h2` |

The difference between descendant and child trips people up. Given a list with a nested list inside an item, `ul li` matches every item at every depth, but `ul > li` matches only items whose parent is that `ul`.

You can also combine selectors without a space. `p.intro` means a paragraph that has the class `intro`. Adding a space, as in `.card .intro`, means an element with class `intro` inside an element with class `card`. One space changes the meaning completely, so read selectors slowly.

## Specificity step by step

When two rules set the same property on the same element, the browser compares their **specificity**, a score for how targeted a selector is. Think of it as four columns, compared from left to right, like a number where the left column is the most significant digit.

| Column | Counts |
| --- | --- |
| 1 | Inline style attribute |
| 2 | Number of id selectors |
| 3 | Number of class selectors, attribute selectors and pseudo-classes |
| 4 | Number of element selectors and pseudo-elements |

To calculate, count each kind inside the selector and write the four numbers. Then compare column by column. A single id beats any number of classes, because the second column is checked before the third. Columns do not carry over: ten classes never add up to one id.

The universal selector `*` and combinators add nothing.

## Specificity worked examples

Let us calculate a few, writing the score as inline, ids, classes, elements.

| Selector | Count | Score |
| --- | --- | --- |
| `p` | one element | 0,0,0,1 |
| `.card` | one class | 0,0,1,0 |
| `a[href]:hover` | attribute, pseudo-class, element | 0,0,2,1 |
| `nav ul li a` | four elements | 0,0,0,4 |
| `#menu .item` | one id, one class | 0,1,1,0 |
| `#menu a:hover` | one id, one pseudo-class, one element | 0,1,1,1 |

Now compare two competing rules for a link.

```css
nav ul li a { color: gray; }
.link { color: red; }
```

The first scores 0,0,0,4 and the second 0,0,1,0. The columns are compared from the left: ids are tied at zero, then classes give 1 versus 0. The class rule wins, so the link is red, even though the first selector is longer. Length is not specificity.

Two helpers are worth knowing. `:where()` always contributes zero specificity, which makes it useful for low-priority defaults. `:is()` and `:not()` take the specificity of the most specific selector inside their brackets.

## The cascade

Specificity is only one step of the **cascade**, the algorithm that resolves conflicts. In simplified form, for each property on each element the browser follows these steps, stopping at the first one that decides.

1. **Importance and origin.** Declarations marked `!important` beat normal ones. Author styles (yours) generally beat the browser's default styles.
2. **Specificity.** The higher score wins.
3. **Source order.** If everything is equal, the rule that appears later wins.

```mermaid
flowchart TD
    A["Two rules set the same property"] --> B{"Is one marked !important?"}
    B -->|"Yes"| C["Important rule wins"]
    B -->|"No"| D{"Different specificity?"}
    D -->|"Yes"| E["Higher specificity wins"]
    D -->|"No"| F["Later rule in source order wins"]
```

Notice that source order is the last tie-breaker, not the first. This explains the classic surprise: you add a rule at the bottom of your file and it does nothing, because an earlier rule has higher specificity. Treat `!important` as a last resort. It does not remove the problem; it makes the next override harder and usually leads to a race of `!important` rules.

## Inheritance

Some properties pass down from parent to child automatically. This is **inheritance**, and it is separate from the cascade. Text properties such as `color`, `font-family`, `font-size` and `line-height` inherit. Box properties such as `margin`, `padding`, `border` and `background` do not, which makes sense: if every child copied its parent's border, pages would be full of nested frames.

Because of inheritance, you can set `font-family` once on `body` and the whole page follows.

```css
body {
  font-family: system-ui, sans-serif;
  color: #222;
}
```

Inherited values only apply when no rule targets the element directly. Even the browser's default style for links sets a color, which beats the inherited one. That is why your `body` color does not change links.

You can control this with keywords. `inherit` forces a property to take the parent's value, `initial` resets it to the property's specification default, and `unset` acts like `inherit` for inherited properties and `initial` for the rest.

## Custom properties

A **custom property**, also called a CSS variable, is a value you name and reuse. Its name starts with two dashes, and you read it with `var()`.

```css
:root {
  --brand: #0a6c74;
  --space: 1rem;
}

.button {
  background: var(--brand);
  padding: var(--space);
  border: 2px solid var(--accent, black);
}
```

`:root` is a pseudo-class that matches the top-level element, so variables defined there are available everywhere. The second argument of `var()` is a **fallback**, used if the variable is not defined, as with `--accent` above.

Custom properties follow inheritance, which gives them real power. If you redefine `--brand` inside `.dark-section`, every descendant that uses `var(--brand)` picks up the new value automatically. Unlike variables in a preprocessor, they are live in the browser, so scripts can change them while the page runs. They are a strong way to keep colors and spacing consistent, and to change a theme in one place.

## The box model

Every element is drawn as a rectangular box made of four layers. From the inside out: **content**, **padding** (space inside the border), **border**, and **margin** (space outside, separating the element from its neighbors).

```mermaid
flowchart TD
    subgraph M["Margin"]
        subgraph B["Border"]
            subgraph P["Padding"]
                C["Content"]
            end
        end
    end
```

Each layer wraps the one inside it. Margin is transparent and never shows a background, while padding shows the element's own background.

By default, `width` sets only the content box. This is called `content-box` sizing. A box with `width: 200px; padding: 20px; border: 5px solid` ends up 250px wide: 200 plus 20 on each side plus 5 on each side. That surprises people when columns overflow. The fix most developers use is `border-box`, where `width` includes padding and border.

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

With this rule, the same box is 200px wide in total and the content shrinks to fit. Vertical margins between neighboring blocks can also **collapse**, so the gap becomes the larger of the two margins rather than their sum.

## Units

CSS has two families of length units. **Absolute** units like `px` are fixed. **Relative** units depend on something else, and they let designs adapt.

| Unit | Relative to | Typical use |
| --- | --- | --- |
| `px` | A CSS pixel | Thin borders, shadows |
| `em` | The element's font size (for `font-size` itself, the parent's) | Spacing tied to text |
| `rem` | The root element's font size | Font sizes, global spacing |
| `%` | The parent's matching property | Widths in flexible containers |
| `vw`, `vh` | One percent of the viewport width or height | Full-screen sections |

`rem` is usually the safest base for text. If a reader raises their browser's default font size for readability, rem-based sizes grow with it, whereas pixel sizes may ignore the preference. The `em` unit compounds when nested: an element at `1.2em` inside another at `1.2em` grows by 1.2 twice, which can produce unexpected sizes. Prefer `rem` unless you want that scaling on purpose. Unitless values are valid only for zero and for a few properties like `line-height`.

## Why is my style not applying

When a rule seems ignored, do not guess. Inspect the element with your browser's developer tools. The Styles panel lists every rule that matches, with losing declarations crossed out. Then follow a consistent process.

```mermaid
flowchart TD
    A["Style not applying"] --> B{"Rule shown in dev tools?"}
    B -->|"No"| C["Check file loaded, typos, selector matches"]
    B -->|"Yes, crossed out"| D{"Overridden by higher specificity?"}
    D -->|"Yes"| E["Raise specificity or simplify the other rule"]
    D -->|"Equal"| F["Check source order"]
    B -->|"Yes, not crossed out"| G{"Value valid?"}
    G -->|"No"| H["Fix property name or value"]
    G -->|"Yes"| I["Check inheritance and parent box"]
```

If the rule does not appear at all, the selector does not match or the stylesheet did not load. Look for a wrong path, a missing dot before a class name, or a typo in the class in your HTML. If it appears crossed out, another rule won, and the tool tells you which one. If it is present and active but nothing changes, the value may be invalid or the property may not apply to that kind of element. For example, `width` has no effect on an inline element like `span`.

## Common mistakes

- **Fighting specificity with `!important`.** Instead, write a selector of moderate specificity, and keep most selectors to a single class.
- **Over-nested selectors.** `main section ul li a` is brittle. Give the element a class and select that.
- **Using ids for styling.** Ids are hard to override. Use them for links and labels, and classes for styling.
- **Forgetting `box-sizing`.** Without `border-box`, padding and borders make boxes larger than the width you set.
- **Assuming order wins.** Later rules only win when specificity is equal. Check the score first.

## Quick check

1. What is the specificity of `#nav a.active:hover`?

**Answer:** One id, two class-level items (the class `.active` and the pseudo-class `:hover`), and one element: 0,1,2,1.

2. Which wins, `.a .b .c .d` or `#x`?

**Answer:** `#x` wins. Its id column is 1, while the four-class selector has 0 ids. Columns do not carry over.

3. Does `margin` inherit? Does `color`?

**Answer:** `margin` does not inherit; `color` does.

4. A box has `width: 300px`, `padding: 10px` and `border: 5px solid` with `content-box`. How wide is it?

**Answer:** 330px: 300 plus 20 padding plus 10 border. With `border-box` it would be exactly 300px.

## Key takeaways

- A CSS rule is a selector plus declarations, usually attached through an external stylesheet.
- Selectors combine types, classes, attributes, pseudo-classes and combinators to describe positions in the DOM tree.
- Specificity is compared as four columns from left to right, and columns never carry over.
- The cascade checks importance, then specificity, then source order.
- Inheritance passes text-related properties down the tree, but not box properties.
- Custom properties store reusable values and follow inheritance.
- The box model has content, padding, border and margin; `border-box` makes sizes predictable.
- Debug with developer tools: find whether the rule matches, whether it lost, and whether the value is valid.
