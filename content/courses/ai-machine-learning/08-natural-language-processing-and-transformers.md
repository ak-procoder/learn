---
title: "Natural Language Processing and Transformers"
summary: "Turn text into numbers with tokenization, bag-of-words, TF-IDF and embeddings, work through self-attention with real numbers, and explain how transformers, next-token prediction, pretraining and fine-tuning fit together."
duration: 20
order: 8
---

# Natural Language Processing and Transformers

Language is how people share almost everything they know, so teaching computers to work with it is one of the most useful goals in machine learning. Search, translation, spam filters and chat assistants all rely on **natural language processing (NLP)**. The difficulty is that computers only calculate with numbers. This lesson follows text on its journey from letters to numbers to meaning, and ends with attention, the mechanism behind modern language models.

## What you will learn

- Explain why text must become numbers and how tokenization does it.
- Compute bag-of-words counts and TF-IDF scores and explain what TF-IDF fixes.
- Describe word embeddings and compare vectors with cosine similarity.
- Explain why attention was invented, and follow self-attention step by step with real numbers.
- Describe a transformer block and next-token prediction.
- Contrast pretraining with fine-tuning and list common NLP tasks.

## Text as data

Text looks simple to us and awkward to a computer. A sentence has no fixed length, the same idea can be phrased many ways, and words depend on their neighbours. "Bank" means something different beside "river" than beside "loan". A spreadsheet row has a fixed set of numeric columns, but a sentence is a variable-length sequence of symbols.

To use the models from earlier lessons, we need a pipeline that converts text into numbers while keeping as much useful meaning as possible. Every method in this lesson is a different answer to the question "what should the numbers capture?".

```mermaid
flowchart LR
    A["Raw text"] --> B["Tokens"]
    B --> C["Numbers<br/>counts or vectors"]
    C --> D["Model"]
    D --> E["Prediction"]
```

The pipeline always starts the same way, by cutting text into pieces. What differs is how the pieces become numbers: simple counts first, then richer vectors that learn meaning from context. Each step loses something and gains something, and understanding that trade-off is the main skill of this lesson.

## Tokenization

A **token** is the unit of text that a model reads. **Tokenization** is the step that cuts text into tokens. The simplest tokenizer lowercases the text and splits it into words. Here is one that keeps letters, digits and apostrophes:

```python
import re

def tokenize(text):
    return re.findall(r"[a-z0-9']+", text.lower())

print(tokenize("The cat sat on the mat. Isn't it great?"))
```

```text
['the', 'cat', 'sat', 'on', 'the', 'mat', "isn't", 'it', 'great']
```

Even this small tokenizer makes choices. It throws away punctuation and capitalisation, which can matter ("Apple" the company versus "apple" the fruit). It treats "isn't" as one token. Word-level tokens also meet a problem with rare or unseen words: a word that was never in the training vocabulary has no entry at all.

Most modern systems therefore use **subword tokens**, pieces that are common fragments such as a stem or an ending. A rare word is then built from familiar pieces, so nothing is completely unknown. The vocabulary stays a manageable size, and each piece gets an integer **ID** that the model uses as its input.

## Bag of words

The simplest way to turn tokens into numbers is the **bag of words**. We list the vocabulary, then count how often each word occurs in a document. Word order is thrown away, as if the words were shaken in a bag, which is where the name comes from.

For "the cat sat on the mat", the counts are: the 2, cat 1, sat 1, on 1, mat 1. Every document becomes a row of counts with one column per vocabulary word, so most entries are zero for any short text.

This works better than you might expect. Counting is enough to separate sports articles from cooking recipes, or to build a first spam filter. But it has two clear weaknesses. It ignores order, so "dog bites man" and "man bites dog" look identical. And it treats all words as equally informative, so very common words such as "the" dominate the counts without telling us anything about the topic.

The second weakness has a classic fix. Instead of raw counts, we weight each word by how special it is. That weighting is called TF-IDF.

## TF-IDF

**TF-IDF** multiplies two ideas. **Term frequency (TF)** is how often the word appears in this document, divided by the document length. **Inverse document frequency (IDF)** is the logarithm of the number of documents divided by the number of documents that contain the word. A word found in every document gets an IDF of zero, and a rare word gets a high IDF.

```python
import math

docs = [
    "the cat sat on the mat",
    "the dog sat on the log",
    "the cats and the dogs are pets",
]
tokenized = [d.split() for d in docs]

def tf(tokens, word):
    return tokens.count(word) / len(tokens)

def idf(word):
    n_containing = sum(word in t for t in tokenized)
    return math.log(len(tokenized) / n_containing)

for word in ("the", "sat", "cat"):
    score = tf(tokenized[0], word) * idf(word)
    print(f"{word:4} idf={idf(word):.3f}  tf-idf in doc 0 = {score:.3f}")
```

