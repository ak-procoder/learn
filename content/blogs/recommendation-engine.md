---
title: "Build a Recommendation Engine from Scratch in 50 Lines"
summary: "Turn tags on items into a taste profile, score every unseen item, and explain each pick, all in plain Python with no libraries to install."
date: 2026-03-22
tags: [python, recommender-systems, algorithms, data-science]
---

*Tags, a taste profile, and one scoring rule are enough to build something that really recommends.*

## The short answer

When a site says "you might also like...", there is a scoring rule behind it. Production systems can be huge, but the core idea fits on one page: describe each item with features, summarize what a user liked, and rank everything else by how well it matches.

We will build that with a small hand-made catalog of books. Each book has a few tags such as `mystery` or `space`. Our engine will learn a user's taste from the books they liked, score the rest by weighted tag overlap, try cosine similarity as a variant, handle ties and brand-new users, and tell you *why* it chose each book.

## The plan

```mermaid
flowchart LR
    L["Liked books"] --> P["Taste profile: tag counts"]
    C["Catalog with tags"] --> S["Score every unseen book"]
    P --> S
    S --> R["Rank, break ties"]
    R --> E["Explain: because you liked ..."]
```

This style is called **content-based filtering** because it only looks at the *content* (the tags) of items. It needs no data about other users, which makes it a good first design.

## The code

Everything below lives in one file. You need only the Python standard library.

```python
from collections import Counter
from math import sqrt

CATALOG = {
    "Starlight Station": {"space", "adventure", "science", "mystery"},
    "The Clockwork Orchard": {"fantasy", "mystery", "magic"},
    "Deep Blue Secrets": {"ocean", "science", "adventure", "mystery"},
    "Dragon's Apprentice": {"fantasy", "magic", "adventure"},
    "Robots of Mars": {"space", "science", "robots"},
    "The Missing Map": {"mystery", "adventure", "history"},
    "Cooking with Comets": {"space", "humor", "food"},
    "Pirate Lighthouse": {"ocean", "history", "adventure"},
    "The Silent Library": {"mystery", "history"},
    "Tiny Wizards Club": {"fantasy", "magic", "humor"},
    "The Grand Almanac": {"mystery", "adventure", "space", "history", "fantasy", "magic", "humor", "food", "robots"},
}


def build_profile(liked):
    """Count how often each tag appears in the liked items."""
    profile = Counter()
    for title in liked:
        profile.update(CATALOG[title])
    return profile


def overlap_score(profile, tags):
    return sum(profile[tag] for tag in tags)


def cosine_score(profile, tags):
    dot = sum(profile[tag] for tag in tags)
    norm = sqrt(sum(v * v for v in profile.values())) * sqrt(len(tags))
    return dot / norm if norm else 0.0


def recommend(liked, k=3, score=overlap_score):
    if not liked:  # cold start: no history, so fall back to popular tags
        popularity = Counter(tag for tags in CATALOG.values() for tag in tags)
        pool = {t: score(popularity, tags) for t, tags in CATALOG.items()}
        best = sorted(pool.items(), key=lambda p: (-p[1], p[0]))[:k]
        return [(title, s, None) for title, s in best]
    profile = build_profile(liked)
    ranked = []
    for title, tags in CATALOG.items():
        if title in liked:
            continue
        # the liked item that shares the most tags explains the match
        why = max(liked, key=lambda item: (len(CATALOG[item] & tags), item))
        ranked.append((title, score(profile, tags), why))
    ranked.sort(key=lambda r: (-r[1], r[0]))  # ties broken alphabetically
    return ranked[:k]


def show(liked, **options):
    for title, s, why in recommend(liked, **options):
        reason = f"because you liked {why}" if why else "popular with everyone"
        print(f"  {title}  (score {s:.2f}, {reason})")


likes = ["Starlight Station", "Deep Blue Secrets"]
print("Likes:", ", ".join(likes))
show(likes)
print("Same likes, cosine score:")
show(likes, score=cosine_score)
print("New user:")
show([])
```

That is roughly 50 lines of real logic plus a catalog. Here is how each part works.

## Step 1: Describe items with tags

Each book is a set of tags. A set is a good fit because order does not matter and a tag is either present or absent. In a real system the tags could come from editors, from readers, or from analyzing the text, but the engine does not care where they came from.

