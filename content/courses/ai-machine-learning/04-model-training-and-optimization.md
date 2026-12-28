---
title: "Model Training and Optimization"
summary: "Explain training as a search for low loss, compare gradient descent variants and learning rates, diagnose bias and variance from learning curves, and tune and debug a model systematically."
duration: 20
order: 4
---

# Model Training and Optimization

Choosing a model is only the start. A model begins with arbitrary settings and has to be trained into something useful, and training can go wrong in quiet ways: it may crawl, explode, memorise or stall. Understanding how training works, and how to read its symptoms, lets you fix a model instead of guessing.

## What you will learn

- Describe training as an optimization loop that searches for parameters with low loss.
- Compare batch, stochastic and mini-batch gradient descent, and explain the idea of momentum.
- Show how the learning rate changes training, using a runnable example.
- Diagnose bias and variance from training and validation errors and from learning curves.
- Explain how L1 and L2 penalties, dropout and early stopping reduce overfitting.
- Tune hyperparameters with grid or random search, and work through a checklist when a model will not train.

## Training as optimization

In lesson 3 you ran gradient descent on a straight line. Here we step back and see it as a general recipe. **Training** is an **optimization** problem: out of all possible settings of the model's **parameters** (the numbers it learns, such as weights), find the setting with the lowest **loss**, the score that measures how wrong the model is on the training data.

The loop is always the same. Make predictions, compute the loss, work out which direction to change each parameter to lower it, take a small step, and repeat. Each pass over the whole training set is called an **epoch**.

```mermaid
flowchart LR
    A["Parameters<br/>current values"] --> B["Predict on<br/>training data"]
    B --> C["Compute loss"]
    C --> D["Compute gradient<br/>direction of increase"]
    D --> E["Step the other way<br/>scaled by learning rate"]
    E --> A
```

The loop turns round until the loss stops improving or a budget of epochs runs out. Notice that the algorithm never sees the "best" answer. It only feels the slope where it stands and keeps walking downhill.

## Loss landscapes

Imagine plotting the loss for every possible combination of parameters. With one parameter you get a curve, with two a surface of hills and valleys, and with millions of parameters a landscape you cannot picture but which behaves in similar ways. This is the **loss landscape**. Training is a walk across it, looking for low ground.

For a straight-line model with squared error, the landscape is a single smooth bowl, so any downhill walk reaches the bottom. For neural networks (lesson 6) the landscape is bumpy, with flat patches, narrow valleys and many low points. A **local minimum** is a point lower than its neighbours but not the lowest overall. In practice, a good local minimum is often good enough, and the main trouble is slow progress across flat or stretched regions, not getting trapped.

A useful picture is a long, narrow canyon. The walls are steep and the floor slopes gently. A walker taking big steps bounces from wall to wall, while a careful one inches along the floor. Both problems appear in the next sections.

## The learning rate in practice

The **learning rate** scales each step. It is the single most influential setting in gradient descent. The toy below minimises `(w - 3) ** 2`, a bowl whose bottom is at `w = 3`, starting from `w = 0`, with four different learning rates.

```python
def loss(w):
    return (w - 3) ** 2

def grad(w):
    return 2 * (w - 3)

for lr in [0.01, 0.1, 0.9, 1.1]:
    w = 0.0
    path = []
    for step in range(20):
        w -= lr * grad(w)
        path.append(w)
    print(f"lr={lr:<5} first steps={[round(p, 2) for p in path[:4]]} final w={w:.3f} loss={loss(w):.3g}")
```

```text
lr=0.01  first steps=[0.06, 0.12, 0.18, 0.23] final w=0.997 loss=4.01
lr=0.1   first steps=[0.6, 1.08, 1.46, 1.77] final w=2.965 loss=0.0012
lr=0.9   first steps=[5.4, 1.08, 4.54, 1.77] final w=2.965 loss=0.0012
lr=1.1   first steps=[6.6, -1.32, 8.18, -3.22] final w=-112.013 loss=1.32e+04
```

---

### Reading the learning rate results

