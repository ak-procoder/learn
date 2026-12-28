---
title: "Sorting and Searching"
summary: "Search with linear and binary search, trace bubble, insertion, merge, and quick sort by hand, compare their costs, and choose the right sort in practice."
duration: 15
order: 4
---

# Sorting and Searching

Finding an item and putting items in order are two of the oldest jobs in computing. Search results, leaderboards, spreadsheets, and databases all depend on them. They also make a perfect training ground for algorithm thinking: there are several correct methods for each job, and the interesting question is always how much work each one does as the data grows.

## What you will learn

- Choose between linear search and binary search, and state when binary search is allowed.
- Explain the loop invariant that makes binary search correct.
- Trace bubble sort, insertion sort, merge sort, and quick sort on a small list.
- Define stability and explain why it matters.
- Compare the algorithms by time and space, and explain why comparison sorts cannot beat O(n log n).
- Use Python's built-in `sorted` and `list.sort` with a `key`.

## Linear search and the cost of not knowing

To find a value in an unordered list, you have no clue where to look, so you check items one at a time until you find it or run out. This is **linear search**. It was our running example in the Big O lesson: O(n) in the worst case, and it works on any sequence, sorted or not.

Linear search is not bad. For a short list, or a one-off lookup, it is the simplest correct answer. Sorting a list just to search it once would cost more than the scan itself.

The picture changes when you search the same data many times. Paying O(n log n) once to sort, and then O(log n) per search, beats O(n) per search very quickly. That trade, spend effort organizing data now to make later questions cheap, is the same idea behind hash tables, trees, and database indexes.

The faster method for sorted data is **binary search**, and its secret is simple: every comparison lets you throw away half of what remains.

## Binary search

Binary search works only on **sorted** data. Look at the middle item. If it equals the target, you are done. If the target is larger, it can only be in the right half, so ignore the left half. If smaller, ignore the right half. Repeat on what remains.

```mermaid
flowchart TD
    A["Range: all 7 items"] -->|"target > middle"| B["Range: right 3 items"]
    B -->|"target = middle"| C["Found"]
    A -->|"target < middle"| D["Range: left 3 items"]
    D --> E["Keep halving until empty"]
```

Each arrow shrinks the range by about half. After k steps at most n / 2^k items remain, so about log n steps finish the job. For a million sorted items, that is about twenty comparisons.

```python
def binary_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

items = [3, 8, 12, 17, 21, 25, 30]
print(binary_search(items, 25), binary_search(items, 10))
```

```text
5 -1
```

The function returns the index when found, and -1 when not.

## The loop invariant: why it is correct

Binary search is famous for being easy to describe and easy to get wrong. A **loop invariant** is a statement that is true before the loop starts and stays true after every iteration. It is the best tool for convincing yourself a loop is right.

Here the invariant is: *if the target is anywhere in the list, it is in the slice from index `low` to index `high`, inclusive.*

Before the loop, `low` is 0 and `high` is the last index, so the slice is the whole list and the statement is true. Inside the loop, we compare with the middle. If the middle is too small, the target cannot be at or left of `mid`, so setting `low = mid + 1` keeps the invariant. If the middle is too big, `high = mid - 1` does the same. Every step makes the slice strictly smaller, so the loop must end.

When the loop ends, `low > high`, so the slice is empty. The invariant says the target would be in that empty slice if it existed, which is impossible, so it is not in the list. Returning -1 is correct. The details that trip people up, like `<=` versus `<` and `mid + 1`, are all explained by the invariant: an inclusive range needs `<=` and must exclude `mid` when moving.

## Tracing a binary search

Seeing the range shrink makes the invariant concrete. This version prints the state at every step, searching for a value that is missing.

```python
def traced_search(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        print(f"low={low} high={high} mid={mid} value={items[mid]}")
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    print(f"low={low} high={high} -> empty, not found")
    return -1

traced_search([3, 8, 12, 17, 21, 25, 30], 10)
```

```text
low=0 high=6 mid=3 value=17
low=0 high=2 mid=1 value=8
low=2 high=2 mid=2 value=12
low=2 high=1 -> empty, not found
```

