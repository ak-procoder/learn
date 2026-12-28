---
title: "Data Preparation and Feature Engineering"
summary: "Inspect and clean raw data, handle missing values, encode and scale features, create useful new features, and build a preprocessing pipeline that avoids data leakage."
duration: 20
order: 2
---

# Data Preparation and Feature Engineering

A model can only learn from what it is shown. If the data is messy, inconsistent or quietly wrong, even a clever algorithm will learn the mess. That is why practitioners spend more of their effort on data than on models, and why a few careful preparation steps often help more than switching algorithms.

## What you will learn

- Explain why data preparation takes so much of an ML project and what to check first.
- Clean duplicates, inconsistent formats and outliers, and judge when an outlier is a mistake or real.
- Handle missing values by dropping, imputing or adding indicator flags, and describe the trade-offs.
- Encode categories with one-hot and ordinal encoding, and scale numbers with min-max or standardization.
- Create new features from ratios, dates, text length and buckets, and select useful ones.
- Prevent data leakage by fitting every transformer on training data only.

## Why data work dominates

In lesson 1 you saw the machine learning workflow as a cycle. Most of the effort in that cycle goes to the early boxes: collecting data, understanding it and getting it into a shape a model can use. Algorithms come as ready-made tools, but your data is unique to your problem, so nobody can prepare it for you.

There are three reasons the effort concentrates here. Real data comes from people, sensors and forms, so it contains typing mistakes, gaps and duplicates. Models need **numbers in a consistent layout**, so text categories and dates must be converted. And a model is only as good as the signal in its **features**, the input columns, so shaping those columns well often matters more than tuning the algorithm.

Think of cooking. A skilled chef with spoiled or unwashed ingredients still serves a bad meal. Preparing ingredients is not the glamorous part, but it decides the result.

## Collecting and inspecting data

Before changing anything, look. **Inspecting** data means counting rows, listing columns, and checking for gaps and surprises. Ask where the data came from, how it was recorded, what each column means, and whether the sample resembles the cases where the model will be used. A dataset collected in one city may fail in another, the unrepresentative-data problem from lesson 1.

---

Here is a small table in CSV (comma-separated values) form, read with Python's standard `csv` module, with a quick summary of each column.

```python
import csv, io

raw = """id,age,city,income,joined
1,34,Leeds,42000,2024-01-15
2,29,leeds ,38000,2024-02-03
3,,York,51000,2024-02-10
4,41,York,,2024-03-01
5,29,leeds ,38000,2024-02-03
6,52,Leeds,950000,2024-03-12
"""
rows = list(csv.DictReader(io.StringIO(raw)))
print("rows:", len(rows), "columns:", list(rows[0]))
for col in ["age", "city", "income"]:
    values = [r[col] for r in rows]
    missing = sum(v == "" for v in values)
    print(f"{col:7s} missing={missing} distinct={len(set(values))}")
```

```text
rows: 6 columns: ['id', 'age', 'city', 'income', 'joined']
age     missing=1 distinct=5
city    missing=0 distinct=3
income  missing=1 distinct=5
```

### What the inspection reveals

The summary already points at three problems. Age and income each have one missing value, which we handle later. The city column shows three distinct values, yet a person would say there are only two cities: "Leeds" and "leeds " (lower case, with a trailing space) are the same place written differently. Rows 2 and 5 look identical, so the same record may have been entered twice. And one income, 950000, is far from the others.

Notice that none of these problems caused an error. The program ran happily, and a model trained on this table would too. Data problems are usually **silent**, which is why a deliberate inspection step, repeated whenever new data arrives, is a habit worth building.

Inspection also means reading real rows, not only summaries. Count and average tell you little about a column that mixes units, such as weights in both kilograms and pounds.

## Cleaning duplicates and inconsistent formats

**Duplicates** are repeated records. They overweight whatever they describe, and worse, if copies land in both the training and test sets, the model is scored on examples it has already seen. To remove them, decide which columns define "the same record" and keep the first occurrence.

