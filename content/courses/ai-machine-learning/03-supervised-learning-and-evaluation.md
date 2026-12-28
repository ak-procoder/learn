---
title: "Supervised Learning and Evaluation"
summary: "Tell regression from classification, train a model with gradient descent, understand k-nearest neighbours and decision trees, and judge a model honestly with a confusion matrix, F1, cross-validation and checks for leakage and imbalance."
duration: 15
order: 3
---

# Supervised Learning and Evaluation

Supervised learning is the workhorse of machine learning: show the computer examples with the right answers and it learns to predict answers for new cases. But training a model is the easy half. The harder half is measuring honestly whether it works, because a model can look excellent on paper and fail in real use.

## What you will learn

- Distinguish regression from classification and pick the right one for a problem.
- Explain a loss function and run a from-scratch gradient descent example.
- Describe how k-nearest neighbours and decision trees make predictions.
- Compute accuracy, precision, recall and F1 from a confusion matrix.
- Use cross-validation to get a steadier estimate of performance.
- Recognise data leakage and class imbalance, and know how to respond.

## Regression and classification

Supervised problems come in two main kinds, depending on the type of answer.

**Regression** predicts a number on a continuous scale, such as the price of a house, tomorrow's temperature, or how many minutes a delivery will take. **Classification** predicts a category, such as spam or not spam, or which of ten digits appears in an image.

A quick test: if the answer is something you could average meaningfully, it is regression. If the answer is a name or a yes/no, it is classification. Be careful with codes: postcodes are numbers but are really categories, so predicting one is classification.

Many classifiers produce a score first, such as a probability that an email is spam, and then apply a **threshold** to turn it into a category. The threshold is a choice you can adjust, and it changes the balance of mistakes, as we will see with precision and recall.

## Linear regression and loss

**Linear regression** fits a straight line, `prediction = w * x + b`, to the data. The numbers `w` (the **weight**, or slope) and `b` (the **bias**, or intercept) are the model's **parameters**, the values learning has to find.

How do we decide which line is best? We need a number that says how wrong the model is. This is the **loss function**. A common choice for regression is **mean squared error (MSE)**: for each example take the difference between prediction and truth, square it, and average. Squaring makes all errors positive and punishes big mistakes more than small ones.

```mermaid
flowchart LR
    A["Inputs x"] --> B["Model<br/>w*x + b"]
    B --> C["Predictions"]
    C --> D["Loss<br/>compare with true y"]
    D -->|"adjust w and b"| B
```

The diagram shows the learning loop. Predict, measure the loss, nudge the parameters to reduce it, and repeat. Training means searching for the parameters that make the loss small.

## Gradient descent from scratch

**Gradient descent** is the method for that search. Imagine standing on a foggy hill and wanting to reach the valley. You cannot see the valley, but you can feel which way the ground slopes under your feet. So you step downhill, check the slope again, and repeat. The loss is the height, and the slope is the **gradient**, which tells us how the loss changes as each parameter changes.

The size of each step is the **learning rate**. Too small and learning is slow. Too large and you overshoot the valley and may bounce around or diverge.

This program learns the rule `y = 2x + 1` from five points, using the gradients of MSE.

```python
xs = [1, 2, 3, 4, 5]
ys = [3, 5, 7, 9, 11]          # true rule: y = 2x + 1

w, b = 0.0, 0.0
lr = 0.02
n = len(xs)

for step in range(1001):
    preds = [w * x + b for x in xs]
    loss = sum((p - y) ** 2 for p, y in zip(preds, ys)) / n
    dw = sum(2 * (p - y) * x for p, y, x in zip(preds, ys, xs)) / n
    db = sum(2 * (p - y) for p, y in zip(preds, ys)) / n
    w -= lr * dw
    b -= lr * db
    if step % 250 == 0:
        print(f"step {step:4d}  loss={loss:.4f}  w={w:.3f}  b={b:.3f}")
```

```text
step    0  loss=57.0000  w=1.000  b=0.280
step  250  loss=0.0011  w=2.021  b=0.925
step  500  loss=0.0000  w=2.004  b=0.986
step  750  loss=0.0000  w=2.001  b=0.997
step 1000  loss=0.0000  w=2.000  b=1.000
```

## Reading the training output

Look at what the printout tells us. At step 0 the loss is large, because the model started at `w = 0, b = 0` and predicts zero for everything. The printed loss is the one computed before that step's update, which is why `w` and `b` already show their first update.

