---
title: "Python Basics"
summary: "Run Python programs, work with values, variables, strings, and operators, make decisions and repeat work with conditionals and loops, and read a traceback to fix your first errors."
duration: 10
order: 1
---

# Python Basics

Python is one of the most widely taught programming languages because its code reads close to plain English and because it can be used for almost anything: automation, data analysis, websites, games, and science. Before you can do any of that, you need a small set of core ideas: values, names, operators, decisions, and repetition. This lesson builds them one at a time and shows you how to read the error messages that every programmer, beginner or expert, sees daily.

## What you will learn

- Run Python interactively and as a script, and describe what happens when a script runs.
- Recognize the basic value types and explain that variables are names attached to values.
- Use arithmetic, comparison, and logical operators, including strings and f-strings.
- Read input and print output.
- Control the flow of a program with `if`, `for`, and `while`, and understand truthiness.
- Read a traceback from the bottom up and fix common beginner errors.

## Running Python

There are two ways to run Python. The first is the **interactive prompt**, also called the **REPL** (read, evaluate, print, loop). You type one statement, Python runs it immediately, and prints the result. It is the best place to experiment.

```text
$ python3
>>> 2 + 3
5
>>> "py" * 3
'pypypy'
>>> exit()
```

The second way is a **script**: a text file ending in `.py` that holds many statements. Save `print("Hello, world!")` as `hello.py` and run it from a terminal in the same folder:

```bash
python3 hello.py
```

On macOS and Linux the command is usually `python3`. On Windows it is often `python` or the `py` launcher. If one name does not work, try the others. The interactive prompt suits quick questions, while scripts suit anything you want to keep and run again. Notice that in a script, an expression such as `2 + 3` on its own line prints nothing. Only `print` writes output, while the REPL echoes values for convenience.

## How Python runs a script

When you run a script, Python does not read it one line at a time and guess. It follows a pipeline. First it reads the whole file and checks that the grammar is valid. Then it translates your code into a compact internal form called **bytecode**. Finally its virtual machine executes the bytecode from top to bottom.

```mermaid
flowchart TD
    A["Source file: hello.py"] --> B["Read and parse the whole file"]
    B -->|"grammar error"| X["SyntaxError: nothing runs"]
    B -->|"valid"| C["Compile to bytecode"]
    C --> D["Virtual machine runs<br/>statements top to bottom"]
    D -->|"runtime problem"| E["Exception and traceback"]
    D -->|"finished"| F["Program ends"]
```

There are two ways to fail. A **syntax error** is caught during parsing, before any statement runs, so you see no output at all. A **runtime error** (an **exception**) happens while a statement runs, so everything before it has already executed. Knowing which kind you have narrows the search for the cause. Also notice that execution is strictly in order: Python never uses a name it has not met yet.

## Values and types

A **value** is a piece of data, and every value has a **type** that decides what you can do with it. The core types are `int` (whole numbers), `float` (decimal numbers), `str` (text), `bool` (`True` or `False`), and `NoneType` (the single value `None`, meaning "nothing here"). There are also containers such as `list`, `tuple`, and `dict`, which you will study in a later lesson.

```python
for value in (42, 3.14, "hi", True, None, [1, 2], (1, 2), {"a": 1}):
    print(repr(value), type(value).__name__)

print(0.1 + 0.2)
print(2 ** 100)
```

```text
42 int
3.14 float
'hi' str
True bool
None NoneType
[1, 2] list
(1, 2) tuple
{'a': 1} dict
0.30000000000000004
1267650600228229401496703205376
```

Two details are worth noticing. Python integers have no fixed size limit, so `2 ** 100` is exact. Floats, however, are stored in binary, and some decimals such as 0.1 cannot be stored exactly, so tiny errors appear. This is not a Python bug; every language using standard floats behaves this way. For money or exact decimals, use whole cents as integers or the `decimal` module.

## Variables are names

A **variable** is not a box that contains a value. It is a **name** attached to a value stored somewhere in memory. Assignment with `=` attaches the name to the value on the right. This viewpoint explains behavior that surprises beginners.

```mermaid
flowchart LR
    a["name: a"] --> L["list object<br/>1, 2, 3"]
    b["name: b"] --> L
    c["name: c"] --> M["another list object<br/>1, 2, 3"]
```

Here `b = a` did not copy the list. It attached a second name to the same object. So changing the list through `b` is visible through `a`. The name `c` points to a separate copy.

```python
a = [1, 2]
b = a
b.append(3)
print(a, a is b)

c = a.copy()
print(c is a, c == a)

x = 5
y = x
y += 1
print(x, y)
```

```text
[1, 2, 3] True
False True
5 6
```

The operator `is` asks "are these the same object?", while `==` asks "do they have equal contents?". The last part shows why numbers behave differently: integers cannot be changed in place, so `y += 1` attaches `y` to a different integer and leaves `x` alone. Types that cannot change in place are **immutable**; lists are **mutable**.

## Operators

**Operators** combine values. Arithmetic uses `+`, `-`, `*`, and `/` (always gives a float), plus three that surprise beginners: `//` is floor division (divide, then round down), `%` is the remainder, and `**` is exponentiation.