**Inconsistent formats** mean one fact written several ways: "Leeds", "leeds", " LEEDS ", dates written as day/month in one place and month/day in another, or prices with and without currency symbols. A model treats each spelling as a separate category. The fix is to **normalise**: pick one canonical form and convert everything to it.

```python
rows = [
    {"id": 1, "city": "Leeds", "income": 42000},
    {"id": 2, "city": " leeds ", "income": 38000},
    {"id": 3, "city": "York", "income": 51000},
    {"id": 4, "city": "LEEDS", "income": 38000},
    {"id": 5, "city": "York", "income": 47000},
]

for r in rows:
    r["city"] = r["city"].strip().title()

seen, unique = set(), []
for r in rows:
    key = (r["city"], r["income"])
    if key not in seen:
        seen.add(key)
        unique.append(r)
print("kept ids:", [r["id"] for r in unique])
print("cities:", sorted({r["city"] for r in unique}))
```

```text
kept ids: [1, 2, 3, 5]
cities: ['Leeds', 'York']
```

Normalise first, then remove duplicates. Row 4 only became a duplicate of row 2 after "LEEDS" was converted to "Leeds". The order of cleaning steps matters.

## Outliers

An **outlier** is a value far from the rest. It might be a mistake (an extra zero typed into a salary), or a genuine rare case (a very high earner). The first job is to find out which. A mistake should be fixed or removed. A genuine extreme value carries real information, and deleting it makes the model blind to such cases.

---

A common detection rule uses the **interquartile range (IQR)**. The first quartile (Q1) is the value below which a quarter of the data falls, and the third quartile (Q3) is the value below which three quarters fall. The IQR is Q3 minus Q1. Values more than 1.5 IQRs outside the quartiles are flagged.

```python
import statistics

incomes = [38000, 41000, 42000, 44000, 47000, 51000, 53000, 58000, 950000]
q1, _, q3 = statistics.quantiles(incomes, n=4)
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print("q1:", q1, "q3:", q3, "fences:", low, high)
print("outliers:", [x for x in incomes if x < low or x > high])

capped = [min(max(x, low), high) for x in incomes]
print("capped max:", max(capped))
```

```text
q1: 41500.0 q3: 55500.0 fences: 20500.0 76500.0
outliers: [950000]
capped max: 76500.0
```

### Handling outliers

The code also shows one option, **capping** (also called clipping or winsorising): replace values beyond the fences with the fence value. Your choices are to remove the row, cap the value, keep it, or transform the column so large values matter less, for example by taking logarithms.

The right choice depends on cause and model. A single huge value distorts a mean and drags a straight-line fit toward itself, while decision trees are largely unaffected because they only ask whether a value is above or below a threshold.

Be careful with the IQR rule: it flags values, it does not prove they are wrong. In data with a naturally long tail, such as incomes, the flagged values may be perfectly real. Ask a person who knows the domain, and record what you decided and why.

## Missing values

A **missing value** is a blank where a measurement should be. They arise from skipped form fields, broken sensors, or information that did not exist yet. There are three basic responses.

---

**Drop** the row (or the whole column if it is mostly empty). This is simple, but you lose data, and if the gaps are not random, the remaining rows stop being representative.

**Impute**, meaning fill in a substitute. For numbers the median is a common choice because outliers barely move it. For categories you can use the most common value, or a separate category called "unknown".

**Add an indicator flag**: a new 0 or 1 column saying "this value was missing". Sometimes the fact that something is missing is itself informative, for example a customer who left an income field blank.

```python
import statistics

ages = [34, 29, None, 41, 29, None, 52, 38]

known = [a for a in ages if a is not None]
median = statistics.median(known)
imputed = [a if a is not None else median for a in ages]
flags = [1 if a is None else 0 for a in ages]

print("median of known values:", median)
print("imputed:", imputed)
print("flags:  ", flags)
print("dropped rows would leave:", len(known), "of", len(ages))
print("mean before:", round(statistics.mean(known), 2),
      "after:", round(statistics.mean(imputed), 2))
```

