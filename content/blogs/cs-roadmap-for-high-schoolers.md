---
title: "A First-Year Computer Science Roadmap for High Schoolers"
summary: What to learn, in what order, and how to practise, so your first year of computer science builds real skill instead of a pile of half-finished tutorials.
date: 2024-12-08
tags: [computer-science, beginners, python, learning]
---

*A year of study, broken into stages you can actually finish, and a way to avoid getting stuck watching tutorials forever.*

## The short answer

Learn **one** language well, practise solving problems with it, then add data structures, Git and a small project of your own. Math helps, but you do not need to finish it first. Most beginners fail because they hop between languages and courses, not because the material is too hard.

This post gives you a sensible order, a rough pace, and a habit for practising that works with any course or book.

## The roadmap at a glance

| Stage | Focus | Rough time | You are done when you can... |
| --- | --- | --- | --- |
| 1 | One language (Python is a gentle choice) | 4 to 6 weeks | Write a program with variables, loops, functions and lists without copying |
| 2 | Problem solving | Ongoing, 3 to 4 weeks of focus | Break a small problem into steps and test your answer |
| 3 | Data structures | 6 to 8 weeks | Explain when to use a list, a dictionary or a set, and why |
| 4 | Git | 1 to 2 weeks | Save, review and undo your work with commits |
| 5 | A small project | 4 to 6 weeks | Show a working program that someone else can run |
| 6 | Helpful math | Alongside everything | Use logic, powers and basic probability in your code |

The times are loose. Moving on when you can *do* the thing in the last column matters more than following a calendar.

## Stage 1: Pick one language and stay with it

The first language teaches you how to think, and ideas such as variables, conditions, loops and functions carry over to every other language. Python reads close to plain English, so it lets you focus on the ideas. Java, JavaScript and C++ are fine choices too. Pick one and stick with it for the whole year.

Cover these topics in order:

1. Values, variables and printing
2. Conditions (`if`, `else`)
3. Loops (`for`, `while`)
4. Functions and parameters
5. Lists, strings and dictionaries
6. Reading and writing files
7. Reading error messages without panic

That last one is a skill in itself. An error message tells you the file, the line and the kind of mistake. Read it from the bottom up before you search for help.

## Stage 2: Learn to solve problems

Writing code is the easy half. The harder half is deciding *what* to write. Use this routine on every exercise:

1. **Restate** the problem in your own words.
2. **Work an example** by hand with small inputs.
3. **Write the steps** in plain language or comments.
4. **Code one step at a time**, and run the program after each one.
5. **Test** with an empty input, a tiny input and a tricky input.

Here is a practice exercise. Try it before you read the solution: write `word_counts(text)`, which returns a dictionary of how often each word appears, ignoring case and punctuation, plus `most_common(text, n)`, which returns the top `n` words.

```python
def word_counts(text):
    """Count how often each word appears, ignoring case and punctuation."""
    counts = {}
    for raw in text.split():
        word = raw.strip(".,!?;:\"'").lower()
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts


def most_common(text, n=3):
    counts = word_counts(text)
    ranked = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    return ranked[:n]


sample = "The cat sat. The dog sat! The end, the END."
print(word_counts(sample))
print(most_common(sample))

assert word_counts("") == {}
assert most_common(sample, 1) == [("the", 4)]
print("all checks passed")
```

Running it prints the counts, the top three words (`the` four times, then `end` and `sat` twice each), and finally `all checks passed`. The `assert` lines are tiny tests. If one fails, Python stops and tells you which. Notice that the sort key uses `-item[1]` to put bigger counts first, and the word itself to break ties so the output is the same every time.

## Stage 3: Data structures

A data structure is a way of organizing data so that certain jobs are fast and easy. Start with the ones built into your language:

- **List:** an ordered collection. Good for sequences and for looping.
- **Dictionary:** keys that map to values. Good for lookups and counting, as in the exercise above.
- **Set:** unique items only. Good for removing duplicates and checking membership quickly.
- **Stack and queue:** last-in-first-out and first-in-first-out. Good for undo features and waiting lines.

Then learn to compare solutions. Searching a list item by item takes longer as the list grows, while a dictionary lookup stays fast. This idea is called *time complexity*, and you only need the basics in the first year: "does the work grow slowly or quickly as the input gets bigger?"

## Stage 4: Git

Git records snapshots of your project so you can go back to any of them. Learn `init`, `add`, `commit`, `status`, `log` and `diff`, then branches. Use it for every project from now on, even tiny ones. It also gives you a history that shows how much you have improved.

## Stage 5: Build a small project

A project is where scattered skills turn into something you own. Keep it small enough to finish in a month. Good first ideas:

- A quiz game that reads its questions from a file
- A budget tracker that saves entries and prints a summary
- A text-based adventure with a few rooms
- A study timer that logs sessions

Finish a version that works, then add one feature at a time. Write a short README that says what the program does and how to run it. Explaining it in writing shows you whether you understood it.

## Math that helps

You do not need advanced math to start, but these topics pay off:

- **Arithmetic and order of operations**, including the remainder (`%`)
- **Boolean logic:** AND, OR and NOT
- **Exponents and logarithms:** they explain why some programs scale well
- **Binary numbers:** how computers store everything
- **Basic probability and statistics:** needed for data science and games

Learn each one when your code first needs it, and it will stick better.

## How to practise, and how to avoid tutorial hell

*Tutorial hell* is when you keep watching courses and following along, feel productive, and still cannot build anything alone. The cure is to shift the balance from watching to making.

- **Follow the 1:2 rule.** For every hour you spend reading or watching, spend two writing code.
- **Close the video and retype from memory.** If you cannot, you did not learn it yet.
- **Change the example.** Add a feature, break it on purpose, then fix it.
- **Practise little and often.** Thirty minutes a day beats one long weekend session.
- **Get stuck on purpose.** Struggle for fifteen minutes before asking for help, then ask a specific question, with your code and the exact error.
- **Keep a log.** Write one line per session about what you built and what confused you.

## Takeaway

Pick one language, learn to break problems into steps, add data structures and Git, and finish a small project. Learn the math as you need it. Measure progress by what you can build without help, not by how many courses you have started. If you can finish one small project this year and explain every line of it, you are ahead of most beginners.