At first, 17 is too big, so the right side is discarded. Then 8 is too small, so we move right of it. Finally 12 is too big and the range collapses. Python ships this idea in the `bisect` module: `bisect.bisect_left(items, 25)` returns the position where 25 is (or would be inserted) in a sorted list, which is the building block for fast lookups and ordered insertion.

## Bubble sort

Now to sorting. **Bubble sort** repeatedly steps through the list, compares neighbors, and swaps them if they are out of order. After one pass, the largest item has "bubbled" to the end, so the next pass can stop one place earlier.

```python
def bubble_sort(items):
    items = list(items)
    for end in range(len(items) - 1, 0, -1):
        swapped = False
        for i in range(end):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
        print("after pass:", items)
        if not swapped:
            break
    return items

bubble_sort([5, 2, 4, 1, 3])
```

```text
after pass: [2, 4, 1, 3, 5]
after pass: [2, 1, 3, 4, 5]
after pass: [1, 2, 3, 4, 5]
after pass: [1, 2, 3, 4, 5]
```

The 5 reaches the end on pass one, the 4 settles on pass two, and so on. The fourth pass makes no swaps, so the `swapped` flag ends the work early. With nested loops, bubble sort costs O(n^2) in the average and worst cases. With the early exit, an already sorted list needs a single pass, which is O(n). Bubble sort is mainly a teaching tool.

## Insertion sort

**Insertion sort** works like sorting playing cards in your hand. Keep a sorted section at the left. Take the next item and slide it left past every larger item until it fits.

```python
def insertion_sort(items):
    items = list(items)
    for i in range(1, len(items)):
        current = items[i]
        j = i - 1
        while j >= 0 and items[j] > current:
            items[j + 1] = items[j]
            j -= 1
        items[j + 1] = current
        print("inserted", current, "->", items)
    return items

insertion_sort([5, 2, 4, 1, 3])
```

```text
inserted 2 -> [2, 5, 4, 1, 3]
inserted 4 -> [2, 4, 5, 1, 3]
inserted 1 -> [1, 2, 4, 5, 3]
inserted 3 -> [1, 2, 3, 4, 5]
```

The invariant: before each step, `items[0:i]` is sorted. Inserting `items[i]` extends the sorted part by one. Insertion sort is O(n^2) in the worst case but O(n) on nearly sorted data, because each item moves only a little. That makes it excellent for small or almost-sorted inputs, and the reason real library sorts use it as a helper.

## Merge sort

**Merge sort** uses divide and conquer. Split the list in half, sort each half recursively, and **merge** the two sorted halves into one sorted list. Merging is cheap: keep a pointer in each half, and repeatedly take the smaller front item.

```mermaid
flowchart TD
    A["38 27 43 3"] --> B["38 27"]
    A --> C["43 3"]
    B --> D["38"]
    B --> E["27"]
    C --> F["43"]
    C --> G["3"]
    D --> H["merge: 27 38"]
    E --> H
    F --> I["merge: 3 43"]
    G --> I
    H --> J["merge: 3 27 38 43"]
    I --> J
```

Read the top half downward as splitting until single items (which are trivially sorted), and the bottom half as merging back up. There are about log n levels of splitting, and merging all pieces at one level touches every item once, which is O(n). So the total is O(n log n), in every case.

```python
def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left, right = merge_sort(items[:mid]), merge_sort(items[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
```

```text
[3, 9, 10, 27, 38, 43, 82]
```

## Quick sort

**Quick sort** also divides and conquers, but does its work before recursing. Pick a **pivot** item, **partition** the rest into items smaller than the pivot and items larger, then sort each group recursively. The pivot lands in its final position. There is no merge step.

```python
def quick_sort(items, depth=0):
    if len(items) <= 1:
        return items
    pivot = items[len(items) // 2]
    smaller = [x for x in items if x < pivot]
    equal = [x for x in items if x == pivot]
    larger = [x for x in items if x > pivot]
    print("  " * depth + f"pivot={pivot} smaller={smaller} larger={larger}")
    return quick_sort(smaller, depth + 1) + equal + quick_sort(larger, depth + 1)

print(quick_sort([7, 2, 9, 4, 1, 8]))
```

