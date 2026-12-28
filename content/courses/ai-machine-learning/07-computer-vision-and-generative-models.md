---
title: "Computer Vision and Generative Models"
summary: "Explain how computers read images with convolution, pooling and feature hierarchies, describe the main vision tasks and training tricks, and understand at a conceptual level how autoencoders, GANs and diffusion models generate new data."
duration: 20
order: 7
---

# Computer Vision and Generative Models

Cameras are everywhere, and so are programs that read what the cameras see: unlocking a phone, sorting photos, checking products on a factory line, reading medical scans. A second family of models does the reverse. Instead of reading an image, it produces one. This lesson explains how both ideas work, starting from the simplest fact of all: to a computer, a picture is just numbers.

## What you will learn

- Describe an image as a grid of numbers and explain why a plain fully connected network struggles with it.
- Run and explain a 2D convolution that detects an edge in a tiny grid.
- Explain convolutional layers, pooling and how a feature hierarchy builds up from edges to objects.
- Tell classification, detection and segmentation apart, and explain data augmentation and transfer learning.
- Describe, at a conceptual level, how autoencoders, GANs and diffusion models generate data.
- Name the main limitations of generative models and why they are hard to evaluate.

## Images as grids of numbers

A **pixel** is one tiny square of an image. A grayscale image stores one number per pixel, usually from 0 (black) to 255 (white). A colour image stores three numbers per pixel, one each for red, green and blue. Each of those three grids is called a **channel**. So a small colour photo of 100 by 100 pixels is really 30,000 numbers.

This is why the neural network from the previous lesson is a poor fit if we feed pixels straight into fully connected layers. Each neuron would need a weight for every pixel, so the first layer alone would hold millions of weights for a modest photo. Worse, a fully connected layer has no idea that two pixels are neighbours. It would have to relearn "this is an edge" separately for the top-left corner and the bottom-right corner.

Images have two properties we can exploit. First, **locality**: the meaning of a pixel depends mostly on the pixels near it. Second, **translation invariance** (the same pattern means the same thing wherever it appears): a cat's ear is an ear whether it is on the left or the right. Convolution is the tool that uses both properties.

## What convolution does

A **convolution** slides a small grid of weights, called a **kernel** or **filter**, across the image. At every position we multiply each kernel weight by the pixel under it, add up the results, and write one number into an output grid called a **feature map**.

Think of the kernel as a question asked at every location: "does this patch look like the pattern I am built to find?" A large output value means yes, and a value near zero means no.

Here is a kernel built to find vertical edges. Its left column is negative and its right column is positive:

```text
-1  0  1
-1  0  1
-1  0  1
```

On a flat patch, where every pixel has the same value, the negatives and positives cancel and the answer is zero. On a patch where the left side is dark and the right side is bright, the positive side wins and the answer is large. So the filter responds only where brightness changes from left to right. Strictly speaking, what most libraries call convolution is **cross-correlation**, because they do not flip the kernel first. For learning purposes the difference does not matter.

## Convolution in pure Python

Below is a 5 by 6 image. The left three columns are dark (0) and the right three are bright (9), so there is one vertical edge down the middle. The function slides the 3 by 3 kernel over every position where it fits completely.

```python
image = [
    [0, 0, 0, 9, 9, 9],
    [0, 0, 0, 9, 9, 9],
    [0, 0, 0, 9, 9, 9],
    [0, 0, 0, 9, 9, 9],
    [0, 0, 0, 9, 9, 9],
]
kernel = [[-1, 0, 1],
          [-1, 0, 1],
          [-1, 0, 1]]

def convolve2d(img, k):
    kh, kw = len(k), len(k[0])
    out = []
    for r in range(len(img) - kh + 1):
        row = []
        for c in range(len(img[0]) - kw + 1):
            total = 0
            for i in range(kh):
                for j in range(kw):
                    total += img[r + i][c + j] * k[i][j]
            row.append(total)
        out.append(row)
    return out

for row in convolve2d(image, kernel):
    print(row)
```

```text
[0, 27, 27, 0]
[0, 27, 27, 0]
[0, 27, 27, 0]
```

## Reading the feature map

The output is 3 by 4, smaller than the 5 by 6 input, because the kernel must fit fully inside the image. The zeros at the left and right mean "flat region, nothing here". The 27s sit in the two columns whose 3-pixel windows straddle the dark-to-bright boundary.