With 0.01 the steps are tiny, and after 20 steps `w` has barely reached 1, so the loss is still large. This is not a bug, just slowness. With 0.1 each step is a sensible fraction of the remaining distance and the loss is nearly zero.

With 0.9 something interesting happens: `w` jumps past the target to 5.4, then back to 1.08, then to 4.54. It oscillates around the bottom but each swing is smaller, so it still converges. It ends in the same place as 0.1 only because for this particular bowl the shrink factor is -0.8 versus 0.8, so the distance falls the same way. With 1.1 each swing is bigger than the last, so the walker is thrown further away and the loss explodes.

The practical lessons: a rate too low wastes time, a rate somewhat too high oscillates, and a rate far too high diverges. Watch the loss curve, and if it rises or turns into `nan` (not a number), lower the rate. Standardizing features, as in lesson 2, helps because it makes one rate suit all parameters.

## Batch, stochastic and mini-batch

The gradient needs data. How much data should each step use? There are three common answers.

**Batch gradient descent** uses the whole training set for every step. The gradient is exact for that data, but each step is expensive, and there is only one step per epoch.

---

**Stochastic gradient descent (SGD)** uses a single example per step. Steps are cheap and frequent, but each gradient is a noisy estimate, so the path jitters.

**Mini-batch gradient descent** uses a small group, such as 32 examples. It balances both: steadier than SGD, much cheaper per step than batch, and it makes good use of hardware that processes groups efficiently. It is the default in most real training. Many people say "SGD" loosely and mean mini-batch.

---

We train the same line, `y = 3x + 1` plus noise, for 20 epochs with each variant. All start at zero and use the same learning rate.

```python
import random

rng = random.Random(0)
xs = [rng.uniform(-1, 1) for _ in range(60)]
data = [(x, 3 * x + 1 + rng.gauss(0, 0.3)) for x in xs]

def mse(w, b):
    return sum((w * x + b - y) ** 2 for x, y in data) / len(data)

def train(batch_size, epochs=20, lr=0.1):
    w = b = updates = 0
    r = random.Random(1)
    for _ in range(epochs):
        rows = data[:]
        r.shuffle(rows)
        for i in range(0, len(rows), batch_size):
            batch = rows[i:i + batch_size]
            dw = sum(2 * (w * x + b - y) * x for x, y in batch) / len(batch)
            db = sum(2 * (w * x + b - y) for x, y in batch) / len(batch)
            w, b, updates = w - lr * dw, b - lr * db, updates + 1
    return w, b, updates

for name, size in [("batch", 60), ("mini-batch", 10), ("stochastic", 1)]:
    w, b, n = train(size)
    print(f"{name:10s} updates={n:4d} w={w:.2f} b={b:.2f} loss={mse(w, b):.4f}")
```

```text
batch      updates=  20 w=2.11 b=1.10 loss=0.2762
mini-batch updates= 120 w=2.92 b=0.96 loss=0.0793
stochastic updates=1200 w=2.90 b=1.06 loss=0.0866
```

### What the variants show

Each variant sees the same data the same number of times, yet they end in different places. Batch made only 20 updates, so after 20 epochs `w` is still 2.11, short of the true 3. Mini-batch made 120 updates and is much closer. Stochastic made 1,200 updates and is close, but its result wobbles slightly because the last few steps are based on single noisy examples.

The lowest loss we could hope for is about 0.09, the variance of the noise we added (0.3 squared). No model can predict noise, so both mini-batch and stochastic are essentially at the floor.

Notice the shuffle at the start of each epoch. Without it, the model sees examples in the same order every time, and if the data is sorted by label, the model would be pulled toward one class at a time.

The trade-off is therefore updates per epoch against the quality of each update. Many cheap, slightly noisy steps usually beat few perfect ones. The noise can even help the walker escape shallow dips in a bumpy landscape.

## Momentum

In a narrow canyon, plain gradient descent zigzags across the steep direction while crawling along the gentle one. **Momentum** fixes this by remembering. Instead of stepping along only the current gradient, it keeps a running **velocity**: each step is the current gradient plus a fraction (often called beta) of the previous velocity.