```text
pivot=4 smaller=[2, 1] larger=[7, 9, 8]
  pivot=1 smaller=[] larger=[2]
  pivot=9 smaller=[7, 8] larger=[]
    pivot=8 smaller=[7] larger=[]
[1, 2, 4, 7, 8, 9]
```

On average, pivots split the data reasonably evenly and the depth is about log n, giving **O(n log n)**. But if pivots are consistently bad, such as always the smallest item, one side gets everything and depth becomes n, so the **worst case is O(n^2)**. Picking the middle or a random item makes bad luck unlikely. Production quick sorts partition in place to avoid the extra lists used here, which saves memory but typically makes them unstable.

## Stability

A sort is **stable** if items that compare as equal stay in their original relative order. This sounds like a footnote, but it matters whenever you sort records by more than one field.

```python
people = [("Ana", 30), ("Bo", 25), ("Cy", 30), ("Di", 25)]
by_age = sorted(people, key=lambda person: person[1])
print(by_age)
```

```text
[('Bo', 25), ('Di', 25), ('Ana', 30), ('Cy', 30)]
```

Bo and Di are both 25, and they remain in their original order (Bo before Di). Ana and Cy are both 30 and also keep their order. Because of stability, you can sort by a secondary key first and by the primary key second, and ties on the primary key stay sorted by the secondary one. This is how a spreadsheet sorts "by department, then by name".

Bubble, insertion, and merge sort (with `<=` as in our code) are stable. Typical in-place quick sort is not. Python's built-in sort is stable.

## Comparing the algorithms

| Algorithm | Best | Average | Worst | Extra space | Stable |
|---|---|---|---|---|---|
| Bubble sort | O(n) with early exit | O(n^2) | O(n^2) | O(1) | Yes |
| Insertion sort | O(n) | O(n^2) | O(n^2) | O(1) | Yes |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick sort | O(n log n) | O(n log n) | O(n^2) | O(log n) typical | No (in place) |
| Python's built-in sort | O(n) | O(n log n) | O(n log n) | O(n) | Yes |

Notice the pattern. The simple sorts are quadratic but use no extra memory. The divide-and-conquer sorts reach O(n log n) by working on halves. Merge sort buys guaranteed speed and stability with extra memory; quick sort is often fast in practice and memory-light but needs care with pivots.

Merge and quick sort can be slower than insertion sort on very small inputs, because of recursion overhead. Fast library implementations therefore switch to insertion sort for short stretches.

## Why O(n log n) is the limit for comparison sorts

Every algorithm above sorts by **comparing** pairs of items. There is a neat argument that no comparison sort can do better than about n log n comparisons in the worst case.

A list of n distinct items can be arranged in n! (n factorial) different orders, and the algorithm must work out which one it is given. Each comparison has two outcomes, so it splits the remaining possibilities in two at best. With k comparisons, you can tell apart at most 2^k orders. To cover n! orders you need 2^k to be at least n!, so k must be at least log2(n!), which grows like n log n.

```mermaid
flowchart TD
    Q1["a < b?"] -->|"yes"| Q2["b < c?"]
    Q1 -->|"no"| Q4["a < c?"]
    Q2 -->|"yes"| L1["a b c"]
    Q2 -->|"no"| Q3["a < c?"]
    Q3 -->|"yes"| L2["a c b"]
    Q3 -->|"no"| L3["c a b"]
    Q4 -->|"yes"| L4["b a c"]
    Q4 -->|"no"| Q5["b < c?"]
    Q5 -->|"yes"| L5["b c a"]
    Q5 -->|"no"| L6["c b a"]
```

This decision tree sorts three items. Each leaf is one possible order, and there are 3! = 6 leaves. A tree with 6 leaves must be at least 3 levels deep, so some inputs need 3 comparisons. The bigger n is, the more leaves the tree needs, and the deeper it must go.

```python
import math

for n in (3, 10, 100):
    print(n, math.ceil(math.log2(math.factorial(n))))
```

