---
title: "Classes and Error Handling"
summary: "Model things with classes, inheritance, composition, and dataclasses, then handle failures cleanly with exceptions, custom errors, and context managers."
duration: 10
order: 4
---

# Classes and Error Handling

Functions and containers take you a long way, but sooner or later your program needs to model things: accounts, tasks, players, shapes. A **class** bundles the data of a thing together with the actions that apply to it. Programs also meet problems they did not plan for, such as bad input, missing files, or a failed calculation. Python's exception system lets you deal with those problems in an orderly way instead of crashing. This lesson covers both ideas, because well-designed classes and good error handling work together.

## What you will learn

- Define classes with `__init__`, attributes, and methods, and create objects from them.
- Customize behavior with dunder methods such as `__repr__` and `__eq__`.
- Reuse code with inheritance, and explain when composition is a better choice.
- Write concise data-holding classes with `@dataclass`.
- Handle errors with `try`, `except`, `else`, and `finally`, and raise your own exceptions.
- Manage resources with context managers, and compare EAFP with LBYP styles.

## Classes and objects

A **class** is a blueprint. An **object** (also called an **instance**) is one thing built from that blueprint. A blueprint for an account describes what every account has (an owner, a balance) and can do (deposit money). Each object you create from it has its own values.

The special method `__init__` runs automatically when you create an object. Its first parameter, conventionally `self`, is the object being built, so `self.owner = owner` stores data on that particular object. Data stored on an object is called an **attribute**. Functions defined inside the class are **methods**, and Python passes the object in as `self` whenever you call one.

```python
class Account:
    bank_name = "Python Bank"

    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

acct = Account("Ada", 100)
other = Account("Bo")
print(acct.deposit(50), other.balance)
print(acct.bank_name, other.bank_name)
print(type(acct).__name__, isinstance(acct, Account))
```

```text
150 0
Python Bank Python Bank
Account True
```

`bank_name` is a **class attribute**, shared by all instances. `owner` and `balance` are **instance attributes**, separate for each object. Depositing into `acct` did not touch `other`.

## Dunder methods: customizing behavior

Methods with double underscores on both sides, called **dunder** (double underscore) or special methods, let your objects plug into Python's built-in behavior. You rarely call them directly. Python calls them for you when you print an object, compare two objects, or use an operator.

If you print an object of a plain class, you get something like `<__main__.Account object at 0x...>`, which is useless. Defining `__repr__` fixes this: it returns an unambiguous string, ideally one that looks like the code that would build the object. Defining `__eq__` decides what `==` means. Without it, two separate objects are never equal, even with identical data.

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)

p, q = Point(1, 2), Point(1, 2)
print(p, p == q, p is q, p + Point(3, 4))
print([p, q])
```

```text
Point(1, 2) True False Point(4, 6)
[Point(1, 2), Point(1, 2)]
```

Returning `NotImplemented` from `__eq__` tells Python "I do not know how to compare with that type", letting it try other options. The list display shows that `__repr__` is also used inside containers. One subtlety: once you define `__eq__`, Python stops making your objects hashable, so they cannot go into sets or serve as dictionary keys unless you also define `__hash__`. Also available: `__str__` for a friendly display string, `__len__`, `__lt__`, and many more.

## Inheritance

**Inheritance** lets a new class start from an existing one. The existing class is the **parent** (or base class); the new one is the **child** (or subclass). The child receives all the parent's attributes and methods, and can add new ones or **override** existing ones.

```mermaid
classDiagram
    class Animal {
        +name
        +speak()
        +intro()
    }
    class Dog {
        +speak()
    }
    class Cat {
        +indoor
        +speak()
    }
    Animal <|-- Dog
    Animal <|-- Cat
```

The arrows point from child to parent, read as "is a". A Dog is an Animal. Both children override `speak`, while `intro` is inherited unchanged.

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

    def intro(self):
        return f"{self.name} says {self.speak()}"

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def __init__(self, name, indoor=True):
        super().__init__(name)
        self.indoor = indoor

    def speak(self):
        return "Meow"
```

```python
for pet in (Animal("Generic"), Dog("Rex"), Cat("Tom")):
    print(pet.intro())
print(issubclass(Dog, Animal), isinstance(Cat("x"), Animal))
```

```text
Generic says ...
Rex says Woof
Tom says Meow
True True
```

## Inheritance in depth: super and polymorphism

Notice that `intro` calls `self.speak()`. Python looks up `speak` on the actual object's class, so a Dog's `intro` uses the Dog version. This is **polymorphism**: the same call does the right thing for different types, and the code that loops over pets does not need to know which kind each is.

In `Cat`, `super().__init__(name)` calls the parent's `__init__` so the parent's setup still happens, before the child adds its own `indoor` attribute. Forgetting `super().__init__` is a common bug: the parent's attributes never get created.

Inheritance is powerful but easy to overuse. Deep hierarchies are hard to follow, because behavior is scattered across many files. Use inheritance only for a true "is a" relationship where the child can stand in anywhere the parent is expected. If you only want to reuse some code, there is a gentler tool: composition.

