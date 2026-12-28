---
title: "Responsible AI and Deployment"
summary: "Find and measure bias across groups, protect privacy, document and explain models, deploy them in batch or online form while monitoring drift, and use a pre-launch checklist that keeps humans in the loop."
duration: 15
order: 11
---

# Responsible AI and Deployment

A model that scores well in a notebook is not yet a good product. Once it influences who gets a loan, which message is flagged or what a person sees, its mistakes land on real people, and its behaviour can change after launch. Responsible AI is the practice of building models that are fair, private, understandable and well run, and deployment is where those promises are kept or broken.

## What you will learn

- Identify where bias enters through data, labels and design choices.
- Check a model's results separately for each group and interpret the gaps.
- Describe privacy risks and ways to reduce them.
- Explain transparency, explainability and what a model card records.
- Compare batch and online deployment and describe versioning and drift monitoring.
- Use a pre-launch checklist and explain why human oversight still matters.

## Where bias comes from

A model learns patterns from data, so if the data reflects unfair patterns, the model learns them too. **Bias** here means a systematic tendency that produces unfair or inaccurate results for some people. It rarely comes from one bad decision. It usually enters at several points.

**Historical bias:** the world the data describes was already unequal. If past hiring favoured one group, a model trained on past hires learns that preference as if it were a rule.

**Sampling bias:** the data does not represent everyone who will use the model. A voice system trained mostly on some accents will work worse for others.

**Label bias:** the answers themselves are flawed. If labels come from subjective human judgement, or from a proxy measure such as "was arrested" standing in for "committed a crime", the model inherits the flaw.

**Measurement bias:** the same feature is recorded differently across groups, for instance because devices or procedures differ.

**Design bias:** choices about the goal, the threshold and what counts as success can favour some outcomes.

## Proxies and sensitive attributes

A natural reaction is to remove sensitive attributes, such as gender or ethnicity, from the data and declare the model fair. This rarely works. Other features can act as **proxies**, meaning they correlate with the removed attribute. Postal code, for example, can correlate with ethnicity or income because of how neighbourhoods developed.

```mermaid
flowchart LR
    A["Sensitive attribute<br/>removed from data"] -.-> B["Still correlated with"]
    B --> C["Proxy features<br/>such as location"]
    C --> D["Model output"]
```

Read the diagram as an indirect path: even without the sensitive column, the proxy lets its influence reach the prediction. That is why fairness is checked on the outputs of the model, using group information held aside for auditing, not just by deleting columns.

There is also a legal and ethical side. Rules about protected characteristics differ between countries and sectors, so teams should involve people with that expertise instead of guessing.

## Checking fairness per group

An overall accuracy number can hide large differences. A model can be 90 percent accurate overall and much worse for a small group, because that group barely affects the average. So we **disaggregate**: compute metrics separately for each group.

The example below uses a small made-up table of (group, actual, predicted) results, with 1 meaning a positive outcome such as being approved.

```python
rows = [
    ("A", 1, 1), ("A", 1, 1), ("A", 1, 0), ("A", 0, 0), ("A", 0, 0),
    ("A", 0, 1), ("A", 1, 1), ("A", 0, 0),
    ("B", 1, 1), ("B", 1, 0), ("B", 1, 0), ("B", 0, 0), ("B", 0, 0),
    ("B", 0, 0), ("B", 1, 0), ("B", 0, 1),
]

for g in ("A", "B"):
    grp = [r for r in rows if r[0] == g]
    correct = sum(a == p for _, a, p in grp) / len(grp)
    positives = [r for r in grp if r[1] == 1]
    recall = sum(p for _, _, p in positives) / len(positives)
    selected = sum(p for _, _, p in grp) / len(grp)
    print(f"group {g}: accuracy={correct:.2f} recall={recall:.2f} selection_rate={selected:.2f}")
```

```text
group A: accuracy=0.75 recall=0.75 selection_rate=0.50
group B: accuracy=0.50 recall=0.25 selection_rate=0.25
```

## Interpreting group gaps

The output shows three different measurements. **Accuracy** is the share of correct predictions. **Recall** (here, the true positive rate) is the share of people who deserved a positive outcome and got one. **Selection rate** is the share of everyone who received a positive prediction.

In this made-up data, group B gets lower accuracy, and only one in four of its qualified members is identified, compared with three in four for group A. That is a serious gap in who benefits from the model.

