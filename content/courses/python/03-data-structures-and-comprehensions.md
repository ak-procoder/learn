---
title: "Data Structures and Comprehensions"
summary: "Use lists, tuples, sets, and dictionaries with confidence, write comprehensions and generator expressions, sort with keys, copy data safely, and choose the right container for a job."
duration: 10
order: 3
---

# Data Structures and Comprehensions

Real programs rarely deal with one value at a time. They hold a list of customers, a lookup from names to scores, a set of words already seen. Python's built-in containers are powerful and fast, and choosing the right one is often the difference between a clear ten-line solution and a slow, tangled one. In this lesson you will learn what each container does, what its operations cost, and how comprehensions let you build them concisely.

## What you will learn

- Use lists, tuples, sets, and dictionaries and explain which are mutable.
- State the typical cost of common operations on each container.
- Loop over containers with `enumerate`, `zip`, and `items()`.
- Write list, dict, and set comprehensions and generator expressions.
- Sort data with a `key` function.
- Distinguish aliasing, shallow copies, and deep copies, and pick the right container for a task.

## Lists: ordered and changeable

A **list** is an ordered collection written in square brackets. You can add, remove, and replace items, so a list is **mutable**. Items are reached by index starting at 0, and negative indexes count from the end. Slicing creates a new list holding part of the original.

```python
nums = [5, 3, 8]
nums.append(1)
nums.insert(1, 9)
nums.extend([7, 7])
print(nums)

print(nums.pop(), nums.pop(0))
nums.remove(8)
print(nums, nums[1:3], nums[-1], len(nums), 3 in nums)
```

```text
[5, 9, 3, 8, 1, 7, 7]
7 5
[9, 3, 1, 7] [3, 1] 7 4 True
```

`append` adds one item at the end, `insert` puts one at a position, and `extend` adds every item from another collection. `pop()` removes and returns the last item, `pop(0)` the first, and `remove(8)` deletes the first item equal to 8. A list can hold any mix of types, but keeping items of one kind makes code easier to reason about. Lists are the default choice when you have a sequence whose order matters and whose contents change.

## Tuples: ordered and fixed

A **tuple** is like a list that cannot change after creation, so it is **immutable**. It is written with parentheses (the commas are what really make a tuple). Use a tuple for a fixed record, such as a point `(3, 4)` or a color `(255, 0, 0)`, where each position has its own meaning.

Because they cannot change, tuples can be used as dictionary keys and set members, which lists cannot. They also support **unpacking**, which assigns each item to a name in one statement.

```python
grid = {(0, 0): "start", (2, 3): "goal"}
print(grid[(2, 3)])

a, b = 1, 2
a, b = b, a
print(a, b)

first, *rest = [10, 20, 30]
print(first, rest)
print(type((1,)), type((1)))
```

```text
goal
2 1
10 [20, 30]
<class 'tuple'> <class 'int'>
```

The swap `a, b = b, a` builds a tuple on the right and unpacks it on the left, so no temporary variable is needed. The starred name `*rest` collects the leftover items. The last line shows a quirk: a one-item tuple needs a trailing comma, because `(1)` is just the number 1 in parentheses.

## Sets: unique and unordered

A **set** holds each value at most once and does not remember order. It is written with braces, but an empty set must be created with `set()`, because `{}` makes an empty dictionary. Sets are built for two jobs: removing duplicates and testing membership quickly.

They also support mathematical operations: union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`, items in exactly one set).

```python
a = {1, 2, 3, 4}
b = {3, 4, 5}
print(sorted(a | b), sorted(a & b), sorted(a - b), sorted(a ^ b))

names = ["ann", "bo", "ann", "cy", "bo"]
print(sorted(set(names)))
print(3 in a)
```

```text
[1, 2, 3, 4, 5] [3, 4] [1, 2] [1, 2, 5]
['ann', 'bo', 'cy']
True
```

We wrapped results in `sorted` because a set has no guaranteed order, and printing sets directly could show items in any order. Set members must be hashable, which is why a list cannot go inside a set but a tuple can. Whenever you find yourself writing `if x in some_list` inside a loop over a large list, consider converting the list to a set once.

## Dictionaries: lookup by key

A **dictionary** (`dict`) maps **keys** to **values**. Instead of asking "what is at position 2?", you ask "what is the value for this key?". It is the right tool whenever you want to look things up by name, ID, or any label. Keys must be unique and hashable; values can be anything. Dictionaries remember the order in which keys were inserted.

```python
ages = {"ann": 31, "bo": 25}
ages["cy"] = 19
ages["bo"] += 1
print(ages.get("dan"), ages.get("dan", 0))

