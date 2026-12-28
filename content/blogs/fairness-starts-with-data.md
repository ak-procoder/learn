---
title: "Fairness Starts with the Data: Who Is Missing?"
summary: "An overall accuracy number can hide a group the model fails. Build a synthetic dataset, measure coverage and per-group results, and see what the common remedies can and cannot do."
date: 2026-09-20
tags: [machine-learning, fairness, data-quality, python]
---

*A model that scores 92% overall can still fail a whole group, and you will not see it unless you look.*

## The short answer

Much unfair model behavior comes from the data, not a villain in the code: some groups have plenty of examples and others barely appear, so the model learns the patterns of the crowd and treats everyone else as noise.

The fix begins with two habits: **count who is in your data** before you train, and **report results per group**, not just one overall number. Here we make a synthetic dataset with deliberately unbalanced groups, watch one accuracy figure hide a failing group, and test the simple remedies (collect more, reweight, stratify) to see where each helps and where it stops. All data is made up, about invented groups "A", "B" and "C".

## Why the average lies

Imagine a class where 90 students score 95% and 10 students score 40%. The class average is 89.5%, which hides the ten who are struggling. A model's overall accuracy is likewise an average weighted by group size, so a small group can fail badly and barely move it.

## Step 1: Build an unbalanced dataset

Our toy problem has one useful number (`signal`) and one useless one (`noise`). A person is labeled positive when the signal is above a cutoff. The catch is that the cutoff is different for each group, the way a medical reading, a test score or a sensor reading can mean different things in different settings. Group A is large, B is small and C is tiny.

```python
from collections import Counter

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score
from sklearn.model_selection import train_test_split

# The yes/no cutoff sits in a different place for each group.
CUTOFF = {"A": 0.0, "B": 1.0, "C": 2.0}


def make_data(sizes, seed=1):
    rng = np.random.default_rng(seed)
    rows, labels, groups = [], [], []
    for name, n in sizes.items():
        signal = rng.normal(0, 1.5, n)
        noise = rng.normal(0, 1, n)
        label = (signal - CUTOFF[name] + rng.normal(0, 0.3, n) > 0).astype(int)
        # columns: signal, noise, is-group-B, is-group-C
        rows.append(np.column_stack([signal, noise, np.full(n, name == "B"), np.full(n, name == "C")]))
        labels.append(label)
        groups += [name] * n
    return np.vstack(rows).astype(float), np.concatenate(labels), np.array(groups)


SMALL = {"A": 3000, "B": 300, "C": 60}
X, y, g = make_data(SMALL)
total = len(g)
for name in SMALL:
    n = int((g == name).sum())
    print(f"group {name}: {n:4d} rows ({n / total:5.1%}), positive rate {y[g == name].mean():.2f}")
```

You will see group A is about 89% of the data, B about 9% and C under 2%. The positive rate also differs: about half of A is positive, but only about 8% of C. That second column is already a clue. When groups differ in *how often* the outcome happens, a single model tuned for the overall pattern is likely to be miscalibrated for some of them.

## Step 2: Coverage is the first check

The printout above is a **coverage check**. Before training anything, ask:

- How many rows does each group have, and what share is that?
- Is each group big enough to *evaluate* on? A group with 60 rows gives about 18 test rows, far too few to trust a single percentage.
- Does the outcome rate differ between groups? If so, why?
- Who is *not in the table at all*? Counting only finds the people who are present, so you must think about who your collection process could not reach.

## Step 3: The overall number versus per-group results

Now train one model on everything. It sees only `signal` and `noise` (the first two columns), and we evaluate it on a held-out test set. The split is **stratified** on group and label together, so every group keeps its share of each outcome in both the training and test sets.

```python
def evaluate(sizes, columns=slice(0, 2), weighted=False, verbose=False):
    X, y, g = make_data(sizes)
    # stratify on group AND label so every group keeps its share of each outcome
    strata = [f"{group}{label}" for group, label in zip(g, y)]
    X_tr, X_te, y_tr, y_te, g_tr, g_te = train_test_split(
        X, y, g, test_size=0.3, stratify=strata, random_state=0
    )
    weights = None
    if weighted:  # give every group the same total influence
        counts = Counter(g_tr.tolist())
        weights = np.array([len(g_tr) / (len(counts) * counts[k]) for k in g_tr])
    model = LogisticRegression().fit(X_tr[:, columns], y_tr, sample_weight=weights)
    pred = model.predict(X_te[:, columns])

    per_group = {}
    for name in sizes:
        mask = g_te == name
        per_group[name] = accuracy_score(y_te[mask], pred[mask])
        if verbose:
            print(f"  {name}: test rows {mask.sum():3d}  accuracy {per_group[name]:.2f}  "
                  f"precision {precision_score(y_te[mask], pred[mask], zero_division=0):.2f}")
    return accuracy_score(y_te, pred), per_group


overall, per_group = evaluate(SMALL, verbose=True)
print(f"overall accuracy: {overall:.2f}")
```

