---
title: "Unsupervised Learning and Clustering"
summary: "Find structure in unlabelled data: run k-means from scratch, choose k, compare hierarchical and density-based clustering, reduce dimensions with PCA, spot anomalies, and judge clusters without labels."
duration: 20
order: 5
---

# Unsupervised Learning and Clustering

Most data in the world has no answer column. Nobody has labelled every customer, document or sensor reading with the "right" category. Unsupervised learning works with that raw material and looks for structure on its own, such as natural groups, directions of variation and unusual cases. It is a way to explore data you do not yet understand.

## What you will learn

- Explain what learning without labels means and when it is useful.
- Run and explain k-means step by step, using a from-scratch implementation.
- Choose the number of clusters with the elbow idea and name the weaknesses of k-means.
- Describe hierarchical and density-based clustering and when each fits better.
- Reduce dimensions with PCA, with a worked two-dimensional example.
- Detect simple anomalies and evaluate clusters without labels.

## Learning without labels

In lesson 1 you met the three types of learning. In supervised learning (lesson 3) every training example came with a correct answer. In **unsupervised learning** there is no answer column. The algorithm receives only the features and must find patterns itself.

Why bother? Labels are expensive. Someone has to read the emails, review the scans or tag the photos. Unlabelled data is plentiful. Unsupervised methods let you make sense of it first: group similar customers, discover which features move together, find records that look unlike the rest, or compress many columns into a few.

There is a trade-off. With no right answer to check against, there is no accuracy score. The output is a proposal that a person must interpret: "these 200 customers behave alike" is only useful if you can say why.

```mermaid
flowchart LR
    A["Supervised<br/>features + labels"] --> B["Predict a known<br/>answer"]
    C["Unsupervised<br/>features only"] --> D["Discover groups,<br/>directions, outliers"]
```

Read the two rows as two different questions. The top asks "what is the answer?" and the bottom asks "what structure is here?".

## Clustering and the k-means idea

**Clustering** is the task of splitting data into groups, called **clusters**, so that points in a group are similar to each other and different from points in other groups. "Similar" usually means "close together", measured with the straight-line distance you met in k-NN.

**k-means** is the best-known clustering method. You choose the number of clusters, `k`, in advance. The algorithm represents each cluster by its **centroid**, the average position of its points, and alternates between two steps.

In the **assignment step**, every point joins the cluster of its nearest centroid. In the **update step**, every centroid moves to the average of the points now assigned to it. Repeat until the assignments stop changing.

```mermaid
flowchart TB
    A["Pick k starting centroids"] --> B["Assignment: each point joins<br/>its nearest centroid"]
    B --> C["Update: move each centroid<br/>to the mean of its points"]
    C --> D{"Did anything change?"}
    D -->|"yes"| B
    D -->|"no"| E["Done: clusters found"]
```

Follow the loop: each round of assignment and update can only keep the total squared distance from points to their centroids the same or lower, so the process settles down. Be careful with the word "label" here: the numbers k-means gives each point are **cluster assignments**, arbitrary names for groups, not true labels.

## K-means from scratch

Here are twelve points in three loose groups: bottom-left, top-right and top-left. The first snippet defines the data and the two steps, and then runs one round of each from a deliberately poor starting point. Two of the three starting centroids sit in the bottom-left group.

```python
import math, random

points = [(1.0, 1.2), (1.4, 0.8), (0.8, 1.6), (1.3, 1.5),
          (5.0, 5.2), (5.5, 4.7), (4.8, 4.9), (5.3, 5.5),
          (1.1, 5.0), (0.7, 5.6), (1.5, 5.3), (1.0, 4.6)]

def assign(points, centroids):
    return [min(range(len(centroids)), key=lambda j: math.dist(p, centroids[j]))
            for p in points]

def update(points, labels, centroids):
    new = []
    for j, old in enumerate(centroids):
        members = [p for p, lab in zip(points, labels) if lab == j]
        if members:
            new.append((sum(x for x, _ in members) / len(members),
                        sum(y for _, y in members) / len(members)))
        else:
            new.append(old)
    return new

start = [points[0], points[1], points[4]]
labels = assign(points, start)
print("labels:   ", labels)
print("centroids:", [(round(x, 2), round(y, 2)) for x, y in update(points, labels, start)])
```