```text
median of known values: 36.0
imputed: [34, 29, 36.0, 41, 29, 36.0, 52, 38]
flags:   [0, 0, 1, 0, 0, 1, 0, 0]
dropped rows would leave: 6 of 8
mean before: 37.17 after: 36.88
```

The last line shows that imputation nudges the average slightly, here from 37.17 to 36.88. Filling with a typical value also shrinks the natural spread of the column, because many rows now share the same number. Dropping instead would leave only 6 of 8 rows, a quarter of the data gone.

---

### Choosing a missing-value strategy

No strategy is always best, and each carries a cost.

| Strategy | Benefit | Risk |
| --- | --- | --- |
| Drop rows | Simple, no invented values | Loses data; can bias the sample if gaps are not random |
| Impute with median or mode | Keeps every row | Hides uncertainty; shrinks the natural spread of the column |
| Impute plus indicator flag | Keeps rows and the signal that a value was missing | Adds a column; the model may overuse it |
| Drop the column | Removes a mostly empty feature | Loses anything useful the column held |

```mermaid
flowchart TB
    A{"Is the column<br/>mostly empty?"}
    A -->|"yes"| B["Drop the column"]
    A -->|"no"| C{"Are few rows<br/>affected?"}
    C -->|"yes"| D["Drop those rows<br/>or impute"]
    C -->|"no"| E["Impute and add<br/>an indicator flag"]
```

Read the chart top to bottom as a rough guide, not a law. The key question beneath it is why the data is missing. Imputation assumes that a typical value is a fair stand-in, which fails when the missing cases differ systematically from the rest.

## Encoding categorical data

Most models work on numbers, so **categorical data**, values that are names or labels, must be **encoded**. There are two common methods, and the choice depends on whether the categories have a natural order.

**One-hot encoding** creates one 0/1 column per category. A row has a 1 in the column for its category and 0 elsewhere. Use it when there is no order, such as city or colour, because it does not pretend that one city is "bigger" than another.

**Ordinal encoding** maps ordered categories to integers, such as small = 0, medium = 1, large = 2. Use it only when the order is real. Applied to unordered categories, it tells the model that York is "twice" Leeds, which is nonsense.

```python
cities = ["Leeds", "York", "Leeds", "Hull"]
sizes = ["small", "large", "medium", "small"]

categories = sorted(set(cities))
one_hot = [[1 if c == cat else 0 for cat in categories] for c in cities]
print(categories)
for city, row in zip(cities, one_hot):
    print(f"{city:6s}", row)

order = {"small": 0, "medium": 1, "large": 2}
print([order[s] for s in sizes])
```

```text
['Hull', 'Leeds', 'York']
Leeds  [0, 1, 0]
York   [0, 0, 1]
Leeds  [0, 1, 0]
Hull   [1, 0, 0]
[0, 2, 1, 0]
```

One-hot encoding has a cost: a column with thousands of distinct values becomes thousands of columns. Also, the list of categories comes from the training data, so a city seen only at prediction time needs a plan, such as an "other" column.

## Scaling numeric features

Columns often live on very different scales: age runs from 0 to 100 while income runs into tens of thousands. Some models compare or combine columns directly, and the large-scale column then dominates for no good reason. **Scaling** puts columns on comparable ranges.

**Min-max scaling** maps the smallest value to 0 and the largest to 1: `(x - min) / (max - min)`. The result is bounded, but one outlier squeezes all other values into a narrow band.

---

**Standardization** (z-scores) subtracts the mean and divides by the standard deviation: `(x - mean) / std`. The result has mean 0 and standard deviation 1. Values are not bounded, and extremes show up as large magnitudes such as 3 or -4, which is informative.