The output tells a story:

| Group | Test rows | Accuracy | What it means |
| --- | --- | --- | --- |
| A | 900 | about 0.94 | The model fits this group well |
| B | 90 | about 0.89 | Good, but with many false positives |
| C | 18 | about 0.44 | Worse than a coin flip |
| All | 1008 | about 0.92 | Looks healthy |

Group C's precision shows the failure in a different way: only about 9% of the people the model flags as positive in C really are. The overall 0.92 looks excellent, yet the model fails the smallest group. It learned where group A's cutoff is, and A is nearly 90% of the data.

## Step 4: Try the simple remedies

Three common fixes are worth testing. This block runs each one and prints per-group accuracy side by side.

```python
def summarize(label, result):
    overall, per_group = result
    parts = "  ".join(f"{k}={v:.2f}" for k, v in per_group.items())
    print(f"{label:<28} overall={overall:.2f}  {parts}")


summarize("baseline", evaluate(SMALL))
summarize("reweighted", evaluate(SMALL, weighted=True))
summarize("more B and C data", evaluate({"A": 3000, "B": 1000, "C": 1000}))
summarize("group columns added", evaluate(SMALL, columns=slice(None)))
summarize("group columns + reweight", evaluate(SMALL, columns=slice(None), weighted=True))
```

### Collect more data

Adding more rows for B and C lifts group C from about 0.44 to about 0.75 here, and gives you more rows to evaluate on. But group A and the overall number drop. With only the two original columns the model must still use *one* cutoff for everyone, so it cannot act on what the new data shows. Collecting more is usually the best long-term remedy, but it works best when the model can also tell the situations apart.

### Reweight the examples

Reweighting makes each group count equally during training, so one row from C matters far more than one from A. C improves to about 0.83 and B to about 0.97, but A falls to about 0.73 and overall accuracy to about 0.76. The errors were *moved*, not fixed: weights only decide whose mistakes count most. Reweighting is a cheap tool, not a cure, and with a tiny group it can amplify noise in those few rows.

### Stratify your splits

Our `evaluate` function already stratifies. This does not improve the model; it makes the *measurement* trustworthy, so each group appears in the test set in a stable proportion instead of by luck.

### Give the model the missing information

The last two lines give the model two extra columns that say which group a row belongs to. Accuracy for B and C rises to about 0.98 and 0.89, and reweighting on top gives C about 1.00. (With only 18 test rows for C, treat that last number as a rough hint.) The principle matters more than the numbers: when groups really behave differently, the model needs *some* feature that carries that difference. In real projects, using sensitive attributes directly can be inappropriate or even illegal, so look for the underlying cause, such as the device or measurement method, and add that instead.

## What these remedies cannot do

- **They cannot recover people who were never collected.** A group with zero rows gives every method nothing to work with.
- **They cannot fix biased labels.** If the "true" labels came from a skewed process, the model learns the skew faithfully.
- **They trade one error for another.** Reweighting moved mistakes from C to A. Decide in advance which errors cost more.
- **They cannot replace judgment.** No number says whether a result is acceptable. People decide that.

## A short checklist

1. **Count the groups** before training: sizes, shares and outcome rates.
2. **Ask who is missing** and how the data was collected.
3. **Stratify** the splits on group and label.
4. **Report metrics per group**, with the number of test rows next to each one.
5. **Compare the gaps** between the best and worst group, not only the average.
6. **Try the remedies** and re-measure every group after each one.
7. **Write down** the known limits of the data and share them.
8. **Keep monitoring** after launch, because the mix of people using a model changes.

## Takeaway

One accuracy number answers "how does the model do on average?" and says nothing about *for whom*. Fairness work starts before the model: count who is in the data, notice who is missing, and measure every group separately. Collecting more data, reweighting and stratifying all help, but each has limits, and none replaces understanding why the groups differ. Look at the data first, and the model's behavior will be much less of a surprise.
