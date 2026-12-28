---
title: "MLOps and the ML Lifecycle"
summary: "Explain why ML systems fail differently from ordinary software, trace the full lifecycle from data to retraining, and apply versioning, experiment tracking, drift statistics, staged rollout and CI/CD ideas to keep a model working in production."
duration: 15
order: 10
---

# MLOps and the ML Lifecycle

Training a good model is the beginning of the work, not the end. A model that scored well last month can quietly get worse this month, without a single line of code changing. **MLOps** (machine learning operations) is the set of practices that keeps ML systems reproducible, deployable and healthy over time. It borrows heavily from software engineering and adds what is special about systems that learn from data.

## What you will learn

- Explain why ML systems fail in ways that ordinary software does not.
- Describe each stage of the ML lifecycle and how the stages feed one another.
- Version data and models with content hashing, and track experiments so results can be reproduced.
- Recognise training-serving skew and explain how to prevent it.
- Compute a drift statistic and describe sensible retraining triggers.
- Describe a model registry, staged rollout, CI/CD for ML and the cost and latency trade-offs of serving.

## Why ML systems fail differently

Ordinary software fails loudly. A bug throws an error, a page returns a failure code, a test goes red. ML systems often fail **silently**. The program keeps running and returns a number, yet the numbers are slowly becoming wrong.

There are several reasons. The behaviour of a model comes from its **data** as well as its code, so a change in the data changes the behaviour with no code change at all. The world also moves: customers change habits, sensors age, a competitor alters the market, and the training data becomes a picture of the past. Further, correctness is statistical. There is no single input that proves the model right, only measurements over many cases, and the true answer often arrives weeks later.

Finally, ML code is a small part of a real system. Most of the effort goes into data collection, checking, feature computation, serving and monitoring. A simple way to remember it: in ordinary software, you test the code. In ML you must test the code, the data and the model, and keep watching after release.

## The lifecycle

The ML lifecycle is a loop, not a line. Lesson 11 showed a short version; here is the fuller picture, with every stage that needs an owner.

```mermaid
flowchart LR
    A["Data<br/>collect and validate"] --> B["Features<br/>build and store"]
    B --> C["Training<br/>and tuning"]
    C --> D["Evaluation<br/>on held-out data"]
    D --> E["Registry<br/>versioned models"]
    E --> F["Deployment<br/>staged rollout"]
    F --> G["Monitoring<br/>inputs, outputs, outcomes"]
    G -->|"retraining trigger"| A
```

Read it left to right and then notice the arrow from the end back to the start. Monitoring produces the evidence that decides when to collect new data and train again. Each box produces a durable output: a validated dataset, a feature definition, a trained model with metrics, a registered version, a running service and a dashboard.

The practical goal of MLOps is to make every arrow cheap, repeatable and automatic enough that going around the loop is routine instead of a heroic project. Teams that do it manually tend to avoid retraining, and their models drift into uselessness.

## Versioning data and models

You can only reproduce a result if you can identify exactly what produced it. Code has Git. Data and models are large, so teams commonly store them in object storage, and track them using a **content hash**: a short fingerprint computed from the bytes of the file. The same bytes always give the same hash, and any change gives a different one.

```python
import hashlib
import json

def content_hash(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()[:12]

data_v1 = b"age,income,label\n34,52000,1\n51,61000,0\n"
data_v2 = b"age,income,label\n34,52000,1\n51,61000,1\n"    # one label corrected

print("data v1:", content_hash(data_v1))
print("data v1 again:", content_hash(data_v1))
print("data v2:", content_hash(data_v2))

config = {"model": "tree", "max_depth": 3, "seed": 7}
config_text = json.dumps(config, sort_keys=True)
run_id = content_hash((content_hash(data_v1) + config_text).encode())
print("run id:", run_id)
```

```text
data v1: 6c568a73cc9e
data v1 again: 6c568a73cc9e
data v2: 24d7d6d8dc80
run id: 8c29e846d4ca
```

## What the hashes tell us

Correcting a single label changed the fingerprint completely, so a hash is a reliable way to notice that data changed, even when the file name did not. The same data hashes the same every time, so two people can confirm they use identical inputs without comparing the files by eye.