Think of a ball rolling downhill. Steady pushes in the same direction build speed, while pushes that alternate left and right cancel out. So momentum speeds up along the canyon floor and dampens the zigzag.

The example minimises `x*x + 20*y*y`, an elongated bowl that is steep in `y` and gentle in `x`. It counts the steps until the loss is below 0.001.

```python
def steps_to_converge(lr, beta, max_steps=500):
    x, y, vx, vy = 5.0, 1.0, 0.0, 0.0
    for step in range(1, max_steps + 1):
        gx, gy = 2 * x, 40 * y            # slopes of f = x*x + 20*y*y
        vx, vy = beta * vx + gx, beta * vy + gy
        x, y = x - lr * vx, y - lr * vy
        if x * x + 20 * y * y < 1e-3:
            return step
    return "no convergence"

for lr, beta in [(0.04, 0.0), (0.05, 0.0), (0.05, 0.5), (0.05, 0.9)]:
    print(f"lr={lr} momentum={beta}: {steps_to_converge(lr, beta)}")
```

```text
lr=0.04 momentum=0.0: 61
lr=0.05 momentum=0.0: no convergence
lr=0.05 momentum=0.5: 16
lr=0.05 momentum=0.9: 74
```

Plain descent needs 61 steps at its best rate, and at 0.05 the steep direction blows up. Moderate momentum reaches the goal in 16. Too much (0.9) overshoots and swings for longer. Like the learning rate, momentum is a setting to tune, not a switch that always helps. Popular optimisers build further on this idea, for example by also adapting the step size for each parameter.

## Parameters and hyperparameters

Two kinds of numbers control a model, and mixing them up causes confusion.

**Parameters** are learned from data during training, by the loop above: the weights and biases. You do not set them by hand.

**Hyperparameters** are choices you make before training that control how learning happens or how flexible the model is. Training cannot find them by itself, because they are not part of the loss being minimised.

| Kind | Examples | Who sets it | When |
| --- | --- | --- | --- |
| Parameter | Weights, biases | The training algorithm | During training |
| Hyperparameter | Learning rate, batch size, epochs, k in k-NN, tree depth, penalty strength | You, or a search procedure | Before training |

A useful test: if changing it requires restarting training, and a different value gives a different model rather than a better-fitted one, it is a hyperparameter. Because we judge hyperparameters by performance on unseen data, we choose them with the **validation set**, never the test set, as lesson 1 explained.

## Bias and variance

When a model's error is high, two different things can be wrong, and the remedies differ.

**Bias** is error from a model that is too simple to capture the real pattern. A straight line fitted to a curve misses it however much data you give. This is underfitting from lesson 1.

**Variance** is error from a model that is too sensitive to the particular training sample. It chases noise, so a different training sample would give a very different model. This is overfitting.

We illustrate it with k-nearest neighbours regression on noisy data from a sine curve. Small k follows every point, and a large k averages almost everything.

```python
import math, random

def make(n, seed):
    r = random.Random(seed)
    xs = [r.uniform(0, 6) for _ in range(n)]
    return [(x, math.sin(x) + r.gauss(0, 0.3)) for x in xs]

train, test = make(40, 1), make(200, 2)

def knn_predict(x, rows, k):
    nearest = sorted(rows, key=lambda r: abs(r[0] - x))[:k]
    return sum(y for _, y in nearest) / k

def error(rows, reference, k):
    return sum((knn_predict(x, reference, k) - y) ** 2 for x, y in rows) / len(rows)

print(" k   train   test")
for k in [1, 3, 8, 20, 40]:
    print(f"{k:2d}  {error(train, train, k):.3f}  {error(test, train, k):.3f}")
```

```text
 k   train   test
 1  0.000  0.173
 3  0.054  0.127
 8  0.095  0.122
20  0.259  0.179
40  0.630  0.600
```

## A bias and variance diagnostic table

