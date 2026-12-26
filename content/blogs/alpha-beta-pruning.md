---
title: "Why Alpha-Beta Pruning Works"
summary: "Minimax finds the best move by checking everything. Alpha-beta finds the same move while skipping most of the work. See why it is safe, with a worked example and node counts you can reproduce."
date: 2026-06-28
tags: [algorithms, game-ai, search, python]
---

*Alpha-beta pruning gives exactly the same answer as full minimax while looking at far fewer positions.*

## The short answer

To choose a move in a two-player game, a program imagines moves and replies and scores the resulting positions. **Minimax** does this exhaustively. **Alpha-beta pruning** adds one idea: stop exploring a branch as soon as you can prove it cannot change your decision. The result is identical, but the search can be many times faster.

We will use a tiny hand-made tree to see the idea, then a real game, tic-tac-toe, to measure it. Along the way we will check two things in code: the pruned and unpruned searches always agree, and pruning visits fewer nodes.

## Minimax in one minute

Two players alternate. **MAX** wants the score high and **MIN** wants it low. Leaves (finished games or the depth limit) have scores. Each MAX node takes the highest value among its children, and each MIN node takes the lowest. Work up from the leaves, and the value at the root is the best result MAX can force against a perfect opponent.

## Alpha and beta, intuitively

During the search we carry two numbers:

- **alpha**: the best score MAX is already guaranteed somewhere else in the tree.
- **beta**: the best score MIN is already guaranteed somewhere else in the tree.

If at any point alpha is greater than or equal to beta, the branch under examination is irrelevant. One of the players would never allow the game to reach it, because they already have something at least as good elsewhere. We can stop and skip the remaining siblings.

## A worked example

Our tree has a MAX root with three MIN children, and three leaves under each:

```mermaid
flowchart TD
    R["MAX root: 4"] --> L["MIN: 4"]
    R --> M["MIN: at most 3"]
    R --> N["MIN: at most 2"]
    L --> L1["4"]
    L --> L2["9"]
    L --> L3["6"]
    M --> M1["3"]
    M -.-> M2["8 skipped"]
    M -.-> M3["10 skipped"]
    N --> N1["2"]
    N -.-> N2["11 skipped"]
    N -.-> N3["9 skipped"]
```

Follow the search from left to right:

1. **Left MIN node.** It looks at 4, 9 and 6, and picks the smallest, 4. The root now knows it can get at least 4, so alpha = 4.
2. **Middle MIN node.** Its first leaf is 3. MIN can therefore hold this branch to 3 or less. But MAX already has 4 from the left branch, so MAX will never choose this one. The leaves 8 and 10 cannot matter, whatever they are. **Prune.**
3. **Right MIN node.** Its first leaf is 2, which is below 4 again, so 11 and 9 are skipped.

The root value is 4, and we looked at 9 nodes (the root, three MIN nodes and five leaves) instead of 13.

The skipped leaves could hold any numbers. A 100 under the middle node would not change anything, because MIN would simply not pick it. That is why pruning is *safe*, not a guess.

## The code: both searches on the hand-made tree

A node is either a number (a leaf) or a list of children. Each function counts every node it visits.

```python
import math

# A node is either a number (a leaf score for MAX) or a list of child nodes.
TREE = [[4, 9, 6], [3, 8, 10], [2, 11, 9]]


def minimax(node, maximizing, stats):
    stats["nodes"] += 1
    if not isinstance(node, list):
        return node
    values = [minimax(child, not maximizing, stats) for child in node]
    return max(values) if maximizing else min(values)


def alphabeta(node, maximizing, stats, alpha=-math.inf, beta=math.inf):
    stats["nodes"] += 1
    if not isinstance(node, list):
        return node
    if maximizing:
        best = -math.inf
        for child in node:
            best = max(best, alphabeta(child, False, stats, alpha, beta))
            alpha = max(alpha, best)
            if alpha >= beta:  # MIN above already has a better option: stop
                break
        return best
    best = math.inf
    for child in node:
        best = min(best, alphabeta(child, True, stats, alpha, beta))
        beta = min(beta, best)
        if alpha >= beta:  # MAX above already has a better option: stop
            break
    return best


plain, pruned = {"nodes": 0}, {"nodes": 0}
print("minimax value:   ", minimax(TREE, True, plain), "nodes:", plain["nodes"])
print("alpha-beta value:", alphabeta(TREE, True, pruned), "nodes:", pruned["nodes"])
```