Check one value by hand. For the window over columns 1 to 3 of the first row, the pixels are 0, 0, 9. The kernel's left column multiplies 0, the middle column is zero-weighted, and the right column multiplies 9. Over three rows that gives 9 + 9 + 9 = 27.

Notice what we did not do: nobody told the program where the edge is. The same few weights, reused everywhere, found it. That reuse is called **weight sharing**, and it is why a convolutional layer needs only a handful of weights instead of millions. A kernel for horizontal edges would simply be this one turned on its side. The real power comes next: a network does not use hand-made kernels, it learns them.

## Convolutional layers

A **convolutional layer** contains many kernels, and their weights are learned by gradient descent, exactly like the weights in lesson 6. The network is never told "detect edges". Training adjusts the kernels to whatever patterns reduce the loss, and edge-like detectors tend to appear in the first layer because they are useful.

Each kernel produces its own feature map, and the stack of maps becomes the channels that the next layer reads. A layer with 16 kernels turns its input into 16 channels. Kernels in later layers look across all incoming channels at once, so they can combine "vertical edge here" with "curve there".

Two settings control the output size. **Stride** is how many pixels the kernel jumps between positions, and a stride of 2 halves the map in each direction. **Padding** adds a border of zeros around the image so the kernel can be centred on edge pixels, which keeps the output the same size as the input. After the convolution, a non-linear activation such as ReLU is applied, for the same reason as in any neural network: without it, stacked layers would collapse into one linear step.

## Pooling and feature hierarchies

**Pooling** shrinks a feature map by summarising small regions. In **max pooling**, each 2 by 2 block is replaced by its largest value. This keeps the strongest signal, makes the network less sensitive to tiny shifts, and cuts the amount of computation in later layers.

```python
def max_pool(fmap, size=2):
    out = []
    for r in range(0, len(fmap) - size + 1, size):
        row = []
        for c in range(0, len(fmap[0]) - size + 1, size):
            block = [fmap[r + i][c + j] for i in range(size) for j in range(size)]
            row.append(max(block))
        out.append(row)
    return out

fmap = [[0, 27, 27, 0],
        [0, 27, 27, 0],
        [0, -27, 5, 0],
        [0, 0, 0, 3]]
relu = [[max(0, v) for v in row] for row in fmap]
print(max_pool(relu))
```

```text
[[27, 27], [0, 5]]
```

The negative value was removed by ReLU first, and each 2 by 2 block then contributed only its maximum.

## The feature hierarchy

Stacking convolution, activation and pooling many times produces a **feature hierarchy**. Each layer sees a wider area of the original image than the one before, because every output value already summarises a patch of its input.

```mermaid
flowchart LR
    A["Pixels"] --> B["Layer 1<br/>edges and colour blobs"]
    B --> C["Layer 2<br/>corners and textures"]
    C --> D["Layer 3<br/>parts such as eyes or wheels"]
    D --> E["Later layers<br/>whole objects"]
    E --> F["Classifier<br/>labels with scores"]
```

Read the diagram left to right: the picture gets smaller in width and height but richer in meaning. Early layers answer simple, local questions. Late layers answer "is there a wheel and a window frame, so is this a car?". This is a typical pattern that researchers observe, not a rule written by hand. The network discovers a useful vocabulary of features by itself, which is the great advantage of deep learning over hand-crafted image features.

## Vision tasks

"Computer vision" covers several different questions about an image. They differ in what the model must output, and so in how hard the data is to label.

| Task | Question answered | Output |
| --- | --- | --- |
| Classification | What is in this image? | One label (or a few) for the whole image |
| Detection | What is where? | A box around each object, plus a label |
| Segmentation | Which pixels belong to what? | A label for every pixel |

Classification is the simplest: a final layer with softmax turns the features into class probabilities. **Detection** must also find several objects of different sizes, so the model predicts box coordinates as well as labels. **Segmentation** gives the finest detail, outlining the exact shape of a road, a tumour or a person, and it needs the most expensive labels, because someone has to mark pixels instead of choosing a word. A related task, **image captioning**, combines vision with language, which the next lesson prepares you for.

## Data augmentation

Collecting and labelling images is costly, and a large network can easily memorise a small set. **Data augmentation** creates extra training examples by changing existing ones in ways that should not change the label: flipping horizontally, cropping, rotating slightly, adjusting brightness or adding a little noise. A cat flipped left to right is still a cat.

Augmentation teaches the model the invariances we want. It is applied freshly each epoch, so the model rarely sees exactly the same picture twice, which acts as a regulariser against overfitting.