```text
the  idf=0.000  tf-idf in doc 0 = 0.000
sat  idf=0.405  tf-idf in doc 0 = 0.068
cat  idf=1.099  tf-idf in doc 0 = 0.183
```

## Reading the TF-IDF result

Look at document 0, "the cat sat on the mat". The word "the" is the most frequent, with a TF of 2/6, yet its score is zero, because it appears in all three documents and so says nothing that distinguishes this one. The word "sat" appears in two of the three documents, so it is mildly informative. The word "cat" appears in only one document, so its IDF is highest, and it gets the biggest score even though it occurs only once.

Notice that "cats" in document 2 is a different token from "cat". Our tokenizer did not know they are related. Reducing words to a base form, called **stemming** or **lemmatisation**, is one fix, and embeddings are a more powerful one.

TF-IDF remains a strong, cheap baseline for search and document classification. Its limits are the same as bag of words: no word order, and no notion that "car" and "automobile" are related. Both words are just separate columns with no link between them.

## Word embeddings and cosine similarity

An **embedding** represents each token as a short list of numbers, a **vector**, chosen so that tokens used in similar contexts get similar vectors. Instead of one column per word with mostly zeros, each word has a dense vector, perhaps a few hundred numbers long. Nobody writes these numbers by hand: they are learned during training, by asking a network to predict words from their neighbours.

To compare two vectors we use **cosine similarity**, the cosine of the angle between them. It equals 1 when they point the same way, 0 when they are unrelated, and goes negative when they oppose. The vectors below are hand-made with only three numbers, to show the idea:

```python
import math

vec = {
    "king":  [0.9, 0.8, 0.1],
    "queen": [0.9, 0.7, 0.2],
    "apple": [0.1, 0.2, 0.9],
}

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb)

print("king  vs queen:", round(cosine(vec["king"], vec["queen"]), 3))
print("king  vs apple:", round(cosine(vec["king"], vec["apple"]), 3))
print("queen vs apple:", round(cosine(vec["queen"], vec["apple"]), 3))
```

```text
king  vs queen: 0.994
king  vs apple: 0.303
queen vs apple: 0.382
```

## What embeddings give us

In our toy table, "king" and "queen" point almost the same way, and "apple" points elsewhere. Real learned embeddings behave similarly, with far more dimensions. Words with related meaning end up near each other, so a model that has learned something about "car" can apply it to "automobile" without being told they are related. This sharing of knowledge across similar words is the main reason embeddings beat one-column-per-word counts.

Cosine similarity is used well beyond single words. Whole sentences and documents can be embedded too, and **semantic search** finds the stored text whose vector is most similar to the vector of your query, even if no words match exactly.

There is one important limitation. A classic word embedding gives each word exactly one vector, so "bank" has the same numbers in every sentence. To handle context, the model needs a way for each word's representation to change depending on the words around it. Attention provides that, and it was invented to solve a related problem in sequence models.

## Sequence models and why attention was invented

Because word order matters, researchers built **recurrent neural networks (RNNs)**, which read a sentence one token at a time. They keep a **hidden state**, a vector summarising everything read so far, and update it at every step.

```mermaid
flowchart LR
    A["Token 1"] --> S1["State 1"]
    S1 --> S2["State 2"]
    B["Token 2"] --> S2
    S2 --> S3["State 3"]
    C["Token 3"] --> S3
    S3 --> O["Output"]
```

This has two serious drawbacks. First, everything must squeeze through one fixed-size state, so details from early in a long text fade. Second, each step needs the result of the previous step, so the computer cannot process the positions in parallel, which makes training slow on long texts.

**Attention** was invented to let a model look directly at the relevant earlier tokens instead of relying on a single compressed memory. Each position can ask, "which other tokens matter for me right now?" and pull in information from them with a weighted mix. Distance no longer matters: a word 500 tokens back is as reachable as the word before it. When attention is used within one sequence to relate its own tokens, it is called **self-attention**.

## Self-attention step by step

Self-attention gives every token three vectors, each made by multiplying its embedding by a learned weight matrix. The **query** says what this token is looking for. The **key** says what this token offers to others. The **value** is the information it passes on when chosen. A library is a decent analogy: you arrive with a question (query), compare it to the labels on the shelves (keys), and take away the contents of the best matching books (values).

For one token, the steps are:

1. Compute the dot product of its query with every token's key. A larger result means a better match. These are the **scores**.
2. Divide the scores by the square root of the vector length. This keeps them from growing too large and making the next step too extreme.
3. Apply **softmax**, which turns scores into positive **weights** that sum to 1.
4. Output the weighted sum of all the value vectors.