del ages["ann"]
for name, age in ages.items():
    print(name, age)
print(list(ages), list(ages.values()))
print("cy" in ages, len(ages))
print({**ages, "dan": 40})
```

```text
None 0
bo 26
cy 19
['bo', 'cy'] [26, 19]
True 2
{'bo': 26, 'cy': 19, 'dan': 40}
```

Reading `ages["dan"]` for a missing key raises `KeyError`, while `.get("dan")` returns `None`, or a default you supply. Looping over a dictionary directly gives its keys, `.values()` gives values, and `.items()` gives key-value pairs. The `{**ages, "dan": 40}` form builds a new dictionary from an old one without changing it. The membership test `in` checks keys, not values.

## Grouping and counting with dictionaries

Two jobs come up constantly: counting things and grouping things. The `collections` module offers helpers that remove the "does this key exist yet?" check.

```python
from collections import Counter, defaultdict

print(Counter("mississippi").most_common(2))

groups = defaultdict(list)
for word in ["apple", "avocado", "banana", "blueberry", "cherry"]:
    groups[word[0]].append(word)
print(dict(groups))
```

```text
[('i', 4), ('s', 4)]
{'a': ['apple', 'avocado'], 'b': ['banana', 'blueberry'], 'c': ['cherry']}
```

`Counter` is a dictionary specialized for tallying. A `defaultdict(list)` creates an empty list the first time you touch a missing key, so you can append straight away. In `mississippi`, the letters `i` and `s` each appear four times, and `most_common` lists ties in the order first encountered. Without these helpers you would write `if key not in d: d[key] = []` before every append. They are conveniences, not new concepts: underneath they are still hash tables.

## What the operations cost

Each container is built differently, so the same-looking operation can have very different costs. These come from the structure of each type, which you can reason about with Big O.

| Operation | list | tuple | set | dict |
|---|---|---|---|---|
| Get by index or key | O(1) | O(1) | not applicable | O(1) average |
| Membership test (`in`) | O(n) | O(n) | O(1) average | O(1) average (keys) |
| Append at end | O(1) amortized | not allowed | O(1) average (`add`) | O(1) average (assign) |
| Insert or delete at the front | O(n) | not allowed | O(1) average (`discard`) | O(1) average (`del`) |
| Loop over all items | O(n) | O(n) | O(n) | O(n) |
| Sort | O(n log n) | via `sorted` | via `sorted` | via `sorted` |

The big lesson is the `in` row. Checking membership in a list scans item by item, while sets and dictionaries jump straight to a bucket using hashing. For a million items, that is the difference between a million comparisons and about one.

"Average" is honest wording. Hash tables can slow down when many keys collide, but Python's design makes this rare. Lists pay for their ordered, indexed layout with slow insertion in the middle, and sets and dictionaries pay for their speed by not offering positions.

## Iteration patterns

The `for` loop works on any container. A few built-in helpers make common patterns cleaner than managing indexes by hand. `enumerate` pairs each item with its position. `zip` walks several sequences in step and stops at the shortest. `reversed` and `sorted` change the order without altering the original.

```python
names = ["ann", "bo", "cy"]
scores = [90, 85, 77]

for position, name in enumerate(names, start=1):
    print(position, name)

for name, score in zip(names, scores):
    print(name, score)

