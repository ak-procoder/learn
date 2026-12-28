---
title: "Neural Networks and Deep Learning"
summary: "Explain how a neuron and layers compute a prediction, follow a forward pass with real numbers, understand backpropagation and the training loop, run a tiny neural network in pure Python, and describe CNNs and transformers at a high level."
duration: 15
order: 6
---

# Neural Networks and Deep Learning

Neural networks power image recognition, speech tools and the chat assistants that many people now use. Behind the impressive results the core idea is small: many simple units that each multiply, add and squash numbers, wired together and tuned by gradient descent. Once you see one neuron clearly, the rest is repetition at scale.

## What you will learn

- Describe a neuron as a weighted sum plus a bias passed through an activation function.
- Explain layers and why activation functions must be non-linear.
- Compute a forward pass by hand and confirm it in code.
- Explain backpropagation intuitively, and describe epochs, batches and learning rate.
- Read and run a small neural network written in pure Python.
- Describe CNNs and transformers at a conceptual level and explain why deep learning needs data and compute.

## The artificial neuron

An **artificial neuron** is a tiny function. It takes several input numbers, multiplies each by a **weight** (how much that input matters), adds them up, adds a **bias** (a built-in offset), and then passes the total through an **activation function** that shapes the output.

In symbols: `output = activation(w1*x1 + w2*x2 + ... + bias)`.

The weights and bias are the neuron's **parameters**, the values that learning adjusts. A positive weight means the input pushes the output up, a negative weight pushes it down, and a weight near zero means the input is mostly ignored.

The name comes from a loose resemblance to biological neurons, but the comparison should not be taken far. An artificial neuron is just arithmetic.

```mermaid
flowchart LR
    x1["x1"] -->|"w1"| s["Sum + bias"]
    x2["x2"] -->|"w2"| s
    s --> f["Activation"]
    f --> o["Output"]
```

Read the diagram left to right: each input is scaled by its weight, the scaled inputs are summed with the bias, and the activation produces the output.

## A neuron with numbers

Take inputs `x = [2.0, 1.0]`, weights `w = [0.5, -1.0]` and bias `0.25`. The weighted sum is 0.5 * 2.0 + (-1.0) * 1.0 + 0.25 = 0.25. We pass that through the **sigmoid** function, which squeezes any number into the range between 0 and 1.

```python
import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

x = [2.0, 1.0]            # two input features
w = [0.5, -1.0]           # weights
b = 0.25                  # bias

z = sum(wi * xi for wi, xi in zip(w, x)) + b
a = sigmoid(z)
print("weighted sum z =", z)
print("activation a   =", round(a, 4))
```

```text
weighted sum z = 0.25
activation a   = 0.5622
```

Because sigmoid outputs a value between 0 and 1, it can be read as a probability-like score. A sum of zero maps to exactly 0.5, and large positive sums approach 1.

## Activation functions

Why not skip the activation and just output the weighted sum? Because stacking linear steps gives only another linear step. No matter how many layers of pure multiply-and-add you stack, the whole network collapses to a single straight-line rule. **Non-linear** activation functions let a network bend and curve, which lets it represent complicated patterns.

Common choices:

| Activation | Rule | Typical use |
| --- | --- | --- |
| Sigmoid | Squashes to 0 to 1 | Output for yes/no probability |
| ReLU | `max(0, z)`: negatives become 0 | Hidden layers, very common |
| Tanh | Squashes to -1 to 1 | Some hidden layers |
| Softmax | Turns scores into probabilities that sum to 1 | Output for many classes |

**ReLU** (rectified linear unit) is popular because it is cheap to compute and helps gradients flow when training deep networks. Softmax is used at the output when exactly one of several classes is correct.

## Layers

A single neuron can only draw one simple boundary. Real networks arrange neurons in **layers**. The **input layer** holds the raw features. One or more **hidden layers** transform them. The **output layer** produces the prediction.

```mermaid
flowchart LR
    i1["Input 1"] --> h1["Hidden A"]
    i1 --> h2["Hidden B"]
    i2["Input 2"] --> h1
    i2 --> h2
    h1 --> o["Output"]
    h2 --> o
```

In a **fully connected** layer, every neuron receives every output of the previous layer. Early layers tend to learn simple features, and later layers combine them into more abstract ones. In an image network, early layers might respond to edges, while later ones respond to shapes.

A network is called **deep** when it has many hidden layers. Depth lets the model build complex ideas out of simple parts, at the cost of more parameters and harder training.

## A forward pass with numbers

The **forward pass** is the process of feeding inputs through the layers to get a prediction. Let us do one by hand and then check it in code. The network has two inputs, a hidden layer of two ReLU neurons and one output neuron.

Inputs are `[1.0, 2.0]`. Hidden neuron 1 has weights `[0.5, -0.5]` and bias 0, so its sum is 0.5 - 1.0 = -0.5, and ReLU turns that into 0. Hidden neuron 2 has weights `[1.0, 0.25]` and bias 0.5, so its sum is 1.0 + 0.5 + 0.5 = 2.0, which ReLU leaves as 2.0. The output neuron uses weights `[1.0, -2.0]` and bias 0.1: 1.0 * 0 + (-2.0) * 2.0 + 0.1 = -3.9.