The result is a new vector for that token that blends in information from the tokens it attended to. Doing this for all tokens at once gives each one a context-aware representation. The weights used for mixing are not fixed: they are recomputed for each input.

## Self-attention in pure Python

We use three tokens, each with a two-number embedding. To keep the arithmetic readable, the query and key matrices are the identity (they change nothing) and the value matrix doubles the second number. In a real model all three matrices are learned.

```python
import math

tokens = ["the", "cat", "sat"]
x = [[1.0, 0.0], [0.0, 2.0], [1.0, 1.0]]
Wq = [[1, 0], [0, 1]]
Wk = [[1, 0], [0, 1]]
Wv = [[1, 0], [0, 2]]

def matvec(W, v):
    return [sum(W[i][j] * v[j] for j in range(len(v))) for i in range(len(W))]

def softmax(scores):
    exps = [math.exp(s) for s in scores]
    return [e / sum(exps) for e in exps]

Q = [matvec(Wq, v) for v in x]
K = [matvec(Wk, v) for v in x]
V = [matvec(Wv, v) for v in x]

for name, q in zip(tokens, Q):
    scores = [sum(a * b for a, b in zip(q, k)) / math.sqrt(2) for k in K]
    weights = softmax(scores)
    out = [sum(w * v[d] for w, v in zip(weights, V)) for d in range(2)]
    print(f"{name:4} scores={[round(s, 2) for s in scores]}")
    print(f"     weights={[round(w, 3) for w in weights]} output={[round(o, 2) for o in out]}")
```

```text
the  scores=[0.71, 0.0, 0.71]
     weights=[0.401, 0.198, 0.401] output=[0.8, 1.59]
cat  scores=[0.0, 2.83, 1.41]
     weights=[0.045, 0.768, 0.187] output=[0.23, 3.45]
sat  scores=[0.71, 1.41, 1.41]
     weights=[0.198, 0.401, 0.401] output=[0.6, 2.41]
```

## Reading the attention numbers

Trace the token "sat". Its query is [1, 1]. Its dot products with the keys of "the", "cat" and "sat" are 1, 2 and 2. Dividing by the square root of 2 gives 0.71, 1.41 and 1.41. Softmax turns these into weights 0.198, 0.401 and 0.401, which sum to 1. The token pays twice as much attention to "cat" and to itself as to "the".

The output is then 0.198 times the value of "the", plus 0.401 times the value of "cat", plus 0.401 times the value of "sat". That gives [0.6, 2.41]. The token "sat" now carries information about "cat", which is exactly how a model can learn that the subject of a verb matters.

The token "cat" attends mostly to itself (weight 0.768), because its query matches its own key best. Attention weights are not instructions; they are soft, learned mixing proportions. In real transformers there are many parallel sets of these matrices, called **heads**, so that different heads can track different relationships at once. The numbers here are invented to be readable, not learned from data.

## The transformer block

A **transformer** is built by stacking identical blocks. Each block has two main parts: self-attention to mix information between tokens, then a small **feed-forward network** applied to each token separately to process what was gathered. Both parts are wrapped with a **residual connection**, which adds the input back to the output so information and gradients flow easily, and with **normalisation**, which keeps the numbers in a stable range.

```mermaid
flowchart TB
    A["Token vectors in"] --> B["Self-attention"]
    B --> C["Add input back<br/>and normalise"]
    C --> D["Feed-forward network"]
    D --> E["Add input back<br/>and normalise"]
    E --> F["Token vectors out"]
```

One thing is missing: because attention treats the tokens as a set, it has no sense of order. So **positional information** is added to the embeddings at the start, telling the model where each token sits. The block's output has the same shape as its input, which is why blocks can be stacked dozens of times. Early blocks capture simple relations and later blocks build more abstract ones. Because every position can be computed at once, training uses modern hardware efficiently.

## Language modelling: predicting the next token

A **language model** assigns probabilities to what comes next. Given the tokens so far, it outputs a probability for every token in the vocabulary. The simplest version just counts. This one counts which word follows each word in a tiny text:

```python
from collections import Counter, defaultdict

text = "the cat sat on the mat . the cat ate the fish . the dog sat on the log ."
words = text.split()

counts = defaultdict(Counter)
for prev, nxt in zip(words, words[1:]):
    counts[prev][nxt] += 1

for prev in ("the", "sat"):
    total = sum(counts[prev].values())
    probs = {w: round(c / total, 2) for w, c in counts[prev].most_common()}
    print(f"after '{prev}':", probs)
```

