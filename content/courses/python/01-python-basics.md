---
title: Python Basics
summary: Write and run simple Python programs that use variables, strings, numbers, conditions, and loops.
duration: 16
order: 1
---

# Python Basics

Python is a readable, general-purpose language used for web apps, automation, data analysis, and more. In this lesson you will run your first program and learn the building blocks every Python script uses.

## Running Python

You can use Python in two ways. The **interactive shell** (called the REPL) runs one line at a time, which is great for experiments. A **script** is a file ending in `.py` that runs from top to bottom.

Start the shell by typing `python3` in a terminal (on some systems the command is just `python`). Type `exit()` to leave it.

To run a script, save your code in a file such as `hello.py` and pass it to Python. Python does not need a separate compile step; you edit the file and run it again.

```bash
python3 hello.py
```

## Variables and types

A **variable** is a name that refers to a value. You create one by assigning with `=`. Python figures out the **type** of the value for you, and you can change what a name refers to later.

```python {1-3}
age = 30
price = 19.99
name = "Ada"
is_member = True

print(type(age))    # <class 'int'>
print(type(price))  # <class 'float'>
```

Variable names use lowercase letters and underscores by convention, such as `first_name`.

## Core types at a glance

| Type | Example | Meaning |
| --- | --- | --- |
| `int` | `42` | Whole numbers of any size |
| `float` | `3.14` | Decimal numbers |
| `str` | `"hello"` | Text |
| `bool` | `True`, `False` | Logical values |
| `NoneType` | `None` | The absence of a value |

Use `int()`, `float()`, and `str()` to convert between types. For example, `int("7")` returns the number `7`.

## Numbers and strings

Python supports the usual arithmetic operators: `+`, `-`, `*`, and `/`. Division with `/` always gives a float. Use `//` for whole-number division, `%` for the remainder, and `**` for powers.

Strings can use single or double quotes. You can join them with `+`, repeat them with `*`, and call methods on them.

```python
print(7 / 2)       # 3.5
print(7 // 2)      # 3
print(7 % 2)       # 1
print(2 ** 10)     # 1024

word = "python"
print(word.upper())     # PYTHON
print(word[0])          # p
print(len(word))        # 6
```

## f-strings

An **f-string** lets you place expressions inside a string. Put an `f` before the opening quote and wrap expressions in curly braces. This is the clearest way to build text from values.

You can add a format specifier after a colon, such as `:.2f` to show two decimal places.

```python
item = "notebook"
price = 3.5
quantity = 4
total = price * quantity

print(f"{quantity} x {item} costs ${total:.2f}")
# 4 x notebook costs $14.00
```

## Input and output

`print()` writes text to the screen. `input()` shows a prompt and waits for the user to type a line. It always returns a **string**, so convert it when you need a number.

```python
name = input("What is your name? ")
age_text = input("How old are you? ")
age = int(age_text)

print(f"Hello, {name}! Next year you will be {age + 1}.")
```

If the user types something that is not a number, `int()` raises an error. You will learn to handle that in a later lesson.

## Making decisions with if

An **if statement** runs code only when a condition is true. Python uses **indentation** (four spaces by convention) to group the lines that belong to a block. Use `elif` for extra checks and `else` for the fallback.

```python
score = 82

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"

print(grade)  # B
```

Comparison operators are `==`, `!=`, `<`, `>`, `<=`, and `>=`. Combine conditions with `and`, `or`, and `not`.

## Repeating with for and while

A **for loop** visits each item in a sequence. `range(n)` produces the numbers from 0 up to, but not including, `n`. A **while loop** repeats as long as its condition stays true.

```python
for i in range(3):
    print("for loop:", i)

count = 3
while count > 0:
    print("countdown:", count)
    count -= 1
```

Use `break` to leave a loop early and `continue` to skip to the next pass. Make sure a `while` loop eventually changes something so its condition becomes false.

## How a while loop flows

Each pass of a `while` loop checks its condition first. If it is true, the body runs and Python checks again. If it is false, the loop ends.

```mermaid
flowchart TD
    A[Start] --> B["count > 0?"]
    B -->|Yes| C[Print count]
    C --> D[Subtract 1]
    D --> B
    B -->|No| E[Done]
```

## Putting it together

This small program combines input, a loop, and a condition. It prints which numbers up to a limit are even.

```python
limit = int(input("Count up to: "))

for n in range(1, limit + 1):
    if n % 2 == 0:
        print(f"{n} is even")
```

Try changing it to print "odd" for the other numbers using an `else` branch.

## Quick check

What does `print(10 // 3)` display?

1. `3.33`
2. `3`
3. `1`

**Answer:** Option 2, because `//` performs whole-number division and discards the remainder.
