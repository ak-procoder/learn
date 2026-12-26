---
title: "Kaggle for Beginners: Your First Competition"
summary: "What Kaggle is, how to choose a beginner-friendly competition, and a workflow you can follow: baseline, cross-validation and a submission file, plus why the leaderboard can mislead you."
date: 2025-12-28
tags: [kaggle, machine-learning, python, scikit-learn]
---

*A practical path from "what is a leaderboard?" to your first submission, without overfitting your way to a bad lesson.*

## The short answer

Kaggle is a website for data science practice. You can browse **datasets**, write and run code in **notebooks**, and enter **competitions** where everyone tries to predict the same hidden answers and a **leaderboard** ranks the results. For a beginner, the best way in is to enter a beginner-friendly competition, follow a careful workflow, and treat your first submission as a learning exercise, not a race.

This post explains the pieces, gives you a workflow, and walks through runnable scikit-learn code that builds a baseline, validates it and writes a predictions file in the usual submission style.

## The parts of the site

| Part | What it is | How it helps you |
| --- | --- | --- |
| Datasets | Collections of data that people share | Practice material for your own questions |
| Notebooks | Code you can run and read in the browser | Learn from others, and try ideas quickly |
| Competitions | A problem, training data, a hidden test set and a metric | A clear goal and honest feedback |
| Leaderboards | A ranked list of submitted scores | A way to compare yourself with others |

The details of the interface change over time, so rely on the competition's own pages for current instructions. The ideas below stay the same.

## Picking a beginner-friendly competition

Look for competitions that:

- Are **aimed at newcomers**, with a description that says so.
- Use **tabular data** (rows and columns) before you try images or text.
- Have a **small dataset** that fits in memory and trains in seconds.
- Have a **clear metric** that you understand, such as accuracy or error.
- Come with **plenty of public notebooks and discussion**, so you can compare your approach with others and learn what you missed.

Avoid huge datasets, unusual metrics and competitions whose rules you cannot summarize in a sentence.

## The workflow

```mermaid
flowchart LR
    R["Read the rules and metric"] --> E["Explore the data"]
    E --> B["Build a baseline"]
    B --> V["Validate with cross-validation"]
    V --> I["Iterate on one idea at a time"]
    I --> V
    V --> S["Submit predictions"]
```

1. **Read the rules and the metric.** What exactly are you predicting? How is it scored? How many submissions are allowed per day? Which outside data is permitted?
2. **Explore.** Check the columns, the missing values and the balance of the target.
3. **Baseline.** Make the simplest prediction possible, so you have a score to beat.
4. **Validate.** Estimate your score on data the model has not seen, using your own splits.
5. **Iterate.** Change one thing at a time, and keep what improves your *validation* score.
6. **Submit.** Upload the file and compare the result with your expectation.

## A baseline, cross-validation and a submission file

Real competitions give you a training file with answers and a test file without them. To practise offline, this script plays both roles using a dataset that ships with scikit-learn. It holds back 30% of the rows as a pretend test set, compares three models with 5-fold cross-validation on the rest, refits the winner, and writes `submission.csv`. Install the libraries first:

```bash
pip install scikit-learn pandas numpy
```

```python
import numpy as np
import pandas as pd
from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# Pretend the data arrived as train.csv (with answers) and test.csv (without).
data = load_breast_cancer(as_frame=True)
features, target = data.data, data.target
X_train, X_test, y_train, y_test = train_test_split(
    features, target, test_size=0.3, stratify=target, random_state=0
)
test_ids = np.arange(len(X_test))  # a real test file has an id column

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=0)
candidates = {
    "baseline (most common class)": DummyClassifier(strategy="most_frequent"),
    "logistic regression": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "random forest": RandomForestClassifier(n_estimators=200, random_state=0),
}

scores = {}
for name, model in candidates.items():
    fold_scores = cross_val_score(model, X_train, y_train, cv=cv, scoring="accuracy")
    scores[name] = fold_scores.mean()
    print(f"{name:30s} {fold_scores.mean():.3f} +/- {fold_scores.std():.3f}")

best_name = max(scores, key=scores.get)
best_model = candidates[best_name].fit(X_train, y_train)  # refit on all training rows

submission = pd.DataFrame({"id": test_ids, "target": best_model.predict(X_test)})
submission.to_csv("submission.csv", index=False)
print(f"\nwrote submission.csv using: {best_name}")
print(submission.head())
```

