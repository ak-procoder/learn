---
title: Arrays, Linked Lists, Stacks, and Queues
summary: Implement and compare arrays, singly linked lists, stacks, and queues in Python, and explain the cost of each operation.
duration: 17
order: 2
---

# Arrays, Linked Lists, Stacks, and Queues

These four structures are the building blocks for many larger programs. Each organizes data differently, so each makes some operations cheap and others expensive.

## Arrays and Python lists

An **array** stores items in a contiguous block of memory, so the computer can jump straight to any position by calculating its address. Python's built-in `list` behaves like a dynamic array that grows as needed.

```python
scores = [90, 72, 85]
print(scores[1])    # 72, direct access
scores.append(60)   # add to the end
scores.insert(0, 100)  # add to the front
```

Reading by index is fast. Inserting at the front is slow, because every existing item must shift one place to the right.

## Array operation costs

| Operation | Cost | Why |
| --- | --- | --- |
| Read by index | O(1) | Direct address calculation |
| Append at the end | O(1) amortized | Occasional resize, usually cheap |
| Insert or delete in the middle | O(n) | Items must shift |
| Search for a value | O(n) | May check every item |

**Amortized** means the average cost over many operations. A resize is expensive, but it happens rarely enough that appends are cheap on average.

## Singly linked lists

A **linked list** stores items in separate **nodes**. Each node holds a value and a reference to the next node. The list remembers only the first node, called the head.

```mermaid
flowchart LR
    H[Head] --> A[10]
    A --> B[20]
    B --> C[30]
    C --> D[None]
```

Nodes can live anywhere in memory, because each one points to the next. There is no direct jump to the fifth item. You must walk from the head.

## Building a linked list

```python {1-4,10-13}
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def push_front(self, value):
        node = Node(value)
        node.next = self.head
        self.head = node
```

Adding to the front takes three steps regardless of list size, so `push_front` is O(1). Searching still requires following `next` references one by one, which is O(n).

## Arrays versus linked lists

| Feature | Array / list | Linked list |
| --- | --- | --- |
| Access by index | O(1) | O(n) |
| Insert at front | O(n) | O(1) |
| Insert at end | O(1) amortized | O(n) without a tail pointer |
| Memory | Compact | Extra reference per node |

Arrays are usually the better default because they are compact and fast to read. Linked lists shine when you frequently add or remove near a known position.

## Stacks: last in, first out

A **stack** is a **LIFO** (last in, first out) structure, like a pile of plates. You add and remove only at the top. Stacks power undo features and the call stack that tracks function calls.

```python
stack = []
stack.append("a")   # push
stack.append("b")
print(stack.pop())  # b, the last item added
print(stack.pop())  # a
```

Both `append` and `pop` at the end of a Python list are O(1), so a list works well as a stack.

## Queues: first in, first out

A **queue** is a **FIFO** (first in, first out) structure, like a line at a shop. Items join at the back and leave from the front. Print jobs and task schedulers use queues.

```python
from collections import deque

queue = deque()
queue.append("job1")   # enqueue
queue.append("job2")
print(queue.popleft()) # job1, the first item added
```

Avoid `list.pop(0)` for queues, since it shifts every item and costs O(n). A `deque` supports O(1) operations at both ends.

## Choosing a structure

| Need | Good choice |
| --- | --- |
| Fast lookup by position | List |
| Undo history or backtracking | Stack |
| Processing items in arrival order | Queue (`deque`) |
| Frequent insertion near the front | Linked list or `deque` |

Start by asking which operations your program performs most often, then pick the structure that makes those cheap.

## Quick check

Which Python structure should you use to process tasks in the order they arrived, without O(n) removals from the front?

1. A list with `pop(0)`
2. A `deque` with `popleft()`
3. A list used as a stack

**Answer:** Option 2, because a `deque` removes from the front in O(1) and preserves first-in, first-out order.
