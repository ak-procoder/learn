---
title: "The Linear Algebra Behind the AI You Use"
summary: "Vectors, dot products and matrices are the working parts of AI systems. See how a neural network layer, an embedding and a GPU all come down to the same few operations."
date: 2026-07-19
tags: [linear-algebra, machine-learning, numpy, math]
---

*Chatbots, image classifiers and recommendation systems all run on the same small set of math ideas, and you can run them yourself in a few lines of NumPy.*

## The short answer

Almost everything an AI model does is arithmetic on lists of numbers. A list of numbers is a **vector**, and a grid of numbers is a **matrix**. A model takes in a vector, multiplies it by matrices, adds some numbers and bends the result with a simple function. Repeat that many times and you have a neural network.

If you understand vectors, the dot product and matrix multiplication, you understand the engine room. Install NumPy, then run the code blocks below in order (parts 1 and 2 share one file):

```bash
pip install numpy
```

## Vectors are lists of features

A vector is an ordered list of numbers where each position means something. Describe a house by its size, number of rooms and age, and you get a vector such as `[120, 4, 10]`. A photo is a long vector of pixel brightness values. Once things are vectors, a computer can compare and combine them with simple operations.

## The dot product: weighted sums and similarity

The **dot product** multiplies two vectors position by position and adds up the results. It is the single most important operation in machine learning, and it has two useful readings.

**As a weighted sum.** Suppose each feature has a weight that says how much it matters. The dot product of the features and the weights is a score:

`120 × 2 + 4 × 5 + 10 × (-1) = 250`

Here the weights say that size and rooms push the score up and age pulls it down. Training a model means finding good weights.

**As similarity.** When two vectors point in the same direction, their dot product is large. When they are unrelated, it is near zero. If we divide by the vectors' lengths we get **cosine similarity**, which depends only on direction and always lands between -1 and 1:

`cosine(u, v) = (u · v) / (|u| × |v|)`

## Matrices are transformations

A matrix multiplied by a vector produces another vector. Picture the matrix as a machine that moves points around: it can rotate, stretch or project them. Under the hood it takes a dot product for every row, all at once.

## Code part 1: dot product, matrix and cosine similarity

```python
import numpy as np

# 1. Vectors and dot products: a weighted sum of features (size, rooms, age)
house = np.array([120.0, 4.0, 10.0])
weights = np.array([2.0, 5.0, -1.0])
print("score:", house @ weights)

# 2. A matrix as a transformation: rotate points 90 degrees counter-clockwise
rotate = np.array([[0.0, -1.0],
                   [1.0, 0.0]])
point = np.array([2.0, 1.0])
print("rotated:", rotate @ point)

# 3. Cosine similarity of toy word vectors (axes: royal, animal, edible)
words = {
    "king":  np.array([0.9, 0.1, 0.0]),
    "queen": np.array([0.8, 0.1, 0.0]),
    "dog":   np.array([0.0, 0.9, 0.1]),
    "apple": np.array([0.0, 0.0, 0.9]),
}


def cosine(u, v):
    return (u @ v) / (np.linalg.norm(u) * np.linalg.norm(v))


for other in ("queen", "dog", "apple"):
    print(f"king vs {other:5s}: {cosine(words['king'], words[other]):.2f}")
```

The `@` operator is NumPy's matrix multiplication. The score is `250.0`, and the matrix turns `[2, 1]` into `[-1, 2]`, a quarter turn. The cosine results are about `1.00` for king and queen, `0.11` for king and dog, and `0.00` for king and apple.

## Embeddings: meaning as direction

An **embedding** is a vector that a model learns for a word, an image or any other item, so that similar things point in similar directions. Our toy vectors use three hand-picked axes (royal, animal, edible) so you can read them. Real embeddings have hundreds of axes that the model discovers on its own, with no tidy labels.

The idea is the same, though. Search tools and recommendation systems use cosine similarity to answer "which items are closest in meaning to this one?"

## A layer is a matrix multiply, a bias and a nonlinearity

A neuron does three steps:

1. Compute a weighted sum of its inputs (a dot product).
2. Add a number called the **bias**, which shifts the result.
3. Pass the result through a **nonlinearity**, such as ReLU, which returns `max(0, x)`.