When we ran it, the output looked like this:

```text
baseline (most common class)   0.628 +/- 0.004
logistic regression            0.987 +/- 0.011
random forest                  0.957 +/- 0.006

wrote submission.csv using: logistic regression
```

Your numbers should match closely, since every random choice has a fixed seed. Here is how to read it:

- The **baseline** always predicts the most common class and scores about 63%. Any real model has to beat this, and a model that does not is not learning anything useful.
- **Cross-validation** splits the training rows into five parts, trains on four, scores on the fifth, and rotates. The `+/-` shows how much the score moves between parts. A large wobble means you should trust the average less.
- The model is chosen using **validation** results only. The pretend test set is used once, to make predictions.
- `submission.csv` has the typical shape: one `id` column and one prediction column. Always check the exact column names and format that a competition asks for, because a wrong header can get your file rejected.

## Public versus private leaderboard

Many competitions score your submission on a hidden test set, but they split it in two. The **public leaderboard** uses one part of the test set and is typically visible while the competition runs. The **private leaderboard** uses the rest, and it is usually revealed at the end. Final rankings normally come from the private part, but always check the rules of your competition.

The reason is that people can overfit the public score. If you try hundreds of ideas and keep whichever scores best publicly, you are partly selecting for luck. The next script demonstrates this. It trains 200 random forest settings and keeps the one that does best on a small "public" slice.

```python
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

# A small "public" slice stands in for the public leaderboard; the rest is "private".
X, y = load_breast_cancer(return_X_y=True)
X_fit, X_rest, y_fit, y_rest = train_test_split(X, y, test_size=0.5, stratify=y, random_state=1)
X_pub, X_priv, y_pub, y_priv = train_test_split(
    X_rest, y_rest, train_size=0.25, stratify=y_rest, random_state=1
)

# Try 200 random configurations and keep whichever scores best on the public slice.
rng = np.random.default_rng(0)
results = []
for seed in range(200):
    model = RandomForestClassifier(
        n_estimators=int(rng.integers(2, 6)),
        max_depth=int(rng.integers(1, 4)),
        max_features=int(rng.integers(1, 4)),
        random_state=seed,
    ).fit(X_fit, y_fit)
    results.append((model.score(X_pub, y_pub), model.score(X_priv, y_priv)))

pub, priv = max(results)  # the winner by public score
print(f"best public score:             {pub:.3f}")
print(f"its private score:             {priv:.3f}")
print(f"average private score of all:  {np.mean([r[1] for r in results]):.3f}")
```

Running it gives a public score of 0.986 for the "winner", but only 0.944 on the private part. Picking the best of many tries on a small slice made the public number look better than the model really is. The lesson: **trust your own cross-validation more than the public leaderboard**, and do not chase small public gains. When the final private ranking appears, entrants who overfit the public score often fall.

## Habits that pay off

- **Change one thing per experiment** and write down the validation score.
- **Keep your validation honest.** Fit preprocessing such as scaling inside each fold, as the pipeline above does, so nothing leaks from the held-out part.
- **Read other people's notebooks** after you have tried your own idea. Then rewrite what you learned in your own words.
- **Respect the rules.** Do not share private work in violation of the competition's terms, and do not try to look up the hidden answers.
- **Aim to learn.** Your goal in a first competition is to finish one complete cycle: read, explore, baseline, validate, submit.

## Takeaway

Kaggle gives you real problems, honest scoring and a community to learn from. Start with a beginner-friendly competition, read the rules and metric, build a baseline, trust cross-validation, and submit a correctly formatted file. Remember that the public leaderboard is only a slice of the truth. If you finish one full cycle and understand every step, you have already learned the part that matters most.