Several fairness definitions exist, and they can conflict. Equal selection rates between groups is one idea, and equal true positive rates (sometimes called equal opportunity) is another. When the underlying rates differ between groups, you generally cannot satisfy all definitions at once. So there is no single universal fairness number. The team must choose measures that suit the harm at stake, state the reasons, and keep checking. Also, small groups give noisy estimates, so note group sizes before drawing conclusions.

## Privacy

Training data often contains information about real people. **Privacy** means protecting that information from misuse and exposure, and respecting what people agreed to.

Key habits start with **data minimisation**: collect and keep only what the task needs. The less you hold, the less can leak. Get appropriate **consent** and be clear about purpose, and delete data you no longer need.

Removing obvious identifiers such as names is called **anonymisation**, but it is weaker than it sounds. Combinations of ordinary fields, such as age, postcode and occupation, can identify a person, so data that looks anonymous may be **re-identified**. Treat it carefully anyway.

Models themselves can leak. A large model can sometimes reproduce parts of its training data, so sensitive records should not be used casually for training. Techniques such as **differential privacy**, which adds carefully calibrated noise so individual records cannot be singled out, and **federated learning**, where training happens on user devices without collecting raw data, aim to reduce this risk. Also restrict who can access datasets and logs, and encrypt data in storage and transit.

## Transparency and explainability

**Transparency** means being open about what a system is, what data it uses and where it is used. **Explainability** means being able to give reasons for a particular prediction that a person can understand. They matter because people affected by a decision deserve to understand and challenge it, and because explanations help developers find bugs.

Some models are **interpretable** by design. A short decision tree or a linear model can be read directly. Complex models are harder to inspect, so teams use **post-hoc** methods that probe them from outside.

One common idea is **feature importance**: measure how much the performance drops when a feature's values are shuffled, which shows how much the model relies on it. Another gives **local explanations**, such as "for this applicant, income and existing debt pushed the score most".

Be careful, though. Explanations describe the model's behaviour, not necessarily the real-world cause. A feature being important does not mean it causes the outcome. And an explanation can be persuasive while being incomplete, so test it, instead of trusting it blindly.

## Model cards and documentation

Documentation is how knowledge about a model survives beyond its creators. A **model card** is a short structured document that travels with a model. A companion idea, a **datasheet for a dataset**, describes the data in the same way.

A useful model card covers:

- **Purpose and intended use:** what the model is for, and who will use it.
- **Out-of-scope uses:** situations where it should not be used.
- **Training data:** source, time span, known gaps and how labels were produced.
- **Evaluation:** which metrics, on what data, with results broken down by group.
- **Limitations and risks:** known failure modes and populations it serves poorly.
- **Ownership and version:** who maintains it and how to report problems.

Writing the card forces the team to ask hard questions before launch. It also lets a later user, or an auditor, decide if the model fits a new situation, rather than reusing it blindly.

## Deploying a model

**Deployment** means putting a trained model where it can produce predictions for real work. There are two main patterns.

In **batch** prediction, the model runs on a large set of records on a schedule, such as nightly scoring of all customers, and stores the results for later use. It is simple, efficient and easy to check before results are used, but the answers are only as fresh as the last run.

In **online** (real-time) prediction, the model sits behind a service and answers each request as it arrives, such as scoring a payment while the customer waits. It gives fresh answers but needs low delay, high availability and careful handling of traffic spikes.

| Aspect | Batch | Online |
| --- | --- | --- |
| Freshness | As of last run | Immediate |
| Complexity | Lower | Higher |
| Latency limits | Loose | Tight |
| Good for | Reports, nightly scoring | Interactive decisions |

Choose by asking how quickly the decision must be made. Do not build a real-time service if a nightly job meets the need.

## Versioning, rollout and monitoring

A deployed model is more than a file. It is the model, the code that prepares its inputs, and the data it was trained on. **Versioning** records all three, so you can reproduce a result, compare versions and roll back to a known good one.

```mermaid
flowchart LR
    A["Training data<br/>and code"] --> B["Train and evaluate"]
    B --> C["Register model<br/>with a version"]
    C --> D["Deploy gradually"]
    D --> E["Serve predictions"]
    E --> F["Monitor"]
    F -->|"drift or errors"| A
```

Roll out gradually, as with other software, perhaps to a small share of traffic first, and keep the previous version ready. The loop back from monitoring to training is the key: a deployed model is never finished.

Monitor technical health (speed, errors) and model quality. Quality is hard to see immediately, because true outcomes may arrive late. Meanwhile you can watch the inputs and the predictions themselves.

## Detecting drift

