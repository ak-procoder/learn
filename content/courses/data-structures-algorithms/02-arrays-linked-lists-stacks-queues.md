---
title: "Arrays, Linked Lists, Stacks, and Queues"
summary: "Explain how arrays and linked lists sit in memory, build a singly linked list, and use stacks and queues for real problems like undo, bracket checking, and breadth-first search."
duration: 15
order: 2
---

# Arrays, Linked Lists, Stacks, and Queues

Almost every program stores a collection of items and then adds, removes, or looks things up. How those items are arranged in memory decides which of those jobs are cheap and which are painfully slow. In this lesson you will meet the two basic ways to lay out a sequence, then two disciplines for using one: the stack and the queue. They sit underneath undo buttons, function calls, print jobs, and search algorithms.

## What you will learn

- Describe how an array is laid out in memory and why indexing it is fast.
- Build a singly linked list and explain what each pointer update does.
- Compare arrays and linked lists by the cost of common operations.
- Use a stack (last in, first out) for undo, bracket matching, and understanding the call stack.
- Use a queue (first in, first out), and explain why `collections.deque` beats a plain list for it.
- Avoid the most common mistakes with these structures.

## Why memory layout matters

A computer's memory is a long row of numbered slots called addresses. Every value you store lives at some address, and the processor can jump to any address directly. A **data structure** is a plan for where to put a group of values and how to find them again.

Two plans dominate. In the first, values sit side by side in one unbroken block, so the position of any item can be calculated by arithmetic. In the second, values are scattered anywhere in memory and each one carries a note saying where the next one lives. The first plan gives you instant jumps but makes inserting in the middle awkward. The second makes inserting easy but forces you to follow the notes one by one.

Neither plan is better in general. The right choice depends on what your program does most often. That is why the previous lesson's habit of asking "what does this operation cost?" is so important here.

## Arrays: items side by side

An **array** stores items in consecutive memory slots. If the first slot is at address 1000 and each slot is 8 bytes wide, then item number 3 is at address 1000 + 3 * 8 = 1024. One multiplication and one addition find any item, no matter how long the array is. That is **O(1) random access**.

```mermaid
flowchart LR
    A["index 0<br/>10"] --- B["index 1<br/>20"] --- C["index 2<br/>30"] --- D["index 3<br/>40"] --- E["index 4<br/>free"]
```

The boxes touch because the items are contiguous. The last box is spare capacity, which is how a dynamic array makes appends cheap.

A Python `list` is a dynamic array. Strictly, it stores a contiguous block of *references* to objects rather than the objects themselves, but the indexing arithmetic works the same way. Contiguity also helps real hardware: nearby items are often loaded into the processor's cache together, so walking an array tends to be quick in practice.

```python
items = [10, 20, 30, 40]
print(items[2])
items.append(50)
items.insert(0, 5)
items.pop()
print(items)
```

```text
30
[5, 10, 20, 30, 40]
```

## What array operations cost

Because the items are packed together, changes in the middle are expensive. To insert at index 0, every existing item must slide one slot to the right to open a gap. Removing from the front slides everything left to close it. Both move up to n items, so they are O(n).

Operations at the end are cheap. Appending needs no shifting (the amortized idea from the last lesson), and removing the last item just shrinks the length.

| Operation on an array | Cost | Why |
|---|---|---|
| Read or write `items[i]` | O(1) | Address arithmetic |
| Append at the end | O(1) amortized | Spare capacity, occasional resize |
| Remove the last item | O(1) | Nothing to shift |
| Insert or delete at the front or middle | O(n) | Items must be shifted |
| Search for a value | O(n) | Must check items one by one |

Notice that searching is linear for a plain array even though indexing is constant. Indexing needs a *position*; searching for a *value* does not know where to look. Later lessons show how sorting and hashing fix that.

## Linked lists: items chained by references

A **linked list** drops the "side by side" rule. Each item lives in its own small object called a **node**, which holds a value and a reference to the next node. The list itself only remembers the first node, called the **head**. The last node's next reference is `None`, marking the end.

```mermaid
flowchart LR
    H["head"] --> N1["value: 10<br/>next"]
    N1 --> N2["value: 20<br/>next"]
    N2 --> N3["value: 30<br/>next"]
    N3 --> E["None"]
```

Follow the arrows to see how to read the list. You cannot jump to the third node. You must start at the head and hop twice. So reading by position is **O(n)**.

The reward is flexibility. Nodes can be anywhere in memory, so adding one never requires shifting others. To add a node at the front, create it, point its next reference at the old head, and move the head to it. That is a fixed handful of steps, so it is **O(1)**, regardless of the list's length.

This is a **singly linked list**: each node points only forward. A doubly linked list adds a back reference too, at the price of extra memory and more pointers to keep correct.

## Building a singly linked list

Let us build one. A `Node` holds a value and a link. The `LinkedList` holds the head, supports pushing to the front, and can be looped over with a generator so we can print it.