Reading the output: with `k = 1` the training error is zero, because each training point is its own nearest neighbour, yet test error is higher. That gap is high variance. With `k = 40` the model predicts the overall average everywhere, so both errors are large: high bias. In between, around `k = 8`, the two errors are close and the test error is lowest. Moving from small to large `k` trades variance for bias.

| Training error | Validation error | Gap | Diagnosis | What to try |
| --- | --- | --- | --- | --- |
| High | High | Small | High bias (underfitting) | More flexible model, better features, train longer, weaker regularization |
| Low | Much higher | Large | High variance (overfitting) | More data, simpler model, stronger regularization, early stopping |
| Low | Low | Small | Good fit | Check on the test set once |
| High | Somewhat higher | Large | Both problems, or noisy data | Fix bias first, then variance; check the data |

There is an irreducible floor. Noisy data limits how low any error can go, so "low" means close to that floor, not zero. Here the noise variance is 0.09, so errors near 0.1 are about as good as it gets.

## Learning curves

A **learning curve** plots training and validation error against the amount of training data (or against training time). It shows what more data would do, and tells you where to spend effort.

We compare a straight-line model, which is too simple for a sine curve, with a 1-nearest-neighbour model that memorises.

```python
import math, random

def make(n, seed):
    r = random.Random(seed)
    return [(x, math.sin(x) + r.gauss(0, 0.3)) for x in (r.uniform(0, 6) for _ in range(n))]

def fit_line(rows):
    n = len(rows)
    mx, my = sum(x for x, _ in rows) / n, sum(y for _, y in rows) / n
    w = sum((x - mx) * (y - my) for x, y in rows) / sum((x - mx) ** 2 for x, _ in rows)
    return lambda x: w * (x - mx) + my
def fit_1nn(rows):
    return lambda x: min(rows, key=lambda r: abs(r[0] - x))[1]
def mse(model, rows):
    return sum((model(x) - y) ** 2 for x, y in rows) / len(rows)

test = make(300, 99)
for name, fit in [("line", fit_line), ("1-NN", fit_1nn)]:
    print(name, " n   train   test")
    for n in [5, 10, 20, 40, 80, 160]:
        rows = make(n, 7)
        model = fit(rows)
        print(f"     {n:3d}  {mse(model, rows):.3f}  {mse(model, test):.3f}")
```

```text
line  n   train   test
       5  0.210  0.497
      10  0.142  0.447
      20  0.197  0.329
      40  0.217  0.283
      80  0.234  0.288
     160  0.248  0.284
1-NN  n   train   test
       5  0.000  0.330
      10  0.000  0.258
      20  0.000  0.164
      40  0.000  0.180
      80  0.000  0.147
     160  0.000  0.178
```

### Reading learning curves

For the line, the training and test errors move toward each other and settle near 0.25 to 0.28, well above the 0.09 noise floor. Both curves are flat and high, so more data will not help. The model needs to be richer. This is the signature of **high bias**.

For 1-NN the training error stays at zero while the test error is higher and still moving. A visible gap that shrinks only slowly signals **high variance**. More data, a simpler model or regularization should help. The test values here bounce around a little, because each row uses a different random sample; read the trend, not single numbers.

```mermaid
flowchart TB
    A{"Training error<br/>close to the target?"}
    A -->|"no"| B["High bias:<br/>richer model, better features"]
    A -->|"yes"| C{"Validation error<br/>much higher?"}
    C -->|"yes"| D["High variance:<br/>more data, regularize"]
    C -->|"no"| E["Good fit"]
```

Use the chart as a first question order: fix underfitting before overfitting, because regularizing a model that cannot even fit the training data only makes it worse.

## Regularization with L1 and L2

**Regularization** adds a penalty to the loss so that the model prefers simpler solutions. The model now minimises `loss + penalty`, so it must trade fitting the data against keeping its weights small. Large weights usually mean the model is bending sharply to fit noise.

---