```text
labels:    [0, 1, 0, 0, 2, 2, 2, 2, 0, 2, 2, 0]
centroids: [(1.04, 2.78), (1.4, 0.8), (3.8, 5.2)]
```

The later snippets in this lesson build on these definitions, so keep them in one file or one Python session.

---

### Reading the first step

`assign` computes the distance from each point to every centroid and picks the closest. `update` averages the members of each cluster, and keeps the old centroid if a cluster ends up empty, so the code never divides by zero.

Look at the result. Centroid 1 (starting at the second point) captured only one point. Centroid 0 took three bottom-left points plus two from the top-left group, and centroid 2 took the top-right group plus the other two top-left points. After the update, centroid 0 sits at (1.04, 2.78), in the empty space between two real groups, and centroid 2 at (3.8, 5.2) sits between the top-right and top-left groups. These are poor positions, as expected from a poor start.

This is the point of the loop. Each round gives better information to the next. A centroid in the wrong place attracts a different set of points next time, and its average moves again. We run the loop until it settles.

## Watching k-means converge

The loop below repeats the two steps and prints what happens in each iteration. It stops when the centroids no longer change.

```python
centroids = [points[0], points[1], points[4]]
for it in range(1, 10):
    labels = assign(points, centroids)
    new = update(points, labels, centroids)
    print(f"iteration {it}: labels={labels}")
    print("   centroids:", [(round(x, 2), round(y, 2)) for x, y in new])
    if new == centroids:
        break
    centroids = new
```

```text
iteration 1: labels=[0, 1, 0, 0, 2, 2, 2, 2, 0, 2, 2, 0]
   centroids: [(1.04, 2.78), (1.4, 0.8), (3.8, 5.2)]
iteration 2: labels=[1, 1, 1, 1, 2, 2, 2, 2, 0, 0, 2, 0]
   centroids: [(0.93, 5.07), (1.12, 1.27), (4.42, 5.12)]
iteration 3: labels=[1, 1, 1, 1, 2, 2, 2, 2, 0, 0, 0, 0]
   centroids: [(1.07, 5.12), (1.12, 1.27), (5.15, 5.08)]
iteration 4: labels=[1, 1, 1, 1, 2, 2, 2, 2, 0, 0, 0, 0]
   centroids: [(1.07, 5.12), (1.12, 1.27), (5.15, 5.08)]
```

By iteration 3 the groups are correct: the first four points form cluster 1, the next four form cluster 2, and the last four form cluster 0. Iteration 4 reproduces the same assignment and centroids, so the algorithm stops. The program is **deterministic**: there is no randomness inside k-means, only in how the starting centroids are chosen.

## Starting points matter

K-means always converges, but not always to the best answer. It finds a **local minimum**: a clustering that cannot be improved by another round of assignment and update, though a better one may exist. Different starting centroids can lead to different final clusters.

We measure the quality of a clustering with **inertia**, the sum of squared distances from each point to its centroid. Lower is better. The next snippet starts k-means from six different random choices of starting points, picked with a seeded random generator.

```python
def kmeans(points, centroids, max_iter=50):
    for _ in range(max_iter):
        labels = assign(points, centroids)
        new = update(points, labels, centroids)
        if new == centroids:
            break
        centroids = new
    return labels, centroids

def inertia(points, labels, centroids):
    return sum(math.dist(p, centroids[l]) ** 2 for p, l in zip(points, labels))

for seed in range(6):
    init = random.Random(seed).sample(points, 3)
    labels, cents = kmeans(points, init)
    print(f"seed {seed}: inertia={inertia(points, labels, cents):.2f}")
```

```text
seed 0: inertia=2.15
seed 1: inertia=34.96
seed 2: inertia=34.96
seed 3: inertia=2.15
seed 4: inertia=2.15
seed 5: inertia=31.45
```

---

### Dealing with bad starts

Three of six runs found the good answer (inertia 2.15). Seeds 1 and 2 got stuck at 34.96, where two starting centroids landed in the same group and one centroid ended up covering two real groups. The run with seed 5 found a third, also poor, solution.