The last lines show a useful pattern: a **run identifier** built from the data fingerprint and the configuration, with keys sorted so the text is stable. If you know the hash of the data, the code version and the settings, you know what produced a model. We shortened the hashes to 12 characters for readability. Real tools keep more and store the mapping from hash to storage location.

Versioning a model means recording its files, plus the hash of the training data, the code version and the settings that produced it. A model file with no recorded lineage is hard to trust, hard to fix and impossible to rebuild.

## Experiment tracking

A practitioner may try hundreds of variations: different features, models and settings. Without records, the best result becomes a memory and a file named "final_v3_really_final". **Experiment tracking** stores, for every run, the parameters, the data and code versions, the metrics, and the output files.

```python
import json
import random

def train(lr, seed, steps=50):
    rng = random.Random(seed)
    xs = [rng.uniform(0, 1) for _ in range(30)]
    ys = [3 * x + rng.gauss(0, 0.1) for x in xs]
    w = 0.0
    for _ in range(steps):
        grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)
        w -= lr * grad
    mse = sum((w * x - y) ** 2 for x, y in zip(xs, ys)) / len(xs)
    return {"lr": lr, "seed": seed, "steps": steps, "w": round(w, 3), "mse": round(mse, 4)}

for lr in (0.01, 0.1, 0.5):
    print(json.dumps(train(lr, seed=5)))
print("repeatable:", train(0.1, seed=5) == train(0.1, seed=5))
```

```text
{"lr": 0.01, "seed": 5, "steps": 50, "w": 0.899, "mse": 1.5877}
{"lr": 0.1, "seed": 5, "steps": 50, "w": 2.934, "mse": 0.0135}
{"lr": 0.5, "seed": 5, "steps": 50, "w": 3.011, "mse": 0.0114}
repeatable: True
```

Each printed line is one experiment record. The data comes from the line y = 3x plus noise, so a good run should find w close to 3. A tiny learning rate has barely moved after 50 steps, and the larger ones have arrived. Because every setting that matters is recorded, a colleague can see why a run was chosen, and anyone can reproduce it.

## Reproducibility

**Reproducibility** means that, given the same inputs and recipe, you get the same result. For ML it requires pinning down more than the code. You need the exact **data version**, the **code version**, the **settings** (hyperparameters), the **software environment** (library versions, often captured in a container image or lock file), and the **random seeds**.

The last line of the code above confirms that a seeded run repeats exactly. In practice, perfect repeatability can be harder than it looks: some operations on parallel hardware add numbers in a varying order, and tiny rounding differences can accumulate. Teams therefore aim for **statistical reproducibility** when bit-for-bit is impractical: repeated runs give results within an expected spread, which you should measure by running several seeds, not assume.

Reproducibility is not a luxury. It lets you debug a regression by re-creating the old model, answer an audit question about exactly which data a decision came from, and tell whether an improvement is real or just seed luck. A difference smaller than the spread between seeds is noise.

## Training-serving skew

**Training-serving skew** is a mismatch between how features are computed during training and how they are computed when the model serves live requests. The model then receives inputs that it never learned from, and accuracy drops with no error message.

```python
def features_training(raw):
    return {"income_k": raw["income"] / 1000}     # thousands

def features_serving(raw):
    return {"income_k": raw["income"]}            # forgot to divide

raw = {"income": 52000}
print("training sees:", features_training(raw))
print("serving sees: ", features_serving(raw))
```

```text
training sees: {'income_k': 52.0}
serving sees:  {'income_k': 52000}
```

This happens easily when the training pipeline is written by data scientists in one language and the serving system is rewritten by engineers in another. Other causes are different handling of missing values, different time zones, and training on cleaned data while serving gets raw data.

The cure is to **share the code**: one feature definition used by both paths, often kept in a shared library or a **feature store**, a system that computes and serves features consistently. Add **input validation** at serving time that checks types, ranges and units, and log the served features, so you can compare them with the training data.

## Registry and staged rollout

A **model registry** is a catalogue of trained models. Each entry holds the model files, the lineage (data version, code version, settings), the evaluation metrics, and a **stage**. Stages make the question "which model is live?" answerable, and make rollback a one-step action.