**L2 regularization** (ridge) penalises the sum of squared weights. It shrinks every weight smoothly toward zero but rarely makes one exactly zero. **L1 regularization** (lasso) penalises the sum of absolute values. Its constant push drives unhelpful weights to zero, which acts as automatic feature selection.

---

Here `x2` is pure noise. The true rule is `y = 3 * x1`. The penalty strengths are deliberately large so the effect is obvious.

```python
import random

r = random.Random(3)
rows = []
for _ in range(30):
    x1, x2 = r.uniform(-1, 1), r.uniform(-1, 1)
    rows.append((x1, x2, 3 * x1 + r.gauss(0, 0.5)))      # x2 is irrelevant

def train(l1=0.0, l2=0.0, lr=0.05, steps=2000):
    w1 = w2 = 0.0
    sign = lambda w: (w > 0) - (w < 0)
    for _ in range(steps):
        g1 = g2 = 0.0
        for x1, x2, y in rows:
            err = w1 * x1 + w2 * x2 - y
            g1 += 2 * err * x1 / len(rows)
            g2 += 2 * err * x2 / len(rows)
        w1 -= lr * (g1 + 2 * l2 * w1 + l1 * sign(w1))
        w2 -= lr * (g2 + 2 * l2 * w2 + l1 * sign(w2))
    return w1, w2

for name, kw in [("no penalty", {}), ("L2 = 0.5", {"l2": 0.5}), ("L1 = 0.5", {"l1": 0.5})]:
    w1, w2 = train(**kw)
    print(f"{name:11s} w1={w1:.3f} w2={w2:.3f}")
```

```text
no penalty  w1=3.037 w2=-0.299
L2 = 0.5    w1=1.076 w2=-0.078
L1 = 0.5    w1=2.105 w2=-0.014
```

### What the penalties did

Without a penalty the model gives the useless feature `x2` a weight of -0.299, fitting noise. Both penalties shrink it. L2 shrinks every weight, including the useful `w1`, which drops from 3.04 to 1.08, so a heavy penalty adds bias. L1 pushes `w2` to nearly zero (about -0.014; it wobbles slightly around zero because of the constant push) while keeping `w1` larger.

The penalty strength is a hyperparameter. Too small and nothing changes, too large and the model underfits, as the shrunken `w1` hints. This is the bias and variance trade-off again, now controlled by a dial.

Two other ideas regularize in different ways. **Dropout**, used in neural networks, randomly switches off a fraction of the neurons on each training step. The network cannot rely on any single neuron, so it learns more robust, spread-out patterns. Dropout is only active during training and is turned off when making predictions.

---

**Early stopping** treats training time as the dial. Model flexibility grows as training continues, so stopping at the right moment prevents overfitting. After every epoch, measure validation loss, remember the best parameters so far, and stop after validation loss has failed to improve for a set number of epochs (the **patience**).

## Early stopping in code

The model below fits a seventh-degree polynomial to 12 noisy points. That is flexible enough to overfit if left to run. We keep the best parameters seen on validation data, and stop after 500 epochs without improvement.

```python
import math, random

def make(n, seed):
    r = random.Random(seed)
    return [(x, math.sin(2 * x) + r.gauss(0, 0.3)) for x in (r.uniform(-1, 1) for _ in range(n))]
def feats(x):
    return [x ** p for p in range(8)]
def mse(w, rows):
    return sum((sum(a * f for a, f in zip(w, feats(x))) - y) ** 2 for x, y in rows) / len(rows)

train, val = make(12, 5), make(200, 6)
w, best_val, best_epoch, patience = [0.0] * 8, float("inf"), 0, 500
for epoch in range(1, 20001):
    grads = [0.0] * 8
    for x, y in train:
        f = feats(x)
        err = sum(a * b for a, b in zip(w, f)) - y
        grads = [g + 2 * err * fj / len(train) for g, fj in zip(grads, f)]
    w = [a - 0.1 * g for a, g in zip(w, grads)]
    v = mse(w, val)
    if v < best_val:
        best_val, best_epoch, best_w = v, epoch, w
    elif epoch - best_epoch >= patience:
        break
print("stopped at epoch", epoch, "best epoch", best_epoch)
print("train", round(mse(best_w, train), 3), "val", round(best_val, 3))
```