```python
import statistics

heights = [150, 160, 170, 180, 190]

lo, hi = min(heights), max(heights)
min_max = [(h - lo) / (hi - lo) for h in heights]

mean = statistics.mean(heights)
std = statistics.pstdev(heights)
z_scores = [(h - mean) / std for h in heights]

print("min-max:     ", [round(v, 2) for v in min_max])
print("standardized:", [round(v, 2) for v in z_scores])
print("mean:", round(statistics.mean(z_scores), 2),
      "std:", round(statistics.pstdev(z_scores), 2))
```

```text
min-max:      [0.0, 0.25, 0.5, 0.75, 1.0]
standardized: [-1.41, -0.71, 0.0, 0.71, 1.41]
mean: 0.0 std: 1.0
```

### Which models need scaling

Scaling matters when a model uses **distances** or **gradient descent**, and does not matter when it only compares one feature at a time against a threshold.

| Model family | Needs scaling? | Why |
| --- | --- | --- |
| k-nearest neighbours, clustering | Yes | Distance is dominated by the largest-scale feature |
| Linear and logistic regression, neural networks | Usually yes | Different scales make gradient descent slow and uneven |
| Decision trees and tree ensembles | No | Each split looks at one feature at a time, so rescaling changes nothing |

You met the k-NN issue in lesson 3, where distance was sensitive to feature scale. The gradient descent point is the same idea from another angle: when one feature has a far larger range, its parameter must change in very small steps while the others need big ones, so a single learning rate suits neither. Lesson 4 returns to this.

When unsure, scaling is cheap and rarely harmful. The one rule that is not optional comes later: compute the scaling numbers from training data only.

## Feature engineering

**Feature engineering** means creating new input columns from existing ones so that the useful signal is easier for a model to find. It is where your knowledge of the problem becomes part of the model. Common patterns:

- **Ratios and differences.** A rent of 900 means little alone. Rent divided by income says how heavy the burden is.
- **Dates.** A raw date is nearly useless to a model. Extract the day of the week, whether it is a weekend, days since signup, or the month.
- **Text length.** Word count or character count of a review can hint at effort or sentiment.
- **Bucketing (binning).** Convert a number to ranges, such as age bands, to capture effects that are not smooth.

```python
from datetime import date

signup, purchase = date(2024, 3, 4), date(2024, 3, 20)
income, rent = 3000, 900
review = "Great phone, battery lasts all day"

features = {
    "rent_to_income": round(rent / income, 2),
    "days_to_first_purchase": (purchase - signup).days,
    "purchase_weekday": purchase.strftime("%A"),
    "is_weekend": int(purchase.weekday() >= 5),
    "review_words": len(review.split()),
}
print(features)

def age_band(age):
    return "under 25" if age < 25 else "25-44" if age < 45 else "45+"

print([age_band(a) for a in [19, 25, 44, 45, 70]])
```

```text
{'rent_to_income': 0.3, 'days_to_first_purchase': 16, 'purchase_weekday': 'Wednesday', 'is_weekend': 0, 'review_words': 6}
['under 25', '25-44', '25-44', '45+', '45+']
```

Every engineered feature must be computable at prediction time, from information you will really have then. Otherwise you are building the leakage problem described below.

## Feature selection

More columns are not always better. **Feature selection** means keeping the features that help and dropping those that do not. Extra features add noise, make training slower, invite overfitting, and make the model harder to explain.

Simple ideas go a long way. Drop features that **never change**, because a constant column cannot separate anything. Drop **duplicates in disguise**, such as the same length in centimetres and in inches. Keep features that **relate to the label**, and check that each one makes sense in the real world.