```mermaid
stateDiagram-v2
    [*] --> Candidate
    Candidate --> Staging: "passes tests"
    Staging --> Canary: "approved"
    Canary --> Production: "metrics healthy"
    Canary --> Rejected: "metrics worse"
    Production --> Archived: "replaced"
    Rejected --> [*]
    Archived --> [*]
```

A **staged rollout** limits the damage from a bad model. In a **shadow** run, the new model receives live requests and its answers are recorded but not used, so you can compare it with the current model at no risk. In a **canary** release, a small share of real traffic goes to it while you watch the metrics, and you widen the share only if all is well. In an **A/B test**, two versions run side by side so that a business outcome can be compared fairly. Keep the previous version ready, because the fastest fix for a bad release is usually to switch back.

## Monitoring in production

Monitor four layers, from easiest to hardest to measure. **System health**: latency, error rate, memory and throughput, as for any service. **Input data**: missing values, ranges, types and distributions of each feature. **Predictions**: the distribution of scores and predicted classes, which often shifts before anyone notices a problem. **Outcomes**: the real quality, computed once true labels arrive.

The difficulty is that labels are often **delayed**. A loan default may take a year to appear, and a fraud label arrives when the customer complains. Until then, you cannot compute accuracy, so you lean on the earlier signals: input and prediction distributions, plus proxy metrics such as how often users override the model.

Alerts need care. Too sensitive and the team learns to ignore them. Too loose and they fire after the damage is done. Tie alerts to actions: each should have an owner and a written next step.

Lesson 11 introduced drift with a simple mean-shift check. Next we use a more complete statistic that looks at the whole distribution, not only its average.

## Measuring drift with PSI

The **population stability index (PSI)** compares two distributions by splitting values into bins. For each bin, it compares the share of the training data with the share of the live data. Bins where the shares differ contribute to the score. A score of zero means identical shapes, and larger values mean a larger shift.

```python
import math
import random

def psi(expected, actual, edges):
    def shares(values):
        counts = [0] * (len(edges) + 1)
        for v in values:
            counts[sum(v > e for e in edges)] += 1
        return [max(c / len(values), 1e-4) for c in counts]
    e, a = shares(expected), shares(actual)
    return sum((ai - ei) * math.log(ai / ei) for ei, ai in zip(e, a))

rng = random.Random(11)
train = [rng.gauss(50, 10) for _ in range(2000)]
same = [rng.gauss(50, 10) for _ in range(2000)]
moved = [rng.gauss(58, 12) for _ in range(2000)]
edges = [35, 45, 55, 65]

print("same distribution :", round(psi(train, same, edges), 3))
print("shifted live data :", round(psi(train, moved, edges), 3))
```

```text
same distribution : 0.002
shifted live data : 0.474
```

## Reading the drift score

The function counts how many edges each value exceeds, which gives its bin number, and turns counts into shares. A floor of 0.0001 avoids dividing by zero or taking the log of zero for empty bins. Each bin adds (live share minus training share) times the log of their ratio, which is always zero or positive, so the shifts add up instead of cancelling.

Two samples from the same distribution score 0.002, which is just sampling noise. Live data whose mean moved from 50 to 58 and whose spread widened scores 0.474. Many teams use rough rules of thumb, such as treating values below about 0.1 as stable and above about 0.25 as a serious shift. Treat these as starting points to tune on your own data, since the right cut-off depends on the number of bins and the cost of a false alarm.

Remember what PSI cannot tell you. It detects **data drift**, a change in inputs. **Concept drift**, a change in the relationship between inputs and the right answer, can occur while the inputs look unchanged. Only outcome metrics, once labels arrive, reveal it.

## Retraining triggers

When should a model be retrained? There are three common policies, and many teams combine them.

| Trigger | How it works | Trade-off |
| --- | --- | --- |
| Schedule | Retrain at a fixed interval | Simple and predictable, but may waste effort or be too slow |
| Drift or metric | Retrain when a drift score or quality metric crosses a threshold | Reacts to real change, needs good monitoring |
| Data volume | Retrain after enough new labelled data accumulates | Fits slow-label problems |

Retraining is not automatically a fix. If the cause is a broken data pipeline, retraining on the broken data bakes in the fault. So an automated pipeline should validate the data first, train, **compare the candidate against the current production model** on the same fresh evaluation set, and promote it only if it is better by a margin you chose in advance. Otherwise it keeps the old model and alerts a human.

