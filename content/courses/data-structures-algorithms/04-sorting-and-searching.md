---
title: Sorting and Searching
summary: Implement binary search, compare simple and efficient sorting algorithms, and choose a sorting approach based on size, stability, and memory needs.
duration: 18
order: 4
---

# Sorting and Searching

Sorted data is easier to search, merge, and compare. This lesson shows how to search sorted data in O(log n), why simple sorts are slow, and how faster sorts divide the work.

## Linear search versus binary search

**Linear search** checks items one by one and takes O(n). If the data is already sorted, **binary search** is far faster: look at the middle item, then discard the half that cannot contain the target.

```mermaid
flowchart LR
    A[Check middle] --> B["Match?"]
    B -->|Yes| C[Done]
    B -->|Target smaller| D[Search left half]
    B -->|Target larger| E[Search right half]
    D --> A
    E --> A
```

Each step halves the remaining range, so a million items need about twenty checks.

## Binary search in Python

```python {3-10}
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

print(binary_search([2, 5, 8, 12, 16], 12))  # 3
```

It returns the index of the target, or -1 if absent. The list must be sorted first, or the answer is meaningless. Python's `bisect` module provides a tested version of this idea.

## Bubble sort

**Bubble sort** repeatedly compares neighbors and swaps them if they are out of order. Large values "bubble" toward the end.

```python
def bubble_sort(items):
    items = list(items)
    for end in range(len(items) - 1, 0, -1):
        for i in range(end):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
    return items
```

The nested loops make it O(n²). It is simple to understand but rarely used for real work.

## Insertion sort

**Insertion sort** builds a sorted section from left to right, inserting each new item into its correct spot, like sorting playing cards in your hand.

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
    return items
```

It is O(n²) in the worst case but O(n) on nearly sorted data, so it is sometimes used for small or almost-sorted lists.

## Why the simple sorts are slow

Both sorts compare and move items one small step at a time. With n items, that is about n²/2 operations.

| Items | Approximate n² steps | Approximate n log n steps |
| --- | --- | --- |
| 1,000 | 1,000,000 | 10,000 |
| 100,000 | 10,000,000,000 | 1,700,000 |

The gap grows enormously, which is why efficient sorts matter.

## Merge sort

**Merge sort** uses divide and conquer: split the list in half, sort each half recursively, then merge the two sorted halves.

```python {8-12}
def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    merged = []
    while left and right:
        if left[0] <= right[0]:
            merged.append(left.pop(0))
        else:
            merged.append(right.pop(0))
    return merged + left + right
```

It runs in O(n log n) in every case, with O(n) extra space. The list is halved log n times, and each level does O(n) merging work. For clarity this version uses `pop(0)`, which is itself O(n); a production version would track indexes instead.

## Quicksort

**Quicksort** picks a **pivot**, partitions items into those smaller and larger than the pivot, and sorts each part recursively.

```python
def quicksort(items):
    if len(items) <= 1:
        return items
    pivot = items[len(items) // 2]
    smaller = [x for x in items if x < pivot]
    equal = [x for x in items if x == pivot]
    larger = [x for x in items if x > pivot]
    return quicksort(smaller) + equal + quicksort(larger)
```

Quicksort averages O(n log n). A consistently poor pivot can push it to O(n²). In-place versions need little extra memory, but this readable version builds new lists.

## Stability and choosing an algorithm

A sort is **stable** if items with equal keys keep their original relative order. This matters when sorting by one field after another, such as by name and then by department.

| Algorithm | Time (worst) | Extra space | Stable |
| --- | --- | --- | --- |
| Bubble sort | O(n²) | O(1) | Yes |
| Insertion sort | O(n²) | O(1) | Yes |
| Merge sort | O(n log n) | O(n) | Yes |
| Quicksort (in place) | O(n²) | O(log n) average | No |

In practice, use Python's built-in `sorted()` or `list.sort()`. They use Timsort, which is stable and O(n log n).

## Quick check

Which sorting algorithm guarantees O(n log n) time in the worst case and is stable?

1. Bubble sort
2. Quicksort with a fixed pivot
3. Merge sort

**Answer:** Option 3, because merge sort always splits evenly and merges in order, giving O(n log n) while preserving equal items' order.