The standard remedies are simple. Run k-means several times with different starting points and keep the clustering with the lowest inertia. Many libraries also use a smarter way of spreading the starting centroids apart (a method called k-means++), so bad starts are rarer.

A good habit for any clustering result: check that it is **stable**. If rerunning with another seed gives a very different grouping, the structure you found may not be real. If many seeds agree, you can trust it more.

---

Notice also what these experiments did not require: no labels, no accuracy. The only evidence of quality is internal: how tight the clusters are. The next section shows how to use that to choose `k`.

## Choosing k with the elbow

K-means needs `k` up front, and the data does not announce it. The **elbow method** runs k-means for a range of `k` values and plots inertia against `k`. Inertia always falls as `k` grows, since more centroids sit closer to the points. With `k` equal to the number of points it reaches zero. So we look for the **elbow**: the point after which extra clusters bring only small gains.

```python
for k in range(1, 7):
    runs = [kmeans(points, random.Random(s).sample(points, k)) for s in range(10)]
    best = min(inertia(points, *run) for run in runs)
    print(f"k={k} inertia={best:.2f}")
```

```text
k=1 inertia=84.91
k=2 inertia=31.80
k=3 inertia=2.15
k=4 inertia=1.75
k=5 inertia=1.26
k=6 inertia=1.03
```

For each `k` we kept the best of ten starts. The big drops happen from 1 to 2 and from 2 to 3. After `k = 3` the gains are tiny, so the elbow is at 3, matching the three groups we can see. Real data is rarely this clean, and the bend may be gradual or ambiguous. Treat the elbow as a hint, and combine it with domain knowledge about how many groups are useful.

## Where k-means struggles

K-means is fast and simple, but its assumptions limit it.

- **It must be told `k`.** A wrong `k` splits real groups or merges separate ones.
- **It prefers round, similar-sized clusters.** Because it assigns by distance to a centre, it cannot follow long curved shapes, such as two interleaved crescents or a ring around a blob.
- **It is sensitive to scale.** If one feature is measured in thousands and another in single digits, the big one controls the distance. Standardize features first, as in lesson 2.
- **Outliers pull centroids.** One extreme point shifts the mean of its cluster, and may even claim a centroid of its own.
- **It gives every point a cluster.** There is no "none of the above" option, so noise is forced into some group.
- **It depends on the starting point,** as we saw.

These weaknesses motivate the two other families of methods in the next sections.

## Hierarchical clustering

**Hierarchical clustering** does not need `k` in advance. The common version, **agglomerative** clustering, starts with every point as its own cluster and repeatedly merges the two closest clusters until only one remains. The record of merges forms a tree called a **dendrogram**.

How do we measure the distance between two clusters, not just two points? That choice is called the **linkage**. Single linkage uses the closest pair of points, complete linkage uses the farthest pair, and average linkage uses the mean of all pairs. Different linkages produce different shapes.

```mermaid
flowchart BT
    A["A"] --> AB["A + B"]
    B["B"] --> AB
    D["D"] --> DE["D + E"]
    E["E"] --> DE
    AB --> ABC["A + B + C"]
    C["C"] --> ABC
    ABC --> ALL["All points"]
    DE --> ALL
```

Read the diagram from the bottom up as a merge history. A and B joined first because they were closest, then D and E, then C joined A and B, and finally the two big groups merged. To get clusters, cut the tree at a chosen height: cutting just below the top gives two clusters, {A, B, C} and {D, E}. You can pick the cut after seeing the tree, and the tree also reveals how groups nest inside bigger ones. The cost is that it compares many pairs, so it is slow on large datasets.

## Density-based clustering

**Density-based clustering** defines a cluster as a crowded region separated from other crowded regions by sparse space. The best-known method is **DBSCAN**. It needs two settings: a radius, called `eps`, and a minimum number of points, `min_samples`, that must fall within that radius for an area to count as crowded.

Every point is then classified. A **core point** has at least `min_samples` points (itself included) within `eps`. A **border point** is not a core point but lies within `eps` of one. Everything else is **noise**. Clusters grow by linking core points whose neighbourhoods overlap.