```python
print(7 / 2, 7 // 2, 7 % 2, 2 ** 10)
print(-7 // 2, -7 % 2)
print(3 < 5 and not 2 == 3, 1 < 2 < 3)
```

```text
3.5 3 1 1024
-4 1
True True
```

Floor division rounds toward negative infinity, so `-7 // 2` is -4, not -3. The remainder is chosen so that `(a // b) * b + a % b == a` always holds. The `%` operator is handy for testing even numbers (`n % 2 == 0`) and wrapping around, such as clock arithmetic.

Comparison operators (`==`, `!=`, `<`, `<=`, `>`, `>=`) produce booleans, and Python lets you chain them, so `1 < 2 < 3` reads as in mathematics. Logical operators `and`, `or`, and `not` combine booleans. Beware that `=` assigns and `==` compares; mixing them up is one of the most common typos. When expressions get complicated, add parentheses to make the order obvious.

## Strings and f-strings

A **string** is a sequence of characters in quotes, either single or double. You can join strings with `+`, repeat them with `*`, measure them with `len`, and pick parts with **indexing** (starting at 0) and **slicing**.

An **f-string** puts an `f` before the opening quote and lets you embed expressions in curly braces. A format after a colon controls how the value looks.

```python
name = "Ada"
score = 91.456
print(f"{name} scored {score:.1f} ({score / 100:.0%})")
print("py" + "thon", "ha" * 3, len("python"))

word = "python"
print(word[0], word[-1], word[1:4], word[::-1])
print(word.upper(), "  hi  ".strip(), "a,b,c".split(","))
```

```text
Ada scored 91.5 (91%)
python hahaha 6
p n yth nohtyp
PYTHON hi ['a', 'b', 'c']
```

Negative indexes count from the end, so `word[-1]` is the last character. A slice `word[1:4]` includes the start index and excludes the end. Strings are immutable: `word[0] = "P"` is an error, and methods like `upper()` return a new string rather than changing the old one. The slice `[::-1]` steps backward through the whole string, a common trick for reversing.

## Input and output

The `print` function writes values to the screen, separated by spaces and ending with a newline. You can change both with the `sep` and `end` options. The `input` function shows a prompt, waits for the user to type a line, and returns it **as a string**, always.

```python
name = input("Your name: ")
age = int(input("Your age: "))
print(f"Hello {name}! Next year you will be {age + 1}.")
```

```text
Your name: Maya
Your age: 15
Hello Maya! Next year you will be 16.
```

The `int(...)` call converts the typed text into a number. Without it, `age + 1` would try to add a number to a string and fail, because `input` never returns numbers on its own. If the user types something that is not a number, `int` raises a `ValueError`; later lessons show how to handle that gracefully.

```python
print("a", "b", "c", sep="-")
print("no newline", end="")
print(" <- continues")
```

```text
a-b-c
no newline <- continues
```

## Conditionals

A **conditional** runs code only when a condition is true. The keywords are `if`, `elif` (short for "else if"), and `else`. Python decides what belongs inside each branch by **indentation**: the indented lines under the colon are the block. Four spaces per level is the standard.

```mermaid
flowchart TD
    A["score"] --> B{"score >= 90?"}
    B -->|"yes"| C["letter = A"]
    B -->|"no"| D{"score >= 80?"}
    D -->|"yes"| E["letter = B"]
    D -->|"no"| F["letter = C or below"]
```

The conditions are checked from the top, and only the first true branch runs. That is why the order matters: if you tested `score >= 80` first, a 95 would get a B.

```python
for score in (95, 85, 70):
    if score >= 90:
        letter = "A"
    elif score >= 80:
        letter = "B"
    else:
        letter = "C or below"
    print(score, letter)

status = "pass" if score >= 50 else "fail"
print(status)
```

```text
95 A
85 B
70 C or below
pass
```

The last two lines show the **conditional expression**, a compact way to choose between two values. Use it for short choices and a regular `if` block for anything longer.

## Loops

A **loop** repeats code. A `for` loop visits each item of a sequence, and `range(start, stop, step)` generates numbers, stopping before `stop`. A `while` loop repeats as long as its condition stays true, so something inside must eventually make it false, or it never ends.

```python
for i in range(1, 6, 2):
    print(i, end=" ")
print()

total, n = 0, 1
while n <= 5:
    total += n
    n += 1
print(total)

for n in range(2, 10):
    if n % 2 == 0:
        continue
    if n > 7:
        break
    print(n, end=" ")
print()
```

```text
1 3 5 
15
3 5 7 
```

In the last loop, `continue` skips the rest of the current round and jumps to the next number, while `break` leaves the loop entirely. Use `for` when you know what to iterate over and `while` when you repeat until something changes. To get an index and a value together, write `for i, ch in enumerate("abc")` instead of managing a counter yourself.

## Truthiness

Anywhere Python expects a condition, it accepts any value and decides whether it counts as true. Empty or zero values are **falsy**: `0`, `0.0`, `""`, `[]`, `{}`, and `None`. Nearly everything else is **truthy**, including the string `"0"` and a list that holds a zero.

