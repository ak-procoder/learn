---
title: Responsible AI and Deployment
summary: Identify common risks such as bias, leakage, and drift, and choose a sensible way to deploy and monitor a model.
duration: 16
order: 4
---

# Responsible AI and Deployment

A model that scores well in a notebook can still cause harm or quietly degrade in production. This lesson covers the risks to check for and the practices for running models safely.

## Bias and fairness

Models learn from data, and data reflects the world that produced it. If past hiring decisions favored certain groups, a model trained on them can reproduce that pattern.

Bias can enter in several ways: unrepresentative samples, labels that encode human prejudice, or **proxy features** such as postal code that correlate with protected attributes. Removing the sensitive column does not remove the bias if proxies remain.

To check fairness, evaluate metrics separately for each group.

```python {5-6}
import pandas as pd
from sklearn.metrics import recall_score

df = pd.DataFrame({"group": groups, "y": y_test, "pred": y_pred})
for name, part in df.groupby("group"):
    print(name, recall_score(part["y"], part["pred"]))
```

Large gaps between groups are a signal to investigate. Which fairness definition applies is a decision for people, not just code.

## Privacy

Training data often contains personal information. Collect only what you need, and be clear about how it will be used.

- **Data minimization**: do not keep columns you do not need.
- **Anonymization**: remove or hash direct identifiers, remembering that combinations of fields can still re-identify people.
- **Access control**: limit who can read raw data and trained models.
- **Memorization**: large models can sometimes reproduce training examples, so avoid training on sensitive text unless necessary.

Follow the laws and policies that apply to your data and region, and involve privacy specialists for sensitive projects.

## Explainability

Stakeholders often need to know why a model made a decision. Simple models such as linear regression and small decision trees are **interpretable**: you can read how each feature contributes.

For complex models, **post-hoc explanation** tools estimate which features mattered. Permutation importance is one simple method: shuffle one feature and see how much the score drops.

```python
from sklearn.inspection import permutation_importance

result = permutation_importance(model, X_test, y_test, n_repeats=5, random_state=0)
print(result.importances_mean)
```

A large drop means the model relied heavily on that feature. These explanations are approximations, so treat them as evidence rather than proof.

## Data leakage

**Data leakage** happens when information that would not be available at prediction time sneaks into training. It makes evaluation scores look excellent and production results disappointing.

| Leak type | Example | Fix |
| --- | --- | --- |
| Target leakage | A "refund issued" column used to predict churn | Drop features created after the outcome |
| Preprocessing leakage | Scaling on the full dataset before splitting | Fit scalers only on training data |
| Duplicate leakage | Same record in both train and test sets | Deduplicate before splitting |
| Time leakage | Random split of time-ordered data | Train on the past, test on the future |

Using a scikit-learn `Pipeline` helps prevent preprocessing leakage, because transformers are fit only on training folds.

## Monitoring and drift

The world changes after you deploy. **Data drift** means the input distribution shifts, such as customers behaving differently after a price change. **Concept drift** means the relationship between inputs and the label changes, such as new fraud tactics.

```mermaid
flowchart LR
    A[Live requests] --> B[Model]
    B --> C[Predictions]
    A --> D[Monitor inputs]
    C --> E[Monitor outputs]
    D --> F[Alert and retrain]
    E --> F
```

Track input statistics, prediction distributions, latency, and errors. When true labels arrive later, compute real accuracy on recent data. Set alerts so that drift triggers a review or retraining.

## Batch versus real-time deployment

How predictions are delivered depends on how soon they are needed.

| Pattern | How it works | Good for | Trade-off |
| --- | --- | --- | --- |
| Batch | Score many records on a schedule and store results | Nightly recommendations, risk reports | Results can be hours old |
| Real-time | A service answers each request immediately | Fraud checks at payment, search ranking | Needs low latency and high availability |

Choose batch when freshness is not critical, because it is simpler and cheaper to operate. Choose real-time when the decision must happen during the user's action.

## Serving a model

A trained model is typically saved to a file and loaded by the serving code.

```python
import joblib

joblib.dump(model, "model.joblib")

loaded = joblib.load("model.joblib")
print(loaded.predict(X_test[:1]))
```

Only load model files from sources you trust, since loading can execute code. In production, record the model version with each prediction so you can trace problems and roll back safely.

## A responsible release checklist

Before launching, ask a few concrete questions.

- Does the model perform acceptably for every relevant group?
- Could any feature be unavailable or different at prediction time?
- Can we explain decisions to the people they affect?
- Is there a human review path for high-stakes cases?
- Who is alerted when metrics degrade, and how do we roll back?

Responsible AI is not a single step at the end. It is part of every stage of the workflow.

## Quick check

A model predicting customer churn uses a feature called "account closure date". Test accuracy is 99%, but production accuracy is poor. What is the most likely cause?

1. Underfitting
2. Target leakage
3. Concept drift in the first week

**Answer:** Target leakage, because the closure date is only known after the customer has already churned, so it is unavailable when predicting.
