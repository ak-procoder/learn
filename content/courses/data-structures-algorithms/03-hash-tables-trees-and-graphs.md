---
title: "Hash Tables, Trees, and Graphs"
summary: "Explain how hash tables, binary search trees, heaps, and graphs work, and write runnable Python for collisions, tree insertion, priority queues, and breadth-first and depth-first search."
duration: 15
order: 3
---

# Hash Tables, Trees, and Graphs

Arrays and linked lists are the raw material. The structures in this lesson are what you reach for when the question changes from "store these in order" to "find this fast", "always give me the most urgent one", or "how are these things connected?". Hash tables power Python's `dict` and `set`, trees organize data hierarchically, heaps manage priorities, and graphs model every kind of network, from maps to friendships.

## What you will learn

- Explain hashing and how chaining and open addressing handle collisions.
- Describe load factor and why hash tables resize.
- Build a binary search tree and explain why balance decides its speed.
- Use a heap as a priority queue with `heapq`.
- Represent a graph as an adjacency list or an adjacency matrix and choose between them.
- Write breadth-first search (BFS) and depth-first search (DFS) and say when each fits.

## Hashing: turning a key into a position

Suppose you want to look up a person's phone number by name in O(1). An array gives instant access, but only by integer position. A **hash function** bridges the gap: it converts any key, such as a string, into an integer, and we take that integer modulo the table size to get a slot number. The slot is called a **bucket**.

Looking up the key repeats the same calculation and jumps straight to the bucket, with no searching. A good hash function is **deterministic** (the same key always gives the same number) and **spreads** keys evenly across buckets.

```python
def simple_hash(key, size):
    return sum(ord(ch) for ch in key) % size

for word in ("cat", "act", "dog", "tac"):
    print(word, simple_hash(word, 8))
```

```text
cat 0
act 0
dog 2
tac 0
```

This toy function adds up character codes. Look at the result: "cat", "act", and "tac" all landed in bucket 0, because anagrams have the same character sum. A poor hash function clusters keys, and clustering destroys the speed that hashing promises.

## Collisions and chaining

Even a good hash function cannot avoid **collisions**, which happen when two different keys map to the same bucket. The pigeonhole principle guarantees it: with more possible keys than buckets, some must share. So every hash table needs a collision strategy.

**Chaining** is the simplest. Each bucket holds a small list of the key-value pairs that landed there. To look up a key, hash it, jump to the bucket, and scan that short list.

```mermaid
flowchart LR
    B0["bucket 0"] --> C1["cat: 1"] --> C2["act: 2"]
    B1["bucket 1"] --> E1["empty"]
    B2["bucket 2"] --> D1["dog: 3"]
    B3["bucket 3"] --> E3["empty"]
```

Read each row as one bucket and its chain. Bucket 0 has two entries chained together. A lookup for "act" lands in bucket 0 and walks past "cat" first. As long as chains stay short, lookups stay fast.

```python
class ChainedMap:
    def __init__(self, size=4):
        self.buckets = [[] for _ in range(size)]
        self.count = 0

    def _bucket(self, key):
        return self.buckets[sum(ord(c) for c in key) % len(self.buckets)]

    def put(self, key, value):
        bucket = self._bucket(key)
        for pair in bucket:
            if pair[0] == key:
                pair[1] = value
                return
        bucket.append([key, value])
        self.count += 1

    def get(self, key):
        for k, v in self._bucket(key):
            if k == key:
                return v
        raise KeyError(key)
```

## Using the chained map

Let us fill the map with three keys and inspect the buckets directly. The anagram pair shares a bucket, exactly as the diagram predicted.

```python
m = ChainedMap()
for key, value in (("cat", 1), ("act", 2), ("dog", 3)):
    m.put(key, value)
print(m.buckets)
print(m.get("act"))
print(m.count / len(m.buckets))
```

```text
[[['cat', 1], ['act', 2]], [], [['dog', 3]], []]
2
0.75
```

The lookup for "act" returns 2, the value stored for that key. The last number, 0.75, is the **load factor**: the number of stored items divided by the number of buckets. It tells you how crowded the table is.

## Open addressing and load factor

**Open addressing** takes a different approach: no lists, just one array where every slot holds at most one item. If the target slot is taken, **probe** for another. The simplest rule, **linear probing**, tries the next slot, then the next, wrapping around at the end.