## Composition: has-a instead of is-a

**Composition** builds a class by holding other objects as attributes. A Car is not a kind of Engine; a Car has an Engine. The car delegates engine work to its engine object.

```mermaid
classDiagram
    class Car {
        +engine
        +start()
    }
    class Engine {
        +start()
    }
    Car *-- Engine : has a
```

The filled diamond means the Car owns its Engine as a part. Changing how engines work needs no change to the Car's own design, and you can swap in a different engine.

```python
class Engine:
    def start(self):
        return "engine on"

class Car:
    def __init__(self):
        self.engine = Engine()

    def start(self):
        return f"car: {self.engine.start()}"

print(Car().start())
```

```text
car: engine on
```

A useful rule: prefer composition, and reach for inheritance only when the "is a" relationship is genuine. Composition keeps classes small and loosely connected, which makes them easier to test and change.

## Dataclasses

Many classes mainly hold data. Writing `__init__`, `__repr__`, and `__eq__` by hand for each is repetitive. The `@dataclass` **decorator** (a function that modifies a class) generates them from a list of annotated fields.

```python
from dataclasses import dataclass, field

@dataclass
class Task:
    title: str
    priority: int = 1
    tags: list = field(default_factory=list)

t = Task("write")
print(t)
print(t == Task("write"))
t2 = Task("test", 3, ["qa"])
print(t2.priority, t2.tags)
```

```text
Task(title='write', priority=1, tags=[])
True
3 ['qa']
```

Each field gets a type annotation (informational, as with function hints). Fields with defaults must come after fields without. For a mutable default such as a list, you must use `field(default_factory=list)`, which creates a fresh list for each object. This is the same trap as mutable default arguments, and dataclasses refuse the unsafe form with an error.

Adding `frozen=True` makes instances immutable and hashable, which suits small value types.

```python
@dataclass(frozen=True)
class Coord:
    x: int
    y: int

c = Coord(1, 2)
print(c, {c: "ok"})
```

```text
Coord(x=1, y=2) {Coord(x=1, y=2): 'ok'}
```

## Exceptions: try, except, else, finally

Things go wrong: the user types text where a number is expected, a file is missing, a network drops. When Python hits such a problem it **raises an exception**. If nothing handles it, the program stops with a traceback. A `try` statement lets you handle the problem and carry on.

```mermaid
flowchart TD
    A["Run the try block"] --> B{"Exception raised?"}
    B -->|"Yes"| C["Matching except block runs"]
    B -->|"No"| D["else block runs"]
    C --> E["finally block runs"]
    D --> E
    E --> F["Program continues"]
```

Follow both paths. The `except` block runs only if an error occurred. The `else` block runs only if the `try` block finished cleanly. The `finally` block runs in every case, even when a `return` or an unhandled error is involved, which makes it the place for cleanup.

```python
def parse_age(text):
    try:
        age = int(text)
    except ValueError:
        print("not a number:", text)
        return None
    else:
        print("parsed", age)
        return age
    finally:
        print("done with", repr(text))

parse_age("42")
parse_age("abc")
```

```text
parsed 42
done with '42'
not a number: abc
done with 'abc'
```

## Catching exceptions well

Catch **specific** exceptions. A bare `except:` or `except Exception:` swallows every problem, including bugs you did not expect, and hides them. Name the error you know how to handle, and let the others surface. You can list several `except` clauses, and Python uses the first matching one. Capture the error object with `as` to inspect it.

```python
def safe_ratio(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return float("inf")
    except TypeError as exc:
        return f"bad types: {type(exc).__name__}"

print(safe_ratio(1, 0), safe_ratio(6, 3), safe_ratio("a", 2))
```

```text
inf 2.0 bad types: TypeError
```

Keep the `try` block as small as possible: only the lines that can raise the error you are handling. A huge `try` block might catch an exception from a line you never intended to guard. Exceptions form a hierarchy: `ZeroDivisionError` is a kind of `ArithmeticError`, and nearly all exceptions inherit from `Exception`. Catching a parent class catches its children, so order specific handlers before general ones.

## Raising and custom exceptions

You raise an exception with `raise`. Do it when a function cannot do its job: bad arguments, a broken rule, an impossible state. Define your own exception by subclassing `Exception`, so callers can catch your specific problem and nothing else. Give it a descriptive name, and add attributes if callers need details.

```python
class InsufficientFunds(Exception):
    def __init__(self, needed, available):
        super().__init__(f"need {needed}, have {available}")
        self.needed = needed
        self.available = available

class Wallet:
    def __init__(self, balance):
        self.balance = balance

    def spend(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        if amount > self.balance:
            raise InsufficientFunds(amount, self.balance)
        self.balance -= amount
```

```python
wallet = Wallet(20)
for amount in (5, 50, -1):
    try:
        wallet.spend(amount)
    except InsufficientFunds as exc:
        print("short by", exc.needed - exc.available)
    except ValueError as exc:
        print("invalid:", exc)
    else:
        print("ok, left", wallet.balance)
```