```python
def relu(z):
    return max(0.0, z)

x = [1.0, 2.0]
w1 = [[0.5, -0.5], [1.0, 0.25]]   # hidden layer: 2 neurons
b1 = [0.0, 0.5]
w2 = [1.0, -2.0]                   # output neuron
b2 = 0.1

hidden = [relu(sum(w * xi for w, xi in zip(row, x)) + b) for row, b in zip(w1, b1)]
output = sum(w * h for w, h in zip(w2, hidden)) + b2
print("hidden:", hidden)
print("output:", round(output, 3))
```

```text
hidden: [0.0, 2.0]
output: -3.9
```

## Loss and backpropagation

A fresh network has random weights, so its predictions are poor. To improve it we need a **loss** that measures the error, then a way to find how each weight contributed to that error.

**Backpropagation** is the algorithm that does this. Its idea is a chain of blame. The output is wrong by some amount. The output neuron's weights and its inputs, the hidden activations, each bear part of the responsibility. Each hidden neuron in turn passes blame back to the weights that fed it. The error flows backward through the network, layer by layer, using the **chain rule** from calculus, which says how to combine the effects of connected steps.

The result is a **gradient** for every parameter: a number saying which direction to nudge it, and how strongly, to reduce the loss. Then **gradient descent** updates each weight by a small step opposite to its gradient. You do not need to derive the calculus to use it. Modern libraries compute gradients automatically, but knowing that error flows backward explains why training needs a forward pass followed by a backward pass.

## The training loop

Training repeats a cycle many times. Three words describe its rhythm.

An **epoch** is one full pass through the training data. A **batch** is a small group of examples used to compute one parameter update. The **batch size** is how many examples are in it. The **learning rate** is the size of each update step.

```mermaid
flowchart LR
    A["Take a batch"] --> B["Forward pass"]
    B --> C["Compute loss"]
    C --> D["Backward pass<br/>gradients"]
    D --> E["Update weights"]
    E -->|"next batch"| A
```

Why batches? Using the whole dataset for each step is slow and memory-hungry, while one example gives a noisy direction. A batch of moderate size is a compromise: it is cheaper than the full dataset and steadier than a single example. A learning rate that is too high makes training unstable, and one that is too low makes it crawl. During training you watch the loss, and you also check performance on a validation set so you can stop when it stops improving, since longer training can cause overfitting.

## A tiny neural network in pure Python

Now we put it all together. This network learns **XOR**, where the output is 1 when the two inputs differ. XOR is a classic test because no single straight line can separate its cases, so a network needs a hidden layer. The first block sets up the network, and the second block continues the same program with the training loop.

```python
import math
import random

random.seed(3)

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

data = [([0, 0], 0), ([0, 1], 1), ([1, 0], 1), ([1, 1], 0)]
H = 4                                   # hidden neurons
w1 = [[random.uniform(-1, 1) for _ in range(2)] for _ in range(H)]
b1 = [0.0] * H
w2 = [random.uniform(-1, 1) for _ in range(H)]
b2 = 0.0
lr = 0.5

def forward(x):
    h = [sigmoid(w1[j][0] * x[0] + w1[j][1] * x[1] + b1[j]) for j in range(H)]
    y = sigmoid(sum(w2[j] * h[j] for j in range(H)) + b2)
    return h, y
```

The setup creates small random weights, because identical starting weights would make every hidden neuron learn the same thing. The `forward` function is exactly the forward pass you saw earlier, using sigmoid in both layers.

## The training loop in code

The second block loops over epochs, and within each epoch over the four examples, updating after every one (a batch size of one).

```python
for epoch in range(5001):
    for x, target in data:
        h, y = forward(x)
        dy = (y - target) * y * (1 - y)          # gradient at the output
        for j in range(H):
            dh = dy * w2[j] * h[j] * (1 - h[j])  # blame passed back to neuron j
            w2[j] -= lr * dy * h[j]
            w1[j][0] -= lr * dh * x[0]
            w1[j][1] -= lr * dh * x[1]
            b1[j] -= lr * dh
        b2 -= lr * dy
    if epoch % 1000 == 0:
        loss = sum((forward(x)[1] - t) ** 2 for x, t in data) / 4
        print(f"epoch {epoch:4d}  loss={loss:.4f}")

for x, t in data:
    print(x, "->", round(forward(x)[1], 2), "target", t)
```

```text
epoch    0  loss=0.2512
epoch 1000  loss=0.0072
epoch 2000  loss=0.0020
epoch 3000  loss=0.0011
epoch 4000  loss=0.0008
epoch 5000  loss=0.0006
[0, 0] -> 0.02 target 0
[0, 1] -> 0.98 target 1
[1, 0] -> 0.98 target 1
[1, 1] -> 0.03 target 0
```

