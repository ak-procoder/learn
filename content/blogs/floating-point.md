---
title: "Why 0.1 + 0.2 Is Not 0.3: Floating-Point Numbers Explained"
summary: Computers store decimals in binary, and some simple-looking numbers cannot be stored exactly. Learn why that happens and how to compare, round and count money safely.
date: 2025-11-09
tags: [python, floating-point, numbers, debugging]
---

*Your computer is not bad at math. It is just storing your decimals in a different number system.*

## The surprise

Open a Python prompt and run this:

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
```

You get `0.30000000000000004` and then `False`. That looks like a bug, but it is not specific to Python. Almost every language, from JavaScript to C, gives the same answer. Once you see why, you will know how to write code that handles decimals correctly.

## Fractions you cannot write down

Start with something familiar. In everyday decimal, you cannot write one third exactly. It is `0.3333...` forever. You have to stop somewhere and accept a tiny error.

That happens because decimal is built on powers of ten, and 3 does not divide evenly into any power of ten. Computers use **binary**, which is built on powers of two. A binary fraction has places worth 1/2, 1/4, 1/8, 1/16 and so on.

So which fractions can binary write exactly? Only those whose denominator is a power of two:

- 0.5 is exactly 1/2, so it is `0.1` in binary.
- 0.25 is exactly 1/4, so it is `0.01` in binary.
- 0.75 is 1/2 + 1/4, so it is `0.11` in binary.

But 0.1 is 1/10, and 10 has a factor of 5 that no power of two can cancel. In binary, 0.1 becomes a repeating pattern, `0.000110011001100...`, that never ends. Just like one third in decimal, the computer has to cut it off.

## How a float is stored

Python's `float` is a 64-bit "double". The bits are split into three parts: a sign, an exponent and a fraction (the significant digits). It is the same idea as scientific notation, such as 1.5 x 10^3, but in base two. Because there are only 53 binary digits of precision, every number that does not fit is rounded to the nearest one that does.

You can ask Python to show the number it actually stored:

```python
from decimal import Decimal

print(Decimal(0.1))
print(Decimal(0.5))
```

The first line prints a long value that starts `0.1000000000000000055511151231257827...`. That is the closest double to 0.1, and it is slightly too big. The second prints exactly `0.5`, because 0.5 is a power of two and needs no rounding.

When you write `0.1 + 0.2`, you are adding two slightly wrong numbers. Their errors happen to add up to something that rounds to a different double than the one nearest to 0.3. Python's `print` shows the shortest text that identifies the double, which is why the tiny error becomes visible.

## Errors pile up

One rounding error is minuscule, around one part in a quadrillion. But they accumulate when you repeat an operation:

```python
total = 0.0
for _ in range(10):
    total += 0.1

print(total)
print(total == 1.0)
```

Adding 0.1 ten times does not give exactly `1.0`. It gives `0.9999999999999999`. A loop that does this a million times drifts further still.

There are two more facts worth remembering:

- **Precision is limited.** Around very large values the gaps between neighbouring floats become larger than 1, so adding a small number can do nothing at all.
- **Order matters.** `(a + b) + c` can differ slightly from `a + (b + c)`, so the same math written two ways may not match exactly.

```python
big = 1e16
print(big + 1 == big)
```

This prints `True`. At that size, the nearest floats are 2 apart, so adding 1 rounds straight back to where you started.

## Compare with a tolerance

The first rule: **never test floats for exact equality** when they come from calculations. Ask whether they are close enough instead. Python has a function for exactly this:

```python
import math

a = 0.1 + 0.2
b = 0.3

print(a == b)
print(math.isclose(a, b))
print(math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-12))
```

`math.isclose` uses a **relative tolerance**: the numbers may differ by a small fraction of their size. That works well for big numbers and small numbers alike. The one catch is comparing against zero, where any relative tolerance is too strict. There, pass an `abs_tol` too, as in the last line.

How close is close enough? That depends on your problem. A physics simulation might need one part in a billion. A game that checks whether a character has reached a spot might accept an error of a pixel.

## Rounding for display

If you only want tidy output, round when you print and leave the stored value alone:

```python
x = 0.1 + 0.2
print(f"{x:.2f}")
print(round(x, 2))
```

Both print `0.3`. Formatting is for people to read. Use tolerance checks for logic, not rounding followed by `==`.

## Exact decimal math with Decimal

Sometimes you need decimal arithmetic to behave the way it does on paper. Python's `decimal` module stores numbers in base ten, so 0.1 really is 0.1:

```python
from decimal import Decimal

print(Decimal("0.1") + Decimal("0.2"))
print(Decimal("0.1") + Decimal("0.2") == Decimal("0.3"))
```

This prints `0.3` and `True`. Notice that we pass **strings**. If you wrote `Decimal(0.1)`, Python would first create the imprecise float and then copy its error into the `Decimal`.

Another option is `fractions.Fraction`, which stores a numerator and a denominator:

```python
from fractions import Fraction

print(Fraction(1, 10) + Fraction(2, 10) == Fraction(3, 10))
```

## When it matters: money

Floats are fine for most things: measurements, graphics, averages, machine learning. They are risky for **money**, where people expect every cent to add up and tiny errors can be counted and audited.

There are two safe approaches:

1. **Use integers.** Store the amount in the smallest unit, such as cents. A price of $19.99 becomes `1999`. Integer math is exact, and you convert to dollars only for display.
2. **Use `Decimal`.** It is slower than floats, but exact for decimal amounts, and you can control the rounding rule.

```python
from decimal import ROUND_HALF_UP, Decimal

price_cents = 1999
quantity = 3
total_cents = price_cents * quantity
print(f"{total_cents // 100}.{total_cents % 100:02d}")

tax = Decimal("59.97") * Decimal("0.0825")
print(tax.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
```

The first line prints `59.97`. The tax is `4.9475...`, which rounds to `4.95` under the half-up rule. Rounding rules are a business decision, so write down which one you use.

## A quick decision guide

| Situation | Best tool |
| --- | --- |
| Measurements, physics, graphics, statistics | `float`, compared with `math.isclose` |
| Showing a number to a person | Format with `f"{x:.2f}"` |
| Money, invoices, anything audited | Integers in cents, or `Decimal` |
| Exact ratios such as 1/3 | `Fraction` |
| Counting things | `int`, never `float` |

## Takeaway

Floating-point numbers are not wrong; they are approximations, and some decimals like 0.1 are impossible to store exactly in binary. Compare calculated floats with `math.isclose`, round only for display, and reach for integers or `Decimal` whenever exact decimal results matter, especially with money. Understanding this one idea removes a whole class of mysterious bugs.
