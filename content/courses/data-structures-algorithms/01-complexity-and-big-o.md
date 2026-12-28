---
title: "Complexity and Big O"
summary: "Count the work a program does, describe how that work grows with input size using Big O, and analyze loops, recursion, and memory use step by step."
duration: 15
order: 1
---

# Complexity and Big O

Two programs can solve the same problem and give the same answer, yet one finishes instantly while the other runs until you give up. The difference is rarely the speed of your computer. It is how the amount of work grows as the input grows. Big O notation is the shared language programmers use to talk about that growth, and it is the first tool you need before choosing any data structure or algorithm.

## What you will learn

- Count the basic steps a piece of code performs and see how that count depends on input size.
- Recognize the common growth rates: O(1), O(log n), O(n), O(n log n), O(n^2), and O(2^n).
- Separate best, average, and worst case, and explain why worst case is the usual default.
- Explain amortized cost using the dynamic array as the example.
- Estimate space complexity and measure real running time with `timeit`.
- Analyze loops and recursive functions step by step.

## Why we count steps instead of seconds

Imagine timing a function with a stopwatch. On your laptop it takes one second. On a friend's older machine it takes three. Next month, after a software update, it takes a different amount again. Seconds depend on the hardware, the language, and whatever else the computer is doing, so they make a poor basis for comparing ideas.

Instead we count **basic operations**: an addition, a comparison, an assignment, or reading one item from a list. We do not care whether one operation takes a nanosecond or ten. We care how the *number* of operations changes when the input gets bigger. We call the input size **n**. For a list, n is its length. For a string, it is the number of characters. For a number-crunching task, it might be the number itself.

This choice gives us a hardware-independent answer. A method that needs about n operations will scale in a similar way on any machine, and a method that needs about n times n operations will fall behind it as n grows, no matter how fast the computer.

## Counting operations in code

Let us make counting concrete. The function below walks over a list once, and a second function compares every item with every other item. Each increments a counter once per basic step so we can watch the totals.

```python
def count_single_pass(items):
    steps = 0
    for x in items:
        steps += 1
    return steps

def count_all_pairs(items):
    steps = 0
    for a in items:
        for b in items:
            steps += 1
    return steps

for n in (10, 100, 1000):
    data = list(range(n))
    print(n, count_single_pass(data), count_all_pairs(data))
```

```text
10 10 100
100 100 10000
1000 1000 1000000
```

Read the columns. When n grows tenfold, the single pass grows tenfold, but the all-pairs count grows a hundredfold. The first function does work proportional to n. The second does work proportional to n times n. Big O is simply a tidy way to write down that *shape* of growth.

## What Big O means

**Big O notation** describes an upper bound on how an algorithm's cost grows as n gets large. When we say a function is O(n), we mean its step count grows at most in proportion to n, ignoring small details. When we say O(n^2), the count grows at most in proportion to n squared.

To get from a raw count to Big O we apply two simplifications. First, drop **constant factors**: a loop that does 3 steps per item and a loop that does 50 steps per item are both O(n), because doubling n doubles the work in each case. Second, keep only the **dominant term**: if a function takes n^2 + 5n + 20 steps, then for large n the n^2 part swamps everything else, so we write O(n^2).

These simplifications are deliberate. They throw away details that vary between machines and keep the one thing that decides whether your program survives large inputs. Beginners often feel uneasy about ignoring constants. Keep in mind that Big O compares *growth*, not exact speed. For small inputs a "worse" algorithm can win. Big O tells you who wins when n gets big.

## The common growth rates

Most code you meet falls into a handful of classes. Here they are from cheapest to most expensive, with the n = 1,000 intuition.

| Class | Name | Typical example | Steps when n = 1,000 (approx.) |
|---|---|---|---|
| O(1) | Constant | Read `items[5]` | 1 |
| O(log n) | Logarithmic | Binary search | 10 |
| O(n) | Linear | Sum a list | 1,000 |
| O(n log n) | Linearithmic | Merge sort | 10,000 |
| O(n^2) | Quadratic | Compare all pairs | 1,000,000 |
| O(2^n) | Exponential | Try every subset | astronomically large |

The 2^n row is not a joke: 2^1000 has over 300 digits. Exponential algorithms are only usable for tiny inputs.

```mermaid
flowchart LR
    A["O(1)<br/>constant"] --> B["O(log n)<br/>logarithmic"]
    B --> C["O(n)<br/>linear"]
    C --> D["O(n log n)<br/>linearithmic"]
    D --> E["O(n^2)<br/>quadratic"]
    E --> F["O(2^n)<br/>exponential"]
```

Read the diagram left to right as "cheaper to more expensive as n grows". The first three classes scale gracefully. The last two are where programs start to feel slow, and the last one stops being practical almost immediately.

## Getting a feel for logarithms

Logarithms scare people more than they should. The **logarithm base 2** of n, written log n, answers one question: how many times can you cut n in half before you reach 1? Cutting 8 in half gives 4, then 2, then 1, which is 3 halvings, so log 8 = 3.