## Step 2: Build the user profile

`build_profile` counts every tag across the books the user liked. If someone liked *Starlight Station* and *Deep Blue Secrets*, then `mystery`, `adventure` and `science` each appear twice, while `space` and `ocean` appear once. Those counts are **weights**: a tag you keep coming back to matters more than one you met once.

## Step 3: Score by weighted tag overlap

For each unseen book, `overlap_score` adds up the profile weight of every tag the book has. A book scores high when it contains tags the user has liked often. In the example, *The Missing Map* has `mystery` (weight 2), `adventure` (weight 2) and `history` (weight 0), for a total of 4. That scores 4.

You should see output very much like this, because the code is deterministic:

- *The Grand Almanac* comes first under the overlap score with 5, and *The Missing Map* is second with 4. (We will look at why the almanac is suspicious in a moment.)
- *Pirate Lighthouse* and *Robots of Mars* both score 3. Their order comes from the tie-break rule, which is why *Pirate Lighthouse* is listed.

## Step 4: Break ties on purpose

Whenever scores tie, the order of the results can become arbitrary: it may change from run to run, or depend on the order items were stored. That is confusing for users and awful for testing. Our sort key is `(-score, title)`, so higher scores win and equal scores fall back to alphabetical order. Real systems often use something more meaningful as the second key, such as popularity or recency, but the principle is the same: **always make the order fully determined.**

## Step 5: Cosine similarity as a variant

Overlap has a weakness: a book with a huge number of tags gets points for each one, so it can beat a book that fits your taste better. *The Grand Almanac* in our catalog is exactly that kind of book: nine tags, most of them unrelated to this reader. Under raw overlap it scores 5 and wins, even though it is a bit of everything.

**Cosine similarity** fixes this by comparing the *direction* of two lists of numbers rather than their size. We divide the overlap by the length of the profile and the length of the book's tag list, so a book that spreads across many unrelated tags is penalized. Compare the two lists in the output: under cosine the almanac falls out of the top three, and the focused books *The Missing Map*, *Pirate Lighthouse* and *Robots of Mars* take its place.

| Scoring rule | Rewards | Weakness |
| --- | --- | --- |
| Weighted overlap | Matching many liked tags | Favors items with lots of tags |
| Cosine similarity | Matching tags *in proportion* | Slightly harder to explain in words |

Neither is "correct". They encode different ideas of what a good match is, which is why you should look at real outputs before choosing.

## Step 6: Handle the cold start

A brand-new user has no likes, so the profile is empty and every score is zero. This is the **cold start problem**. Our engine checks for it and falls back to the tags that are most common across the whole catalog, so the first recommendations are broadly popular books. (Notice the weakness: the almanac, with its many tags, tops this list simply by having so many. Cosine, or a real popularity count, would handle that better.) Other common fixes are to ask the user to pick a few favorites at sign-up, or to start with editor-picked lists. New *items* have a cold start too, but with tags they can be recommended the moment they are added, which is a real advantage of content-based design.

## Step 7: Explain every recommendation

Trust grows when people can see the reason. For each candidate, the code finds the liked book that shares the most tags with it and reports "because you liked ...". This is deliberately simple. Because the score is a sum of tag weights, you could also list the matching tags themselves, for example "shares mystery and adventure".

Explanations are also a debugging tool. If a recommendation looks strange, the reason line often shows which tag caused it.

## Ideas to extend it

- **Dislikes.** Subtract weight for tags in books the user rated poorly.
- **Ratings.** Weight each liked book by its star rating instead of counting it once.
- **Rarity.** Down-weight very common tags so that rare tags such as `robots` count for more.
- **Variety.** After picking the top book, penalize books that are too similar to it so the list is not five copies of the same thing.
- **Evaluation.** Hide one liked book, run the engine on the rest, and check whether the hidden book appears in the top few. That gives you a number to improve.

## Takeaway

A recommender is just features, a profile and a score. Describe items with tags, count the tags a user liked, rank the unseen items, and make the tie-breaking rule explicit. Add a fallback for brand-new users and a one-line reason for every pick. You can build a version of that in an afternoon, and the same ideas, with richer features and learned weights, sit under the systems you use every day.
