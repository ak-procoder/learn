---
title: Complexity and Big O
summary: Describe how an algorithm's running time and memory grow with input size, and read Big O complexity directly from Python code.
duration: 15
order: 1
---

# Complexity and Big O

Two programs can give the same answer, yet one finishes instantly while the other takes minutes on large input. Big O notation gives us a shared language for comparing how algorithms scale.

## Why efficiency matters

A program that feels fast with ten items may crawl with ten million. Computers are quick, but growth adds up: doubling the input might double the work, or it might quadruple it.

Measuring seconds on your own laptop is unreliable because results depend on hardware and other running programs. Instead, we count how the number of basic steps grows as the input size, called **n**, grows.

## What Big O means

**Big O notation** describes the upper bound of how an algorithm's cost grows with n. It ignores constants and lower-order terms, because they matter little when n is large.

For example, an algorithm that takes `3n + 10` steps is simply O(n). One that takes `n² + 5n` steps is O(n²), since the n² term dominates as n grows. Unless stated otherwise, we usually describe the worst case.

## Common complexity classes

| Notation | Name | Example |
| --- | --- | --- |
| O(1) | Constant | Reading a list item by index |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Scanning a list for a value |
| O(n log n) | Linearithmic | Merge sort |
| O(n²) | Quadratic | Comparing every pair of items |

These are listed from the slowest-growing to the fastest-growing. Each step down the table is a serious jump at scale.

## Constant time: O(1)

An operation is **O(1)** if its cost does not depend on n.

```python
def first_item(items):
    return items[0]

def is_even(number):
    return number % 2 == 0
```

Whether the list has five or five million entries, `first_item` does the same single step.

## Linear time: O(n)

An algorithm is **O(n)** when it touches each item a fixed number of times.

```python {2-4}
def find_max(numbers):
    largest = numbers[0]
    for value in numbers:
        if value > largest:
            largest = value
    return largest
```

The loop runs once per element, so doubling the list doubles the work. Two separate loops in a row are still O(n), because we drop the constant factor of two.

## Quadratic time: O(n²)

Nested loops over the same input usually mean **O(n²)**.

```python {3-4}
def has_duplicate(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False
```

For each item we compare against nearly every other item. With 1,000 items that is roughly half a million comparisons, and with 10,000 items it is about fifty million.

## Logarithmic time: O(log n)

A **logarithm** counts how many times you can halve n before reaching 1. Algorithms that discard half the remaining work each step run in **O(log n)**.

```python
def count_halvings(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps

print(count_halvings(1_000_000))  # 19
```

A million items needs only about twenty halvings, which is why binary search is so powerful.

## Reading complexity from code

```mermaid
flowchart TD
    A[Look at the code] --> B[Single statement or index]
    A --> C[One loop over n]
    A --> D[Loop nested in a loop]
    A --> E[Input halves each step]
    B --> F["O(1)"]
    C --> G["O(n)"]
    D --> H["O(n^2)"]
    E --> I["O(log n)"]
```

Count how many times the innermost statement runs as a function of n. Loops multiply when nested and add when sequential, and you then keep only the biggest term.

## Time versus space

**Time complexity** counts steps. **Space complexity** counts extra memory used beyond the input.

Often you can trade one for the other. Remembering earlier results in a set makes `has_duplicate` O(n) in time, but costs O(n) extra space.

```python
def has_duplicate_fast(items):
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False
```

## Quick check

What is the time complexity of a function with one loop over n items followed by a separate second loop over the same n items?

1. O(1)
2. O(n)
3. O(n²)

**Answer:** Option 2, because sequential loops add to 2n steps, and Big O drops the constant factor to leave O(n).
