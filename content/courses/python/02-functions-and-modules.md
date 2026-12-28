---
title: "Functions and Modules"
summary: "Write reusable functions with parameters, defaults, and return values, understand scope, organize code into modules, and set up a project with a virtual environment."
duration: 15
order: 2
---

# Functions and Modules

Once programs grow past a few dozen lines, copying and pasting code becomes a trap: every bug must be fixed in many places, and nobody can see the big picture. Functions let you name a piece of logic and reuse it. Modules let you group related functions into files and share them across projects. Together they are how every real Python program, from a ten-line script to a large application, stays understandable.

## What you will learn

- Define and call functions with parameters, default values, keyword arguments, and return values.
- Predict which variable a name refers to using the LEGB scope rules.
- Document functions with docstrings and type hints.
- Accept flexible arguments with `*args` and `**kwargs`.
- Import modules, tour the standard library, and use `if __name__ == "__main__"`.
- Explain what virtual environments and `pip` do and why every project should have its own.

## Why functions exist

A **function** is a named block of code that takes inputs, does some work, and optionally gives back a result. Imagine you need to format a price in twenty places. If you write the formatting inline each time and later change the format, you must find and edit all twenty copies. With a function, you change one place.

Functions give you three benefits. They remove **duplication**, so each idea lives in exactly one spot. They provide **abstraction**: a caller only needs to know what a function does, not how, so you can think at a higher level. And they make code **testable**, because a function with clear inputs and outputs can be checked on its own.

A good function does one thing and has a name that says what. If you struggle to name a function without using the word "and", it probably does too much. Keep functions short enough to read at a glance. The rest of this lesson covers the mechanics of writing them well.

## Defining and calling a function

You define a function with `def`, a name, parentheses holding the **parameters** (the names for inputs), and a colon. The indented body runs each time the function is **called**. The values you pass in a call are **arguments**. The `return` statement hands a value back to the caller and ends the function immediately.

```python
def greet(name):
    return f"Hello, {name}!"

def shout(name):
    print(name.upper())

message = greet("Ada")
print(message)
result = shout("ada")
print(result)
```

```text
Hello, Ada!
ADA
None
```

Notice the difference between printing and returning. `greet` returns a string that the caller can store, reuse, or test. `shout` only prints, and because it has no `return`, Python makes it return `None` automatically, which is why `result` is `None`. Beginners often use `print` where they mean `return`, and then cannot use the result. As a rule, make functions return values and let the outermost code decide what to print.

Defining a function does not run its body. The body runs only when you call the function, and each call gets its own fresh set of local names.

## Parameters, defaults, and keyword arguments

Arguments can be passed by **position**, matching the order of the parameters, or by **keyword**, naming the parameter. A **default value** makes a parameter optional: if the caller omits it, the default is used.

```python
def make_tag(text, tag="p", cls=None):
    attr = f' class="{cls}"' if cls else ""
    return f"<{tag}{attr}>{text}</{tag}>"

print(make_tag("hi"))
print(make_tag("hi", "h1"))
print(make_tag("hi", cls="big", tag="span"))
```

```text
<p>hi</p>
<h1>hi</h1>
<span class="big">hi</span>
```

Keyword arguments make calls self-explanatory and let you skip optional parameters, so `make_tag("hi", cls="big")` works without mentioning `tag`. Parameters with defaults must come after those without. You can force callers to name an argument by placing a bare `*` before it in the parameter list, which is useful for flags that would be unreadable as a positional `True`.

Python also lets you return several values at once. It simply packs them into a tuple, which the caller can unpack.

```python
def min_max(values):
    return min(values), max(values)

low, high = min_max([4, 9, 1, 7])
print(low, high)
```

```text
1 9
```

## The mutable default trap

There is one famous trap with defaults. Python creates the default value **once**, when the function is defined, not each time it is called. With an immutable default such as a number or string, this is harmless. With a mutable default such as a list, every call shares the same list.

```python
def add_item(item, bucket=[]):
    bucket.append(item)
    return bucket

print(add_item("a"))
print(add_item("b"))

def add_item_safe(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket

print(add_item_safe("a"))
print(add_item_safe("b"))
```

```text
['a']
['a', 'b']
['a']
['b']
```

The first function surprises you: the second call sees the item from the first. The fix is the standard pattern shown in the second function. Use `None` as the default, and create a fresh list inside the function when the argument is `None`. Remember this whenever a default is a list, dictionary, or set. The rule connects to what you learned about names: the default list is one object, and every call attaches the same name to it.

## Scope and the LEGB rule

A name only exists in certain parts of your program, called its **scope**. When Python meets a name, it searches four places in order, known as **LEGB**: **L**ocal (inside the current function), **E**nclosing (any functions wrapped around it), **G**lobal (the module level), and **B**uilt-in (names like `len` and `print`). It uses the first match.