Run it: both report a value of 4, with 13 nodes for minimax and 9 for alpha-beta. The only difference between the two functions is the `break`.

## A real game: tic-tac-toe

A nine-square board is small enough to search completely, so we can compare the real numbers. The scores are +1 if X wins, -1 if O wins and 0 for a draw. One function handles both modes through a `prune` flag, and takes the order in which squares are tried.

```python
LINES = [(0, 1, 2), (3, 4, 5), (6, 7, 8), (0, 3, 6), (1, 4, 7), (2, 5, 8), (0, 4, 8), (2, 4, 6)]


def winner(board):
    for a, b, c in LINES:
        if board[a] != " " and board[a] == board[b] == board[c]:
            return board[a]
    return None


def search(board, player, stats, order, alpha=-math.inf, beta=math.inf, prune=True):
    """Score from X's point of view: +1 X wins, -1 O wins, 0 draw."""
    stats["nodes"] += 1
    won = winner(board)
    if won:
        return 1 if won == "X" else -1
    moves = [i for i in order if board[i] == " "]
    if not moves:
        return 0
    best = -math.inf if player == "X" else math.inf
    for i in moves:
        board[i] = player
        score = search(board, "O" if player == "X" else "X", stats, order, alpha, beta, prune)
        board[i] = " "
        if player == "X":
            best = max(best, score)
            alpha = max(alpha, best)
        else:
            best = min(best, score)
            beta = min(beta, best)
        if prune and alpha >= beta:
            break
    return best


GOOD = [4, 0, 2, 6, 8, 1, 3, 5, 7]  # center, corners, then edges
BAD = GOOD[::-1]
results = {}
for label, prune, order in [("no pruning", False, GOOD), ("alpha-beta, edges first", True, BAD),
                            ("alpha-beta, center first", True, GOOD)]:
    stats = {"nodes": 0}
    value = search([" "] * 9, "X", stats, order, prune=prune)
    results[label] = (value, stats["nodes"])
    print(f"{label:26s} value={value}  nodes={stats['nodes']:,}")

assert len({value for value, _ in results.values()}) == 1  # identical answers
assert results["alpha-beta, center first"][1] < results["no pruning"][1]
```

The output is deterministic. Every row reports the same value, 0, because perfect play in tic-tac-toe is a draw. The node counts are what change:

| Search | Nodes visited |
| --- | --- |
| Plain minimax (no pruning) | 549,946 |
| Alpha-beta, edges tried first | 42,094 |
| Alpha-beta, center first | 7,275 |

The two `assert` lines turn our claims into checks: all three searches agree on the value, and pruning with a good order visits fewer nodes than minimax. If either claim were false, the program would stop with an error.

## Why move order matters

Look again at the table. The same algorithm, with the same answer, visits about six times fewer nodes when it tries the center and corners before the edges. Pruning only happens once the search has found a *good* option, and the sooner it finds one, the more it can cut.

- **Best case.** If the best move is always tried first, alpha-beta visits roughly the square root of the nodes minimax does. In other words, it can search about twice as deep in the same time.
- **Worst case.** If the best moves come last, nothing can be pruned and alpha-beta does the same work as minimax (plus a little bookkeeping).

Real engines therefore try the most promising moves first: captures, moves that worked earlier in the search, and moves a quick evaluation likes. Better ordering often matters more than a faster computer.

## A few things to remember

- **Alpha-beta never changes the result.** It only skips work that cannot matter. If your pruned search disagrees with minimax, you have a bug.
- **It is exact only at the same depth.** Both searches must use the same depth limit and the same scoring function.
- **Ties are fine.** Using `>=` for the cutoff lets the search prune moves that could only *tie*. If you need every tied best move, use a strict `>` instead.
- **Test against minimax.** On small trees, compare both functions on random inputs. It is the simplest test you can write for a search engine.

## Takeaway

Alpha-beta works because of one simple logic: if one player already has a guaranteed option that is at least as good as anything a branch could offer, that branch will never be played, so there is no need to explore it. Pruning is not an approximation. The values match minimax exactly, the savings can be large, and they grow when you try the best moves first. Run the code, change the move order, and watch the node counts move.