```python
def probe_insert(table, key):
    size = len(table)
    i = sum(ord(c) for c in key) % size
    while table[i] is not None:
        i = (i + 1) % size
    table[i] = key
    return i

table = [None] * 8
for key in ("cat", "act", "tac", "dog"):
    print(key, probe_insert(table, key))
print(table)
```

```text
cat 0
act 1
tac 2
dog 3
['cat', 'act', 'tac', 'dog', None, None, None, None]
```

Compare the placements: "dog" wanted slot 2 but found it taken by "tac", so it moved to slot 3. Items bunch into runs, called **clustering**, which makes later probes longer. Deleting also needs care: simply emptying a slot would break the probe path for items placed after it, so implementations leave a marker.

The **load factor** matters for both strategies. As the table fills, chains grow or probe runs lengthen. When the load factor passes a threshold, the table allocates a bigger array and re-inserts every item. This **resizing** is O(n) but rare, so inserts stay amortized O(1), the same idea as dynamic arrays.

## Hash tables in Python

Python's `dict` and `set` are hash tables, and they use open addressing with automatic resizing. That is why membership tests and lookups are O(1) on average. The word "average" is honest: if many keys collide, a lookup can degrade toward O(n), but Python's hash functions are designed to make that very unlikely.

Dictionaries are the right tool for counting and grouping, because a key lookup replaces a scan.

```python
text = "the cat and the hat and the bat"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)

try:
    {[1, 2]: "x"}
except TypeError:
    print("TypeError: a list cannot be a key")
```

```text
{'the': 3, 'cat': 1, 'and': 2, 'hat': 1, 'bat': 1}
TypeError: a list cannot be a key
```

The second part shows a rule. A key must be **hashable**: its hash must never change while it is in the table. Lists are mutable, so they cannot be keys, but tuples of immutable values can. If a key could change after insertion, its bucket would no longer match its hash, and the table could never find it again.

## Trees and binary search trees

A **tree** is a structure of nodes where each node has zero or more children and there is exactly one path from the top node, the **root**, to any other node. Nodes with no children are **leaves**. Trees model anything hierarchical: folders on a disk, the structure of a web page, or the decisions in a game.

A **binary search tree** (BST) has at most two children per node, left and right, and one rule: every key in a node's left subtree is smaller than the node, and every key in its right subtree is larger.

```mermaid
flowchart TD
    R["50"] --> L["30"]
    R --> Q["70"]
    L --> L1["20"]
    L --> L2["40"]
    Q --> Q1["60"]
    Q --> Q2["80"]
```

To search for 60, compare with the root 50: larger, go right. Compare with 70: smaller, go left. Found. Each comparison discards an entire subtree, the same halving idea as binary search. An in-order walk (left subtree, node, right subtree) visits keys in sorted order, which is a handy bonus.

## Building a BST

Insertion follows the same path as searching and attaches the key where the path runs out. The code uses recursion for insertion and a loop for lookup.

```python
class BSTNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(node, key):
    if node is None:
        return BSTNode(key)
    if key < node.key:
        node.left = insert(node.left, key)
    elif key > node.key:
        node.right = insert(node.right, key)
    return node

def contains(node, key):
    while node:
        if key == node.key:
            return True
        node = node.left if key < node.key else node.right
    return False

def in_order(node):
    if node:
        yield from in_order(node.left)
        yield node.key
        yield from in_order(node.right)
```

Each function returns the (possibly new) root of the subtree it was given, which is a tidy way to avoid special cases for attaching nodes. Duplicate keys are ignored here.

```python
def build(keys):
    root = None
    for key in keys:
        root = insert(root, key)
    return root

root = build([50, 30, 70, 20, 40, 60, 80])
print(list(in_order(root)))
print(contains(root, 60), contains(root, 65))
```

```text
[20, 30, 40, 50, 60, 70, 80]
True False
```

## Why balance matters

Search, insert, and delete in a BST all follow one root-to-leaf path, so their cost is proportional to the tree's **height**, the number of nodes on its longest path. If the tree is bushy, the height is about log n. But the shape depends on insertion order, and a bad order wrecks it.

Insert already-sorted keys, and each new key is larger than everything before it, so it always goes right. The tree becomes a chain, which is really a linked list, and every operation becomes O(n).

