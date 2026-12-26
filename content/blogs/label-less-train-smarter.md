---
title: "Label Less, Train Smarter: A Hands-On Guide to Active Learning"
summary: "Labeling data is slow and expensive. Active learning lets a model pick the examples it most wants labeled, and we measure honestly how much that helps."
date: 2026-09-06
tags: [machine-learning, active-learning, python, scikit-learn]
---

*Instead of labeling examples at random, let the model ask for the ones it is least sure about.*

## The short answer

Getting data is often easy. Getting *labels* is the expensive part, because a person has to look at each example and decide what it is. **Active learning** makes each label count: train a small model, let it look at the unlabeled pile, and send only the examples it is least confident about to a human.

The loop is simple, but the benefit is not guaranteed, so we measure it. We use scikit-learn's built-in handwritten digits, simulate the human with labels we have hidden, and compare the model against one that labels the *same number* of random examples. Spoiler: the gain here is real but modest, and we will discuss why.

## The loop

```mermaid
flowchart TD
    A["Start with a tiny labeled seed set"] --> B["Train a small model"]
    B --> C["Predict the unlabeled pool"]
    C --> D["Pick the least confident examples"]
    D --> E["Ask the human for their labels"]
    E --> F["Add them to the labeled set"]
    F --> B
```

Each pass through the loop is a **round**. The number of examples sent per round is the **batch size**. The model you train inside the loop can be tiny, because its only job is to say "I am unsure about these".

## How we measure uncertainty

A classifier gives a probability for each class. If it says 98% "7", it is confident. If it says 30% "3" and 28% "8", it is torn. The simplest measure, called **least confidence**, ranks examples by their highest probability: the lower that number, the less sure the model. The examples near the model's decision boundaries, where the classes blur together, are often the most informative to label.

## The experiment

We split the digits into a **pool** (60%) that plays the unlabeled data, and a **test set** (40%) that we only use to score. The pool's true labels exist, but the algorithm may see one only when it "asks the human", which we simulate by reading it from `y_pool`. Every run starts with 20 random labels, then adds 10 per round for 12 rounds. For a fair comparison the random strategy adds 10 *random* examples per round, so both end up with exactly the same number of labels.

```python
import numpy as np
from sklearn.datasets import load_digits
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

X, y = load_digits(return_X_y=True)
X = X / 16.0  # pixel values run from 0 to 16
X_pool, X_test, y_pool, y_test = train_test_split(
    X, y, test_size=0.4, random_state=0, stratify=y
)

SEED_SIZE, BATCH, ROUNDS = 20, 10, 12


def run(strategy, seed):
    """Return a list of (labels used, test accuracy) after each round."""
    rng = np.random.default_rng(seed)
    labeled = list(rng.choice(len(X_pool), SEED_SIZE, replace=False))
    curve = []
    for _ in range(ROUNDS + 1):
        model = LogisticRegression(max_iter=2000).fit(X_pool[labeled], y_pool[labeled])
        curve.append((len(labeled), model.score(X_test, y_test)))
        unlabeled = np.setdiff1d(np.arange(len(X_pool)), labeled)
        if strategy == "uncertainty":
            proba = model.predict_proba(X_pool[unlabeled])
            order = np.argsort(proba.max(axis=1))  # least confident first
            picks = unlabeled[order[:BATCH]]
        else:
            picks = rng.choice(unlabeled, BATCH, replace=False)
        labeled += list(picks)  # the "human" reveals the hidden labels
    return curve
```

Two details matter. The test set is never used to choose examples, so the scores are honest. And each strategy is run with many different random seed sets, which we turn to next, because a single run of a loop like this can be dominated by luck.

## Compare the learning curves

A **learning curve** plots accuracy against the number of labels. We average 20 runs of each strategy, since the starting 20 examples are random and change a lot from run to run.