```mermaid
flowchart TB
    A["Look at the points<br/>within eps of a point"] --> B{"At least min_samples<br/>neighbours?"}
    B -->|"yes"| C["Core point:<br/>starts or grows a cluster"]
    B -->|"no"| D{"Within eps of<br/>a core point?"}
    D -->|"yes"| E["Border point:<br/>joins that cluster"]
    D -->|"no"| F["Noise:<br/>belongs to no cluster"]
```

This overcomes several limits of k-means. You do not choose the number of clusters, clusters can take any shape, including rings and crescents, and noise points are labelled as such rather than forced into a group. The price is that `eps` matters a great deal, and a single setting struggles when one cluster is dense and another is thin. Like k-means, it depends on the feature scale.

## Dimensionality reduction and PCA

Real datasets can have dozens or thousands of features, which makes them hard to plot, slow to process and prone to overfitting. **Dimensionality reduction** replaces many features with a smaller number that keep most of the useful information.

**Principal component analysis (PCA)** does this by finding new axes. The **first principal component** is the direction along which the data varies the most. The second is the direction of greatest remaining variance at a right angle to the first, and so on. To reduce dimensions, keep the first few components and drop the rest.

Think of a flat cloud of points shaped like a long cigar tilted on the page. Describing each point by its distance along the cigar, and ignoring the thin spread across it, loses little information but halves the number of coordinates.

The logic is that **variance is information**. If the data barely varies in some direction, that direction cannot help tell points apart, so discarding it costs little. Note that PCA looks only at the features, never at labels, so it is unsupervised, and it is affected by scale, so standardize features first.

## A worked two-dimensional PCA

We take seven points that rise from bottom-left to top-right, find the principal direction, and reduce them from two coordinates to one. The steps: centre the data by subtracting the mean, measure how the two features vary and co-vary, find the direction of greatest variance, and project each point onto it.

```python
import math

pts = [(2, 1.5), (3, 2.8), (4, 3.4), (5, 5.1), (6, 5.4), (7, 7.2), (8, 7.4)]
n = len(pts)
mx, my = sum(x for x, _ in pts) / n, sum(y for _, y in pts) / n
c = [(x - mx, y - my) for x, y in pts]              # centre the data

sxx = sum(x * x for x, _ in c) / n
syy = sum(y * y for _, y in c) / n
sxy = sum(x * y for x, y in c) / n
half, root = (sxx + syy) / 2, math.sqrt(((sxx - syy) / 2) ** 2 + sxy ** 2)
l1, l2 = half + root, half - root                   # variance along each new axis

vx, vy = sxy, l1 - sxx                              # direction of the larger one
norm = math.hypot(vx, vy)
vx, vy = vx / norm, vy / norm
print("variance along x and y:", round(sxx, 2), round(syy, 2))
print("variance along new axes:", round(l1, 2), round(l2, 2))
print("share kept by axis 1:", round(l1 / (l1 + l2), 3))
print("direction:", round(vx, 3), round(vy, 3))

t = [x * vx + y * vy for x, y in c]                 # one coordinate per point
print("1D coordinates:", [round(v, 2) for v in t])
loss = sum((x - a * vx) ** 2 + (y - a * vy) ** 2 for (x, y), a in zip(c, t)) / n
print("mean squared reconstruction error:", round(loss, 2))
```

```text
variance along x and y: 4.0 4.25
variance along new axes: 8.2 0.05
share kept by axis 1: 0.994
direction: 0.696 0.718
1D coordinates: [-4.38, -2.75, -1.62, 0.3, 1.21, 3.2, 4.04]
mean squared reconstruction error: 0.05
```

---

### Reading the PCA result

Along the original axes, the variances are 4.0 and 4.25, so neither axis alone captures the pattern. But along the new principal axis the variance is 8.2, and across it only 0.05. The first component holds 99.4 percent of the total variance (8.2 out of 8.25).

The direction (0.696, 0.718) points up and to the right at about 45 degrees, equally mixing x and y. This shows an important property: **a principal component is a combination of the original features**, not one of them. That makes the new coordinates efficient, but harder to name in plain words.

