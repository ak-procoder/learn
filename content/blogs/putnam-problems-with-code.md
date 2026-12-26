---
title: "Putnam-Style Problems with Code: Explore First, Then Prove"
summary: "Use brute force to spot patterns and test conjectures in competition-style math problems, then see why a short human proof is still the only thing that settles them."
date: 2026-03-08
tags: [math, python, problem-solving, proofs]
---

*Let the computer hunt for patterns, then use your brain for the part the computer cannot do: explain why.*

## The short answer

A hard math problem often looks hopeless until you try small cases. Code makes trying small cases cheap. You can test a hundred values in a blink, spot a pattern, and arrive at a precise guess (a *conjecture*) that is worth proving.

But code only ever checks finitely many cases, and a claim about *every* number needs a proof. This post walks through three "Putnam-style" problems: elementary puzzles in the spirit of university math contests. For each one we explore with code, then finish with a short human argument. We also meet a famous pattern that looks unbreakable until it suddenly breaks.

## The workflow

```mermaid
flowchart LR
    A["Read the problem"] --> B["Compute small cases"]
    B --> C["Spot a pattern"]
    C --> D["Test it on a bigger range"]
    D --> E{"Counterexample?"}
    E -- "Yes" --> C
    E -- "No" --> F["Find a proof"]
```

Notice that code appears in the first half only. The last box belongs to you.

## Problem 1: Sum of odd numbers

**Question.** What is the sum of the first *n* odd numbers: 1 + 3 + 5 + ... + (2n - 1)?

Try the first few by hand: 1, then 1 + 3 = 4, then 1 + 3 + 5 = 9. Those are 1, 4, 9: perfect squares. The conjecture is that the sum equals n². Let the computer push it much further:

```python
# Conjecture 1: the sum of the first n odd numbers is n squared
for n in range(1, 2001):
    assert sum(2 * k - 1 for k in range(1, n + 1)) == n * n
print("odd-sum pattern holds for n = 1..2000")
```

No assertion fails, so the pattern survives 2000 tests. That is strong evidence, but not a proof.

**Proof.** Use induction. For n = 1 the sum is 1 = 1². Suppose the sum of the first n odd numbers is n². The next odd number is 2n + 1, so the sum of the first n + 1 odd numbers is n² + 2n + 1 = (n + 1)². Done.

There is also a picture proof: a square of side n splits into nested L-shaped layers with 1, 3, 5, ... dots. Each new layer is the next odd number.

## Problem 2: A divisibility pattern

**Question.** What is the largest whole number that divides n³ - n for every whole number n?

Compute a few values and take the greatest common divisor (GCD) of everything you see. Then test each candidate divisor on a wide range, including negative numbers:

```python
from math import gcd
from functools import reduce

values = [n**3 - n for n in range(2, 200)]
print("first values:", values[:6])
print("gcd of all of them:", reduce(gcd, values))

for d in range(1, 13):
    ok = all((n**3 - n) % d == 0 for n in range(-500, 501))
    print(d, ok)
```

The values start 6, 24, 60, 120, 210, 336, and their GCD is 6. The loop agrees: 1, 2, 3 and 6 divide n³ - n for every n we tried, while 4, 5 and 7 through 12 fail. Notice that the code found the answer *and* ruled out bigger candidates, which is exactly what exploration is good for.

**Proof.** Factor it: n³ - n = (n - 1) · n · (n + 1). That is a product of three consecutive integers. Among any two consecutive integers one is even, so the product is divisible by 2. Among any three consecutive integers exactly one is a multiple of 3, so the product is divisible by 3. Since 2 and 3 share no factor, the product is divisible by 6. To see that nothing larger always works, check n = 2, where the value is exactly 6.

The code hinted at the answer; the factoring explained it.

## Problem 3: A pigeonhole claim

**Question.** Take any list of n whole numbers. Must some run of *consecutive* items in the list have a sum divisible by n?

Try it with n = 3 and the list 1, 1, 1: the whole list sums to 3, so yes. Now try 1, 1, 2 and 2, 2, 2 by hand and you will keep finding a run that works. Let us test it exhaustively. Only the remainder of each number modulo n matters, so we can check every possible pattern of remainders:

```python
from itertools import product


def has_block_divisible(nums, n):
    """True if some run of consecutive items has a sum divisible by n."""
    for start in range(len(nums)):
        total = 0
        for end in range(start, len(nums)):
            total += nums[end]
            if total % n == 0:
                return True
    return False


for n in range(1, 8):
    # only residues matter, so checking every residue pattern is exhaustive
    bad = [c for c in product(range(n), repeat=n) if not has_block_divisible(c, n)]
    print(f"n={n}: {n**n} residue patterns checked, counterexamples: {len(bad)}")
```

Every line reports zero counterexamples. For n up to 7 the claim is not just "probably true"; it is *completely checked*, because every remainder pattern was tried. The run for n = 7 covers more than 800,000 patterns and still takes only a moment or two.

Yet even this is silent about n = 8, n = 100 and n = 10⁹.

**Proof.** Let the numbers be a₁, ..., aₙ and define prefix sums: S₀ = 0, S₁ = a₁, S₂ = a₁ + a₂, and so on up to Sₙ. That is n + 1 prefix sums, but only n possible remainders modulo n. By the **pigeonhole principle**, two prefix sums, say Sᵢ and Sⱼ with i < j, leave the same remainder. Their difference Sⱼ - Sᵢ = aᵢ₊₁ + ... + aⱼ is then divisible by n, and it is a run of consecutive items. Done, for every n at once.

## Why a proof is still needed

Here is a famous pattern that fools people. Check whether n² + n + 41 is prime:

```python
def is_prime(m):
    if m < 2:
        return False
    d = 2
    while d * d <= m:
        if m % d == 0:
            return False
        d += 1
    return True


first_failure = next(n for n in range(0, 1000) if not is_prime(n * n + n + 41))
print("first n where n^2 + n + 41 is not prime:", first_failure, "->", first_failure**2 + first_failure + 41)
```

The expression gives a prime for every n from 0 to 39. Forty successes in a row feels like a law of nature. At n = 40 it produces 1681, which equals 41 × 41. The conjecture was false, and no amount of earlier checking could have warned you.

That is the lesson of this post:

| What code gives you | What a proof gives you |
| --- | --- |
| Evidence for a finite range | Certainty for every case |
| A way to find a conjecture | An explanation of *why* it is true |
| A fast way to kill a false idea | A tool you can reuse on new problems |
| Possible early warning of a counterexample | The only defence against a late one |

Code is superb at the left column. Only reasoning gets you the right column.

## A repeatable habit

1. **Restate the problem** in your own words, then define a small function that computes the thing being asked about.
2. **Tabulate** the first ten or twenty values. Look at them, not just at a final yes or no.
3. **Guess a rule** and write a loop that tries to break it. A good loop searches for a counterexample rather than confirming.
4. **Narrow the guess.** If the rule fails, look at the failure and adjust. For Problem 2 the failures of 4, 5 and 7 are what sharpened the answer.
5. **Prove it.** Look for structure the pattern was hiding: a factorization, a pairing, an induction step, a counting argument.
6. **Keep the code as a test.** After you find a proof, the loop is still a cheap way to catch an algebra slip.

## Takeaway

Brute force is a flashlight, not a verdict. Use code to explore small cases, discover patterns and knock down false conjectures quickly. Then use a proof to turn "it worked every time we tried" into "it must work every time." Mathematicians and programmers need both halves, and the habit of testing a claim before trusting it, and proving it before relying on it, will serve you well far beyond contest problems.