```mermaid
flowchart TD
    A["10"] --> B["20"]
    B --> C["30"]
    C --> D["40"]
```

This chain has four nodes and height 4, where a balanced tree of four nodes would have height 3. At scale the gap is enormous.

```python
def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

def balanced_order(keys):
    if not keys:
        return []
    mid = len(keys) // 2
    return [keys[mid]] + balanced_order(keys[:mid]) + balanced_order(keys[mid + 1:])

keys = list(range(1, 128))
print(height(build(keys)), height(build(balanced_order(keys))))
```

```text
127 7
```

The same 127 keys give height 127 or height 7, depending only on order. **Self-balancing trees**, such as AVL trees and red-black trees, repair the shape automatically with rotations after inserts and deletes, guaranteeing O(log n) height. You will rarely write one yourself, but databases and language libraries rely on them.

## Heaps and priority queues

Sometimes you do not need everything sorted; you only need the most urgent item, repeatedly. A **priority queue** supports adding items and removing the one with the highest priority. A **heap** is the standard way to build it.

A **min-heap** is a complete binary tree (every level full except possibly the last, filled left to right) where each parent is smaller than or equal to its children. So the smallest item is always at the root.

```mermaid
flowchart TD
    A["1"] --> B["3"]
    A --> C["2"]
    B --> D["5"]
    B --> E["9"]
    C --> F["8"]
```

Because the tree is complete, it fits in a plain array with no pointers: the children of index i are at 2i + 1 and 2i + 2, and the parent is at (i - 1) // 2. Pushing places the item at the end and swaps it upward while it is smaller than its parent. Popping removes the root, moves the last item to the root, and swaps it downward. Both walk one path of height log n, so each costs O(log n), while peeking at the minimum is O(1).

```python
import heapq

tasks = []
heapq.heappush(tasks, (2, "write report"))
heapq.heappush(tasks, (1, "fix outage"))
heapq.heappush(tasks, (3, "lunch"))
heapq.heappush(tasks, (2, "reply to email"))
while tasks:
    print(heapq.heappop(tasks))
```

```text
(1, 'fix outage')
(2, 'reply to email')
(2, 'write report')
(3, 'lunch')
```

Python's `heapq` is a min-heap over a plain list. Tuples compare element by element, so ties on priority fall back to the text. Priority queues drive schedulers, event simulations, and shortest-path algorithms.

## Graphs and how to store them

A **graph** is a set of **vertices** (also called nodes) connected by **edges**. Edges may be undirected, like a friendship, or directed, like a one-way street. Graphs are the most general structure here: a linked list and a tree are special graphs.

```mermaid
flowchart LR
    A["A"] --- B["B"]
    A --- C["C"]
    B --- D["D"]
    C --- D
    D --- E["E"]
```

Two representations are common. An **adjacency list** stores, for each vertex, the list of its neighbors. An **adjacency matrix** is a grid where the cell at row u and column v is 1 if an edge joins them.

```python
edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")]
adj_list = {name: [] for name in "ABCDE"}
for u, v in edges:
    adj_list[u].append(v)
    adj_list[v].append(u)
print(adj_list)

index = {name: i for i, name in enumerate("ABCDE")}
matrix = [[0] * 5 for _ in range(5)]
for u, v in edges:
    matrix[index[u]][index[v]] = matrix[index[v]][index[u]] = 1
for row in matrix:
    print(row)
```

```text
{'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C', 'E'], 'E': ['D']}
[0, 1, 1, 0, 0]
[1, 0, 0, 1, 0]
[1, 0, 0, 1, 0]
[0, 1, 1, 0, 1]
[0, 0, 0, 1, 0]
```

## Adjacency list or matrix?

With V vertices and E edges, the matrix always uses O(V^2) memory, even when few edges exist. The list uses O(V + E). Most real graphs are **sparse**: each vertex touches only a few others, so the list is the default.

| Question | Adjacency list | Adjacency matrix |
|---|---|---|
| Memory | O(V + E) | O(V^2) |
| Is there an edge from u to v? | O(degree of u) | O(1) |
| List all neighbors of u | O(degree of u) | O(V) |
| Best for | Sparse graphs, traversals | Dense graphs, frequent edge checks |

The **degree** of a vertex is its number of neighbors. Use a matrix when the graph is small or nearly complete and you ask "is there an edge?" constantly. Otherwise use a list, and in Python that is just a dict of lists.