The seven points are now one number each. If we rebuild the two-dimensional points from those single numbers, the average squared error is 0.05, exactly the variance of the discarded axis. That is the general rule: **the variance you drop is the information you lose**. In practice you choose how many components to keep by the share of variance they retain.

The 2D to 1D step is the same idea behind reducing hundreds of features to two for a scatter plot. PCA finds only straight-line (linear) structure, so curved patterns can escape it.

## Anomaly detection basics

An **anomaly** (or outlier) is a point that does not fit the pattern of the rest. Fraud, a failing machine or a network intrusion are typical targets. Anomalies are rare and often unlabelled, and the next one may look nothing like the previous, so detection is usually framed as unsupervised: learn what "normal" looks like and flag whatever is far from it.

A simple method builds on clustering. Fit k-means to normal data, then score any point by its distance to the nearest centroid. Pick a cutoff from the training distances, for example the mean plus three standard deviations, and flag anything beyond it.

```python
import statistics

labels, cents = kmeans(points, random.Random(0).sample(points, 3))
dists = [math.dist(p, cents[l]) for p, l in zip(points, labels)]
cutoff = statistics.mean(dists) + 3 * statistics.pstdev(dists)
print("typical distance:", round(statistics.mean(dists), 2), "cutoff:", round(cutoff, 2))

for q in [(1.2, 1.3), (5.2, 5.0), (3.0, 3.0), (9.0, 9.0)]:
    d = min(math.dist(q, c) for c in cents)
    print(q, "distance", round(d, 2), "-> anomaly" if d > cutoff else "-> normal")
```

```text
typical distance: 0.39 cutoff: 0.86
(1.2, 1.3) distance 0.08 -> normal
(5.2, 5.0) distance 0.09 -> normal
(3.0, 3.0) distance 2.55 -> anomaly
(9.0, 9.0) distance 5.5 -> anomaly
```

---

### The anomaly threshold is a choice

The two points inside clusters are normal. The point (3.0, 3.0) lies between groups, near no centroid, and (9.0, 9.0) is far from everything. Both are flagged. Notice that (3.0, 3.0) is not outside the overall range of the data. It is anomalous only relative to the cluster structure, which is why a per-feature check can miss it.

The cutoff controls the balance of mistakes, exactly like a classification threshold in lesson 3. A low cutoff raises many false alarms, and a high one misses real anomalies. Because anomalies are rare, the best cutoff depends on what a false alarm and a miss each cost.

Other approaches follow the same logic. Z-scores flag values many standard deviations from the mean of one feature, density methods flag points in sparse areas, and tree-based methods such as isolation forests flag points that are easy to separate from the rest with few random splits. A flagged item is a candidate to investigate, not a verdict.

## Evaluating clusters without labels

With no correct answer, how do we judge a clustering? We use **internal measures** that look only at the data and the clusters. Inertia is one, but it always falls as `k` grows, so it cannot pick `k` on its own.

The **silhouette score** compares each point's closeness to its own cluster with its closeness to the nearest other cluster. For a point, let `a` be the average distance to the other points in its cluster, and `b` the average distance to the points of the nearest other cluster. Its silhouette is `(b - a) / max(a, b)`. It is near 1 when the point sits well inside its cluster, near 0 when it is on a boundary, and negative when it is probably in the wrong cluster. The mean over all points scores the whole clustering.

```python
def silhouette(points, labels):
    scores = []
    for i, p in enumerate(points):
        other = {}
        for j, q in enumerate(points):
            if j != i:
                other.setdefault(labels[j], []).append(math.dist(p, q))
        if labels[i] not in other:
            scores.append(0.0)        # a cluster of one point scores 0
            continue
        a = sum(other[labels[i]]) / len(other[labels[i]])
        b = min(sum(d) / len(d) for lab, d in other.items() if lab != labels[i])
        scores.append((b - a) / max(a, b))
    return sum(scores) / len(scores)

for k in [2, 3, 4, 6]:
    runs = [kmeans(points, random.Random(s).sample(points, k)) for s in range(10)]
    best = min(runs, key=lambda run: inertia(points, *run))
    print(f"k={k} silhouette={silhouette(points, best[0]):.2f}")
bad = kmeans(points, random.Random(1).sample(points, 3))
print("poor k=3 run:", round(silhouette(points, bad[0]), 2))
```

