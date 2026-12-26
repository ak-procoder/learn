---
title: Functions and Modules
summary: Define reusable functions, control how they receive arguments, and organize code into importable modules.
duration: 16
order: 2
---

# Functions and Modules

As programs grow, you need ways to reuse code and keep it organized. Functions package a task under a name, and modules let you split code across files.

## Defining a function

A **function** is a named block of code that you can run whenever you need it. Define one with `def`, followed by the name, parentheses, and a colon. The indented body runs each time you **call** the function.

```python
def greet(name):
    print(f"Hello, {name}!")

greet("Ada")
greet("Grace")
```

Here `name` is a **parameter**, the variable inside the function. The value you pass in, such as `"Ada"`, is an **argument**.

## Return values

A function can hand a result back with `return`. The caller can store it in a variable or use it directly. A function with no `return` gives back `None`.

```python {2}
def add(a, b):
    return a + b

total = add(3, 4)
print(total)  # 7
```

`return` also ends the function immediately. A function can return several values at once by separating them with commas; Python packages them as a tuple.

## Default and keyword arguments

A parameter can have a **default value**, which is used when the caller leaves that argument out. When calling, you can pass arguments by name as **keyword arguments**, which makes calls easier to read and lets you change their order.

```python
def make_greeting(name, greeting="Hello", punctuation="!"):
    return f"{greeting}, {name}{punctuation}"

print(make_greeting("Ada"))
print(make_greeting("Ada", greeting="Welcome"))
print(make_greeting(punctuation="?", name="Ada"))
```

Parameters with defaults must come after parameters without them.

## Argument styles compared

| Style | Example call | When to use |
| --- | --- | --- |
| Positional | `add(3, 4)` | Few, obvious arguments |
| Keyword | `add(a=3, b=4)` | Clarity, many arguments |
| Default | `greet("Ada")` | Optional settings |
| Variable | `total(*numbers)` | Unknown number of arguments |

A parameter written as `*args` collects extra positional arguments in a tuple. `**kwargs` collects extra keyword arguments in a dictionary.

## Scope

**Scope** decides where a name can be seen. Variables created inside a function are **local**: they exist only while the function runs. Variables defined at the top of a file are **global** and can be read from functions.

```python
rate = 0.2  # global

def with_tax(price):
    tax = price * rate  # reads the global
    return price + tax

print(with_tax(100))  # 120.0
# print(tax)  # NameError: tax only exists inside the function
```

Prefer passing values in as parameters instead of relying on globals. Functions are easier to test and understand that way.

## Docstrings

A **docstring** is a string placed as the first statement in a function. It explains what the function does. Tools and the built-in `help()` display it.

```python
def average(numbers):
    """Return the mean of a non-empty list of numbers."""
    return sum(numbers) / len(numbers)

help(average)
```

Keep the first line short and written as a command. Mention important details, such as what the function does when given bad input.

## Importing modules

A **module** is simply a Python file. The **standard library** ships with dozens of ready-made modules. Use `import` to bring one in, or `from ... import` to pull in specific names.

```python
import math
from random import randint

print(math.sqrt(16))     # 4.0
print(randint(1, 6))     # a random number from 1 to 6
```

Put imports at the top of the file. Avoid `from module import *`, because it hides where names come from.

## Writing your own module

Any `.py` file you create can be imported by another file in the same folder. Suppose you save this as `shapes.py`.

```python
# shapes.py
import math

def circle_area(radius):
    """Return the area of a circle."""
    return math.pi * radius ** 2
```

In a second file in the same folder, write `import shapes` and call `shapes.circle_area(2)`. The module name is the filename without `.py`.

## The main guard

When Python runs a file directly, it sets the special variable `__name__` to `"__main__"`. When the file is imported, `__name__` is the module name instead. This lets one file work as both a module and a script.

```python
# shapes.py
def circle_area(radius):
    return 3.14159 * radius ** 2

if __name__ == "__main__":
    print(circle_area(2))
```

Running `python3 shapes.py` prints the area. Importing `shapes` from elsewhere does not print anything.

## Quick check

What happens when a function has no `return` statement?

1. It raises an error
2. It returns `0`
3. It returns `None`

**Answer:** Option 3, because Python gives back `None` when a function finishes without returning a value.