```mermaid
flowchart TD
    A["Name used in a function"] --> B["L: local scope"]
    B -->|"not found"| C["E: enclosing functions"]
    C -->|"not found"| D["G: module globals"]
    D -->|"not found"| E["B: built-ins"]
    E -->|"not found"| F["NameError"]
```

Read the diagram as a search that stops at the first hit. Only if all four fail do you get a `NameError`.

```python
x = "global"

def outer():
    x = "enclosing"
    def inner():
        x = "local"
        print(x)
    inner()
    print(x)

outer()
print(x)
```

```text
local
enclosing
global
```

Each `x` is a separate name in a separate scope. Assigning inside a function creates a local name and never changes an outer one.

## Changing outer names: global and nonlocal

Because assignment makes a name local, a function that tries to read a global and then assign it, as in `total += 1` with a module-level `total`, fails with an `UnboundLocalError`. Python sees the assignment, decides `total` is local, and then finds it has no value yet.

If you truly must rebind an outer name, declare it with `global` (for a module-level name) or `nonlocal` (for a name in an enclosing function).

```python
count = 0

def increment():
    global count
    count += 1

increment()
increment()
print(count)

def make_counter():
    total = 0
    def add(n):
        nonlocal total
        total += n
        return total
    return add

counter = make_counter()
print(counter(5), counter(2))
```

```text
2
5 7
```

The second example is a **closure**: the inner function `add` remembers `total` from its enclosing scope even after `make_counter` has returned. Still, prefer passing values in as arguments and returning results. Code that depends on globals is harder to test and reason about, because any function might change them.

## Docstrings and type hints

A **docstring** is a string literal placed first inside a function. It explains what the function does, and tools such as `help()` and editors display it. Write one short summary line, and add details about parameters and results when they are not obvious.

**Type hints** annotate the expected types of parameters and the return value. They are documentation for people and tools, and Python does not enforce them when the program runs.

```python
def area(width: float, height: float = 1.0) -> float:
    """Return the area of a rectangle."""
    return width * height

print(area(3, 4))
print(area.__doc__)
print(area.__annotations__)
print(area("ab", 2))
```

```text
12
Return the area of a rectangle.
{'width': <class 'float'>, 'height': <class 'float'>, 'return': <class 'float'>}
abab
```

The last line proves the point: passing a string did not raise an error, because the hints are not checked at runtime. A separate program called a type checker can read the hints and warn you before you run the code. Hints still pay off. They tell the reader what to pass, and they let editors offer better completion and catch mistakes early.

## Flexible arguments: *args and **kwargs

Sometimes you do not know in advance how many arguments a caller will pass. A parameter written `*args` collects extra positional arguments into a **tuple**. A parameter written `**kwargs` collects extra keyword arguments into a **dictionary**. The names `args` and `kwargs` are conventions; the stars do the work.

```python
def total(*numbers):
    return sum(numbers)

def show(**options):
    for key, value in options.items():
        print(key, "=", value)

print(total(1, 2, 3))
show(color="red", size=3)

values = [1, 2, 3]
settings = {"color": "blue", "size": 9}
print(total(*values))
show(**settings)
```

```text
6
color = red
size = 3
6
color = blue
size = 9
```

The stars also work in the other direction in a call. `total(*values)` **unpacks** a list into separate positional arguments, and `show(**settings)` unpacks a dictionary into keyword arguments. Use these for wrappers that pass arguments along to another function. For ordinary functions, explicit named parameters are clearer, because a reader can see what is accepted.

## Modules and imports

A **module** is simply a Python file. Its top-level names (functions, variables, classes) become available to other files through `import`. Modules prevent one enormous file and let you reuse code. A **package** is a folder of modules.

```python
import math
from math import sqrt as root

print(math.pi, root(16), math.floor(2.7))
```

```text
3.141592653589793 4.0 2
```

`import math` loads the module and keeps its names behind the prefix `math.`, which makes it clear where each name comes from. `from math import sqrt` brings a single name into your file, and `as` renames it. Avoid `from module import *`, which dumps unknown names into your file and can silently overwrite your own.

```mermaid
sequenceDiagram
    participant Main as main.py
    participant Cache as Loaded modules
    participant Disk as helpers.py
    Main->>Cache: import helpers
    Cache-->>Main: not loaded yet
    Main->>Disk: find and run the file once
    Disk-->>Cache: store module object
    Cache-->>Main: helpers is ready
```

The first import finds the file, runs it from top to bottom once, and stores the result. Later imports of the same module reuse the stored copy, so top-level code runs only once per program. To import your own module, put it where Python can find it, such as the same folder as your script.

## A tour of the standard library

Python is often described as "batteries included" because its **standard library** ships with the language. Before installing anything, check whether a built-in module already solves your problem.

