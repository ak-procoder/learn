---
title: "Build a Simple Chess Engine in a Weekend"
summary: "Let a library handle the rules, then write the thinking yourself: material evaluation, negamax with alpha-beta, move ordering and a tiny UCI interface."
date: 2026-10-25
tags: [chess, python, game-ai, algorithms]
---

*A chess engine is a move generator, a scoring function and a search. The library gives you the first, and you write the other two.*

## The short answer

Chess rules are fiddly: castling, en passant, promotion, pins. You do not need to write them to learn how engines think. The `python-chess` library knows the rules and lists every legal move. Your job is the engine itself: decide how good a position is, and search ahead to choose a move.

This is a learning engine. It is far from a strong player, and we will not put a rating on it. It does play sensible chess against a random mover, and every part is small enough to read in one sitting.

```bash
pip install chess
```

## The three parts

```mermaid
flowchart LR
    G["Move generator (python-chess)"] --> S["Search: negamax with alpha-beta"]
    E["Evaluation: material and position"] --> S
    S --> M["Best move"]
```

- **Evaluation** turns a position into a number. Positive means good for the side to move.
- **Search** tries moves and replies to a fixed depth and picks the move that leads to the best number against best play.
- **Move ordering** decides which moves the search tries first. It does not change the answer, only the speed.

## Evaluation: count the material

The oldest idea is also the best starting point: add up piece values. A pawn is worth 100 points, a knight 320, a bishop 330, a rook 500 and a queen 900. We add a small bonus for pawns, knights and bishops near the center, which is a tiny version of a *piece-square table*. Full tables, with one number per piece per square, are a good extension.

Scores are always from the point of view of the **side to move**. That makes the search simpler, as you will see.

## Search: negamax with alpha-beta

Negamax is minimax written compactly. Since one player's gain is the other's loss, the score for the opponent is just the negative of ours, so a single function serves both sides. Alpha-beta pruning stops exploring a branch once it cannot beat an option we already have. Our ordering function looks at captures first, taking the most valuable victim first, because good captures cause cutoffs sooner.

```python
import math
import random

import chess

VALUES = {chess.PAWN: 100, chess.KNIGHT: 320, chess.BISHOP: 330,
          chess.ROOK: 500, chess.QUEEN: 900, chess.KING: 0}
MATE = 100_000


def centrality(square):
    """0 on the rim up to 3 in the middle four squares."""
    file, rank = chess.square_file(square), chess.square_rank(square)
    return min(file, 7 - file) + min(rank, 7 - rank)


def evaluate(board):
    """Score in centipawns from the point of view of the side to move."""
    if board.is_checkmate():
        return -MATE  # the side to move has been mated
    if board.is_game_over():
        return 0  # stalemate, insufficient material, or a drawing rule
    score = 0
    for square, piece in board.piece_map().items():
        value = VALUES[piece.piece_type]
        if piece.piece_type in (chess.PAWN, chess.KNIGHT, chess.BISHOP):
            value += 5 * centrality(square)  # a tiny piece-square idea
        score += value if piece.color == chess.WHITE else -value
    return score if board.turn == chess.WHITE else -score


def ordered_moves(board):
    """Captures first, most valuable victim first, so cutoffs happen sooner."""
    def key(move):
        if board.is_capture(move):
            victim = board.piece_at(move.to_square)
            victim_value = VALUES[victim.piece_type] if victim else VALUES[chess.PAWN]
            return -victim_value
        return 0
    return sorted(board.legal_moves, key=key)


def negamax(board, depth, alpha, beta, ply=0):
    if depth == 0 or board.is_game_over():
        score = evaluate(board)
        return score + ply if score == -MATE else score  # prefer faster mates
    best = -math.inf
    for move in ordered_moves(board):
        board.push(move)
        score = -negamax(board, depth - 1, -beta, -alpha, ply + 1)
        board.pop()
        best = max(best, score)
        alpha = max(alpha, best)
        if alpha >= beta:
            break
    return best


def best_move(board, depth):
    best, best_score, alpha = None, -math.inf, -math.inf
    for move in ordered_moves(board):
        board.push(move)
        score = -negamax(board, depth - 1, -math.inf, -alpha, 1)
        board.pop()
        if score > best_score:
            best, best_score = move, score
        alpha = max(alpha, best_score)
    return best
```

A few details are worth noticing:

- **The minus signs.** `-negamax(..., -beta, -alpha)` flips the viewpoint and swaps the window for the opponent.
- **Mate scores.** A checkmate is worth a huge number, and adding `ply` makes a mate in two moves score better for the winner than a mate in five. Without that, an engine can see a forced win and wander around forever.
- **Depth.** `depth` counts plies (half-moves). Each extra ply multiplies the work by roughly the number of legal moves, which is why pruning and ordering matter.

## Play it against a random mover

The next block plays a few moves of the engine against itself, then several quick games with the engine as White and a seeded random mover as Black. Each game stops at a finished position or after 200 plies.

```python
def play_game(depth, seed, max_plies=200):
    rng = random.Random(seed)
    board = chess.Board()
    while not board.is_game_over() and board.ply() < max_plies:
        if board.turn == chess.WHITE:
            board.push(best_move(board, depth))
        else:
            board.push(rng.choice(list(board.legal_moves)))
    return board


def self_play(depth, plies):
    board, moves = chess.Board(), []
    for _ in range(plies):
        move = best_move(board, depth)
        moves.append(board.san(move))
        board.push(move)
    return moves


def demo():
    print("self-play, first 8 plies:", " ".join(self_play(2, 8)))
    wins = 0
    for seed in range(6):
        board = play_game(depth=2, seed=seed)
        mated = board.is_checkmate() and board.turn == chess.BLACK
        wins += mated
        outcome = "White checkmated Black" if mated else f"no mate, result {board.result(claim_draw=True)}"
        print(f"game {seed}: {board.ply()} plies, {outcome}")
    print(f"engine won {wins} of 6 as White at depth 2")
```

With the final block below added, `python engine.py` runs this demo. In our run the engine checkmates the random mover in all six games, each within about 15 to 40 moves. Random play is a very low bar, so treat this as a sanity check that the search works, not as a measure of strength. Try `depth=3` too: it is slower but plays more carefully. For a real test, play your engine against itself at two different depths and see how often the deeper one wins.

The self-play line also shows the limits of a material-only view. The engine pushes pawns and develops knights, but it has no plan, no concept of king safety and no opening knowledge.

## Talk UCI

Chess programs are separate from chess *screens*. A graphical interface and an engine talk through a plain-text protocol called **UCI** (Universal Chess Interface) over standard input and output. The conversation goes roughly like this:

| The interface sends | The engine replies |
| --- | --- |
| `uci` | `id name ...` and then `uciok` |
| `isready` | `readyok` |
| `position startpos moves e2e4 e7e5` | nothing: it just updates its board |
| `go` | `bestmove g1f3` |
| `quit` | exits |

That is enough for a minimal version. This final block reads commands, keeps a board and answers `go` with a depth-3 search. It also chooses between the demo and UCI mode when you run the file.

```python
import sys


def uci_loop():
    board = chess.Board()
    for line in sys.stdin:
        parts = line.split()
        if not parts:
            continue
        command = parts[0]
        if command == "uci":
            print("id name LearningEngine")
            print("uciok")
        elif command == "isready":
            print("readyok")
        elif command == "ucinewgame":
            board = chess.Board()
        elif command == "position":
            if parts[1] == "startpos":
                board, rest = chess.Board(), parts[2:]
            else:
                board, rest = chess.Board(" ".join(parts[2:8])), parts[8:]
            for text in rest[1:] if rest[:1] == ["moves"] else []:
                board.push_uci(text)
        elif command == "go":
            print("bestmove", best_move(board, 3).uci())
        elif command == "quit":
            break
        sys.stdout.flush()


if __name__ == "__main__":
    if "--uci" in sys.argv:
        uci_loop()
    else:
        demo()
```

Save all the blocks together as `engine.py`. Run `python engine.py` for the demo, or `python engine.py --uci` and type the commands from the table. A real interface can load it as an engine, though a complete version would also answer time controls such as `go movetime 1000`.

## Where to go next

1. **Quiescence search.** At the depth limit, keep searching captures until the position is quiet, so the engine does not stop in the middle of a trade.
2. **Better tables.** Give every piece a score for every square, with a separate king table for the endgame.
3. **Iterative deepening.** Search depth 1, then 2, then 3, and use the previous best move to order the next search. It also lets you stop when time runs out.
4. **A transposition table.** Remember positions you have already scored, since different move orders reach the same board.

## Takeaway

An engine is smaller than it looks: a way to list moves, a number for each position, and a search that picks the best line while skipping what cannot matter. Let a library own the rules, write the search yourself, and test it against something simple. Then every improvement, from better tables to deeper search, becomes an experiment you can measure.