Within a few hundred steps the loss collapses toward zero and the parameters approach the true values 2 and 1. The model discovered the rule without being told it. Notice that `b` converges more slowly than `w`: the two parameters have different slopes, so they move at different speeds.

Try changing `lr` to 0.2 and the loss explodes instead of shrinking, until Python raises an overflow error. That demonstrates a learning rate that is too large. In real projects you watch the loss curve during training: a steadily falling curve is healthy, a jumping or rising curve signals a bad learning rate or a bug.

Real models have many more parameters, but the loop is identical: predict, compute loss, compute gradient, step.

## k-nearest neighbours

**k-nearest neighbours (k-NN)** is one of the simplest classifiers. To predict the label of a new point, find the `k` training points closest to it, and let them vote. The idea is that similar things tend to have similar labels.

Training is trivial because the model just stores the data. The work happens at prediction time, where it measures **distance**, usually the straight-line (Euclidean) distance, to every stored example.

```python
import math

train = [((150, 50), "A"), ((155, 52), "A"), ((160, 55), "A"),
         ((175, 80), "B"), ((180, 85), "B"), ((185, 90), "B")]

def knn(point, k=3):
    nearest = sorted(train, key=lambda r: math.dist(point, r[0]))[:k]
    votes = [label for _, label in nearest]
    return max(set(votes), key=votes.count)

print(knn((158, 54)), knn((178, 82)))
```

```text
A B
```

Two cautions. First, `k` is a choice: a tiny `k` follows noise (overfitting), a huge `k` blurs real boundaries (underfitting). Second, distance is sensitive to scale. If one feature is measured in thousands and another in single digits, the big one dominates, so features are usually **scaled** to comparable ranges first.

## Decision trees

A **decision tree** predicts by asking a chain of yes/no questions about the features, like a game of twenty questions. Each internal node tests one feature, each branch is an answer, and each leaf gives a prediction.

```mermaid
flowchart TB
    A{"Hours studied > 3?"}
    A -->|"no"| B{"Attended class?"}
    A -->|"yes"| C["Predict: pass"]
    B -->|"no"| D["Predict: fail"]
    B -->|"yes"| E["Predict: pass"]
```

To read a prediction, start at the top and follow the answers down to a leaf. The big advantage is that humans can read the result, which helps in explaining decisions.

Learning a tree means choosing, at each step, the question that best separates the labels into purer groups. A group is **pure** when it contains mostly one label. Left unchecked, a tree keeps splitting until every training example has its own leaf, which is memorisation. So we limit its depth or prune branches. Trees are therefore a clear example of the overfitting trade-off: deeper means more flexible, and more likely to overfit.

## The confusion matrix

Accuracy, the share of correct predictions, is a natural first metric. But it hides the kind of mistakes made. A **confusion matrix** counts predictions in four boxes for a yes/no problem, where "positive" means the thing we look for, such as a disease or spam.

| | Predicted positive | Predicted negative |
| --- | --- | --- |
| **Actually positive** | True positive (TP) | False negative (FN) |
| **Actually negative** | False positive (FP) | True negative (TN) |

A **false positive** is a false alarm: we said yes, but the answer was no. A **false negative** is a miss: we said no, but the answer was yes. These errors have different costs. In cancer screening, a miss is much worse than a false alarm. In a spam filter, a false positive (a real email in the junk folder) may be worse than a spam email getting through.

## Precision, recall and F1

The matrix gives rise to several metrics, each answering a different question.

- **Accuracy** = (TP + TN) / all. How often are we right overall?
- **Precision** = TP / (TP + FP). When we say positive, how often are we right?
- **Recall** = TP / (TP + FN). Of all real positives, how many did we find?
- **F1** is the harmonic mean of precision and recall: 2 * P * R / (P + R). It is high only when both are high.

Here is a worked example with 15 cases, 5 truly positive and 10 truly negative.

```python
actual    = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
predicted = [1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]

tp = sum(a == 1 and p == 1 for a, p in zip(actual, predicted))
fp = sum(a == 0 and p == 1 for a, p in zip(actual, predicted))
fn = sum(a == 1 and p == 0 for a, p in zip(actual, predicted))
tn = sum(a == 0 and p == 0 for a, p in zip(actual, predicted))

accuracy = (tp + tn) / len(actual)
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)
print("TP FP FN TN:", tp, fp, fn, tn)
print(f"accuracy={accuracy:.2f} precision={precision:.2f} recall={recall:.2f} f1={f1:.2f}")
```

```text
TP FP FN TN: 3 1 2 9
accuracy=0.80 precision=0.75 recall=0.60 f1=0.67
```