## Breadth-first search

**Breadth-first search** explores a graph in rings: first the start vertex, then everything one edge away, then two edges away, and so on. It uses a queue so earlier discoveries are processed first, and a `seen` collection so no vertex is queued twice. That second part is essential in graphs with cycles.

```mermaid
flowchart TD
    A["A: distance 0"] --> B["B: distance 1"]
    A --> C["C: distance 1"]
    B --> D["D: distance 2"]
    C --> D
    D --> E["E: distance 3"]
```

Each level of the diagram is one ring. The distance counts edges from A. BFS finds the fewest-edges path in an unweighted graph, which is why it powers "degrees of separation" and shortest routes through mazes.

```python
from collections import deque

def bfs_distances(graph, start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for neighbor in graph[node]:
            if neighbor not in dist:
                dist[neighbor] = dist[node] + 1
                queue.append(neighbor)
    return dist

print(bfs_distances(adj_list, "A"))
```

```text
{'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 3}
```

Each vertex enters the queue once and each edge is examined a constant number of times, so BFS is O(V + E) with an adjacency list.

## Depth-first search

**Depth-first search** takes the opposite strategy: go as deep as possible along one path, then back up and try the next. Recursion gives this naturally, since the call stack remembers where to back up to. Swap the queue in BFS for a stack and you get an iterative version.

```python
def dfs(graph, node, visited=None, order=None):
    if visited is None:
        visited, order = set(), []
    visited.add(node)
    order.append(node)
    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited, order)
    return order

print(dfs(adj_list, "A"))
```

```text
['A', 'B', 'D', 'C', 'E']
```

Trace it: from A, go to B, then from B to D (A is already visited), then from D to C, and finally E. DFS is also O(V + E). Choose BFS when you want shortest paths by edge count. Choose DFS for exploring all possibilities, detecting cycles, ordering tasks by dependency, or solving puzzles by backtracking. Very deep graphs can overflow Python's recursion limit, so an explicit stack is safer there.

## Common mistakes

- **Using a mutable key.** Lists and dicts cannot be dictionary keys. Convert to a tuple, or use an immutable identifier.
- **Assuming hash tables keep sorted order.** They are organized by hash, not by size. Python dicts remember insertion order, but not sorted order.
- **Forgetting the `seen` set in graph traversal.** Without it, a cycle makes BFS or DFS loop forever.
- **Trusting a BST without considering balance.** Sorted input degenerates it into a linked list. Use a library structure or shuffle or balance your inputs.
- **Using a sorted list as a priority queue.** Re-sorting after every insert is wasteful. A heap does it in O(log n) per operation.

## Quick check

1. What is a collision, and how do chaining and open addressing each resolve one?

**Answer:** Two keys hash to the same bucket. Chaining keeps a list of entries per bucket. Open addressing probes other slots in the same array until it finds a free one.

2. What is the load factor, and why does a hash table resize?

**Answer:** It is items divided by buckets. As it grows, collisions increase, so the table moves to a larger array to keep operations fast.

3. Why does inserting 1, 2, 3, ... 127 in order produce a slow BST?

**Answer:** Every key goes to the right, so the tree becomes a chain of height 127 and operations become O(n) instead of O(log n).

4. Which operation is fast in a min-heap, and which is not?

**Answer:** Reading the minimum is O(1) and push or pop is O(log n). Searching for an arbitrary value is O(n).

5. Which traversal uses a queue, which uses a stack, and which finds shortest paths in an unweighted graph?

**Answer:** BFS uses a queue and DFS uses a stack (or recursion). BFS finds the fewest-edges path.

## Key takeaways

- A hash table converts keys to bucket positions for O(1) average lookup; collisions are inevitable and handled by chaining or open addressing.
- Keep the load factor in check; resizing is occasional and amortized.
- A BST gives O(height) operations, so keeping it balanced is what makes it O(log n).
- A heap gives the smallest item in O(1) and push or pop in O(log n); it is the engine of priority queues.
- Graphs are usually stored as adjacency lists, which use O(V + E) memory; matrices suit small or dense graphs.
- BFS (queue) explores in rings and finds shortest paths by edge count; DFS (stack or recursion) dives deep and backtracks.
- Always track visited vertices when traversing graphs that may contain cycles.
