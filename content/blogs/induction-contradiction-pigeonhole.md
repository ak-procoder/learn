---
title: "Induction, Contradiction and the Pigeonhole Principle for Programmers"
summary: Three proof ideas that show up constantly in algorithms. Each comes with a small example and a short Python check that tests the claim on small inputs.
date: 2025-06-08
tags: [proofs, discrete-math, algorithms, python]
---

*Three simple proof techniques that explain why loops work, why some tasks are impossible and why duplicates are unavoidable.*

## Why programmers prove things

Testing shows that your code works on the inputs you tried. A proof shows that it works on **all** inputs, including ones you never imagined. Three ideas cover a surprising amount of ground: induction, contradiction and the pigeonhole principle.

The Python checks below do not *prove* anything. They brute-force each claim on small inputs, which catches false claims and builds confidence in true ones. The proof is what covers every case.

## Idea 1: Induction

**Induction** proves a statement for every whole number `n` in two steps:

1. **Base case:** show it is true for the first value, such as `n = 0` or `n = 1`.
2. **Inductive step:** assume it is true for some `n` (the *inductive hypothesis*) and show it must then be true for `n + 1`.

It works like dominoes. The base case knocks over the first one, and the step guarantees each domino knocks over the next.

**Tiny example.** Claim: `1 + 2 + ... + n = n(n+1)/2`.

- Base case: for `n = 1`, the left side is 1 and the right side is `1*2/2 = 1`. True.
- Step: assume the formula holds for `n`. Then `1 + ... + n + (n+1) = n(n+1)/2 + (n+1) = (n+1)(n+2)/2`, which is the formula for `n + 1`.

Done, for every `n`. Now the brute-force check on small values:

```python
for n in range(1, 200):
    assert sum(range(1, n + 1)) == n * (n + 1) // 2

print("sum formula holds for n = 1..199")
```

### Where induction hides: loop invariants

A **loop invariant** is a fact that is true before the loop starts and stays true after every iteration. Proving that is exactly induction: the base case is "true before the first iteration", and the step is "if true at the start of an iteration, then true at the end". When the loop finishes, the invariant plus the exit condition gives you the result.

```python
def maximum(items):
    best = items[0]
    for i in range(1, len(items)):
        # Invariant: best is the largest of items[0..i-1]
        assert best == max(items[:i])
        if items[i] > best:
            best = items[i]
    # Loop ended: the invariant now covers the whole list
    return best


print(maximum([3, 9, 2, 7]))
print(maximum([5]))
```

The `assert` states the invariant explicitly, and it never fails. Writing invariants down is a habit that finds bugs fast, because a bug is just a moment when the invariant breaks. Recursion is induction too: a recursive function that is correct for smaller inputs and combines them correctly is correct for bigger ones.

## Idea 2: Proof by contradiction

To prove a claim by **contradiction**, assume the claim is *false* and follow the logic until you reach something impossible. Since a correct chain of reasoning cannot lead to an impossibility, the assumption must have been wrong.

**Classic example.** Claim: there is no largest whole number. Suppose there were one, call it `M`. But `M + 1` is also a whole number and it is larger than `M`. That contradicts the choice of `M` as the largest, so no largest number exists.

**A programmer's example.** Claim: to find the maximum of `n` distinct items using only comparisons, you need at least `n - 1` comparisons. Suppose some method found the maximum using fewer than `n - 1` comparisons. Draw each item as a dot and each comparison as a line between two dots. With fewer than `n - 1` lines, the dots cannot all be connected, so at least two dots are in separate groups that were never compared with anything linking them. Then two different items each could be the maximum, and no comparison could tell them apart. The method cannot be correct, which is a contradiction.

This kind of argument gives a **lower bound**: a statement that *no* algorithm can beat a certain cost. Contradiction is also how we show a task is impossible: assume a program exists, then derive nonsense.

Here is a brute-force check of the comparison claim for small cases. For every way of choosing `n - 2` comparisons among `n` items, we confirm the comparison graph is never fully connected, while `n - 1` can connect it:

```python
from itertools import combinations


def connected(n, edges):
    seen = {0}
    changed = True
    while changed:
        changed = False
        for a, b in edges:
            if (a in seen) != (b in seen):
                seen.update((a, b))
                changed = True
    return len(seen) == n


for n in range(2, 7):
    all_pairs = list(combinations(range(n), 2))
    too_few = n - 2  # one fewer than the n - 1 comparisons we claim are needed
    ok = any(connected(n, chosen) for chosen in combinations(all_pairs, too_few))
    enough = any(connected(n, chosen) for chosen in combinations(all_pairs, n - 1))
    print(f"n={n}: connected with {too_few} comparisons? {ok}; with {n - 1}? {enough}")
```

Every line should say `False` for fewer comparisons and `True` for `n - 1`. That matches the proof: you need at least `n - 1`.

## Idea 3: The pigeonhole principle

This one sounds almost too obvious: if you put more than `k` pigeons into `k` holes, at least one hole holds two or more pigeons. More generally, with `n` items in `k` boxes, some box holds at least `ceil(n / k)` of them.

Its power lies in the fact that it guarantees something exists without telling you where.

**Tiny example.** Among any 13 people, at least two were born in the same month. There are 12 months (holes) and 13 people (pigeons).

**A more surprising one.** Take any list of `n + 1` integers, each between 1 and `n`. Some value must appear twice. There are only `n` possible values and `n + 1` slots to fill, so a repeat is unavoidable. That is the basis of a duplicate-finding trick: if you know the values fit in a small range, you can find a repeat with no sorting at all.

```python
from itertools import product


def has_repeat(values):
    seen = set()
    for v in values:
        if v in seen:
            return True
        seen.add(v)
    return False


# Every list of n+1 numbers from 1..n must contain a repeat
for n in range(1, 6):
    assert all(has_repeat(xs) for xs in product(range(1, n + 1), repeat=n + 1))

print("pigeonhole holds for every list with n+1 values in 1..n, n = 1..5")
```

### Where pigeonhole shows up in algorithms

- **Hash tables.** If you have more keys than buckets, collisions are guaranteed, so every hash table needs a plan for them.
- **Compression.** No lossless compressor can shrink every file. There are fewer short bit strings than long ones, so some inputs must map to the same output or stay the same size.

The compression claim is easy to verify by counting:

```python
n = 8
inputs = 2**n                                  # all bit strings of length 8
shorter = sum(2**k for k in range(n))          # all strings of length 0..7
print(inputs, shorter)
print("some input cannot get a shorter, unique output:", inputs > shorter)
```

There are 256 inputs and only 255 shorter strings, so at least one input cannot be made shorter without sharing an output with another.

## Choosing the right tool

| Situation | Technique |
| --- | --- |
| A statement about every `n`, or a loop or recursion is correct | Induction |
| You want to show something is impossible, or a lower bound | Contradiction |
| More items than categories, and you need a guaranteed repeat | Pigeonhole |

## Takeaway

Induction proves a loop or recursion correct by showing a base case and a step that carries truth forward. Contradiction proves limits by assuming the opposite and reaching nonsense. Pigeonhole proves that collisions and repeats are unavoidable when items outnumber boxes. Use small brute-force checks to test your claims, then use the proof to know they hold for every input.