```python
SEEDS = range(20)
mean = {}
for strategy in ("random", "uncertainty"):
    curves = [run(strategy, seed) for seed in SEEDS]
    sizes = [n for n, _ in curves[0]]
    mean[strategy] = np.mean([[acc for _, acc in curve] for curve in curves], axis=0)

print("labels | random | uncertainty | difference")
for i, n in enumerate(sizes):
    if i % 2 == 0:
        r, u = mean["random"][i], mean["uncertainty"][i]
        print(f"{n:6d} | {r:.3f}  | {u:.3f}       | {u - r:+.3f}")

for strategy in mean:
    reached = [n for n, acc in zip(sizes, mean[strategy]) if acc >= 0.90]
    print(f"{strategy}: first reaches 90% mean accuracy at", reached[0] if reached else "never", "labels")
```

Here is what the code printed when we ran it (the seeds are fixed, so you should get the same table):

| Labels | Random | Uncertainty | Difference |
| --- | --- | --- | --- |
| 20 | 0.579 | 0.579 | +0.000 |
| 40 | 0.754 | 0.747 | -0.007 |
| 60 | 0.814 | 0.825 | +0.011 |
| 80 | 0.857 | 0.875 | +0.019 |
| 100 | 0.885 | 0.901 | +0.016 |
| 120 | 0.903 | 0.920 | +0.017 |
| 140 | 0.911 | 0.935 | +0.024 |

## What the numbers say, honestly

- **The benefit is small.** Uncertainty sampling ends about two points of accuracy ahead of random sampling at 140 labels, and it reaches 90% accuracy at about 100 labels instead of 120. That is roughly 20 fewer labels for the same quality, a saving of around one-sixth. It is useful, not dramatic.
- **It is not better at the start.** At 40 labels it is very slightly *behind*. A model trained on 20 examples is a poor judge of its own uncertainty, so its first requests are not much better than random picks. This is part of the **cold start** problem of active learning.
- **The gaps are small compared with the noise.** The starting set changes the results by several points from run to run, which is why we average. Treat differences of a point or so as suggestive and repeat with more seeds before you rely on them.
- **Batches can be redundant.** Taking the ten least-confident examples at once can give ten near-copies of the same confusing digit. Smaller batches, or choosing examples that are both uncertain and different from each other, usually work better.

## When active learning helps most

| Situation | Why it matters |
| --- | --- |
| Labels are expensive (experts, long documents, medical images) | Each saved label saves real money or time |
| The pool is large and most examples are easy | Random labels are mostly wasted on cases the model already knows |
| Classes are imbalanced | Random sampling rarely hits the rare class, while uncertainty often does |
| The task is hard with a fuzzy boundary | There are many informative examples near the boundary |

It helps less when the dataset is small and clean, as digits are, when a simple model already gets most of the way there with few labels, or when labels are cheap enough that you can just label everything.

## Pitfalls to watch for

1. **A biased picture.** Uncertainty sampling labels the hard cases, so the labeled set stops looking like the real data. If you also evaluate on it, your scores will be misleading, so always keep a *randomly* chosen test set.
2. **Noisy labels.** The model's most confusing examples are also the ones humans are most likely to label wrongly or disagree about. Check the labels you collect.
3. **Model mismatch.** Examples that are informative for the small model in the loop may not be the ones your final, bigger model needs.
4. **Stopping.** Decide how you will stop: a label budget, or a point when the test curve stops rising.

## Try it yourself

Change one thing at a time and re-run:

- Replace the batch size of 10 with 5 or 25 and see how the curve changes.
- Swap least confidence for the **margin** between the top two probabilities.
- Raise the seed set from 20 to 50 and see whether the early disadvantage disappears.
- Add a rare class by dropping most examples of one digit from the pool, and check whether uncertainty sampling finds it faster.

## Takeaway

Active learning spends your labeling effort where the model is least sure, and in this experiment that bought about two points of accuracy, or about one-sixth fewer labels, over random labeling. It is a modest, honest gain, strongest when labels are costly and the pool is large, and weakest at the start, when the model knows too little to ask good questions. Measure it against a random baseline with the same budget, average over several starting sets, and keep a random test set, so you know whether it is paying off for your problem.