The key word is "should not change the label". Flipping a photo of a street is harmless, but flipping a handwritten "b" can produce a "d", and flipping a chest scan may swap left and right in a way that matters. Choose augmentations that match how real images vary, and apply them only to training data. Validation and test images stay untouched, so your measurements reflect real data.

## Transfer learning

Training a deep network from scratch needs huge data and compute. **Transfer learning** reuses a network that was already trained on a large, general image collection. The early layers have learned edges, textures and shapes, which are useful for almost any image task. Only the last part needs to learn something specific to your problem.

There are two common ways to use it. In **feature extraction**, you freeze the pretrained layers, so their weights do not change, and train only a new final classifier on your small dataset. In **fine-tuning**, you also let some of the later pretrained layers adjust slowly, usually with a small learning rate, so they adapt to your images.

A hypothetical example: a hospital has only a few hundred labelled scans. Training from scratch would overfit badly. Starting from a general-purpose pretrained network and training a small new head can work far better. Transfer works best when your images are not wildly different from the original training set. The same pretraining-then-adapting pattern returns in the language lesson.

## Generative models: what generating means

So far every model was **discriminative**: given an image, it predicts a label. A **generative model** learns what the data itself looks like, so that it can produce new samples that resemble it. Technically, it learns an approximation of the **distribution** of the training data: which images are common, which are rare and which are impossible.

Generating is therefore not copying or looking things up. The model draws a new point from what it has learned. Usually it starts from random numbers, called a **latent** vector (a compact hidden description), and turns them into an image. Different random starting numbers give different outputs, and that is where variety comes from.

Three families dominate this lesson: autoencoders, generative adversarial networks and diffusion models. They answer the same question, "how do we map random numbers to realistic data?", in very different ways. The rest of the lesson builds an intuition for each, at the level of ideas rather than equations.

## Autoencoders

An **autoencoder** has two halves. An **encoder** squeezes the input down to a short vector, the latent code. A **decoder** tries to rebuild the original input from that code. Training minimises the **reconstruction error**, the difference between input and output. No labels are needed, because the input is its own target.

```mermaid
flowchart LR
    A["Input image"] --> B["Encoder"]
    B --> C["Latent code<br/>few numbers"]
    C --> D["Decoder"]
    D --> E["Reconstruction"]
    E -.->|"compare"| A
```

The narrow middle is the whole point. Since the code is far smaller than the image, the network must keep only what matters. That makes autoencoders useful for compression, noise removal (train to rebuild a clean image from a noisy one) and spotting anomalies, because unusual inputs reconstruct badly.

To generate, we can feed random codes to the decoder. A plain autoencoder often produces garbage that way, because most random codes land in gaps it never trained on. A **variational autoencoder** fixes this by encouraging the codes to fill a smooth, regular region, so random picks decode into plausible results, though often slightly blurry.

## Generative adversarial networks

A **generative adversarial network (GAN)** trains two networks against each other. The **generator** turns random numbers into fake samples. The **discriminator** looks at a sample and guesses whether it is real (from the dataset) or fake (from the generator).

```mermaid
flowchart LR
    Z["Random numbers"] --> G["Generator"]
    G --> F["Fake sample"]
    R["Real data"] --> D["Discriminator"]
    F --> D
    D --> V["Real or fake?"]
    V -.->|"feedback"| G
    V -.->|"feedback"| D
```

Follow the two feedback arrows. The discriminator is rewarded for telling real from fake, and the generator is rewarded for fooling it. A common analogy is a forger and an art inspector who both improve through competition. If training goes well, the fakes become so good that the discriminator is reduced to guessing.

GANs can produce sharp results, but training is delicate. If one network gets too strong, the other stops learning. The generator may also fall into **mode collapse**, producing only a few kinds of output that happen to fool the discriminator, instead of the full variety of the data.

## Diffusion models

A **diffusion model** takes a different path: destroy, then learn to repair. In the forward process, we gradually add random noise to a training image over many steps until only static remains. This step needs no learning. The network is trained to look at a noisy image and predict the noise that was added, so it can remove a little of it.

The code below adds more and more noise to a six-pixel "image". The `keep` value is the share of the original signal that survives.

```python
import math
import random

rng = random.Random(0)
signal = [0.0, 0.5, 1.0, 1.0, 0.5, 0.0]

def add_noise(x, keep):
    return [math.sqrt(keep) * v + math.sqrt(1 - keep) * rng.gauss(0, 1) for v in x]

for keep in (1.0, 0.8, 0.4, 0.05):
    noisy = add_noise(signal, keep)
    print(f"keep={keep:<4}", [round(v, 2) for v in noisy])
```