```text
stopped at epoch 690 best epoch 190
train 0.078 val 0.124
```

The best validation loss came at epoch 190, and the loop stopped 500 epochs later. Training for all 20,000 epochs instead would keep lowering the training loss while the validation loss climbed back up to about 0.28: classic overfitting. The validation set decided when to stop, so you should still measure final performance on a separate test set.

## Tuning: grid and random search

Choosing hyperparameters is a search problem. **Grid search** tries every combination from a fixed list of values for each hyperparameter. It is simple and thorough, but the cost multiplies: five values for each of three hyperparameters is 125 trainings. **Random search** draws each trial's values at random from ranges you specify, for a budget of trials you choose.

---

Random search often does surprisingly well. Usually one or two hyperparameters matter much more than the others. A grid repeats the same few values of the important one many times, while random trials test a new value of every hyperparameter each time. Sampling scale-like values such as learning rates on a logarithmic scale also helps, since the difference between 0.001 and 0.01 matters more than between 0.101 and 0.11.

---

```python
import math, random

def make(n, seed):
    r = random.Random(seed)
    return [(x, math.sin(x) + r.gauss(0, 0.3)) for x in (r.uniform(0, 6) for _ in range(n))]

train, val = make(60, 1), make(200, 2)

def predict(x, k, h):
    near = sorted(train, key=lambda r: abs(r[0] - x))[:k]
    wts = [math.exp(-((x - a) / h) ** 2) + 1e-9 for a, _ in near]
    return sum(w * y for w, (_, y) in zip(wts, near)) / sum(wts)

def val_error(k, h):
    return sum((predict(x, k, h) - y) ** 2 for x, y in val) / len(val)

grid = [(k, h) for k in [1, 5, 15, 30, 60] for h in [0.05, 0.2, 0.5, 1.0, 3.0]]
rng = random.Random(0)
rand = [(rng.randint(1, 60), 10 ** rng.uniform(-1.5, 0.7)) for _ in range(10)]

for name, trials in [("grid", grid), ("random", rand)]:
    best = min(trials, key=lambda t: val_error(*t))
    print(f"{name:6s} trials={len(trials):2d} best k={best[0]:2d} h={best[1]:.2f} val={val_error(*best):.3f}")
```

```text
grid   trials=25 best k=30 h=0.50 val=0.102
random trials=10 best k= 9 h=1.45 val=0.112
```

### Reading the search results

The model here is a weighted k-NN average with two hyperparameters: how many neighbours to use (`k`) and how quickly weight fades with distance (`h`). Grid search used 25 trials and found a validation error of 0.102. Random search used only 10 and reached 0.112, close behind at 40 percent of the cost. Neither beats the other in every case; random search simply tends to give a better result for a given budget when only a few hyperparameters matter.

The best score is slightly optimistic, because we picked the winner by looking at it. Selecting among many trials uses up some of the validation set's honesty, which is another reason to keep a separate test set for one final check, or to use cross-validation as in lesson 3.

A practical routine: start with a coarse random search over wide ranges, look at which values do well, then narrow the ranges and search again. Fix everything else, including the random seeds and data split, so differences come from the hyperparameters and not luck.

The tuning routine as a loop looks like this.

```mermaid
flowchart LR
    A["Wide random search"] --> B["Inspect the<br/>best trials"]
    B --> C["Narrow the ranges"]
    C --> D["Search again"]
    D --> E["Final check on<br/>the test set"]
```

Read it left to right. Each round spends the budget where earlier rounds looked promising, and only the last step touches the test set.

## Debugging a model that will not train

When the loss refuses to fall, work through causes from the cheapest to check to the most expensive. Most failures are mundane.