```python
import statistics

feature_a = [1, 2, 3, 4, 5, 6]            # hours studied
feature_b = [2, 4, 6, 8, 10, 12]          # same information, doubled
feature_c = [7, 7, 7, 7, 7, 7]            # never changes
label     = [0, 0, 0, 1, 1, 1]

def correlation(x, y):
    mx, my = statistics.mean(x), statistics.mean(y)
    num = sum((a - mx) * (b - my) for a, b in zip(x, y))
    den = (sum((a - mx) ** 2 for a in x) * sum((b - my) ** 2 for b in y)) ** 0.5
    return num / den if den else 0.0

print("variance of c:", statistics.pvariance(feature_c))
print("corr(a, label):", round(correlation(feature_a, label), 2))
print("corr(a, b):", round(correlation(feature_a, feature_b), 2))
```

```text
variance of c: 0
corr(a, label): 0.88
corr(a, b): 1.0
```

Zero variance means feature C is useless. A correlation of 1.0 between A and B means one is redundant. Correlation measures only straight-line relationships, so treat it as a hint rather than proof, and always compute it on training data.

## Data leakage in preprocessing

Lesson 3 warned that **data leakage** lets information from outside the training data sneak in. Preprocessing is a classic hiding place. Scaling, imputing and encoding all **learn numbers from data**: a minimum, a median, a list of categories. If you learn those numbers from the whole dataset before splitting, the test set has influenced the preparation, and your evaluation is no longer a fair test.

The rule is: **split first, then fit every transformer on the training set only, and apply (without refitting) to validation, test and future data.** We call the learning step `fit` and the applying step `transform`.

```mermaid
flowchart LR
    A["All data"] --> B["Split"]
    B --> C["Training set"]
    B --> D["Test set"]
    C -->|"fit"| E["Learned numbers<br/>min, median, categories"]
    E -->|"transform"| C
    E -->|"transform only"| D
```

Follow the arrows: the learned numbers come from the training set alone, and then flow to both sets. Nothing flows from the test set back into the learned numbers.

## A worked demonstration of leakage

Below, ten values form a column, with the last two held out as the test set. One test value (60) is much larger than anything in training, as can happen with new data. We scale twice: once with a scaler fitted on all data (leaky) and once fitted on training data only (honest).

---

```python
class MinMaxScaler:
    def fit(self, values):
        self.lo, self.hi = min(values), max(values)
        return self

    def transform(self, values):
        return [(v - self.lo) / (self.hi - self.lo) for v in values]

data = [10, 12, 14, 16, 18, 20, 22, 24, 26, 60]
train, test = data[:8], data[8:]

leaky = MinMaxScaler().fit(data)
honest = MinMaxScaler().fit(train)

print("leaky  stats:", leaky.lo, leaky.hi)
print("honest stats:", honest.lo, honest.hi)
print("test, leaky :", [round(v, 2) for v in leaky.transform(test)])
print("test, honest:", [round(v, 2) for v in honest.transform(test)])
```

```text
leaky  stats: 10 60
honest stats: 10 24
test, leaky : [0.32, 1.0]
test, honest: [1.14, 3.57]
```

### What the demonstration shows

The leaky scaler knew the test set's maximum, 60, so it mapped the test values neatly into the range 0 to 1. The model would never see an input outside the range it trained on, and the evaluation would look comfortable.

The honest scaler only knew the training range, 10 to 24. So the test values come out as 1.14 and 3.57, well beyond 1. That is exactly what happens in real use: tomorrow's data can fall outside anything seen in training, and the model must cope. The honest result reveals this risk, while the leaky one hides it.

The same logic applies to imputation (the median must come from training rows), to one-hot categories, and to feature selection by correlation. In each case, the effect of leakage is usually an evaluation that looks better than reality, which is why it is so dangerous: nothing crashes and nobody notices until the model is live.

## A preprocessing pipeline

A **pipeline** is a fixed sequence of preparation steps that is fitted once on training data and then applied identically to everything else. Writing the steps as one unit prevents mistakes such as forgetting to scale new data, or scaling it with different numbers.