```text
ok, left 15
short by 35
invalid: amount must be positive
```

To translate a low-level error into a meaningful one while keeping the original, use `raise ... from ...`, which records the cause. A bare `raise` inside an `except` block re-raises the current error unchanged.

```python
def load_count(text):
    try:
        return int(text)
    except ValueError as exc:
        raise RuntimeError(f"bad count {text!r}") from exc

try:
    load_count("x")
except RuntimeError as err:
    print(err, "| cause:", type(err.__cause__).__name__)
```

```text
bad count 'x' | cause: ValueError
```

## Context managers

Many resources must be released: files closed, locks freed, connections shut. Forgetting is easy, and errors in the middle make it worse. A **context manager** guarantees cleanup. You use one with a `with` statement, which calls setup when the block starts and cleanup when it ends, whether it ends normally or by exception.

```python
with open("notes.txt", "w") as f:
    f.write("hello\n")

with open("notes.txt") as f:
    print(f.read().strip())
print(f.closed)
```

```text
hello
True
```

The file is closed automatically, so `f.closed` is true after the block. This replaces a manual `try`/`finally` around `close()`. Under the hood, a context manager is any object with `__enter__` and `__exit__` methods.

```python
class Announce:
    def __enter__(self):
        print("enter")
        return self

    def __exit__(self, exc_type, exc, tb):
        print("exit", exc_type.__name__ if exc_type else "clean")
        return False

with Announce():
    print("body")
try:
    with Announce():
        raise KeyError("boom")
except KeyError:
    print("caught outside")
```

```text
enter
body
exit clean
enter
exit KeyError
caught outside
```

`__exit__` receives the exception details, if any, and returning `False` lets the error continue outward after cleanup. The standard library also offers `contextlib.contextmanager`, which turns a generator function with one `yield` into a context manager: the code before `yield` is setup and the code after is cleanup.

## EAFP versus LBYP

Python programmers talk about two styles. **LBYP** means "look before you leap": check conditions first, then act. **EAFP** means "easier to ask forgiveness than permission": just try the action, and handle the exception if it fails. Python usually favors EAFP.

```python
def port_lbyp(config):
    if "port" in config and config["port"].isdigit():
        return int(config["port"])
    return 80

def port_eafp(config):
    try:
        return int(config["port"])
    except (KeyError, ValueError):
        return 80

for cfg in ({"port": "8080"}, {}, {"port": "x"}):
    print(port_lbyp(cfg), port_eafp(cfg))
```

```text
8080 8080
80 80
80 80
```

Both produce the same answers, but EAFP is shorter and avoids repeating the rules for what counts as valid. It is also safer where things can change between the check and the action. If you test that a file exists and then open it, another program might delete it in between, so the "check" gave a false sense of safety. Trying to open it and handling `FileNotFoundError` has no such gap. LBYP is still right when the check is cheap and failing would be costly, or when the failure case is common and a clean check reads more clearly.

## Common mistakes

- **Using a bare `except:` or catching `Exception` everywhere.** It hides real bugs. Catch the specific errors you can handle.
- **Forgetting `self`.** Methods need `self` as their first parameter, and instance data must be set as `self.name = ...`. A plain `name = ...` inside a method just makes a local variable.
- **Forgetting `super().__init__()` in a subclass.** The parent's setup is skipped and its attributes do not exist.
- **Using a mutable default in a class.** A list default in a dataclass needs `field(default_factory=list)`, and a list as a class attribute is shared by every instance.
- **Putting too much inside `try`.** Wrap only the risky lines so you do not accidentally catch unrelated errors.

## Quick check

1. What is the difference between a class attribute and an instance attribute?

**Answer:** A class attribute belongs to the class and is shared by all instances. An instance attribute is set on `self` and is separate for each object.

2. What does `__repr__` do, and why is it useful?

**Answer:** It returns the developer-friendly string shown when you print an object in a list or in the REPL, making debugging much easier than the default object display.

3. When would you choose composition over inheritance?

**Answer:** When the relationship is "has a" rather than "is a", or when you only want to reuse some behavior. Composition keeps classes small and loosely coupled.

4. In `try`/`except`/`else`/`finally`, which blocks run when no error occurs?

**Answer:** The `try` block, then `else`, then `finally`. The `except` block is skipped.

5. What guarantee does a `with` statement give?

**Answer:** Cleanup in `__exit__` runs when the block ends, whether it finishes normally or raises an exception.

## Key takeaways

- A class is a blueprint, an object is an instance, and `__init__` sets up each instance's attributes.
- Dunder methods such as `__repr__` and `__eq__` make your objects behave like built-in types.
- Inheritance models "is a" and enables polymorphism; composition models "has a" and is often the simpler choice.
- `@dataclass` generates `__init__`, `__repr__`, and `__eq__` for data-holding classes.
- Handle specific exceptions, keep `try` blocks small, and use `finally` or `with` for cleanup.
- Raise exceptions when a function cannot do its job, and define custom exception classes for domain problems.
- Python usually prefers EAFP: try the operation and handle failure, rather than checking first.