print(dict(zip(names, scores)))
print(list(reversed(names)), sorted(scores))
```

```text
1 ann
2 bo
3 cy
ann 90
bo 85
cy 77
{'ann': 90, 'bo': 85, 'cy': 77}
['cy', 'bo', 'ann'] [77, 85, 90]
```

Prefer looping directly over items (`for name in names`) rather than `for i in range(len(names))`. It is shorter and removes the chance of an index error. A related rule: do not add or remove items from a list while looping over it. The loop's internal position gets out of step, and items get skipped. Build a new list, or loop over a copy.

## List, dict, and set comprehensions

A **comprehension** builds a container from a loop in a single expression. The shape is: the value to produce, the `for` clause, and an optional `if` to filter.

```python
squares = [n * n for n in range(6)]
evens = [n for n in range(10) if n % 2 == 0]
labels = ["even" if n % 2 == 0 else "odd" for n in range(4)]
pairs = [(x, y) for x in range(2) for y in range(2)]
lengths = {word: len(word) for word in ["hi", "python"]}
unique = sorted({len(w) for w in ["a", "bb", "cc", "d"]})
print(squares, evens, labels)
print(pairs)
print(lengths, unique)
```

```text
[0, 1, 4, 9, 16, 25] [0, 2, 4, 6, 8] ['even', 'odd', 'even', 'odd']
[(0, 0), (0, 1), (1, 0), (1, 1)]
{'hi': 2, 'python': 6} [1, 2]
```

Square brackets make a list, curly braces with `key: value` make a dictionary, and curly braces with a single expression make a set. Notice two different uses of `if`. At the end, it filters (`if n % 2 == 0` keeps only evens). At the front, as `A if cond else B`, it chooses the value. With nested `for` clauses, read them in the same order you would write the nested loops. A comprehension should fit comfortably on one or two lines. When it needs more thought than that, a plain loop is clearer.

## Generator expressions

A comprehension builds the whole container in memory at once. A **generator expression** uses parentheses instead and produces items one at a time, **lazily**, only when asked. It holds just the recipe and its current position, so it uses a tiny, fixed amount of memory however long the sequence is.

```python
import sys

squares_list = [n * n for n in range(100_000)]
squares_gen = (n * n for n in range(100_000))
print(sum(squares_gen))
print(sys.getsizeof(squares_gen) < sys.getsizeof(squares_list))

gen = (n * n for n in range(3))
print(next(gen), next(gen), list(gen), list(gen))
print(any(n > 5 for n in range(10)))
```

```text
333328333350000
True
0 1 [4] []
True
```

The generator is smaller because it never stores the numbers. The third line shows its one-shot nature: after `next` takes two items, `list(gen)` collects the remaining one, and a second `list(gen)` is empty because the generator is used up. You cannot index or restart it. Use a generator expression when you only need to pass through the values once, such as feeding `sum`, `max`, `any`, or `all`. These functions can stop early, and `any(...)` stops at the first true value without computing the rest.

## Sorting with a key

`sorted(items)` returns a new sorted list, while `items.sort()` sorts in place and returns `None`. Both accept `key`, a function called once on each item to produce the value used for comparison, and `reverse=True` to flip the order. Sorting is stable, so items that tie keep their original order.

```python
from operator import itemgetter

words = ["Banana", "apple", "Cherry"]
print(sorted(words))
print(sorted(words, key=str.lower))

students = [
    {"name": "Ann", "score": 90},
    {"name": "Bo", "score": 85},
    {"name": "Cy", "score": 90},
]
by_score = sorted(students, key=lambda s: (-s["score"], s["name"]))
print([s["name"] for s in by_score])
print(sorted(students, key=itemgetter("score"))[0]["name"])
```

```text
['Banana', 'Cherry', 'apple']
['apple', 'Banana', 'Cherry']
['Ann', 'Cy', 'Bo']
Bo
```

By default, uppercase letters sort before lowercase, so `str.lower` as the key gives a case-insensitive order. The `lambda` builds a tuple key: negating the score sorts higher scores first, and the name breaks ties alphabetically. A **lambda** is a small unnamed function written inline. For simple field lookups, `itemgetter("score")` does the same job and reads well.

## Copying: alias, shallow, deep

Assignment never copies. `b = a` makes a second name for the same object. A **shallow copy** (`a.copy()`, `list(a)`, or `a[:]`) creates a new outer container, but the items inside are still the very same objects. A **deep copy** (`copy.deepcopy`) recursively copies everything inside as well.

```mermaid
flowchart LR
    orig["original"] --> L1["outer list A"]
    alias["alias"] --> L1
    shallow["shallow"] --> L2["outer list B"]
    deep["deep"] --> L3["outer list C"]
    L1 --> I1["inner list [1, 2]"]
    L2 --> I1
    L3 --> I2["inner list copy [1, 2]"]