```mermaid
flowchart TB
    A["Raw data"] --> B["Inspect and clean<br/>duplicates, formats, outliers"]
    B --> C["Split into train and test"]
    C --> D["Fit on train:<br/>impute, encode, scale"]
    D --> E["Transform train<br/>and test"]
    E --> F["Engineer and select<br/>features"]
    F --> G["Train and evaluate model"]
```

Cleaning that needs no learned numbers, such as trimming spaces, can happen before the split. Anything that learns from the data waits until after it. The code below follows the same pattern for age: fit once, then apply to training and new data.

```python
import statistics

def fit_preprocessor(train_ages):
    known = [a for a in train_ages if a is not None]
    return {"median": statistics.median(known),
            "mean": statistics.mean(known),
            "std": statistics.pstdev(known)}

def transform(ages, p):
    out = []
    for a in ages:
        flag = 1 if a is None else 0
        value = p["median"] if a is None else a
        out.append((round((value - p["mean"]) / p["std"], 2), flag))
    return out

train_ages = [34, 29, None, 41, 29, 52, 38, 45]
new_ages = [None, 60, 33]

params = fit_preprocessor(train_ages)
print({k: round(v, 2) for k, v in params.items()})
print("train:", transform(train_ages, params))
print("new:  ", transform(new_ages, params))
```

```text
{'median': 38, 'mean': 38.29, 'std': 7.85}
train: [(-0.55, 0), (-1.18, 0), (-0.04, 1), (0.35, 0), (-1.18, 0), (1.75, 0), (-0.04, 0), (0.86, 0)]
new:   [(-0.04, 1), (2.77, 0), (-0.67, 0)]
```

Each result pairs a standardized age with a missing-value flag. The new data reuses the training median, mean and standard deviation. In real work you save these learned numbers alongside the model, because prediction needs them too.

## Common mistakes

- **Fitting transformers before splitting.** Compute medians, means, minimums and category lists on the training set only, then reuse them. Treat any `fit` on all the data as a bug.
- **Deleting outliers without asking why.** Check whether each is an error or a real rare case. Removing real cases makes the model fail on exactly the unusual inputs.
- **Ordinal-encoding unordered categories.** Use one-hot for colours, cities and other unordered labels, so you do not invent an order.
- **Cleaning in the wrong order.** Normalise formats before searching for duplicates, otherwise near-identical rows slip through.
- **Engineering features from information you will not have later.** For every new column, ask whether its value exists at the moment of prediction.

## Quick check

1. Why do data problems often go unnoticed until late in a project?

**Answer:** They are silent. Code and training run without errors on messy data, so only a deliberate inspection or poor results reveal the problem.

2. A column holds the values "red", "green" and "blue". Which encoding fits, and why?

**Answer:** One-hot encoding, because the colours have no natural order and ordinal numbers would invent one.

3. Which of these needs scaling: a decision tree or k-nearest neighbours?

**Answer:** k-nearest neighbours, because it relies on distances that a large-scale feature would dominate. A decision tree compares one feature at a time to a threshold, so scaling changes nothing.

4. You compute the median of a column from the full dataset to fill gaps, then split. What is wrong?

**Answer:** The median used information from the test rows, which is data leakage. Split first, compute the median from training rows, and reuse it for the test rows.

## Key takeaways

- Data preparation takes much of a project's effort because real data is messy and models need consistent numeric input.
- Inspect before you change anything: count rows, check gaps, distinct values and odd extremes, and read real examples.
- Clean in order: normalise formats, remove duplicates, then decide what to do with outliers based on their cause.
- Missing values can be dropped, imputed or flagged, and each choice has a cost that depends on why the data is missing.
- Use one-hot encoding for unordered categories and ordinal encoding only for truly ordered ones; scale numbers for distance-based and gradient-based models.
- Engineered features such as ratios, date parts and bins often help more than a new algorithm, and weak or redundant features can be dropped.
- Split first and fit every transformer on training data only; a pipeline makes that habit automatic.