**Drift** is when the world changes so the model's training data no longer matches live data. **Data drift** is a change in the input distribution. **Concept drift** is a change in the relationship between inputs and the right answer, for example customer behaviour shifting.

A simple check compares live feature values with the training distribution. This sketch measures how far the live average has moved, in units of the training standard deviation, and alerts above an illustrative cut-off of 0.5.

```python
import random
import statistics

random.seed(7)
training = [random.gauss(50, 10) for _ in range(500)]
live_ok = [random.gauss(50, 10) for _ in range(500)]
live_shifted = [random.gauss(65, 10) for _ in range(500)]

mean, sd = statistics.mean(training), statistics.stdev(training)

def drift_score(live):
    return abs(statistics.mean(live) - mean) / sd

for name, live in [("live_ok", live_ok), ("live_shifted", live_shifted)]:
    score = drift_score(live)
    print(f"{name}: drift score={score:.2f}", "ALERT" if score > 0.5 else "ok")
```

```text
live_ok: drift score=0.03 ok
live_shifted: drift score=1.49 ALERT
```

Real systems use richer tests across many features, and tune cut-offs to avoid noisy alerts. When drift appears, investigate, and then retrain, fix the data pipeline or retire the model.

## A checklist before shipping

A checklist turns good intentions into a repeatable gate. Adapt it to your project.

1. **Purpose:** Is the goal clear, and is ML the right tool compared with a simple rule?
2. **Data:** Is the data legal to use, representative, and documented, with known gaps noted?
3. **Evaluation:** Was the model tested on unseen data, with no leakage, using metrics matched to real costs?
4. **Fairness:** Were results checked per group, and are the gaps understood and accepted or fixed?
5. **Privacy and security:** Is personal data minimised, protected and access-controlled?
6. **Explainability:** Can affected people and operators get a reasonable explanation?
7. **Documentation:** Is the model card written, with owner and version?
8. **Operations:** Are monitoring, drift alerts, rollback and a retraining plan in place?
9. **Oversight:** Is there a way for a human to review, override and appeal a decision?

If any answer is no, either fix it or record the risk and who accepted it.

## Limits and human oversight

Even a well-built model is limited. It is a pattern matcher trained on past data. It can be confidently wrong, it can fail on unfamiliar cases, and it cannot take responsibility for a decision.

Human oversight keeps accountability with people. How much is needed depends on the stakes. Low-risk suggestions, such as a playlist, can run automatically. High-risk decisions, such as health, safety, credit, or legal outcomes, should keep a person in the loop, with the ability to review and override the model.

Oversight only works if it is real. If reviewers see hundreds of cases an hour and always click "agree", they are rubber-stamping. This is **automation bias**, the habit of over-trusting machine output. Design the process so that people have time, information and authority to disagree. Provide clear ways for affected people to appeal. And decide in advance when the system should abstain and pass the case to a human, for example when its confidence is low.

## Common mistakes

- **Reporting only overall accuracy.** Break results down by group and by case type, and look at errors, not just averages.
- **Assuming that removing sensitive columns makes a model fair.** Check outputs, because proxies carry the signal.
- **Launching without monitoring.** Track inputs, predictions and outcomes, and set drift alerts and a retraining plan.
- **Treating documentation as optional.** Write the model card before launch, while the decisions are fresh.
- **Adding human review that is only a formality.** Give reviewers time, context and real authority to override.

## Quick check

1. Why can removing a sensitive attribute fail to prevent bias?

**Answer:** Other features can act as proxies correlated with it, so the model can still reproduce the unfair pattern.

2. Why compute metrics per group?

**Answer:** Overall averages can hide poor performance for smaller groups, so per-group results reveal gaps.

3. When would you choose batch over online prediction?

**Answer:** When decisions do not need to be instant, such as nightly scoring, because batch is simpler, cheaper and easier to check.

4. What is drift, and why monitor it?

**Answer:** Drift is a change in the data or the input-output relationship after training. It can quietly reduce accuracy, so monitoring catches it early.

## Key takeaways

- Bias enters through history, sampling, labels, measurement and design choices, not only through bad intent.
- Check outcomes for each group; fairness definitions can conflict, so choose and justify measures that fit the harm.
- Minimise data, protect it, and remember that apparently anonymous data and trained models can leak information.
- Explanations and model cards support transparency, but explanations describe behaviour, not necessarily causes.
- Choose batch or online deployment based on how fast the decision is needed, and version the model, code and data together.
- Monitor for drift, with a plan to retrain, fix or retire the model.
- Use a pre-launch checklist and meaningful human oversight, especially for high-stakes decisions.