```text
k=2 silhouette=0.60
k=3 silhouette=0.83
k=4 silhouette=0.64
k=6 silhouette=0.17
poor k=3 run: 0.36
```

---

### Reading the silhouette results

The silhouette peaks at `k = 3` (0.83), agreeing with the elbow. At `k = 6` it collapses to 0.17 because true groups are being cut into slivers. Unlike inertia, the silhouette can go down as `k` rises, which is what makes it useful for choosing `k`. It also separates the good k=3 run from the poor one, scoring the stuck clustering at only 0.36.

Silhouette has limits. It favours compact, round clusters, so it can undervalue a correct density-based clustering of curved shapes. Use it alongside other checks:

- **Stability.** Do different seeds or different random subsets of the data give similar clusters?
- **Interpretability.** Can an expert describe what each cluster means?
- **Usefulness.** Does using the clusters improve a later task, such as a marketing plan or a supervised model?
- **External labels.** If a few trusted labels exist, check whether clusters line up with them, remembering that clusters need not match human categories.

## Practical uses

Unsupervised learning is rarely the final product. It usually supports a person or another model.

| Use | How it works |
| --- | --- |
| Customer segmentation | Cluster customers by behaviour so each group can be served differently |
| Document or topic grouping | Cluster articles by shared vocabulary to organise a large collection |
| Exploration and visualisation | Use PCA to project many features onto two axes and look for structure |
| Preprocessing | Replace many correlated columns with a few components before supervised learning |
| Anomaly detection | Flag unusual transactions, machine readings or logins for review |
| Compression | Represent data with fewer numbers, such as reducing the distinct colours in an image |

In every case, the workflow is the same. Prepare and scale the data (lesson 2), choose a method that matches the shape of the problem, test several settings, evaluate with internal checks and human judgement, and treat the result as a hypothesis to examine, not a fact.

## Common mistakes

- **Forgetting to scale features.** Distance-based methods and PCA are dominated by the largest-scale column. Standardize first.
- **Trusting one k-means run.** Run several starts, keep the lowest inertia, and check that results are stable.
- **Treating clusters as ground truth.** Clusters are a summary of the data under a particular method and settings. Give each one a meaning only after inspecting its members.
- **Using k-means on any shape.** For rings, crescents or clusters of very different density, try density-based or hierarchical methods.
- **Picking k by inertia alone.** Inertia always falls with more clusters. Use the elbow, the silhouette and common sense together.

## Quick check

1. What are the two steps that k-means repeats?

**Answer:** The assignment step puts each point in the cluster of its nearest centroid. The update step moves each centroid to the mean of its assigned points. These repeat until nothing changes.

2. Why does inertia alone not tell you the best k?

**Answer:** Inertia always decreases as k grows, reaching zero when every point is its own cluster. You need the elbow, the silhouette or domain knowledge to decide where more clusters stop helping.

3. Which method suits two interleaved crescents and noisy points, and why?

**Answer:** Density-based clustering such as DBSCAN, because it follows crowded regions of any shape and labels sparse points as noise, while k-means assumes round clusters and has no noise concept.

4. In the PCA example, the first component kept 99.4 percent of the variance. What does that tell you?

**Answer:** Almost all the variation lies along one direction, so one coordinate per point describes the data with little loss. The dropped variance, 0.6 percent, is the information lost.

## Key takeaways

- Unsupervised learning finds structure without labels, but with no right answer it needs human interpretation.
- K-means alternates assignment and update steps until the centroids settle, and different starting points can lead to different local minima.
- Choose k using the elbow in inertia and the silhouette score, and check stability across seeds.
- K-means assumes round, similar-sized clusters and is sensitive to scale and outliers, so hierarchical and density-based methods fill the gaps.
- Hierarchical clustering builds a merge tree that you cut at a chosen height, and DBSCAN grows clusters from crowded regions and marks noise.
- PCA finds directions of greatest variance and keeps the first few, so the variance dropped is the information lost.
- Anomaly detection flags points far from normal behaviour, and the cutoff trades false alarms against misses.
