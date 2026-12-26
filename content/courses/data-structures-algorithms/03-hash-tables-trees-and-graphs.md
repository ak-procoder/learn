---
title: Hash Tables, Trees, and Graphs
summary: Explain how hash tables, binary search trees, and graphs store data, and traverse them with BFS and DFS in Python.
duration: 18
order: 3
---

# Hash Tables, Trees, and Graphs

Lists are not always the right fit. When you need fast lookup by key, ordered data, or relationships between things, hash tables, trees, and graphs step in.

## Hash tables

A **hash table** stores key-value pairs and finds a value by key in O(1) time on average. Python's `dict` and `set` are hash tables.

```python
ages = {"Ana": 31, "Ben": 27}
ages["Cy"] = 45
print(ages["Ben"])   # 27
print("Ana" in ages) # True
```

Instead of scanning every entry, the table computes where a key belongs and goes straight there.

## How hashing works

A **hash function** turns a key into an integer. The table uses that number to pick a **bucket**, usually with a remainder operation.

```python
def bucket_for(key, size):
    return hash(key) % size

print(bucket_for("Ana", 8))  # a number from 0 to 7
```

A good hash function spreads keys evenly. Python's string hashes change between program runs for security, so the exact bucket number will vary. Keys must be **hashable**, which is why lists cannot be dictionary keys but tuples of simple values can.

## Collisions

Sometimes two different keys land in the same bucket. This is a **collision**. Tables handle it in two common ways.

| Strategy | Idea |
| --- | --- |
| Chaining | Each bucket holds a small list of entries |
| Open addressing | Probe other buckets until a free one is found |

If many keys collide, lookups degrade toward O(n). Tables avoid this by resizing when they fill up, which keeps average operations at O(1).

## Trees and binary search trees

A **tree** is a set of nodes connected in a hierarchy, with one root and no cycles. In a **binary search tree** (BST), each node has up to two children. Everything in the left subtree is smaller than the node, and everything in the right is larger.

```mermaid
flowchart TD
    A[8] --> B[3]
    A --> C[10]
    B --> D[1]
    B --> E[6]
```

This ordering lets a search discard half the tree at each step.

## Inserting and searching a BST

```python {10-13}
class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

def insert(node, key):
    if node is None:
        return TreeNode(key)
    if key < node.key:
        node.left = insert(node.left, key)
    elif key > node.key:
        node.right = insert(node.right, key)
    return node
```

Each comparison moves down one level. In a balanced tree of n nodes, height is about log n, so search and insert are O(log n). If keys arrive already sorted, the tree becomes a chain and drops to O(n).

## Graphs

A **graph** models relationships. It has **vertices** (the things) and **edges** (the connections). Examples include road maps, social networks, and web links.

We often store a graph as an **adjacency list**, which maps each vertex to its neighbors.

```python
graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D"],
    "D": [],
}
```

## Breadth-first search

**Breadth-first search (BFS)** visits vertices level by level, nearest first. It uses a queue.

```python {5-11}
from collections import deque

def bfs(graph, start):
    seen, queue, order = {start}, deque([start]), []
    while queue:
        vertex = queue.popleft()
        order.append(vertex)
        for neighbor in graph[vertex]:
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append(neighbor)
    return order

print(bfs(graph, "A"))  # ['A', 'B', 'C', 'D']
```

BFS finds the shortest path in an unweighted graph. The `seen` set stops it from revisiting vertices.

## Depth-first search

**Depth-first search (DFS)** follows one path as far as it can before backing up. A recursive version is short, because the call stack acts as the stack.

```python
def dfs(graph, vertex, seen=None):
    if seen is None:
        seen = set()
    seen.add(vertex)
    for neighbor in graph[vertex]:
        if neighbor not in seen:
            dfs(graph, neighbor, seen)
    return seen
```

Both BFS and DFS run in O(V + E), where V is the number of vertices and E the number of edges. Use BFS for fewest steps, and DFS for exploring, detecting cycles, or backtracking.

## Quick check

A hash table lookup is O(1) on average. What can cause it to slow down toward O(n)?

1. Having too many keys with the same bucket (collisions)
2. Using string keys instead of numbers
3. Searching a key that exists

**Answer:** Option 1, because when many keys collide in a few buckets, lookups must scan long chains or probe sequences.
