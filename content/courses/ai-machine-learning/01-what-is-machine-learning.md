---
title: What Is Machine Learning?
summary: Explain how machine learning differs from explicit programming and describe the stages of a typical ML workflow.
duration: 14
order: 1
---

# What Is Machine Learning?

Machine learning lets a program improve at a task by finding patterns in examples instead of following hand-written rules. In this lesson you will learn the vocabulary and the overall workflow used throughout the course.

## AI, ML, and deep learning

These three terms are nested, not interchangeable.

**Artificial intelligence (AI)** is the broad goal of building systems that perform tasks we associate with intelligence, such as understanding language or planning. **Machine learning (ML)** is a subset of AI in which systems learn behavior from data. **Deep learning** is a subset of ML that uses multi-layer neural networks.

```mermaid
flowchart TD
    A["Artificial intelligence"] --> B["Machine learning"]
    B --> C["Deep learning"]
```

A chess program using hand-coded search rules is AI but not ML. A spam filter trained on labeled emails is ML. A model that labels photos using a deep neural network is deep learning.

## Rules versus learning

Suppose you want to flag spam. With **explicit rules**, you write the logic yourself.

```python
def is_spam(email_text):
    text = email_text.lower()
    return "free money" in text or "winner" in text
```

This breaks as soon as spammers change their wording, and you must keep adding rules by hand. With **machine learning**, you instead supply many emails already marked spam or not spam, and an algorithm finds which signals predict the label. When the data changes, you retrain rather than rewrite.

## Features and labels

Learning algorithms need data in a structured form.

A **feature** is an input measurement describing one example. A **label** (or target) is the answer you want to predict. One row of data is one example.

| Example | Feature: size (sq m) | Feature: bedrooms | Label: price |
| --- | --- | --- | --- |
| House A | 80 | 2 | 210,000 |
| House B | 120 | 3 | 330,000 |
| House C | 65 | 1 | 175,000 |

Features are usually stored in a matrix `X` with one row per example and one column per feature. Labels are stored in a vector `y`.

## Training and inference

ML has two distinct phases.

**Training** is when the algorithm studies labeled examples and adjusts its internal **parameters** to fit them. The result is a **model**: a function with learned parameters. **Inference** is using that trained model to make predictions on new data it has never seen.

Training is usually expensive and happens occasionally. Inference should be fast and happens every time a user needs a prediction.

## Types of learning

The kind of data you have determines the learning style.

| Type | Data | Goal | Example |
| --- | --- | --- | --- |
| Supervised | Features with labels | Predict labels for new inputs | Predict house prices |
| Unsupervised | Features only | Find structure in the data | Group customers by behavior |
| Reinforcement | Actions and rewards | Learn a strategy that maximizes reward | Train a game-playing agent |

Most practical ML in industry is supervised, so the next lesson focuses on it.

## A first model in code

Here is the whole idea in a few lines using scikit-learn.

```python {6-7}
from sklearn.linear_model import LinearRegression

X = [[80, 2], [120, 3], [65, 1]]
y = [210000, 330000, 175000]
model = LinearRegression()
model.fit(X, y)              # training
print(model.predict([[100, 2]]))  # inference
```

`fit` is training and `predict` is inference. Three examples are far too few for a real model, but the workflow is identical at any scale.

## The ML workflow

Building a model is a cycle, not a single step.

```mermaid
flowchart LR
    A[Define problem] --> B[Collect data]
    B --> C[Prepare features]
    C --> D[Train model]
    D --> E[Evaluate]
    E --> F[Deploy]
    F --> G[Monitor]
    E --> C
```

If evaluation is disappointing, you loop back to improve the data or features. Monitoring after deployment often reveals new problems that send you back to the start.

## Where the time goes

Beginners expect most effort to go into choosing algorithms. In practice, much of the work is **data work**: finding data, cleaning missing values, fixing inconsistent formats, and choosing useful features.

The phrase "garbage in, garbage out" applies strongly. A simple model on good data usually beats a sophisticated model on poor data. Also define success clearly before you start. "Reduce missed fraud cases without blocking too many honest customers" is measurable; "make the app smarter" is not.

## Quick check

A team has 10,000 past support tickets, each tagged with the correct department, and wants to route new tickets automatically. Which type of learning fits best?

1. Unsupervised learning
2. Supervised learning
3. Reinforcement learning

**Answer:** Supervised learning, because the tickets come with labels (the correct department) that the model can learn to predict.