Why does this matter? Many fast algorithms throw away half the remaining work at each step. Looking up a word in a printed dictionary works this way: open the middle, decide which half holds the word, and ignore the other half. The code below counts halvings directly.

```python
def halvings(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps

for n in (8, 1024, 1_000_000):
    print(n, halvings(n))
```

```text
8 3
1024 10
1000000 19
```

A million items need only about twenty halvings. That is the superpower of O(log n): the input can grow enormously while the work barely moves. The base of the logarithm is a constant factor, so in Big O we simply write O(log n).

## Analyzing loops step by step

Analyzing a loop is a repeatable procedure. Ask: how many times does the body run, and how much work is one run of the body? Multiply the two. For nested loops, multiply the counts of the loops. For loops one after another, add them, then keep the larger.

Here is a loop where the inner loop depends on the outer one:

```python
def triangle_steps(n):
    steps = 0
    for i in range(n):
        for j in range(i):
            steps += 1
    return steps

print(triangle_steps(10), triangle_steps(100))
```

```text
45 4950
```

The inner loop runs 0 times, then 1, then 2, up to n - 1. The total is 0 + 1 + ... + (n - 1) = n(n - 1) / 2, which is 45 when n = 10. Drop the constant one half and the lower term, and the answer is O(n^2). Notice that a loop which *looks* smaller than a full n-by-n grid is still quadratic. Also watch the loop variable: `i *= 2` or `n //= 2` each round means logarithmic, while `i += 1` means linear.

## Analyzing recursion

A recursive function calls itself on a smaller problem. To analyze it, ask two questions: how many calls happen in total, and how much work does each call do besides the recursive calls?

Factorial makes one call per level, so n levels with constant work each is O(n). Binary search makes one call on half the input, so about log n levels is O(log n). Merge sort makes two calls on halves and does n work merging, so each level costs n and there are log n levels, giving O(n log n).

Naive Fibonacci is the warning case, because each call makes two calls and the problem shrinks only slightly.

```python
def fib(n, counter):
    counter[0] += 1
    if n < 2:
        return n
    return fib(n - 1, counter) + fib(n - 2, counter)

for n in (10, 20, 25):
    counter = [0]
    fib(n, counter)
    print(n, counter[0])
```

```text
10 177
20 21891
25 242785
```

Adding 5 to n multiplied the calls by more than ten. That is exponential growth.

```mermaid
flowchart TD
    A["fib(4)"] --> B["fib(3)"]
    A --> C["fib(2)"]
    B --> D["fib(2)"]
    B --> E["fib(1)"]
    C --> F["fib(1)"]
    C --> G["fib(0)"]
    D --> H["fib(1)"]
    D --> I["fib(0)"]
```

The tree shows why: `fib(2)` appears twice and gets recomputed from scratch each time. Remembering answers you have already computed (memoization) collapses this tree to one node per value of n, turning exponential time into linear time.

## Best, average, and worst case

The same algorithm can do different amounts of work on different inputs of the same size. Consider searching a list from the front until you find the target.

```python
def linear_search(items, target):
    comparisons = 0
    for index, value in enumerate(items):
        comparisons += 1
        if value == target:
            return index, comparisons
    return -1, comparisons

data = list(range(1, 11))
print(linear_search(data, 1))
print(linear_search(data, 6))
print(linear_search(data, 99))
```

```text
(0, 1)
(5, 6)
(-1, 10)
```

The **best case** is the luckiest input: the target sits first, so one comparison. The **worst case** is the unluckiest: the target is last or missing, so n comparisons. The **average case** assumes a typical input, here about n / 2 comparisons, which is still O(n).

When people write "O(n)" without more words, they usually mean the worst case. Worst case is a guarantee: no input can make the algorithm slower than this. Best case is rarely useful because you cannot count on being lucky. Average case is useful but requires assumptions about what inputs look like, which you should state.

## Amortized cost and dynamic arrays

A Python list is a **dynamic array**: a block of memory slots that can grow. When the block is full and you append, the list cannot just extend in place, because the memory next to it may be in use. It allocates a larger block, copies every item across, and then adds the item. That single append costs O(n).

If every append did this, building a list would be quadratic. It does not, because the list grows by a *multiplicative* factor, for example roughly doubling, rather than by one slot. Big, expensive copies happen rarely, and each one buys many cheap appends afterward.

**Amortized cost** is the average cost per operation over a long sequence of operations, even when a few single operations are expensive. We can measure it by simulating a doubling array and counting copies:

```python
def copies_for(n):
    capacity, size, copies = 1, 0, 0
    for _ in range(n):
        if size == capacity:
            copies += size
            capacity *= 2
        size += 1
    return copies

for n in (10, 1000, 100000):
    print(n, copies_for(n), round(copies_for(n) / n, 2))
```

```text
10 15 1.5
1000 1023 1.02
100000 131071 1.31
```

Total copying stays below roughly 2n, so each append costs a small constant on average. We say `append` is **amortized O(1)**, even though a rare single append is O(n). Amortized is not the same as average case: it is a guarantee about the total over any sequence, not about a lucky input.

