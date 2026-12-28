---
title: "What Is Machine Learning?"
summary: "Explain how machine learning differs from AI and deep learning and from hand-written rules, follow the ML workflow, and recognise overfitting, underfitting and the situations where ML fails."
duration: 15
order: 1
---

# What Is Machine Learning?

Most software does exactly what a programmer wrote, step by step. Machine learning flips that around: you show a program many examples and it works out the steps itself. This is how phones recognise faces, mail filters catch spam and shops suggest products, and understanding the basic idea helps you use it well and spot when it goes wrong.

## What you will learn

- Distinguish artificial intelligence, machine learning and deep learning.
- Contrast a hand-written rule with a rule learned from data, using a runnable example.
- Walk through the stages of a machine learning workflow.
- Name the three main types of learning and define features and labels.
- Explain why we split data into training, validation and test sets.
- Describe overfitting and underfitting, and list common ways ML fails.

## AI, machine learning and deep learning

These three terms are nested like Russian dolls. **Artificial intelligence (AI)** is the broad goal of making computers do tasks that seem to need human intelligence, such as understanding speech or playing a game. AI includes methods that involve no learning at all, such as a chess program with hand-written rules.

**Machine learning (ML)** is a part of AI in which a program improves its performance on a task by finding patterns in data instead of following rules a person wrote out. **Deep learning** is a part of machine learning that uses **neural networks** with many layers, which are especially good with images, sound and text.

```mermaid
flowchart TB
    ai["Artificial intelligence<br/>machines doing intelligent tasks"]
    ml["Machine learning<br/>learning patterns from data"]
    dl["Deep learning<br/>many-layered neural networks"]
    ai --> ml --> dl
```

Read the diagram from outside in: each box is a subset of the one above. Every deep learning system is machine learning, and every machine learning system is AI, but not the other way round.

## Rules versus learning

Traditional programming takes **rules** and **data** and produces **answers**. A programmer works out the rules. Machine learning takes **data** and **answers** (examples where we already know the right output) and produces the **rules**, which we call a **model**.

This matters when the rules are too hard to write. Try describing precisely how to tell a cat from a dog in a photo using if-statements. There are far too many cases. But you can collect thousands of labelled photos and let a learning algorithm find the pattern.

Here is a tiny rule-based program. A person decided that anything above 30 degrees Celsius counts as "hot".

```python
def rule_based(temp_c):
    return "hot" if temp_c > 30 else "not hot"

print(rule_based(35), rule_based(20))
```

```text
hot not hot
```

The threshold, 30, came from a human. That works here because the problem is simple and we know the answer in advance.

## A learned rule

Now suppose people in a particular region label temperatures as "hot" or "not hot" in their own way. We do not know their threshold, but we have examples. Instead of guessing, we let the program try each candidate threshold and keep the one that matches the examples best.

```python
data = [(18, "not hot"), (22, "not hot"), (25, "not hot"),
        (28, "not hot"), (31, "hot"), (34, "hot"), (36, "hot")]

def accuracy(threshold):
    correct = 0
    for temp, label in data:
        guess = "hot" if temp > threshold else "not hot"
        correct += guess == label
    return correct / len(data)

best = max(range(15, 40), key=accuracy)
print("learned threshold:", best, "accuracy:", accuracy(best))
```

```text
learned threshold: 28 accuracy: 1.0
```

The program searched candidates and scored each against the data. This is machine learning in miniature: a **model** (a threshold rule), a way to **score** it (accuracy), and a **search** for the best setting. Any threshold from 28 to 30 fits these examples perfectly, and `max` returns the first best one. The data does not pin down a single answer, a theme we return to later.

## The machine learning workflow

Building a model is a cycle, not a single step. The same stages appear in almost every project.

```mermaid
flowchart LR
    A["Define the problem"] --> B["Collect data"]
    B --> C["Clean and prepare"]
    C --> D["Choose and train a model"]
    D --> E["Evaluate"]
    E --> F["Deploy and monitor"]
    E -.->|"not good enough"| C
```

