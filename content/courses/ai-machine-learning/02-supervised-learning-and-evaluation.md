---
title: Supervised Learning and Evaluation
summary: Train a classifier with scikit-learn and judge it honestly using held-out data and the right metrics.
duration: 18
order: 2
---

# Supervised Learning and Evaluation

A model is only useful if it works on data it has not seen. This lesson covers the main supervised tasks and the habits that keep your evaluation honest.

## Regression and classification

Supervised problems come in two main forms, depending on what the label looks like.

| Task | Label type | Example | Typical metric |
| --- | --- | --- | --- |
| Regression | A number | Predict a house price | Mean absolute error |
| Classification | A category | Is this email spam? | Accuracy, precision, recall |

Classification can be **binary** (two classes) or **multiclass** (many classes). Many classifiers also output a probability, such as "82% likely spam", which you convert to a decision using a threshold.

## Why we split the data

A model can memorize its training examples and still fail on new ones. Scoring it on the same data it trained on tells you nothing about that.

So we divide the data into three parts.

- **Training set**: used to fit the model's parameters.
- **Validation set**: used to compare models and tune settings.
- **Test set**: used once, at the end, to estimate real-world performance.

A common split is 60/20/20 or 70/15/15. If you keep peeking at the test set while tuning, it stops being an honest estimate.

## Overfitting and underfitting

**Underfitting** means the model is too simple to capture the pattern. It performs poorly on both training and new data. **Overfitting** means the model has learned noise and quirks of the training set. It performs well on training data but poorly on new data.

| Symptom | Likely problem | Common remedies |
| --- | --- | --- |
| Low training score, low validation score | Underfitting | More features, more flexible model |
| High training score, much lower validation score | Overfitting | More data, simpler model, regularization |

The goal is a model that generalizes: its validation performance is close to its training performance, and both are good.

## Splitting data in scikit-learn

The function `train_test_split` shuffles and divides data for you.

```python {5-7}
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
```

`stratify=y` keeps the class proportions the same in both parts, and `random_state` makes the split repeatable.

## Training and predicting

Every scikit-learn model follows the same `fit` and `predict` pattern.

```python
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
model.fit(X_train, y_train)

print("train accuracy:", model.score(X_train, y_train))
print("test accuracy:", model.score(X_test, y_test))
```

The pipeline scales features and trains the classifier together. Despite its name, logistic regression is a classification algorithm.

## The confusion matrix

Accuracy alone can mislead. If only 1% of transactions are fraud, a model that always says "not fraud" is 99% accurate and useless.

A **confusion matrix** counts each kind of outcome for a binary problem.

| | Predicted positive | Predicted negative |
| --- | --- | --- |
| **Actually positive** | True positive (TP) | False negative (FN) |
| **Actually negative** | False positive (FP) | True negative (TN) |

Every metric in the next section is built from these four counts.

## Accuracy, precision, and recall

- **Accuracy** = (TP + TN) / all examples. The share of predictions that were correct.
- **Precision** = TP / (TP + FP). Of the items flagged positive, how many truly were?
- **Recall** = TP / (TP + FN). Of the truly positive items, how many did we catch?

Precision and recall trade off. A cancer screening test should favor recall, because missing a case is costly. A spam filter that deletes mail should favor precision, because losing a real email is costly. The **F1 score** is the harmonic mean of the two when you need one number.

## Computing metrics

```python
from sklearn.metrics import confusion_matrix, classification_report

y_pred = model.predict(X_test)
print(confusion_matrix(y_test, y_pred))
print(classification_report(y_test, y_pred))
```

`classification_report` prints precision, recall, and F1 for each class in one table. Read the confusion matrix first so you know which mistakes the model actually makes.

## Cross-validation

A single split can be lucky or unlucky, especially with small datasets. **K-fold cross-validation** splits the training data into k parts and trains k times, each time holding out a different part for scoring.

```mermaid
flowchart LR
    A[Training data] --> B[Fold 1 held out]
    A --> C[Fold 2 held out]
    A --> D[Fold 3 held out]
    B --> E[Average the scores]
    C --> E
    D --> E
```

In scikit-learn, `cross_val_score(model, X_train, y_train, cv=5)` returns five scores. Their mean estimates performance, and their spread shows how stable it is.

## Quick check

A fraud model reports 99% accuracy, but only 1% of transactions are fraud and it catches almost none of them. Which metric would reveal the problem?

1. Training accuracy
2. Recall on the fraud class
3. The size of the training set

**Answer:** Recall on the fraud class, because it measures how many real fraud cases the model catches, which accuracy hides when classes are imbalanced.