```text
keep=1.0  [0.0, 0.5, 1.0, 1.0, 0.5, 0.0]
keep=0.8  [0.08, 0.08, 0.31, 0.98, 0.89, -0.29]
keep=0.4  [-0.26, 1.59, 0.2, 0.23, 2.18, -1.19]
keep=0.05 [0.78, -1.84, -0.36, 1.69, 1.3, -0.88]
```

The pattern gradually disappears. The model's job is to run that film backwards.

## Generating by denoising

To generate, we start from pure random noise and apply the learned denoiser many times, each time removing a little noise, until a clean sample emerges.

```mermaid
flowchart LR
    A["Clean image"] -->|"add noise<br/>no learning"| B["Slightly noisy"]
    B -->|"add noise"| C["Very noisy"]
    C -->|"add noise"| D["Pure static"]
    D -->|"learned denoising"| E["Less noisy"]
    E -->|"learned denoising"| F["New image"]
```

The top row is the forward process used to create training pairs. The bottom row is what the trained model does at generation time, from static to a brand-new sample. Many systems also accept a **condition**, such as a text description, that steers each denoising step toward the requested content.

Why does this work well? Predicting a small amount of noise is an easy, stable learning problem with a clear target, unlike the tug of war in a GAN. The price is speed: generating requires many sequential steps, each a full pass through the network, so it is slower than a single decoder or generator pass.

## Limitations and evaluation challenges

Generative models are impressive but imperfect. They can produce details that look plausible but are wrong, such as an extra finger, garbled text inside an image, or an impossible reflection. They learn statistical patterns, not an understanding of the physical world, and they reflect the biases and gaps of their training data. They can also be used to make convincing fakes, which connects to the ethics in lesson 11.

Evaluation is hard because there is no single correct answer. For a classifier we can count mistakes against labels. For a generator, many different outputs are all acceptable. People commonly look at three qualities: **fidelity** (does each sample look real?), **diversity** (does the model cover the range of the data, not just a few modes?) and **novelty** (is it making new samples instead of memorised copies?). Automatic scores exist, usually comparing statistics of generated and real samples, but they are imperfect proxies. Human judgement is still important, and it is costly, subjective and hard to repeat. Treat any single number with caution.

## Common mistakes

- **Feeding raw pixels to fully connected layers.** Use convolutional layers so the model reuses weights and respects neighbourhoods.
- **Augmenting validation or test images.** Augment only the training set, and keep evaluation data as it occurs in real use.
- **Choosing label-changing augmentations.** Flips, rotations and crops must not turn one class into another for your task.
- **Unfreezing everything with a large learning rate when fine-tuning.** That can wipe out the useful pretrained features; start with a frozen base or a small learning rate.
- **Judging a generator by a few attractive samples.** Check diversity, look for memorised copies and examine failure cases as well.

## Quick check

1. Why does a convolutional layer need far fewer weights than a fully connected layer on an image?

**Answer:** The same small kernel is reused at every position (weight sharing) and each output depends only on a local patch, instead of every pixel.

2. What is the difference between detection and segmentation?

**Answer:** Detection finds objects with boxes and labels, while segmentation assigns a label to every pixel, giving exact shapes.

3. In a GAN, what are the generator and discriminator trying to do?

**Answer:** The generator tries to produce fake samples that look real, and the discriminator tries to tell real samples from fake ones.

4. How does a diffusion model generate a new sample?

**Answer:** It starts from pure noise and repeatedly applies a learned denoiser, removing a little noise each step until a clean sample appears.

5. Why is evaluating generative models harder than evaluating classifiers?

**Answer:** There is no single correct output to compare against, so we must judge fidelity, diversity and novelty, and automatic scores are only rough proxies.

## Key takeaways

- An image is a grid of numbers, one grid per colour channel, and its structure is local and repeated.
- A convolution slides a small kernel over an image to build a feature map, reusing the same weights everywhere.
- Convolutional layers learn their kernels, and pooling plus stacking builds a hierarchy from edges to parts to objects.
- Classification labels a whole image, detection finds objects with boxes, and segmentation labels every pixel.
- Data augmentation and transfer learning make good models possible with limited labelled data.
- Autoencoders compress and rebuild, GANs set a generator against a discriminator, and diffusion models learn to remove noise step by step.
- Generated output can look right and be wrong, and evaluating it needs several measures plus human judgement.