By hand: accuracy is (3 + 9) / 15 = 0.80. Precision is 3 / 4 = 0.75. Recall is 3 / 5 = 0.60. Raising the decision threshold usually raises precision and lowers recall, and lowering it does the opposite, so you choose the balance that fits the costs.

## Cross-validation

A single train/validation split can mislead, because the result depends on which examples landed where. With a small dataset you might get a lucky or unlucky split. **Cross-validation** reduces this luck.

In **k-fold cross-validation**, you divide the data into `k` equal parts (folds). You train `k` times; each time one fold is the validation set and the other folds form the training set. Then you average the `k` scores.

```mermaid
flowchart LR
    A["Round 1<br/>fold 1 validates"] --> D["Average<br/>the scores"]
    B["Round 2<br/>fold 2 validates"] --> D
    C["Round 3<br/>fold 3 validates"] --> D
```

Every example is used for validation exactly once, and the spread between rounds tells you how stable the model is. If scores vary wildly between folds, the estimate is shaky. The cost is training `k` times, which can be expensive for large models. Keep a separate final test set even when using cross-validation, so the last check stays untouched.

## Data leakage

**Data leakage** happens when information from outside the training data, especially information about the answer, sneaks into training or evaluation. It makes the score look great and then collapses in real use.

Leakage has several common forms:

- **Using a feature that reveals the label.** Predicting whether a patient has a condition using a field such as "treatment started", which only exists after diagnosis.
- **Preparing data before splitting.** If you scale or fill in missing values using statistics from the whole dataset, information from the validation set leaks into training. Fit such steps on training data only.
- **Duplicates across splits.** The same example appearing in both training and test sets.
- **Time travel.** For time-based problems, training on the future to predict the past. Split by time, with older data for training and newer data for testing.

A warning sign is a result that seems too good to be true. Ask of every feature: would I have this value at the moment of prediction?

## Class imbalance

A dataset has **class imbalance** when one class is far more common than the other, such as fraud among ordinary payments. Accuracy becomes misleading here. A model that always predicts "not fraud" is mostly right but useless.

```python
actual = [1] * 5 + [0] * 95
predicted = [0] * 100
acc = sum(a == p for a, p in zip(actual, predicted)) / 100
tp = sum(a == 1 and p == 1 for a, p in zip(actual, predicted))
recall = tp / sum(actual)
print("accuracy:", acc, "recall:", recall)
```

```text
accuracy: 0.95 recall: 0.0
```

Accuracy is 95 percent and recall is zero. The model finds none of the cases we care about. So with imbalance, report precision, recall and F1 for the rare class. Options for improving the model include collecting more examples of the rare class, giving rare-class errors a higher weight during training, resampling the data, and adjusting the decision threshold. Always split first, then resample only the training set, or you leak.

## Common mistakes

- **Judging by accuracy alone.** Check the confusion matrix, and use precision, recall and F1 when classes are imbalanced or error costs differ.
- **Fitting preprocessing on all the data.** Compute scaling and imputation from the training set only.
- **Using the test set repeatedly.** Tune with validation data or cross-validation; test once.
- **Picking a learning rate blindly.** Watch the loss curve; if it rises or jumps, reduce the rate.
- **Forgetting to scale features for distance-based models.** k-NN needs comparable feature scales.

## Quick check

1. Is predicting the number of minutes a delivery will take regression or classification?

**Answer:** Regression, because the answer is a number on a continuous scale.

2. A model finds 3 of 5 real positives and raises 1 false alarm. What are its precision and recall?

**Answer:** Precision is 3 / (3 + 1) = 0.75. Recall is 3 / 5 = 0.60.

3. Why is accuracy misleading when 95 percent of examples are negative?

**Answer:** A model that always predicts negative gets 95 percent accuracy while finding no positives, so recall for the class that matters is zero.

4. What does a too-high learning rate do in gradient descent?

**Answer:** Steps overshoot the minimum, so the loss can bounce around or grow instead of shrinking.

## Key takeaways

- Regression predicts numbers; classification predicts categories.
- A loss function scores how wrong a model is, and gradient descent lowers it by repeated small steps controlled by the learning rate.
- k-NN predicts by voting among the closest stored examples; decision trees predict by asking a chain of questions and overfit if grown too deep.
- The confusion matrix leads to accuracy, precision, recall and F1, and the right metric depends on the cost of each kind of error.
- Cross-validation averages several train/validation splits for a steadier estimate.
- Data leakage gives falsely good results; split first and use only information available at prediction time.
- With class imbalance, accuracy hides failure, so focus on metrics for the rare class.