```python
class Node:
    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node

class LinkedList:
    def __init__(self):
        self.head = None

    def push_front(self, value):
        self.head = Node(value, self.head)

    def __iter__(self):
        current = self.head
        while current:
            yield current.value
            current = current.next

numbers = LinkedList()
for value in (3, 2, 1):
    numbers.push_front(value)
print(list(numbers))
```

```text
[1, 2, 3]
```

In `push_front`, the new node is created with `self.head` as its next link, and only then is `self.head` reassigned. The order matters: if you moved the head first, you would lose the rest of the list. The loop in `__iter__` is the standard traversal pattern: start at the head, process, step to `next`, stop at `None`.

## Appending, removing, and reversing

Appending to the end requires walking to the last node, so it costs O(n) unless the list also keeps a tail reference. Removing a value requires remembering the node *before* it, because that node's link must be redirected. To keep each listing short, these operations are written as functions that take the list.

```python
def append(lst, value):
    node = Node(value)
    if lst.head is None:
        lst.head = node
        return
    current = lst.head
    while current.next:
        current = current.next
    current.next = node

def remove_first(lst, value):
    previous, current = None, lst.head
    while current:
        if current.value == value:
            if previous is None:
                lst.head = current.next
            else:
                previous.next = current.next
            return True
        previous, current = current, current.next
    return False
```

Removal handles two cases: deleting the head (move the head forward) and deleting anywhere else (make the previous node skip over it). Reversal is the classic exercise. We walk once, flipping each link to point backward.

```python
def reverse(lst):
    previous, current = None, lst.head
    while current:
        following = current.next
        current.next = previous
        previous, current = current, following
    lst.head = previous

append(numbers, 4)
append(numbers, 5)
remove_first(numbers, 3)
print(list(numbers))
reverse(numbers)
print(list(numbers))
```

```text
[1, 2, 4, 5]
[5, 4, 2, 1]
```

Saving `following` before overwriting `current.next` is the key: otherwise you would cut yourself off from the rest of the list.

## Array or linked list?

Neither structure wins everywhere. The table compares them on what you actually do with a sequence.

| Question | Array (Python list) | Singly linked list |
|---|---|---|
| Read item at position i | O(1) | O(n) |
| Insert or remove at the front | O(n) | O(1) |
| Append at the end | O(1) amortized | O(n), or O(1) with a tail reference |
| Insert after a node you already hold | O(n) | O(1) |
| Memory per item | Compact | Extra link per node, plus object overhead |
| Cache friendliness | Good | Poor, nodes are scattered |

Linked lists look attractive for insertion, but the O(1) claim assumes you are already holding the right node. Finding that node costs O(n). In everyday Python, a list or a `deque` is almost always the better choice, and the main reason to learn linked lists is that their idea of nodes and references reappears in trees, graphs, hash table chains, and many other structures.

## Stacks: last in, first out

A **stack** is a collection with a strict rule: you may only add to the top and remove from the top. The item added last is the first to leave, which is **LIFO** (last in, first out). Think of a pile of plates.

```mermaid
flowchart TD
    A["push 'bold'"] --> B["top: bold"]
    B --> C["below: type hello"]
    D["pop returns 'bold'"] -.-> B
```

The two operations are **push** (add to top) and **pop** (remove from top), and both are O(1) with a Python list used from its end. A **peek** looks at the top without removing it.

The undo button in an editor is a stack. Each action is pushed, and undo pops the most recent one, which is the one you want to reverse first.

```python
history = []

def do(action):
    history.append(action)
    print("did", action)

def undo():
    if history:
        print("undid", history.pop())
    else:
        print("nothing to undo")

do("type hello")
do("bold")
do("delete line")
undo()
undo()
```

```text
did type hello
did bold
did delete line
undid delete line
undid bold
```

## Stacks in the wild: the call stack and brackets

Your own programs use a stack all the time. When a function calls another, the runtime pushes a record of where to return. When the function finishes, that record is popped. This is the **call stack**. Each call waits on the stack until everything it called has finished, which is why very deep recursion can run out of stack space.

```python
def countdown(n):
    if n == 0:
        print("liftoff")
        return
    print("enter", n)
    countdown(n - 1)
    print("leave", n)

countdown(3)
```

```text
enter 3
enter 2
enter 1
liftoff
leave 1
leave 2
leave 3
```

The "leave" lines appear in the reverse of the "enter" lines. That is LIFO in action.

Stacks also solve bracket matching: push every opening bracket; on each closing bracket, the most recent opener must match, so pop and compare.

```python
def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

for s in ("(a[b]{c})", "(]", "(("):
    print(repr(s), is_balanced(s))
```

```text
'(a[b]{c})' True
'(]' False
'((' False
```

## Queues: first in, first out

A **queue** is the opposite discipline: items are added at the back and removed from the front, so the item that waited longest leaves first. This is **FIFO** (first in, first out), just like a line at a shop. The operations are **enqueue** (add at the back) and **dequeue** (remove from the front).

