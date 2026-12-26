---
title: "Recursion Without the Headache"
summary: Recursion is just a function that solves a smaller version of its own problem. Learn base cases, the call stack, memoization and when to choose a loop instead.
date: 2025-04-06
tags: [recursion, algorithms, python, functions]
---

*A function that calls itself sounds like a trap. It is really a way to split a big problem into smaller copies of itself.*

## The idea

Suppose you are standing in a long line and want to know your position, but you can only talk to the person directly in front of you. You ask them: "What is your position?" They ask the person in front of them, and so on, until the question reaches the first person, who says "I am number 1." Each person then adds 1 to the answer they received and passes it back.

That is recursion. Every person solves the same problem ("what is my position?") by asking a slightly smaller version of it, and the chain stops at someone who knows the answer immediately.

Every recursive function needs exactly two ingredients:

1. **A base case.** A situation simple enough to answer directly, with no further calls. It stops the chain.
2. **A recursive case.** A step that calls the same function on a smaller input, moving closer to the base case.

If you forget the base case, or the input never gets smaller, the function calls itself forever, or at least until Python gives up.

## Factorial

The factorial of `n`, written `n!`, is `n * (n-1) * ... * 1`. Notice that `5! = 5 * 4!`. The problem contains a smaller copy of itself, which is the sign that recursion fits:

```python
def factorial(n):
    if n == 0:                      # base case
        return 1
    return n * factorial(n - 1)     # recursive case


print(factorial(5))
print(factorial(0))
```

This prints `120` and `1`. The base case says `0! = 1`. Every other call reduces `n` by one, so we always reach zero for non-negative integers.

## Seeing the call stack

How does Python keep track of all those waiting calls? It uses the **call stack**: a pile of frames, one per active call. A new call is placed on top; when a call returns, its frame is removed. Here is `factorial(3)` drawn as text:

```text
factorial(3)  needs 3 * factorial(2)
  factorial(2)  needs 2 * factorial(1)
    factorial(1)  needs 1 * factorial(0)
      factorial(0)  returns 1            <- base case reached
    factorial(1)  returns 1 * 1 = 1
  factorial(2)  returns 2 * 1 = 2
factorial(3)  returns 3 * 2 = 6
```

The calls go **down** until the base case, then the answers travel back **up**. You can watch it happen by adding an indented print:

```python
def factorial_traced(n, depth=0):
    pad = "  " * depth
    print(f"{pad}factorial({n}) called")
    if n == 0:
        print(f"{pad}base case, returning 1")
        return 1
    result = n * factorial_traced(n - 1, depth + 1)
    print(f"{pad}factorial({n}) returns {result}")
    return result


factorial_traced(3)
```

The output shows the same shape as the diagram above. Reading a trace like this is the best way to understand any recursive function that confuses you.

## Fibonacci and the explosion

The Fibonacci sequence starts `0, 1, 1, 2, 3, 5, 8, ...`, where each number is the sum of the previous two. The definition translates directly into code:

```python
def fib(n):
    if n < 2:                       # base cases: fib(0)=0, fib(1)=1
        return n
    return fib(n - 1) + fib(n - 2)


print([fib(i) for i in range(10)])
```

It works, but it hides a problem. Each call makes **two** more calls, and they repeat work. Computing `fib(5)` calculates `fib(3)` twice and `fib(2)` three times:

```text
                fib(5)
              /        \
         fib(4)          fib(3)
         /    \          /    \
     fib(3)  fib(2)   fib(2) fib(1)
     /   \
 fib(2) fib(1)
```

The number of calls roughly multiplies by 1.6 every time `n` goes up by one. That is exponential growth. Let's count the calls:

```python
calls = 0


def fib_counted(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib_counted(n - 1) + fib_counted(n - 2)


for n in (10, 20, 25):
    calls = 0
    fib_counted(n)
    print(f"fib({n}) took {calls} calls")
```

Going from 10 to 25 takes the count from a few hundred to a few hundred thousand. At `n = 50` the plain version would take far too long.

## Memoization: remember what you computed

The fix is to **memoize**: save each answer the first time you compute it and reuse it afterwards. Python's `functools` module does this with one line, the `cache` decorator:

```python
from functools import cache


@cache
def fib_fast(n):
    if n < 2:
        return n
    return fib_fast(n - 1) + fib_fast(n - 2)


print(fib_fast(50))
print(fib_fast(90))
```

This finishes instantly and prints `12586269025` and `2880067194370816120`. Each value from 0 up to `n` is computed once, so the work drops from exponential to linear. The function body did not change at all: only the decorator was added.

Memoization only works safely when the function is **pure**, meaning the same inputs always give the same output and there are no side effects. It also uses extra memory to store the saved answers.

## Recursion on nested data

Recursion shines when the data itself is nested, such as folders inside folders or lists inside lists. The structure is self-similar, so the code is too:

```python
def flatten(items):
    flat = []
    for item in items:
        if isinstance(item, list):
            flat.extend(flatten(item))   # recursive case
        else:
            flat.append(item)            # base case: a plain value
    return flat


print(flatten([1, [2, [3, 4]], 5, [[6]]]))
```

This prints `[1, 2, 3, 4, 5, 6]`. Writing the same thing with loops alone would be much harder, because you cannot know in advance how deep the nesting goes.

## When to avoid recursion

Recursion is a tool, not a goal. Avoid it when:

- **A loop is just as clear.** Summing a list or computing a factorial iteratively is simple and fast.
- **The depth could be huge.** Each call uses stack space. Python stops you at roughly a thousand nested calls with a `RecursionError`.
- **It repeats work** and you have not memoized it.

```python
import sys

print(sys.getrecursionlimit())


def count_down(n):
    return 0 if n == 0 else count_down(n - 1)


try:
    count_down(100_000)
except RecursionError:
    print("too deep for the call stack")
```

For something like this, a plain `while` loop never runs out of stack:

```python
def fib_loop(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a


print(fib_loop(50))
```

## Checklist for writing recursion

1. **Write the base case first.** What is the smallest input, and what is its answer?
2. **Trust the smaller call.** Assume it returns the right answer for the smaller input, then combine it with the current piece.
3. **Make sure the input shrinks** every time, so you always move toward the base case.
4. **Check for repeated work.** If the same inputs show up again and again, add `@cache`.

## Takeaway

Recursion is a function solving a problem by asking the same question about a smaller piece, until a base case answers it directly. Draw the call stack when you are stuck, memoize when subproblems repeat, and switch to a loop when the depth is large or the loop is simpler. Once the two ingredients, base case and shrinking recursive case, are clear in your head, recursion stops being a headache.
