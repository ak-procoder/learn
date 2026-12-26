---
title: Classes and Error Handling
summary: Model data with classes and dataclasses, and write programs that handle errors and clean up resources safely.
duration: 18
order: 4
---

# Classes and Error Handling

Classes let you bundle data and behavior together. Exceptions let your program react to problems instead of crashing. Together they are the foundation of larger Python programs.

## Classes and objects

A **class** is a blueprint; an **object** (or instance) is something built from it. Define a class with `class`, and create objects by calling the class like a function.

```python
class Dog:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} says woof"

rex = Dog("Rex")
print(rex.speak())  # Rex says woof
```

Class names use `CapitalizedWords`. Functions defined inside a class are called **methods**.

## Understanding __init__ and self

The `__init__` method is the **initializer**. Python calls it automatically when you create an object, so it is the place to set up the object's starting data.

`self` is the first parameter of every normal method. It refers to the specific object the method was called on. When you write `rex.speak()`, Python passes `rex` as `self`. Values stored as `self.name` are **attributes** and stay with that object.

```python {2-4}
class Counter:
    def __init__(self):
        self.count = 0

    def increment(self):
        self.count += 1

c = Counter()
c.increment()
print(c.count)  # 1
```

## Dataclasses

Many classes only hold data. Writing `__init__` and a readable string form by hand is repetitive. The `dataclasses` module generates them from type-annotated fields.

```python
from dataclasses import dataclass

@dataclass
class Book:
    title: str
    author: str
    pages: int = 100

book = Book("Dune", "Frank Herbert", 412)
print(book)          # Book(title='Dune', author='Frank Herbert', pages=412)
print(book == Book("Dune", "Frank Herbert", 412))  # True
```

You also get equality comparison for free. Add `frozen=True` inside the decorator to make instances immutable.

## What exceptions are

An **exception** is an error raised while a program runs. If nothing handles it, the program stops and prints a **traceback** showing where it happened.

| Exception | Typical cause |
| --- | --- |
| `ValueError` | Right type, wrong value, such as `int("abc")` |
| `TypeError` | Wrong type, such as `"a" + 1` |
| `KeyError` | Missing dictionary key |
| `IndexError` | List index out of range |
| `ZeroDivisionError` | Dividing by zero |
| `FileNotFoundError` | Opening a file that does not exist |

## try and except

Wrap risky code in `try`. If an error occurs, Python jumps to a matching `except` block. Catch specific exception types rather than everything, so you do not hide real bugs.

```python
text = input("Enter a number: ")

try:
    number = int(text)
except ValueError:
    print("That was not a valid number.")
else:
    print(f"Double is {number * 2}")
finally:
    print("Done.")
```

## else and finally

Each part of the statement has a clear job:

* `try` holds the code that might fail.
* `except` runs only if a matching error was raised.
* `else` runs only if the `try` block finished with no error.
* `finally` runs every time, whether or not an error happened. Use it for cleanup.

Keep the `try` block small. Put only the lines that can raise the error inside it, and move the rest to `else`.

## Exception flow

This diagram shows which block runs in each situation. The `finally` block is reached on both paths.

```mermaid
flowchart TD
    A[try block] --> B["Error raised?"]
    B -->|Yes| C[except block]
    B -->|No| D[else block]
    C --> E[finally block]
    D --> E
```

## Raising exceptions

Use `raise` to signal a problem from your own code. Choose the built-in exception that best describes it and include a helpful message.

```python
def set_age(age):
    if age < 0:
        raise ValueError(f"age cannot be negative: {age}")
    return age

try:
    set_age(-5)
except ValueError as error:
    print(error)  # age cannot be negative: -5
```

The `as error` part gives you the exception object so you can print its message.

## Custom exceptions

Define your own exception by subclassing `Exception`. A custom type lets callers catch exactly the problem they care about.

```python
class InsufficientFundsError(Exception):
    """Raised when a withdrawal exceeds the balance."""

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(f"need {amount - balance} more")
    return balance - amount

try:
    withdraw(50, 80)
except InsufficientFundsError as error:
    print("Cannot withdraw:", error)
```

## The with statement

Resources such as files must be closed when you are done. The **with statement** uses a **context manager** to guarantee cleanup, even if an error occurs inside the block.

```python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Hello, file!\n")

with open("notes.txt", encoding="utf-8") as file:
    print(file.read())
```

After the block ends, the file is closed automatically. This is the preferred way to open files.

## Quick check

Which block of a `try` statement runs whether or not an exception was raised?

1. `else`
2. `finally`
3. `except`

**Answer:** Option 2, because `finally` always runs, which makes it the right place for cleanup.