## Space complexity

**Space complexity** measures how much extra memory an algorithm needs as n grows. We usually count memory beyond the input itself, called auxiliary space. The same Big O vocabulary applies.

Reversing a list shows the trade-off. One version builds a second list of n items; the other swaps items in place.

```python
def reversed_copy(items):
    return items[::-1]          # O(n) extra space

def reverse_in_place(items):
    left, right = 0, len(items) - 1
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1              # O(1) extra space

data = [1, 2, 3, 4, 5]
print(reversed_copy(data), data)
reverse_in_place(data)
print(data)
```

```text
[5, 4, 3, 2, 1] [1, 2, 3, 4, 5]
[5, 4, 3, 2, 1]
```

Both run in O(n) time. The copy needs O(n) extra space and leaves the original untouched, which can be a feature. The in-place version needs O(1) extra space but changes its input. Recursion also uses space: each active call occupies a slot on the call stack, so a recursion that goes n levels deep uses O(n) stack space even if it allocates nothing else.

## Measuring with timeit

Theory predicts; measurement confirms. Python's `timeit` module runs a snippet many times and reports total seconds, which smooths out noise. Here we compare checking membership in a list, which scans item by item (O(n)), against a set, which uses hashing (O(1) on average).

```python
import timeit

n = 100_000
data_list = list(range(n))
data_set = set(data_list)

t_list = timeit.timeit(lambda: n - 1 in data_list, number=200)
t_set = timeit.timeit(lambda: n - 1 in data_set, number=200)
print("list slower than set:", t_list > t_set)
```

```text
list slower than set: True
```

We searched for the last item, the list's worst case. On a typical machine the list lookup is far slower, but the exact ratio depends on your hardware, so trust the shape rather than any one number: the gap widens as n grows. A good habit is to time at n and at 2n. If time doubles you are likely linear; if it quadruples, quadratic. Measure with realistic sizes and remember that tiny inputs hide differences.

```mermaid
flowchart TD
    A["Start with a code block"] --> B{"Loop?"}
    B -->|"No"| C["Constant: O(1)"]
    B -->|"Yes"| D{"Does the loop variable<br/>halve or double?"}
    D -->|"Yes"| E["Logarithmic: O(log n)"]
    D -->|"No"| F{"Nested loops<br/>over n?"}
    F -->|"No"| G["Linear: O(n)"]
    F -->|"Yes"| H["Quadratic: O(n^2)"]
```

Use this flow as a first guess, then check recursion and any hidden costs inside the loop body, such as a slice or a `sorted` call.

## Common mistakes

- **Ignoring hidden costs.** A single line like `items.insert(0, x)` or `x in some_list` hides an O(n) operation. Inside a loop it silently turns O(n) code into O(n^2). Learn the cost of the operations you call.
- **Confusing Big O with exact speed.** An O(n) algorithm with a huge constant can lose to an O(n^2) algorithm on small inputs. Big O predicts growth, so measure when sizes are modest.
- **Forgetting that n can mean different things.** For two inputs, such as two lists of sizes n and m, the cost might be O(n + m) or O(n * m). Name your variables.
- **Mixing up best case and Big O.** Big O is an upper bound notation, not a synonym for worst case. You can state a Big O for the best, average, or worst case separately.
- **Analyzing recursion by guessing.** Always count the number of calls and the work per call. Two recursive calls per level is a red flag for exponential cost unless the sizes shrink fast or answers are cached.

## Quick check

1. What are the Big O classes of a loop that runs `n` times containing another loop that runs `n` times, and of a loop that does `n //= 2` each round?

**Answer:** The nested loops are O(n^2). The halving loop is O(log n).

2. A function takes 4n^2 + 10n + 7 steps. What is its Big O, and what did you drop?

**Answer:** O(n^2). You drop the constant factor 4 and the lower-order terms 10n and 7.

3. Why is `append` on a Python list called amortized O(1) when one append can copy the whole list?

**Answer:** The array grows by a multiplicative factor, so expensive copies are rare. Total copying over many appends stays proportional to the number of appends, so the average cost per append is constant.

4. Why is naive recursive Fibonacci exponential?

**Answer:** Each call makes two further calls on nearly the same size, and the same subproblems are recomputed many times, so the number of calls grows exponentially.

5. When is an in-place algorithm better than one that makes a copy, and when is it worse?

**Answer:** In place saves memory (O(1) extra space) but modifies the input. A copy costs O(n) extra space but keeps the original safe.

## Key takeaways

- Big O describes how work grows with input size n, not how many seconds a program takes.
- Drop constants and lower-order terms; keep the dominant term.
- Learn the ladder: O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n).
- For loops, multiply nested counts and add sequential ones; halving or doubling means logarithmic.
- For recursion, count calls and the work per call; repeated subproblems signal a need for memoization.
- State which case you mean: best, average, or worst; worst case is the default guarantee.
- Amortized cost spreads rare expensive operations over many cheap ones, and space complexity applies the same ideas to memory.