```python
for v in (0, 1, "", "0", [], [0], None, 0.0):
    print(repr(v), bool(v))

user_text = ""
print(user_text or "guest")
```

```text
0 False
1 True
'' False
'0' True
[] False
[0] True
None False
0.0 False
guest
```

This enables the idiomatic way to test for emptiness: `if items:` instead of `if len(items) > 0:`. Note too that `and` and `or` return one of their operands, not necessarily a boolean. `"" or "guest"` returns `"guest"` because the empty string is falsy, which makes `or` a neat way to supply a default. The risk is that a legitimate value of `0` or `""` is treated as missing, so use `is None` when you need to tell the difference.

## Reading a traceback

When a runtime error occurs, Python prints a **traceback**: a record of the calls that led to the failure. Beginners often panic at the wall of text, but there is a simple method. Read it from the **bottom up**.

```mermaid
flowchart TD
    A["Start at the last line"] --> B["Note the error type and message"]
    B --> C["Look at the line above:<br/>file, line number, the code"]
    C --> D["Walk upward to see<br/>which call led here"]
    D --> E["Form a guess, fix it, rerun"]
```

The last line names the error type and explains it. The line above shows where it happened. Lines further up show the chain of calls, with your own code usually nearest the bottom of the part you wrote. Here is a typical traceback for dividing by an empty list's length. The function syntax is covered in the next lesson.

```python
def average(numbers):
    return sum(numbers) / len(numbers)

print(average([]))
```

```text
Traceback (most recent call last):
  File "script.py", line 4, in <module>
    print(average([]))
  File "script.py", line 2, in average
    return sum(numbers) / len(numbers)
ZeroDivisionError: division by zero
```

Read the last line: a division by zero. The line above it says it happened on line 2 inside `average`. The line above that says `average` was called from line 4. The fix is to handle the empty list before dividing. Some Python versions add marker characters under the offending code, and the exact wording of messages can vary slightly between versions, but the structure is the same.

## Errors you will meet first

Most beginner mistakes fall into a small group. Recognizing the error name tells you where to look.

| Error | Typical cause | What to do |
|---|---|---|
| `SyntaxError` | Missing colon, unmatched bracket or quote | Check the line shown and the one before it |
| `IndentationError` | Inconsistent or missing indentation | Use four spaces everywhere, never mix tabs |
| `NameError` | Using a name before assigning it, or a typo | Check spelling and that the assignment ran first |
| `TypeError` | An operation on the wrong type, such as `"5" + 3` | Convert with `int()` or `str()` |
| `ValueError` | Right type, unusable value, such as `int("abc")` | Validate the input first |
| `IndexError` | Index past the end of a sequence | Remember indexes start at 0 and end at `len - 1` |
| `KeyError` | Missing dictionary key | Check the key, or use `.get()` |

Read the error message carefully; it usually states the problem in a plain sentence. When in doubt, add a `print` to see the actual values and their types with `repr()` and `type()`. Debugging is mostly the skill of checking what you assume against what is really there.

## Common mistakes

- **Using `=` where you mean `==`.** `if x = 3:` is a syntax error. Use `==` to compare.
- **Forgetting that `input` returns a string.** Convert with `int()` or `float()` before doing arithmetic.
- **Off-by-one errors with `range` and indexes.** `range(5)` gives 0 to 4, and the last item of a list of length 5 is at index 4.
- **Writing a `while` loop that never ends.** Make sure something inside the loop changes the condition. If a program hangs, press Ctrl+C to interrupt it.
- **Assuming `b = a` copies a list.** It adds a second name for the same list. Use `a.copy()` when you need a separate list.

## Quick check

1. What is the difference between a syntax error and a runtime error?

**Answer:** A syntax error is found while parsing, before anything runs. A runtime error occurs while a statement runs, so earlier statements have already executed.

2. After `a = [1]`, `b = a`, `b.append(2)`, what is `a`, and why?

**Answer:** `a` is `[1, 2]`. Both names refer to the same list object, so a change through one name is visible through the other.

3. What do `7 // 2`, `7 % 2`, and `7 / 2` give?

**Answer:** `3`, `1`, and `3.5`.

4. Why does `print("Age: " + 15)` fail, and how do you fix it?

**Answer:** You cannot add a string and an integer, so it raises a `TypeError`. Use `"Age: " + str(15)` or an f-string such as `f"Age: {15}"`.

5. In which order should you read a traceback?

**Answer:** From the bottom up: the error type and message first, then the line where it happened, then the calls above it.

## Key takeaways

- Python checks the whole file for syntax errors first, then runs statements in order.
- Values have types; variables are names attached to values, not boxes holding them.
- Mutable objects such as lists can be changed through any name that refers to them; use `.copy()` to separate them.
- `//` floors, `%` gives the remainder, `/` always returns a float, and `==` compares while `is` tests identity.
- f-strings embed expressions and formatting directly in text; `input` always returns a string.
- Indentation defines blocks for `if`, `for`, and `while`; empty and zero values are falsy.
- Read tracebacks from the bottom up, and match the error name to its usual cause.