Start by **defining the problem** clearly: what are we predicting and what counts as success? Then collect and **clean** data, which often takes most of the time because real data has errors, gaps and duplicates. Next you **train** a model, evaluate it on data it has not seen, and, if the result is poor, loop back to improve the data or the model. Only a model that passes goes live, and even then you keep monitoring it.

Notice the dotted arrow back to data preparation. In practice, better data usually improves results more than a fancier algorithm.

## Types of learning

Machine learning comes in three main flavours, defined by what feedback the program receives.

In **supervised learning**, every training example comes with the correct answer, and the model learns to predict it. Predicting house prices from details about the house, or whether an email is spam, are supervised tasks.

In **unsupervised learning**, there are no answers. The model looks for structure by itself, for example grouping customers with similar habits (**clustering**).

In **reinforcement learning**, an **agent** acts in an environment and receives rewards or penalties. It learns a strategy by trial and error, as in a program that learns to play a game by playing it many times.

| Type | Data it learns from | Typical goal |
| --- | --- | --- |
| Supervised | Examples with correct answers | Predict an answer |
| Unsupervised | Examples without answers | Find groups or patterns |
| Reinforcement | Rewards from actions | Learn a good strategy |

## Features and labels

A **feature** is one measurable input property of an example. A **label** is the answer we want the model to predict. In supervised learning each example is a set of features plus a label.

Suppose we want to predict whether a student passes. Each row is one student.

| Hours studied | Hours slept | Passed (label) |
| --- | --- | --- |
| 6 | 8 | yes |
| 1 | 5 | no |
| 4 | 7 | yes |

Here "hours studied" and "hours slept" are features, and "passed" is the label. Choosing and preparing good features is called **feature engineering**, and it strongly affects results. A feature should plausibly relate to the label and be available at prediction time. A confusion beginners meet is including a feature that would not exist when you actually need the prediction, which quietly makes the model look better than it is.

## Training, validation and test sets

If you test a student with the exact questions they practised, a good score proves little. The same applies to models. We want to know how a model handles **new** data, so we split our data into three parts.

```mermaid
flowchart LR
    all["All labelled data"] --> train["Training set<br/>learn from this"]
    all --> val["Validation set<br/>tune choices"]
    all --> test["Test set<br/>final check, used once"]
```

The **training set** is what the model learns from. The **validation set** is used while you build, to compare models and adjust settings. The **test set** is kept locked away until the end, to give an honest estimate of performance on unseen data. If you tune against the test set repeatedly, it stops being unseen, and your final number is too optimistic.

```python
import random

random.seed(0)
examples = list(range(100))
random.shuffle(examples)
train, val, test = examples[:70], examples[70:85], examples[85:]
print(len(train), len(val), len(test))
print(sorted(set(train) & set(test)))
```

```text
70 15 15
[]
```

Shuffle first, so the split is not biased by ordering, and check that the sets do not overlap, as the empty list shows. Common proportions vary; what matters is that the test set is untouched until the end.

## Overfitting

**Overfitting** is when a model learns the training data too closely, including its noise and accidents, and so performs worse on new data. It has memorised instead of learned.

Picture-in-words: imagine a student who memorises every practice question and its answer word for word. On practice questions they score perfectly. On the exam, the questions are slightly different, and they struggle, because they never understood the idea underneath.

The next example makes this concrete. We create data where the true rule is "above 5 means 1", but 15% of labels are flipped by noise. A model that copies the closest training example (memoriser) is compared with the simple rule.