## How to read the training code

The line `dy` is the output error multiplied by the slope of the sigmoid. That is the backward pass starting at the output. Each hidden neuron's `dh` takes that error, scales it by the weight connecting the neuron to the output, and by the slope of its own sigmoid. This is the chain of blame in practice.

Then every weight moves a little against its gradient, scaled by the learning rate. The loss starts around 0.25, which is what guessing 0.5 everywhere gives, and falls close to zero. The final predictions are near 0 or 1 and match the targets.

Notice what happened: nobody wrote the rule for XOR. The network found weights that implement it. Different random seeds produce different weights, and a small network like this can occasionally get stuck, a reminder that training is a search that is not guaranteed to succeed.

## Convolutional neural networks

Images have a special structure: nearby pixels are related, and the same pattern, such as an edge, can appear anywhere. A fully connected layer ignores this and needs an enormous number of weights.

A **convolutional neural network (CNN)** exploits it. A **filter** (or kernel) is a small grid of weights, say a few pixels wide, that slides across the image. At each position it computes a weighted sum, producing a **feature map** that shows where that pattern appears. The same weights are reused at every position, which greatly reduces the parameters and makes detection work wherever the pattern appears.

```mermaid
flowchart LR
    A["Image"] --> B["Convolution<br/>find local patterns"]
    B --> C["Pooling<br/>shrink the map"]
    C --> D["More convolution<br/>combine into shapes"]
    D --> E["Fully connected<br/>classify"]
```

Early filters learn simple patterns like edges. Later layers combine them into textures, parts and objects. **Pooling** reduces the size of the feature maps by summarising small regions, keeping the strongest signals.

## Transformers

Text and other sequences raise a different challenge: the meaning of a word depends on other words, sometimes far away. In "The trophy did not fit in the suitcase because it was too big", what does "it" refer to?

A **transformer** handles this with **attention**. For each token (a word or piece of a word), the model scores how relevant every other token is, then builds a new representation by mixing information from the most relevant ones. Unlike older step-by-step designs, attention looks at the whole sequence at once, so it can connect distant words and process many positions in parallel during training.

```mermaid
flowchart TB
    A["Tokens in"] --> B["Embeddings<br/>numbers for each token"]
    B --> C["Attention<br/>tokens look at each other"]
    C --> D["Feed-forward layers"]
    D --> E["Repeat many times"]
    E --> F["Predict next token or label"]
```

The attention and feed-forward blocks are stacked many times. Large language models are built from transformers trained to predict the next token. We only describe the idea here; the details involve more mathematics than this lesson needs.

## Why deep learning needs data and compute

Deep networks have enormous numbers of parameters. Each parameter is a degree of freedom, so with too little data a big network simply memorises its training set. Large and varied datasets give the model enough examples to find general patterns instead of accidents.

Training also demands heavy computation. Every step involves multiplying large arrays of numbers, repeated over many batches and epochs. That is why practitioners use **GPUs** and similar accelerators, which perform many arithmetic operations in parallel.

The trade-offs matter. A deep network can learn features by itself from raw pixels or text, which removes manual feature engineering. But it needs lots of labelled data, costs energy and time, and is harder to interpret than a small tree. For small tabular datasets, simpler models are often as good and far cheaper. Choose deep learning when the data is rich and the patterns are complex, such as images, audio and language.

## Common mistakes

- **Leaving out the activation function.** Without non-linearity, many layers behave like one linear layer.
- **Starting every weight at the same value.** Use small random values so neurons learn different things.
- **Judging by training loss only.** Track validation performance to catch overfitting.
- **Using a learning rate chosen at random.** If the loss jumps or grows, lower it; if it barely moves, raise it cautiously.
- **Reaching for deep learning by default.** Try a simple baseline first, since small datasets rarely justify a big network.

## Quick check

1. What does a neuron compute?

**Answer:** A weighted sum of its inputs plus a bias, passed through an activation function.

2. Why do networks need non-linear activation functions?

**Answer:** Stacked linear steps collapse into a single linear step, so without non-linearity the network cannot model curved or complex patterns.

3. What is the difference between an epoch and a batch?

**Answer:** An epoch is one full pass through the training data. A batch is a small group of examples used for one weight update.

4. What does backpropagation produce?

**Answer:** A gradient for every parameter, found by sending the error backward through the layers, which tells gradient descent how to adjust each weight.

## Key takeaways

- A neuron is a weighted sum plus bias passed through an activation function.
- Layers of neurons with non-linear activations can learn complex patterns.
- The forward pass produces a prediction; backpropagation sends error backward to compute gradients.
- Training repeats forward pass, loss, backward pass and update over batches and epochs, guided by the learning rate.
- A small network in pure Python can learn XOR, showing that weights, not hand-written rules, hold the knowledge.
- CNNs reuse small filters to find patterns in images; transformers use attention to relate tokens in a sequence.
- Deep learning needs large data and heavy compute, so simpler models are often better for small problems.
