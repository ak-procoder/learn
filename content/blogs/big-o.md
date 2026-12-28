---
title: "Big-O in 10 Minutes"
summary: Big-O describes how the work a program does grows as its input grows. Learn the common classes and measure them yourself with timeit.
date: 2026-01-18
tags: [algorithms, big-o, python, performance]
---

*How to tell, before you run anything, whether your code will still be fast when the data gets big.*

## Why we need Big-O

Imagine two programs that both find a name in a list. On ten names, both finish instantly. On ten million names, one finishes in a blink and the other makes you wait. How can you predict that difference without running every program on every possible input?

**Big-O notation** answers that. It describes how the amount of work grows as the input size, usually called `n`, grows. It ignores the speed of your particular computer and focuses on the shape of the growth. We care about the shape because machines get faster, but a bad shape will eventually beat any machine.

Two simplifications make it practical:

- **Drop constants.** Doing 3 steps per item and doing 1 step per item are both "proportional to n".
- **Keep only the biggest term.** If a program does `n*n + 5*n + 20` steps, then for large `n` the `n*n` part dominates, so we call it O(n²).

Big-O describes the worst case unless we say otherwise.

## The common classes

From slowest-growing to fastest-growing:

| Big-O | Name | Example | Doubling n does... |
| --- | --- | --- | --- |
| O(1) | Constant | Read `items[5]`, look up a dict key | Nothing |
| O(log n) | Logarithmic | Binary search in a sorted list | Adds one step |
| O(n) | Linear | Scan a list for a value | Doubles the work |
| O(n log n) | Linearithmic | Good sorting algorithms | A little more than doubles it |
| O(n²) | Quadratic | Compare every pair of items | Quadruples the work |

There are worse ones, such as O(2ⁿ) for trying every subset, which become unusable even for small `n`.

## Spotting them in code

You can usually read the class straight from the structure:

```python
def first_item(items):          # O(1): one step, however long the list is
    return items[0]


def total(items):               # O(n): one pass
    result = 0
    for x in items:
        result += x
    return result


def has_duplicate(items):       # O(n^2): a loop inside a loop
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False


print(first_item([4, 8, 15]))
print(total([4, 8, 15]))
print(has_duplicate([4, 8, 15, 8]))
```

A single loop over the input is usually O(n). A loop nested in another loop over the same input is usually O(n²). Cutting the problem in half each step, as in binary search, gives O(log n).

## Measure it: lists versus sets

Theory is better when you can see it. A Python `list` checks membership with `in` by scanning from the start, which is O(n). A `set` stores items in a hash table, so the same check is O(1) on average. Let's time both with `timeit`:

```python
import timeit

for n in (1_000, 10_000, 100_000):
    as_list = list(range(n))
    as_set = set(as_list)
    target = n - 1  # worst case for the list: the last item

    list_time = timeit.timeit(lambda: target in as_list, number=200)
    set_time = timeit.timeit(lambda: target in as_set, number=200)

    print(f"n={n:>7}  list={list_time:.5f}s  set={set_time:.5f}s")
```

Run it and look at the pattern rather than the exact numbers, which depend on your machine. As `n` grows tenfold, the list time grows roughly tenfold too, while the set time barely changes. At 100,000 items the set is typically thousands of times faster. That is what O(n) against O(1) looks like in practice.

The lesson is practical: if you check "is this in the collection?" many times, convert the list to a set first.

## O(log n): binary search

If a list is **sorted**, you do not have to look at everything. Look at the middle item. If your target is smaller, throw away the upper half; if larger, throw away the lower half. Repeat. Each step halves the remaining items, so a million items need only about 20 steps.

```python
def binary_search(sorted_items, target):
    low, high = 0, len(sorted_items) - 1
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if sorted_items[mid] == target:
            return mid, steps
        if sorted_items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1, steps


for n in (1_000, 1_000_000):
    data = list(range(n))
    index, steps = binary_search(data, n - 1)
    print(f"n={n:>9}  found at {index}  in {steps} steps")
```

A thousand items take about 10 steps and a million take about 20. Multiplying the input by a thousand added only ten more steps. That slow growth is what makes O(log n) so powerful.

Python's standard library already provides this in the `bisect` module, so in real code use it rather than writing your own:

```python
from bisect import bisect_left

data = [2, 5, 9, 14, 20]
i = bisect_left(data, 14)
print(i, data[i] == 14)
```

## O(n log n) and why sorting matters

Sorting a list cannot, in general, be done faster than O(n log n) using comparisons. Python's built-in `sorted` achieves this. That makes sorting a useful trick: many O(n²) problems become O(n log n) once the data is sorted. For example, to find duplicates, sort first, then duplicates sit next to each other:

```python
def has_duplicate_fast(items):
    ordered = sorted(items)
    for a, b in zip(ordered, ordered[1:]):
        if a == b:
            return True
    return False


print(has_duplicate_fast([4, 8, 15, 8]))
print(has_duplicate_fast([4, 8, 15, 16]))
```

You can go even further with a set, which gives O(n) on average: `len(set(items)) != len(items)`.

## Seeing O(n²) hurt

Finally, let's watch the quadratic duplicate check from earlier slow down as the input grows. We use lists with no duplicates, which is the worst case because the loops never stop early:

```python
import timeit


def has_duplicate(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False


for n in (500, 1_000, 2_000):
    data = list(range(n))
    seconds = timeit.timeit(lambda: has_duplicate(data), number=3)
    print(f"n={n:>5}  time={seconds:.3f}s")
```

Each time `n` doubles, the time grows by about four. Push it to 100,000 items and it would take minutes, while the set-based version would still finish in a fraction of a second.

## Common mistakes

- **Confusing Big-O with exact speed.** An O(n) program with a huge constant can lose to an O(n²) program on tiny inputs. Big-O predicts what happens as data grows.
- **Hiding loops.** Calls like `x in some_list`, `list.insert(0, x)` and slicing are loops inside. A single line can add a whole factor of `n`.
- **Optimizing too early.** Measure first. If `n` will never exceed a few hundred, clear code beats clever code.
- **Forgetting memory.** Space also grows with input. Turning a list into a set trades extra memory for speed.

## Takeaway

Big-O is a way of asking "what happens when the input gets a thousand times bigger?" Learn to read the shapes: one loop is O(n), nested loops are O(n²), halving is O(log n), and hash lookups are O(1). Then back your intuition with `timeit`, because the numbers on your own machine are the best proof.