```python
import random
random.seed(1)

def make(n):
    rows = []
    for _ in range(n):
        x = random.uniform(0, 10)
        label = 1 if x > 5 else 0
        if random.random() < 0.15:      # 15% label noise
            label = 1 - label
        rows.append((x, label))
    return rows

train, test = make(40), make(200)

def memoriser(x):     # copy the label of the closest training example
    return min(train, key=lambda r: abs(r[0] - x))[1]

def simple(x):
    return 1 if x > 5 else 0

def acc(model, rows):
    return sum(model(x) == y for x, y in rows) / len(rows)

for name, m in [("memoriser", memoriser), ("simple rule", simple)]:
    print(f"{name:12s} train={acc(m, train):.2f} test={acc(m, test):.2f}")
```

```text
memoriser    train=1.00 test=0.74
simple rule  train=0.88 test=0.85
```

The memoriser is perfect on training data, because it simply looks up each point, noise included, but worse on test data. The warning sign of overfitting is a large gap between training and test scores.

## Underfitting and the right balance

**Underfitting** is the opposite problem: the model is too simple to capture the real pattern, so it does badly even on training data. A model that always predicts the average value ignores every feature and cannot improve.

Think of drawing a curved road with a single straight ruler line. A straight line fits poorly everywhere, which is underfitting. A wiggly line that touches every surveyed point, including measurement errors, is overfitting. The best line follows the true shape and ignores the noise.

| Symptom | Training score | Test score | Likely cause | Typical fix |
| --- | --- | --- | --- | --- |
| Underfitting | Low | Low | Model too simple | Richer model, better features |
| Good fit | High | Close to training | Balanced | Keep going |
| Overfitting | Very high | Much lower | Model too flexible or too little data | More data, simpler model, regularisation |

**Regularisation** means adding a penalty or limit that discourages a model from becoming too complicated. Getting more varied training data is often the most reliable remedy for overfitting.

## Where machine learning fails

ML is powerful but not magic. Knowing its failure modes keeps expectations realistic.

- **Poor or biased data.** A model learns whatever patterns the data contains, including unfair ones. The saying "garbage in, garbage out" applies.
- **Change over time.** If the world shifts after training, accuracy falls. This is called **drift**.
- **Spurious patterns.** A model may latch onto an accident, for example an image model that learns to detect a watermark instead of the object it was meant to recognise.
- **Rare situations.** Models are weakest on cases unlike their training data.
- **Overconfidence.** A model can give a confident answer to something it has never seen anything like.
- **The wrong tool.** If a simple rule solves the problem reliably, ML adds cost and uncertainty for nothing.

Because of these limits, important decisions usually need human oversight and ongoing monitoring.

## Common mistakes

- **Tuning on the test set.** Use the validation set for choices and look at the test set once at the end.
- **Trusting training accuracy.** Always report performance on data the model did not train on.
- **Using ML when rules would do.** Try a simple baseline first, so you know whether ML helps.
- **Ignoring data quality.** Check for errors, duplicates and unrepresentative samples before modelling.
- **Including features unavailable at prediction time.** Ask whether each feature will exist when the model is used.

## Quick check

1. How is machine learning different from AI in general?

**Answer:** AI is the broad goal of intelligent behaviour, including rule-based methods. Machine learning is the part that learns patterns from data instead of using hand-written rules.

2. What are features and labels?

**Answer:** Features are the input properties of an example. The label is the correct answer the model should predict.

3. Why keep a test set separate?

**Answer:** It gives an honest estimate of performance on unseen data, which is lost if you tune against it.

4. A model scores very high in training but much lower on test data. What is likely happening?

**Answer:** Overfitting: the model memorised training details, including noise, and does not generalise.

## Key takeaways

- AI contains machine learning, which contains deep learning.
- ML learns rules from examples, which helps when rules are too hard to write by hand.
- The workflow is a cycle: define, collect, prepare, train, evaluate, deploy, monitor.
- Supervised learning uses labelled examples, unsupervised finds structure, and reinforcement learns from rewards.
- Split data into training, validation and test sets, and use the test set only at the end.
- Overfitting means memorising noise; underfitting means being too simple. Compare training and test scores to tell which.
- ML fails with bad data, changing conditions, spurious patterns and unfamiliar cases, so monitoring and human oversight matter.