```mermaid
flowchart LR
    I["enqueue"] --> C["back: Cy"]
    C --> B["Bo"]
    B --> A["front: Ann"]
    A --> O["dequeue"]
```

Read it as a pipe: new arrivals join at the back, and service happens at the front. Queues model fairness and ordering: print jobs waiting for a printer, requests waiting for a server, and tasks waiting for a worker.

You might try a plain Python list: `append` to enqueue and `pop(0)` to dequeue. That works, but `pop(0)` removes from the front of an array, which shifts every remaining item and costs O(n). For a long queue, the dequeue becomes the bottleneck.

## The right tool: collections.deque

Python's `collections.deque` (pronounced "deck", short for double-ended queue) is built for adding and removing at both ends in O(1). Internally it is a chain of small blocks rather than one big array, so removing from the front never shifts everything.

```python
from collections import deque

line = deque()
line.append("Ann")
line.append("Bo")
line.append("Cy")
print(line.popleft())
print(line)
line.appendleft("VIP")
print(line)
```

```text
Ann
deque(['Bo', 'Cy'])
deque(['VIP', 'Bo', 'Cy'])
```

The trade-off is that indexing into the middle of a deque is O(n), unlike a list. Use a deque when you work at the ends and a list when you need random access. We can confirm the difference with `timeit`:

```python
import timeit

n = 100_000
t_list = timeit.timeit("q.pop(0); q.append(0)",
                       setup=f"q = list(range({n}))", number=2000)
t_deque = timeit.timeit("q.popleft(); q.append(0)",
                        setup=f"from collections import deque; q = deque(range({n}))",
                        number=2000)
print("list pop(0) slower than deque popleft:", t_list > t_deque)
```

```text
list pop(0) slower than deque popleft: True
```

## Queues in the wild: breadth-first search

A classic use of a queue is **breadth-first search** (BFS), which explores a network level by level: first everything one step away, then two steps away, and so on. A queue gives exactly that order because nodes discovered earlier are processed earlier. The next lesson develops graphs fully; here is a small preview.

```python
from collections import deque

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"],
         "D": ["F"], "E": ["F"], "F": []}

def bfs_order(start):
    seen = {start}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append(neighbor)
    return order

print(bfs_order("A"))
```

```text
['A', 'B', 'C', 'D', 'E', 'F']
```

The visit order is A, then its neighbors B and C, then theirs. If you swapped the queue for a stack, you would get depth-first search instead, which dives down one path before backing up. The same graph, a different waiting-line rule, a different exploration order.

## Common mistakes

- **Using `list.pop(0)` or `insert(0, x)` in a loop.** Each call shifts the whole list, so the loop becomes O(n^2). Use `collections.deque` when you work at the front.
- **Losing the rest of a linked list.** If you overwrite a node's `next` before saving it, the remainder is unreachable. Save the next reference in a variable first, as `reverse` does.
- **Forgetting the empty and one-item cases.** Many linked list bugs happen when `head` is `None` or when you delete the head. Test those cases first.
- **Popping from an empty stack or queue.** `[].pop()` raises `IndexError`, and `deque().popleft()` does too. Check for emptiness or handle the error.
- **Assuming "O(1) insertion" for linked lists is free.** It only holds once you hold the node. Finding the node is a linear walk, so total cost is often still O(n).

## Quick check

1. Why is reading `items[500]` in an array O(1) but reading the 500th node of a linked list O(n)?

**Answer:** An array's items are contiguous, so the address is computed directly. A linked list must follow the next references from the head, one node at a time.

2. What happens if, while pushing to the front of a linked list, you set `self.head` to the new node before linking the new node to the old head?

**Answer:** The reference to the old list is lost, so the original nodes become unreachable. Link the new node to the old head first, then move the head.

3. Which structure would you use to implement undo, and which to process tasks in arrival order?

**Answer:** A stack for undo (most recent action first), and a queue for arrival order (oldest task first).

4. Why is `collections.deque` better than a list for a queue?

**Answer:** Removing from the front of a list shifts every item, costing O(n). A deque removes from the front in O(1).

5. What is the output order when a stack versus a queue holds items pushed as 1, 2, 3 and then emptied?

**Answer:** The stack gives 3, 2, 1. The queue gives 1, 2, 3.

## Key takeaways

- Arrays store items contiguously, giving O(1) indexing but O(n) insertion or deletion at the front or middle.
- A linked list stores nodes with references, giving O(1) insertion at the head but O(n) access by position.
- Linked list code is mostly careful pointer updates; save references before you overwrite them.
- A stack is LIFO and powers undo, the call stack, and bracket matching.
- A queue is FIFO and powers scheduling and breadth-first search.
- Use `collections.deque` for queues; avoid `list.pop(0)` on large lists.
- Choose by the operations you perform most often, not by habit.