| Module | What it does |
|---|---|
| `math`, `statistics` | Mathematical functions, averages, and spread |
| `random` | Random numbers and choices |
| `datetime` | Dates, times, and durations |
| `json`, `csv` | Reading and writing common data formats |
| `pathlib`, `os` | Working with files, folders, and the operating system |
| `collections` | Specialized containers such as `Counter` and `deque` |
| `re` | Regular expressions for pattern matching in text |
| `argparse`, `logging` | Command-line options and structured log messages |

```python
from collections import Counter
from pathlib import Path
import json
import statistics
import datetime

print(Counter("banana").most_common(2))
print(json.dumps({"name": "Ada", "langs": ["py"]}))
print(statistics.mean([2, 4, 9]))
print(datetime.timedelta(hours=36))
print(Path("notes") / "ideas.txt")
```

```text
[('a', 3), ('n', 2)]
{"name": "Ada", "langs": ["py"]}
5
1 day, 12:00:00
notes/ideas.txt
```

The last line shows macOS and Linux output; Windows uses a backslash. The `/` operator on a `Path` joins path pieces correctly for the current system, which avoids hand-built strings.

## The main guard

Every module has a built-in variable `__name__`. When you run a file directly, Python sets it to `"__main__"`. When another file imports it, `__name__` is the module's name instead. The common pattern lets one file serve as both a reusable module and a runnable script.

Suppose `tools.py` contains:

```python
def double(n):
    return n * 2

if __name__ == "__main__":
    print("running directly:", double(21))
```

```mermaid
flowchart TD
    A["Python loads tools.py"] --> B{"How was it started?"}
    B -->|"python3 tools.py"| C["__name__ is __main__"]
    B -->|"import tools"| D["__name__ is tools"]
    C --> E["Guard is true: demo code runs"]
    D --> F["Guard is false: only definitions load"]
```

Running `python3 tools.py` prints `running directly: 42`. Importing it from another file defines `double` and prints nothing. Without the guard, importing the module would run your demo code as an unwanted side effect. Put definitions at the top level and anything that does work inside the guard, typically in a function called `main()`.

## Virtual environments and pip

Beyond the standard library, thousands of third-party packages are available. The tool for installing them is **pip**, which downloads packages from an online index. Installing everything into one shared place causes trouble: project A needs one version of a library, while project B needs a different one, and both cannot be satisfied at once.

A **virtual environment** solves this. It is a private folder with its own copy of the Python interpreter setup and its own installed packages, used by exactly one project.

```mermaid
flowchart LR
    S["System Python"] --- A["Project A venv<br/>packages for A"]
    S --- B["Project B venv<br/>packages for B"]
```

The usual workflow creates the environment, activates it so that `python` and `pip` refer to it, installs what you need, and records the list in a file so others can recreate it.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install requests
pip freeze > requirements.txt
deactivate
```

The `source` line is for macOS and Linux. On Windows, run `.venv\Scripts\activate` instead. Later, `pip install -r requirements.txt` recreates the same set of packages. Keep `.venv` out of version control, but keep `requirements.txt` in it. When your terminal prompt shows the environment name, you know it is active.

## Common mistakes

- **Using a mutable default argument.** `def f(items=[])` shares one list across calls. Use `None` and create the list inside.
- **Printing instead of returning.** A function that only prints gives back `None`, so you cannot reuse its result. Return values and print at the edges.
- **Modifying a global without declaring it.** Assigning inside a function makes a local name. Pass values in and return results, or declare `global` deliberately.
- **Naming your file after a module you import.** A file called `random.py` or `math.py` in your folder can shadow the standard module and cause confusing errors. Choose different names.
- **Installing packages system-wide.** Always activate a virtual environment first so projects stay isolated.

## Quick check

1. What does a function return if it has no `return` statement?

**Answer:** It returns `None`.

2. In what order does Python look up a name, and what does LEGB stand for?

**Answer:** Local, Enclosing, Global, Built-in, stopping at the first match. If none matches, it raises `NameError`.

3. Why is `def f(x, items=[])` risky, and what is the fix?

**Answer:** The default list is created once and shared between calls. Use `items=None` and create a new list inside when `items is None`.

4. What does `if __name__ == "__main__":` do?

**Answer:** It runs the indented code only when the file is executed directly, not when it is imported as a module.

5. Why use a virtual environment for each project?

**Answer:** It keeps each project's packages and versions separate, so different projects do not conflict and dependencies can be reproduced.

## Key takeaways

- Functions remove duplication, give names to ideas, and make code testable; prefer returning values to printing them.
- Arguments can be positional or keyword; defaults make parameters optional, and mutable defaults must be avoided.
- Python resolves names by LEGB: local, enclosing, global, built-in.
- Docstrings document intent, and type hints describe types for readers and tools but are not enforced at runtime.
- `*args` collects extra positional arguments and `**kwargs` collects keyword arguments; the same stars unpack in calls.
- A module is a file; imports run it once and cache it, and the main guard separates reusable code from script behavior.
- Check the standard library first, and use a virtual environment with pip and a requirements file for everything else.