```

Read the arrows. The alias and the original point at the same outer list. The shallow copy has its own outer list, but both outer lists point at the same inner list. Only the deep copy has fully separate inner lists.

```python
import copy

original = [[1, 2], [3, 4]]
alias = original
shallow = original.copy()
deep = copy.deepcopy(original)

original[0].append(99)
original.append([5])
print(original)
print(alias)
print(shallow)
print(deep)
```

```text
[[1, 2, 99], [3, 4], [5]]
[[1, 2, 99], [3, 4], [5]]
[[1, 2, 99], [3, 4]]
[[1, 2], [3, 4]]
```

The alias saw everything. The shallow copy missed the new outer item but shared the changed inner list. The deep copy saw nothing. A shallow copy is enough when the items are immutable (numbers, strings, tuples of those). Use a deep copy when inner containers must be independent. A related trap: `[[0] * 3] * 2` repeats one inner list twice, so changing one row changes both. Write `[[0] * 3 for _ in range(2)]` to get separate rows.

## Choosing the right structure

Start from the question you need to answer, and let it pick the container.

```mermaid
flowchart TD
    A["What do you need?"] --> B{"Look up by a key or label?"}
    B -->|"Yes"| C["dict"]
    B -->|"No"| D{"Only uniqueness or<br/>fast membership?"}
    D -->|"Yes"| E["set"]
    D -->|"No"| F{"Will it change?"}
    F -->|"Yes"| G["list"]
    F -->|"No"| H["tuple"]
```

If you need first-in, first-out behavior, use `collections.deque`. If you need counts, use `Counter`. If your data has named fields and behavior, a class (next lesson) usually fits better than a dictionary of dictionaries.

In practice you combine them: a dictionary mapping names to lists of scores, a list of tuples that you sort, a set of seen IDs beside a list of results. Start simple, and switch containers when a cost in the table shows up as a real problem.

## Common mistakes

- **Using `{}` for an empty set.** It creates an empty dictionary. Use `set()`.
- **Modifying a list while looping over it.** Items get skipped. Build a new list with a comprehension, or loop over a copy.
- **Expecting `list.sort()` to return the list.** It returns `None`. Use `sorted(items)` when you need the result.
- **Copying with `=` or a shallow copy and then mutating nested data.** The inner objects are shared. Use `copy.deepcopy` when nested containers must be independent.
- **Searching a large list repeatedly with `in`.** Each test scans the list. Convert it to a set or dictionary first.

## Quick check

1. Which of list, tuple, set, and dict can be a dictionary key?

**Answer:** Only the immutable, hashable ones: tuple (of hashable items). Lists, sets, and dicts cannot be keys.

2. What is the difference between `[n for n in range(5)]` and `(n for n in range(5))`?

**Answer:** The first builds a list holding all values at once. The second is a generator that produces values lazily, one at a time, and can be used only once.

3. After `b = a.copy()` where `a = [[1], [2]]`, does `a[0].append(9)` change `b`?

**Answer:** Yes. A shallow copy shares the inner lists, so `b[0]` also becomes `[1, 9]`.

4. How do you sort a list of dictionaries by `"score"` from highest to lowest?

**Answer:** `sorted(items, key=lambda d: d["score"], reverse=True)`.

5. Why is `x in my_set` faster than `x in my_list` for large collections?

**Answer:** A set uses hashing to jump to the right bucket in O(1) on average, while a list scans items one by one in O(n).

## Key takeaways

- Lists are ordered and mutable, tuples are ordered and immutable, sets hold unique items, and dictionaries map keys to values.
- Membership tests and key lookups are O(1) on average for sets and dicts but O(n) for lists.
- Use `enumerate`, `zip`, and `.items()` instead of manual index loops.
- Comprehensions build lists, dicts, and sets in one readable expression; generator expressions do it lazily with minimal memory.
- Sort with `key=`, remember that sorting is stable, and that `list.sort()` returns `None`.
- Assignment aliases, `.copy()` is shallow, and `copy.deepcopy` copies nested data.
- Pick the container from the question you need to answer: lookup, uniqueness, order, or fixed record.