```text
after 'the': {'cat': 0.33, 'mat': 0.17, 'fish': 0.17, 'dog': 0.17, 'log': 0.17}
after 'sat': {'on': 1.0}
```

This counting model sees only one previous word. A transformer language model uses attention to condition on the entire preceding text, so it can use information from far back. During training it is given a large amount of text, and its task is to predict each next token. The error on those predictions is the loss, and gradient descent adjusts the weights, just as in lesson 6. A **causal mask** blocks each position from attending to later tokens, so the model cannot cheat by looking ahead.

To generate text, the model predicts probabilities, one token is chosen from them, appended to the input, and the process repeats. A setting called **temperature** controls the choice: low values favour the likeliest tokens, higher values add variety.

## Pretraining and fine-tuning

Predicting the next token on huge, varied text forces a model to learn grammar, facts and patterns of reasoning, because they all help prediction. This stage is **pretraining**. It is expensive, needs no human labels (the text supplies its own targets), and produces a general-purpose model.

**Fine-tuning** then continues training on a much smaller dataset for a specific purpose, such as following instructions, classifying support tickets or writing in a given style. It is cheaper because the model already knows the language. This is the same transfer idea from the vision lesson: a general base, then a specialisation.

```mermaid
flowchart LR
    A["Large text collection"] --> B["Pretraining<br/>predict next token"]
    B --> C["General model"]
    C --> D["Fine-tuning<br/>smaller task data"]
    D --> E["Specialised model"]
```

Fine-tuning is not the only option. Often a pretrained model can be given instructions and examples in its input, called a **prompt**, with no weight changes at all. The trade-off is flexibility versus reliability: prompting is quick, while fine-tuning can make behaviour more consistent for a narrow job. Remember too that a model reflects its pretraining text, including its errors and biases.

## Common NLP tasks

Most NLP problems fall into a few shapes. Knowing the shape tells you what the model must output.

| Task | What the model does | Example |
| --- | --- | --- |
| Text classification | One label per text | Spam or not spam, topic, sentiment |
| Sequence labelling | One label per token | Find names and dates in text |
| Search and retrieval | Rank texts by similarity | Find passages that answer a question |
| Question answering | Produce or select an answer | Answer from a supplied passage |
| Translation | Map text in one language to another | Sentence to sentence |
| Summarisation | Shorten while keeping the meaning | Condense a long report |
| Text generation | Continue or create text | Drafting, dialogue, code |

Many of these reduce to next-token prediction when a pretrained model is used. Classification, for instance, can be done by a small head on top of the embeddings or by asking the model to generate a label. Evaluation depends on the task: accuracy and F1 for classification, but overlap scores or human judgement for open-ended output, with the same difficulties as in the generative section of the previous lesson.

## Common mistakes

- **Treating tokens as words.** Subword tokenizers split words, so token counts differ from word counts, and limits are measured in tokens.
- **Using raw counts when common words dominate.** Try TF-IDF, or remove very common words, as a baseline before anything heavier.
- **Reading attention weights as a full explanation.** They show where information was mixed, not always why a prediction was made.
- **Assuming fluent text is true.** A language model predicts plausible continuations, so check facts that matter.
- **Fine-tuning when a clearer prompt would do.** Try simpler options first, since fine-tuning adds cost and maintenance.

## Quick check

1. Why does TF-IDF give the word "the" a score of zero in our example?

**Answer:** It appears in every document, so its inverse document frequency is the log of 1, which is zero, and it cannot distinguish one document from another.

2. What does cosine similarity measure between two embedding vectors?

**Answer:** The angle between them: values near 1 mean they point the same way, so the words are used in similar contexts.

3. Name the three vectors in self-attention and the role of each.

**Answer:** The query is what a token looks for, the key is what it offers for matching, and the value is the information it passes on.

4. Why did attention replace step-by-step recurrent reading for many tasks?

**Answer:** It lets any token look directly at any other, so long-range details are not squeezed through one state, and positions can be processed in parallel.

5. What is the difference between pretraining and fine-tuning?

**Answer:** Pretraining learns general language patterns from huge unlabelled text by predicting the next token, while fine-tuning adapts that model to a specific task with a smaller dataset.

## Key takeaways

- Models need numbers, so text is cut into tokens, and tokens are mapped to counts or vectors.
- Bag-of-words ignores order, and TF-IDF down-weights words found in every document.
- Embeddings give related words nearby vectors, and cosine similarity measures that closeness.
- Attention lets each token mix information from every other token with learned weights, using queries, keys and values.
- A transformer stacks blocks of self-attention and feed-forward layers, with residual connections, normalisation and positional information.
- Language models are trained to predict the next token, and generation repeats that prediction.
- Pretraining gives a general model, and fine-tuning or prompting adapts it to a task.