1. **Check the data first.** Print a few rows with their labels. Confirm that features and labels line up, that no column is accidentally constant, and that there are no missing values or `nan` entries.
2. **Check the scaling.** Features with very different ranges make gradient descent unstable, as lesson 2 explained.
3. **Overfit a tiny set.** Train on 10 to 20 examples. A working model should reach near-zero loss. If it cannot, the code, the loss or the model has a bug.
4. **Try a trivial baseline.** Predict the average, or the most common class. If your model barely beats it, the features may carry little signal.
5. **Sweep the learning rate.** Try values a factor of 10 apart and watch which one lets the loss fall smoothly.
6. **Check the loss and the labels.** The loss must match the task, and the labels must be in the form the loss expects.
7. **Then look at capacity and regularization.** Too small a model underfits, and too strong a penalty does the same.

---

The helper below turns the first symptoms of a loss history into advice.

```python
import math

def diagnose(losses):
    if any(math.isnan(v) or math.isinf(v) for v in losses):
        return "NaN or infinite loss: check data, then lower the learning rate"
    if losses[-1] > losses[0]:
        return "loss rose: learning rate too high, or a sign error in the gradient"
    if losses[0] - losses[-1] < 0.01 * losses[0]:
        return "loss barely moved: learning rate too low, or the features carry no signal"
    return "loss is falling: keep training and compare with validation loss"

def history(lr, steps=15):
    w, out = 0.0, []
    for _ in range(steps):
        out.append((w - 3) ** 2)
        w -= lr * 2 * (w - 3)
    return out

for lr in [0.0001, 0.1, 1.2]:
    print(f"lr={lr}: {diagnose(history(lr))}")
print(diagnose([1.0, float("nan")]))
```

```text
lr=0.0001: loss barely moved: learning rate too low, or the features carry no signal
lr=0.1: loss is falling: keep training and compare with validation loss
lr=1.2: loss rose: learning rate too high, or a sign error in the gradient
NaN or infinite loss: check data, then lower the learning rate
```

## Common mistakes

- **Tuning on the test set.** Choose hyperparameters with validation data or cross-validation, and keep the test set for one final check.
- **Treating training loss as the goal.** A low training loss alone proves nothing. Always plot validation loss beside it and look at the gap.
- **Fixing the wrong problem.** Adding regularization to an underfitting model, or more layers to an overfitting one, makes things worse. Diagnose bias versus variance first.
- **Changing many things at once.** Change one setting per experiment and keep seeds fixed, or you cannot tell what helped.
- **Ignoring the learning rate.** When training fails, many people rewrite the model when a ten-fold change in the learning rate would have fixed it.

## Quick check

1. What is the difference between a parameter and a hyperparameter?

**Answer:** Parameters, such as weights, are learned from data during training. Hyperparameters, such as the learning rate or tree depth, are chosen before training and control how learning happens.

2. Training error is 0.40 and validation error is 0.42, both far above what you hoped for. What is the diagnosis and what should you try?

**Answer:** High bias (underfitting), because both errors are high and close together. Try a more flexible model, better features, or longer training, not more data or stronger regularization.

3. Why is mini-batch gradient descent the usual choice?

**Answer:** It makes many updates per epoch, like stochastic descent, while keeping each gradient steadier and the computation efficient, unlike single-example steps.

4. Why can random search beat grid search for the same number of trials?

**Answer:** Usually only a few hyperparameters matter much. Random trials try a new value of each one every time, while a grid repeats the same values of the important ones.

## Key takeaways

- Training is an optimization loop: predict, compute the loss, compute the gradient, step, repeat, with epochs as full passes over the data.
- The learning rate must be balanced: too low is slow, a bit too high oscillates and far too high diverges.
- Batch, stochastic and mini-batch gradient descent trade the number of updates against the quality of each one, and momentum smooths and speeds the walk.
- Compare training and validation error to tell bias (both high) from variance (large gap), and use learning curves to see whether more data would help.
- L1 and L2 penalties, dropout and early stopping all fight overfitting; too much of any of them causes underfitting.
- Tune hyperparameters on validation data, with random search as a strong default and a final check on the untouched test set.
- When a model will not train, check the data, scaling and learning rate first, and try to overfit a tiny set to confirm the code works.