```text
3 3
10 22
100 525
```

These are the minimum worst-case comparison counts. Non-comparison methods such as counting sort can beat this limit, but only by using extra knowledge about the keys, such as them being small integers.

## Choosing a sort in practice

In everyday Python, the answer is almost always the built-in sort. `sorted(items)` returns a new sorted list, and `items.sort()` sorts in place. Both accept `key` (a function that extracts the value to compare) and `reverse=True`. The implementation is a hybrid of merge sort and insertion sort named Timsort. It is stable, O(n log n) in the worst case, and especially quick on data that already contains sorted stretches.

```python
words = ["pear", "fig", "banana", "kiwi"]
print(sorted(words))
print(sorted(words, key=len))
print(sorted(words, key=len, reverse=True))
```

```text
['banana', 'fig', 'kiwi', 'pear']
['fig', 'pear', 'kiwi', 'banana']
['banana', 'pear', 'kiwi', 'fig']
```

Notice that "pear" and "kiwi" tie on length and keep their original order in both outputs, which is stability at work. Writing your own sort is for learning, for unusual data, or when you need a specific guarantee. For production data, trust the built-in.

```mermaid
flowchart TD
    A["Need to sort?"] --> B{"Using Python?"}
    B -->|"Yes"| C["Use sorted or list.sort with a key"]
    B -->|"No"| D{"Need stability or<br/>guaranteed speed?"}
    D -->|"Yes"| E["Merge sort"]
    D -->|"No"| F["Quick sort with a good pivot"]
    A --> G{"Tiny or almost sorted?"}
    G -->|"Yes"| H["Insertion sort"]
```

Use the diagram as a rule of thumb. Keys that are small integers can unlock non-comparison methods, and when you only need the smallest few items, a heap from the previous lesson avoids sorting everything.

## Common mistakes

- **Binary searching unsorted data.** The halving logic assumes order. On unsorted input it returns wrong answers silently. Sort first, or use linear search.
- **Off-by-one errors in binary search.** Mixing `<` with `<=`, or forgetting `mid + 1` and `mid - 1`, can cause missed items or infinite loops. State the invariant and check each update against it.
- **Choosing bubble sort for real data.** Quadratic cost makes it unusable at scale. Use `sorted`.
- **Expecting `list.sort()` to return a list.** It sorts in place and returns `None`. Use `sorted(items)` when you want a new list.
- **Ignoring stability when sorting by several fields.** Sort by the secondary key first, then by the primary key with a stable sort, or use a tuple key such as `key=lambda p: (p.dept, p.name)`.

## Quick check

1. Why can binary search run in O(log n), and what must be true of the data?

**Answer:** Each comparison discards half of the remaining range, so about log n steps are needed. The data must be sorted.

2. State the loop invariant of binary search.

**Answer:** If the target is in the list, it lies in the range from `low` to `high`, inclusive. Every update keeps this true, and when the range is empty the target is absent.

3. What makes quick sort O(n^2) in the worst case, and how do you avoid it?

**Answer:** Consistently poor pivots, such as always the smallest item, leave one side with almost everything. Pick the middle or a random pivot.

4. What does it mean for a sort to be stable, and when does it matter?

**Answer:** Equal items keep their original relative order. It matters when sorting by multiple keys one after another.

5. Why can a comparison sort not beat n log n comparisons?

**Answer:** There are n! possible orders, and each comparison at best halves the possibilities, so at least log2(n!) comparisons are needed, which grows like n log n.

## Key takeaways

- Use linear search for unsorted or small data; use binary search on sorted data for O(log n) lookups.
- A loop invariant, a fact that stays true on every iteration, is the best way to get binary search right.
- Bubble and insertion sort are O(n^2) but simple; insertion sort shines on small or nearly sorted input.
- Merge sort is O(n log n) always, stable, and uses O(n) extra space.
- Quick sort is O(n log n) on average and O(n^2) in the worst case; pivot choice matters.
- Comparison sorts cannot beat about n log n because there are n! orderings to distinguish.
- In Python, prefer `sorted` and `list.sort` with `key`; they are stable and heavily optimized.
