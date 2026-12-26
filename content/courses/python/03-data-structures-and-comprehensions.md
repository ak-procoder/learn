---
title: Data Structures and Comprehensions
summary: Store and transform collections of data with lists, tuples, dictionaries, sets, and comprehensions.
duration: 18
order: 3
---

# Data Structures and Comprehensions

Real programs work with collections of values. Python has four built-in collection types, and comprehensions give you a compact way to build them.

## Lists

A **list** is an ordered, changeable sequence written with square brackets. You reach items by **index**, starting at 0. Negative indexes count from the end.

```python
colors = ["red", "green", "blue"]

colors.append("yellow")
colors[0] = "crimson"
print(colors[-1])      # yellow
print(len(colors))     # 4
colors.remove("green")
```

Common methods include `append`, `insert`, `remove`, `pop`, and `sort`. Lists can hold values of mixed types, though keeping one type is usually clearer.

## Tuples

A **tuple** is an ordered sequence that cannot be changed after creation. Use it for a fixed group of related values, such as a coordinate.

```python
point = (3, 4)
x, y = point        # unpacking
print(x, y)         # 3 4

# point[0] = 10     # TypeError: tuples are immutable
```

Because tuples are **immutable**, they can be used as dictionary keys. A single-item tuple needs a trailing comma: `(5,)`.

## Dictionaries

A **dictionary** stores key-value pairs and looks values up by key. It is written with curly braces.

```python
user = {"name": "Ada", "age": 36}

user["email"] = "ada@example.com"
print(user["name"])              # Ada
print(user.get("phone", "n/a"))  # n/a

for key, value in user.items():
    print(key, value)
```

Use `get()` when a key might be missing; indexing a missing key raises `KeyError`. Dictionaries keep the order in which keys were inserted.

## Sets

A **set** is an unordered collection of unique values. Adding a duplicate does nothing. Sets are fast for membership tests and support math-style operations.

```python
a = {1, 2, 3, 3}
b = {3, 4}

print(a)          # {1, 2, 3}
print(a | b)      # union: {1, 2, 3, 4}
print(a & b)      # intersection: {3}
print(2 in a)     # True
```

Write an empty set as `set()`, because `{}` creates an empty dictionary.

## Slicing

**Slicing** extracts part of a sequence using `start:stop:step`. The start is included and the stop is excluded. It works on lists, tuples, and strings.

```python {3-5}
nums = [0, 1, 2, 3, 4, 5]

print(nums[1:4])    # [1, 2, 3]
print(nums[:3])     # [0, 1, 2]
print(nums[::2])    # [0, 2, 4]
print(nums[::-1])   # [5, 4, 3, 2, 1, 0]
```

A slice always produces a new object, so the original list stays unchanged.

## Iterating

A `for` loop works on any collection. Two helpers make loops cleaner: `enumerate()` gives the index alongside each item, and `zip()` walks several sequences together.

```python
names = ["Ada", "Grace", "Linus"]
scores = [90, 95, 88]

for i, name in enumerate(names, start=1):
    print(i, name)

for name, score in zip(names, scores):
    print(f"{name}: {score}")
```

## Comprehensions

A **list comprehension** builds a new list from an existing sequence in one expression. The pattern is `[expression for item in iterable if condition]`.

```python
numbers = range(1, 8)

squares = [n ** 2 for n in numbers]
evens = [n for n in numbers if n % 2 == 0]

print(squares)  # [1, 4, 9, 16, 25, 36, 49]
print(evens)    # [2, 4, 6]
```

Use a comprehension when it stays easy to read. If it needs several conditions or nested loops, a regular `for` loop is clearer.

## Dictionary and set comprehensions

The same idea works for dictionaries and sets. A **dict comprehension** uses `key: value`, and a **set comprehension** uses plain braces.

```python
words = ["apple", "kiwi", "banana", "kiwi"]

lengths = {w: len(w) for w in words}
first_letters = {w[0] for w in words}

print(lengths)        # {'apple': 5, 'kiwi': 4, 'banana': 6}
print(first_letters)  # {'a', 'k', 'b'} (order may vary)
```

Notice that the duplicate `"kiwi"` collapses into one key in the dictionary.

## Choosing the right structure

| Structure | Ordered | Changeable | Duplicates | Best for |
| --- | --- | --- | --- | --- |
| `list` | Yes | Yes | Yes | A sequence of items |
| `tuple` | Yes | No | Yes | Fixed records |
| `dict` | Yes | Yes | Unique keys | Lookup by key |
| `set` | No | Yes | No | Uniqueness, membership |

Ask what you need to do with the data. Need to look things up by name? Use a dict. Need to remove duplicates? Use a set.

## Quick check

You need to store a collection of user IDs and quickly check whether a given ID has been seen before, with no duplicates. Which structure fits best?

1. A `set`
2. A `tuple`
3. A `list` with `append`

**Answer:** Option 1, because a set stores unique values and tests membership quickly.