A **layer** is many neurons side by side. If you stack each neuron's weights as a column of a matrix, the whole layer becomes one matrix multiplication: `output = activation(inputs @ W + b)`.

```mermaid
flowchart LR
    X["Input vector x"] --> M["Matrix multiply: x @ W"]
    M --> B["Add bias b"]
    B --> A["Nonlinearity such as ReLU"]
    A --> Y["Output vector"]
```

The nonlinearity matters. Without it, two stacked layers collapse into one, because a matrix times a matrix is just another matrix. The bend is what lets a network represent curved, complicated relationships.

## Code part 2: a tiny two-layer network

This continues the same file. The network has 3 inputs, 4 hidden units and 2 outputs, and ends with **softmax**, which turns raw scores into probabilities that add up to 1. The weights are random, so the output means nothing until training adjusts them. What matters is how the shapes flow.

```python
# 4. A tiny 2-layer network: 3 inputs -> 4 hidden units -> 2 outputs
rng = np.random.default_rng(3)
W1, b1 = rng.normal(size=(3, 4)), np.zeros(4)
W2, b2 = rng.normal(size=(4, 2)), np.zeros(2)


def relu(x):
    return np.maximum(0, x)


def softmax(x):
    e = np.exp(x - x.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)


batch = np.array([[1.0, 0.5, -0.2],
                  [0.1, -1.0, 0.8],
                  [0.5, 0.5, 0.5],
                  [2.0, 1.0, 1.0],
                  [-1.0, 0.3, 0.3]])  # five examples at once
hidden = relu(batch @ W1 + b1)
probs = softmax(hidden @ W2 + b2)
print("hidden shape:", hidden.shape, "| output shape:", probs.shape)
print("each row sums to 1:", np.allclose(probs.sum(axis=1), 1.0))
print(probs.round(3))
```

You will see `hidden shape: (5, 4) | output shape: (5, 2)`, then `True`, then five rows of two probabilities. Check the shapes: the `(5, 3)` batch times the `(3, 4)` matrix gives `(5, 4)`, and that times the `(4, 2)` matrix gives `(5, 2)`. The inner numbers must match, and the outer numbers survive. When a matrix multiplication fails in real work, comparing shapes like this usually finds the bug.

Subtracting the largest value inside `softmax` is a standard trick that avoids overflow without changing the result.

## Why GPUs love matrices

A matrix multiplication is a huge number of small, independent multiply-and-add jobs. A graphics processor has thousands of simple cores built for exactly this kind of parallel arithmetic, and a large model is mostly matrix multiplications, so the hardware suits it well.

You can feel the difference on your own machine. This script multiplies two 120 by 120 matrices with three nested loops, and then with a single `@`:

```python
import time

import numpy as np

n = 120
rng = np.random.default_rng(0)
A = rng.random((n, n))
B = rng.random((n, n))


def slow_matmul(A, B):
    n = A.shape[0]
    out = np.zeros((n, n))
    for i in range(n):
        for j in range(n):
            for k in range(n):
                out[i, j] += A[i, k] * B[k, j]
    return out


start = time.perf_counter()
slow = slow_matmul(A, B)
loop_time = time.perf_counter() - start

start = time.perf_counter()
fast = A @ B
numpy_time = time.perf_counter() - start

print("same answer:", np.allclose(slow, fast))
print(f"loops: {loop_time:.3f}s, A @ B: {numpy_time:.6f}s")
```

Both give the same answer. The loop version takes a noticeable fraction of a second, while `A @ B` is usually thousands of times faster because NumPy uses optimized routines. A GPU takes the same idea much further.

## Concepts at a glance

| Idea | What it is | Where it appears in AI |
| --- | --- | --- |
| Vector | A list of numbers | An input, an embedding |
| Dot product | Multiply and add | A weighted sum, a similarity score |
| Matrix multiply | Many dot products at once | A whole layer, a whole batch |
| Nonlinearity | A bend such as ReLU | Lets networks learn curved patterns |

## Takeaway

The math behind AI is smaller than it looks. Vectors hold features, the dot product measures how well things match, and a layer is a matrix multiply plus a bias plus a nonlinearity. Embeddings turn meaning into direction, and GPUs make the many multiplications fast. Play with the shapes above, and you will know what an AI tool's arithmetic is doing.