Also decide how much history to use. Training on all history is stable but slow to adapt. Training on a recent window adapts faster but forgets rare patterns. The right choice depends on how quickly the world changes.

## CI/CD for ML

**Continuous integration** automatically builds and tests every change. **Continuous delivery** automatically prepares changes to be released safely. ML needs the same discipline, with extra checks for data and models.

```mermaid
flowchart LR
    A["Change to code,<br/>data or config"] --> B["Unit tests<br/>feature code"]
    B --> C["Data checks<br/>schema and ranges"]
    C --> D["Train on a<br/>small sample"]
    D --> E["Model checks<br/>metrics and slices"]
    E --> F["Register and<br/>staged rollout"]
```

The pipeline fails fast and cheaply. Unit tests cover feature functions, which catches skew bugs. Data checks confirm columns, types and value ranges. A quick training run on a small sample confirms the pipeline runs end to end. **Model checks** compare metrics with a baseline and look at important slices, such as per-group results, so a better average cannot hide a regression for a subgroup. Only then does the model move into the registry and a staged release.

Note that the trigger may be a change in code, a new dataset or a monitoring alert. Treat the pipeline itself as code: stored in Git, reviewed and versioned.

## Cost and latency trade-offs

Every production model sits inside a budget of time and money. **Latency** is how long one prediction takes. **Throughput** is how many predictions per second the system can handle. **Cost** includes training, storage, serving hardware and the people who maintain it.

Larger models are usually more accurate and always slower and more expensive to serve. Smaller ones are cheaper and faster but may be less accurate. Useful techniques include **quantisation** (storing numbers with fewer bits), **distillation** (training a small model to imitate a large one), **caching** frequent answers, and **batching** requests so hardware is used efficiently, at the price of waiting for a batch to fill.

Ask what accuracy is worth. If a model that is slightly less accurate costs a fraction as much and answers in a few milliseconds, it may deliver more value. Measure latency at the slow end, not only the average, because the slowest few percent of requests are what users notice. And include the cost of operating the model, since retraining, monitoring and on-call time often exceed the cost of the first training run.

## Common mistakes

- **Deploying with no monitoring.** Silent failure is the default for ML, so add input, prediction and outcome monitoring before launch.
- **Recomputing features separately in training and serving.** Share one implementation and validate inputs at serving time.
- **Retraining automatically and promoting blindly.** Validate the data, compare with the current model and promote only on evidence.
- **Recording only the model file.** Also record the data version, code version, settings and environment, or the model cannot be rebuilt.
- **Treating a difference between two runs as real without checking the seed spread.** Run several seeds before declaring a winner.

## Quick check

1. Why do ML systems fail "silently"?

**Answer:** Their behaviour depends on data, which changes with the world, so predictions can become worse without any error or code change.

2. What does a content hash let you do?

**Answer:** Identify data or a model file by its exact bytes, so any change is detected and two people can confirm they use identical inputs.

3. What is training-serving skew and how do you reduce it?

**Answer:** A mismatch between feature computation in training and in serving. Share one feature implementation, validate inputs and log served features.

4. What is the difference between data drift and concept drift?

**Answer:** Data drift is a change in the input distribution. Concept drift is a change in the relationship between inputs and correct outputs, which usually needs outcome labels to detect.

5. Why compare a retrained candidate with the production model before promoting it?

**Answer:** Retraining can produce a worse model, for example if the new data is faulty, so promotion should depend on measured improvement.

## Key takeaways

- ML systems depend on data as well as code, so they often fail silently when the world changes.
- The lifecycle is a loop: data, features, training, evaluation, registry, deployment, monitoring and back to retraining.
- Content hashes, recorded configurations and seeds make data, models and experiments identifiable and reproducible.
- Training-serving skew is prevented by shared feature code, input validation and logging of served features.
- A registry with stages, plus shadow, canary and A/B releases, makes rollout safe and rollback quick.
- Monitor system health, inputs, predictions and outcomes, and use a drift statistic such as PSI as an early warning.
- Retrain by schedule, drift or data volume, but validate, compare and promote only on evidence, while balancing accuracy against latency and cost.
