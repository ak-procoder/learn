---
title: Neural Networks and Deep Learning
summary: Describe how a neural network computes and learns, and recognize the main architecture families.
duration: 17
order: 3
---

# Neural Networks and Deep Learning

Neural networks are models built from many small units that each perform a simple calculation. Stacked together and trained on data, they can learn very complex patterns.

## The artificial neuron

A **neuron** takes several numbers as input, multiplies each by a **weight**, adds them up with a **bias**, and passes the result through an activation function.

```python {4-5}
import numpy as np

def neuron(x, w, b):
    z = np.dot(w, x) + b      # weighted sum
    return max(0.0, z)        # ReLU activation

x = np.array([0.5, 1.0, -1.0])
w = np.array([0.8, -0.2, 0.4])
print(neuron(x, w, b=0.1))
```

Weights say how much each input matters. The bias shifts the result. Learning means finding good values for the weights and biases.

## Activation functions

Without an **activation function**, stacking layers would collapse into one linear calculation, no matter how many layers you add. Activations add the non-linearity that lets networks model curves and complex boundaries.

| Function | Output range | Typical use |
| --- | --- | --- |
| ReLU | 0 and above | Hidden layers, the common default |
| Sigmoid | 0 to 1 | Binary probability output |
| Softmax | Probabilities that sum to 1 | Multiclass output layer |
| Tanh | -1 to 1 | Some recurrent networks |

## Layers

Neurons are organized into **layers**. The input layer receives the features. One or more **hidden layers** transform them. The output layer produces the prediction.

```mermaid
flowchart LR
    A[Input features] --> B[Hidden layer 1]
    B --> C[Hidden layer 2]
    C --> D[Output prediction]
```

A network with many hidden layers is called "deep", which is where **deep learning** gets its name. Each layer can build on the previous one: early layers might detect edges in an image, later ones shapes, and the last ones whole objects.

## Measuring error with a loss

To improve, the network needs a number that says how wrong it is. This is the **loss function**.

For regression, a common choice is **mean squared error**: the average of the squared differences between predictions and true values. For classification, **cross-entropy** is common. It penalizes confident wrong answers heavily.

Training aims to make the loss as small as possible across the training data. A lower loss means predictions are closer to the labels.

## Gradient descent

Imagine standing on a foggy hillside and wanting to reach the valley. You cannot see far, but you can feel which direction slopes downward and take a step that way.

**Gradient descent** does exactly this with the loss. The **gradient** tells us how the loss changes if we nudge each weight. We then move every weight a small step in the direction that reduces the loss. The step size is the **learning rate**.

```python
w = 0.0
learning_rate = 0.1
for _ in range(50):
    grad = 2 * (w - 3)       # slope of the loss (w - 3) ** 2
    w -= learning_rate * grad
print(round(w, 3))           # close to 3.0
```

## Backpropagation

A real network has thousands to billions of weights. **Backpropagation** is the algorithm that computes the gradient for every weight efficiently.

First, a **forward pass** pushes the inputs through the layers to get a prediction and a loss. Then a **backward pass** works from the output back to the input, using the chain rule from calculus to assign each weight its share of the blame for the error. An optimizer then updates the weights. Repeating this over many batches of data is the training loop. One full pass through the dataset is an **epoch**.

## Training a small network

scikit-learn includes a simple neural network for tabular data.

```python
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

X, y = load_digits(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X / 16.0, y, random_state=0)

net = MLPClassifier(hidden_layer_sizes=(64,), max_iter=300, random_state=0)
net.fit(X_train, y_train)
print(net.score(X_test, y_test))
```

Large deep learning systems use dedicated libraries and GPUs, but the same ideas apply.

## Common architectures

Different data calls for different network designs.

| Architecture | Built for | Key idea |
| --- | --- | --- |
| Feedforward (MLP) | Tabular data | Fully connected layers |
| CNN (convolutional) | Images | Small filters slide across the image to detect local patterns |
| RNN (recurrent) | Sequences | Passes a hidden state from one step to the next |
| Transformer | Text and other sequences | Attention lets every position weigh every other position |

Transformers now power most modern language models because attention handles long-range relationships well and trains efficiently in parallel.

## When deep learning is the right tool

Deep learning excels on unstructured data such as images, audio, and text, where hand-designing features is hard. It usually needs a lot of data and computing power, and its decisions are harder to explain.

For small tabular datasets, simpler models such as linear models or tree ensembles are often as accurate, faster to train, and easier to interpret. Start simple and add complexity only when the results justify it.

## Quick check

What does gradient descent do during training?

1. It repeatedly adjusts the weights in the direction that lowers the loss.
2. It removes neurons that have low activation.
3. It splits the data into training and test sets.

**Answer:** Option 1, because the gradient shows how each weight affects the loss, and small steps against it reduce the error.
