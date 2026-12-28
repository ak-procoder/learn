---
title: "Tools and Function Calling"
summary: "Describe tools to a model with names and JSON-schema-style parameters, validate and dispatch the calls it makes, and handle errors, retries, and side effects safely."
duration: 10
order: 3
---

# Tools and Function Calling

A model that can only write text becomes useful for real work the moment it can ask your program to do things: look up a record, run a calculation, create a file. The mechanism for this is usually called **function calling** or **tool use**. It looks magical from the outside, but it is a simple, well-defined conversation between your code and the model, and every safety property of an agent depends on how carefully you build your side of it.

## What you will learn

- Explain what a tool is and who actually runs it.
- Describe a tool with a name, a description, and JSON-schema-style parameters.
- Trace the request and response sequence between app, model, and tool.
- Validate arguments and return errors the model can learn from.
- Handle retries, idempotency, and side effects without causing duplicate actions.
- Apply least privilege when designing tools, and run a dispatch loop with a mock model.

## What a tool is

A **tool** is an ordinary function in your program that you have chosen to make available to the model. It might read a weather table, search documents, or send a message. The model never runs the function. It can only produce a structured request that says, in effect, "please call this function with these arguments." Your program decides whether to honor the request, runs the function itself, and reports the outcome back.

This split matters for safety. The model proposes, your code disposes. Everything the model can influence in the real world passes through a function you wrote and can inspect, limit, log, and refuse. If you remember one idea from this lesson, make it this: a model's tool call is an untrusted request, like input typed into a web form.

## Describing a tool

For the model to ask for a tool correctly, it needs a description in the input. A good tool description has three parts: a **name**, a plain-language **description** of what it does and when to use it, and a **parameter schema** that lists each argument, its type, and which are required. The schema is usually written in a JSON-schema style, a standard way to describe the shape of JSON data.

```json
{
  "name": "get_weather",
  "description": "Return the current temperature in Celsius for a known city.",
  "parameters": {
    "type": "object",
    "properties": {
      "city": {"type": "string", "description": "City name, for example Oslo"},
      "units": {"type": "string", "enum": ["celsius", "fahrenheit"]}
    },
    "required": ["city"]
  }
}
```

The exact wrapper format differs between systems, but the content is the same idea everywhere. Read it as a contract: the tool is called `get_weather`, it needs a string `city`, and `units` is optional but must be one of two listed values.

## Writing descriptions the model can use

The model chooses tools by reading their descriptions, so the descriptions are part of your program's logic, even though they are written in English. Vague text leads to wrong choices. Compare "Gets data" with "Return the current temperature in Celsius for a known city. Use only for weather questions."

Good descriptions state what the tool does, what it returns, and when not to use it. Names should be specific verbs: `search_orders` is clearer than `handle`. Describe each parameter with an example of a valid value, and use `enum` lists wherever only a few values are allowed, since that narrows what the model can send.

Keep the list of tools short. Every tool description takes space in the context window and gives the model one more option to confuse with another. If two tools overlap, either merge them or make the difference explicit in their descriptions.

## The request and response sequence

Function calling is a multi-step exchange. Your app sends the model the conversation plus the tool descriptions. The model replies either with text or with a tool call. If it is a tool call, the app runs the function and sends the result back as a new message. The cycle repeats until the model replies with plain text.

```mermaid
sequenceDiagram
    participant U as "User"
    participant A as "App"
    participant M as "Model"
    participant T as "Tool"
    U->>A: "How warm is it in Oslo?"
    A->>M: "Messages + tool descriptions"
    M-->>A: "Tool call: get_weather(city=Oslo)"
    A->>A: "Validate arguments"
    A->>T: "Run get_weather"
    T-->>A: "Result: 4 degrees"
    A->>M: "Messages + tool result"
    M-->>A: "Text: It is 4 C in Oslo"
    A->>U: "Final answer"
```

Read the diagram top to bottom. Notice that the model never talks to the tool directly: the app sits in the middle both times. Also notice the validation step, which belongs to your code, not the model. The model is called twice, so a single user question can cost several model calls.

## Validating arguments

Because a tool call is untrusted, check it before running anything. Validation answers three questions: do all required arguments exist, are there unexpected arguments, and does each value have the right type and allowed value? Here is a small validator that reads a schema like the one above.

```python
TYPES = {"string": str, "integer": int, "number": (int, float), "boolean": bool}

def validate(args, schema):
    errors = []
    props = schema["properties"]
    for name in schema.get("required", []):
        if name not in args:
            errors.append(f"missing required argument '{name}'")
    for name, value in args.items():
        if name not in props:
            errors.append(f"unexpected argument '{name}'")
            continue
        rule = props[name]
        if not isinstance(value, TYPES[rule["type"]]):
            errors.append(f"'{name}' must be {rule['type']}")
        elif "enum" in rule and value not in rule["enum"]:
            errors.append(f"'{name}' must be one of {rule['enum']}")
    return errors
```

With a schema that requires `city` and limits `units` to two values, a call with no city and a bad unit returns `["missing required argument 'city'", "'units' must be one of ['celsius', 'fahrenheit']", "unexpected argument 'zip'"]`. A valid call returns an empty list. In practice, many projects use an existing schema-validation library instead of writing one, but the logic is the same.

## Errors the model can learn from

When something fails, do not crash and do not hide it. Return a short, specific error message as the tool result. The model reads it on the next turn and can fix its request, for example by correcting a misspelled city. "Error" alone teaches nothing; "unknown city Osllo" lets the model self-correct.

Separate two kinds of failure. A **caller error** is a bad request, such as a missing argument. Retrying the identical call will always fail, so the model must change something. A **system error** is a temporary problem, such as a timeout. Retrying the identical call may succeed. Your messages should make clear which kind occurred.

```mermaid
flowchart TB
    A["Tool call fails"] --> B{"Kind of failure?"}
    B -->|"caller error"| C["Return specific message<br/>so the model changes the request"]
    B -->|"system error"| D{"Safe to repeat?"}
    D -->|"yes"| E["Retry with backoff and a cap"]
    D -->|"no"| F["Stop and report"]
```

Read the diagram from the top. The first question decides who must act: the model for a caller error, or your code for a system error. The second question, whether repeating is safe, is covered in the idempotency section below.

Never put secrets, stack traces, or internal paths into error text. The model sees everything you return, and that text can end up in logs or in answers shown to users.

## A tool-dispatch example

Now we put it together. The **dispatcher** looks up the tool by name, validates the arguments, runs the function, and turns every outcome into a dictionary that is safe to hand back to the model. The first part defines the tool and the dispatcher.

```python
def get_weather(city):
    data = {"Oslo": 4, "Cairo": 31}
    if city not in data:
        raise KeyError(f"unknown city {city}")
    return {"city": city, "celsius": data[city]}

REGISTRY = {"get_weather": {"fn": get_weather, "properties": ["city"], "required": ["city"]}}

def dispatch(call):
    entry = REGISTRY.get(call["name"])
    if entry is None:
        return {"error": f"no such tool: {call['name']}"}
    args = call["arguments"]
    missing = [k for k in entry["required"] if k not in args]
    extra = [k for k in args if k not in entry["properties"]]
    if missing or extra:
        return {"error": f"bad arguments: missing={missing} extra={extra}"}
    try:
        return {"result": entry["fn"](**args)}
    except KeyError as exc:
        return {"error": exc.args[0]}
```

## Running the dispatch loop

The second part adds a **mock model**: a fake, deterministic function standing in for a real model. It first asks for a misspelled city, reads the error, then retries with the right spelling, and finally answers in text. Add this below the code above.

```python
def mock_model(messages):
    last = messages[-1]
    if last["role"] == "user":
        return {"tool_call": {"name": "get_weather", "arguments": {"city": "Osllo"}}}
    if "error" in last["content"]:
        return {"tool_call": {"name": "get_weather", "arguments": {"city": "Oslo"}}}
    return {"text": f"It is {last['content']['result']['celsius']} C in Oslo."}

def run(goal, max_steps=4):
    messages = [{"role": "user", "content": goal}]
    for _ in range(max_steps):
        reply = mock_model(messages)
        if "text" in reply:
            return reply["text"]
        call = reply["tool_call"]
        outcome = dispatch(call)
        print("tool:", call["arguments"], "->", outcome)
        messages.append({"role": "tool", "content": outcome})
    return "gave up"

print(run("How warm is it in Oslo?"))
print(dispatch({"name": "delete_all", "arguments": {}}))
print(dispatch({"name": "get_weather", "arguments": {"town": "Oslo"}}))
```

```text
tool: {'city': 'Osllo'} -> {'error': 'unknown city Osllo'}
tool: {'city': 'Oslo'} -> {'result': {'city': 'Oslo', 'celsius': 4}}
It is 4 C in Oslo.
{'error': 'no such tool: delete_all'}
{'error': "bad arguments: missing=['city'] extra=['town']"}
```

The first two lines show a self-correcting retry: the error message gave the model what it needed. The last two lines show the dispatcher refusing an invented tool and a malformed call without running anything. Also note `max_steps`: the loop still needs a hard limit.

## Retries and timeouts

For temporary failures, your code, not the model, should usually do the retrying. A **retry** repeats a call that failed for a temporary reason, and **backoff** waits longer between attempts so a struggling service is not flooded. Always cap the number of attempts and set a timeout on each call.

```python
import time

def retry(fn, attempts=3, delay=0.01):
    for attempt in range(1, attempts + 1):
        try:
            return fn()
        except TimeoutError as exc:
            print(f"attempt {attempt} failed: {exc}")
            if attempt == attempts:
                raise
            time.sleep(delay * 2 ** (attempt - 1))

calls = {"n": 0}

def flaky():
    calls["n"] += 1
    if calls["n"] < 3:
        raise TimeoutError("slow server")
    return "ok"

print(retry(flaky))
```

```text
attempt 1 failed: slow server
attempt 2 failed: slow server
ok
```

The delay doubles after each failure. Only retry errors that can plausibly go away, never caller errors, and only when repeating the call is safe, which leads to the next idea.

## Idempotency and side effects

A **side effect** is any change a tool makes outside itself: sending a message, charging a card, deleting a file. A tool with no side effects, such as reading a value, is safe to repeat. A tool with side effects is dangerous to retry, because a timeout does not tell you whether the action happened.

An operation is **idempotent** if doing it twice has the same effect as doing it once. You can make risky tools idempotent by requiring an **idempotency key**, a unique label for one intended action. The tool remembers keys it has seen and ignores repeats.

```python
sent = {}

def send_receipt(order_id, idempotency_key):
    if idempotency_key in sent:
        return f"already sent (order {order_id})"
    sent[idempotency_key] = order_id
    return f"sent receipt for order {order_id}"

print(send_receipt(17, "receipt-17"))
print(send_receipt(17, "receipt-17"))
```

```text
sent receipt for order 17
already sent (order 17)
```

The second call is harmless. Without the key, a retry after a timeout could email the customer twice.

## Least-privilege tools

**Least privilege** means giving a tool only the access it needs and nothing more. A model can be wrong, confused, or manipulated by text it reads, so assume any tool might be called with bad input and limit the damage in advance.

| Risky design | Safer design |
|---|---|
| One `run_command` tool that accepts any text | Separate narrow tools such as `list_files` and `read_file` |
| A database tool with full read and write rights | A read-only tool limited to the tables it needs |
| A file tool that accepts any path | A tool that only opens files from an allowed list |
| A tool that always acts immediately | A tool that asks a person to approve irreversible steps |

An allow-list is the simplest guard. A file reader that checks names against a fixed set will refuse a request such as `../secrets.txt` instead of trying to open it, which is exactly the behavior you want when the request came from an untrusted source.

## Common mistakes

- **Trusting the model's arguments.** Always validate before running. A well-formed request is not necessarily a safe or correct one.
- **Vague tool descriptions.** If a human could not tell when to use a tool from its description, neither can the model. State purpose, return value, and limits.
- **Retrying unsafe actions.** Retrying a tool with side effects without an idempotency key risks duplicates. Retry only safe or idempotent calls.
- **Giving tools too much power.** A single all-purpose tool is convenient and dangerous. Prefer several narrow tools with minimal permissions.
- **Unhelpful or leaky errors.** Return specific, safe messages the model can act on, and never include secrets or internal details.

## Quick check

1. Who actually runs a tool: the model or your program?

**Answer:** Your program. The model only produces a structured request; your code validates it, runs the function, and returns the result.

2. What three parts make up a good tool description?

**Answer:** A name, a plain-language description of what it does and when to use it, and a parameter schema with types and required fields.

3. Why should an error message say what went wrong instead of just "error"?

**Answer:** The model reads the message on the next turn, so a specific message such as "unknown city Osllo" lets it correct its request.

4. What problem does an idempotency key solve?

**Answer:** It makes repeated calls safe. If a request is retried, the tool recognizes the key and does not repeat the side effect.

5. Give one example of applying least privilege to a tool.

**Answer:** Make a database tool read-only, or restrict a file tool to an allowed list of files instead of any path.

## Key takeaways

- A tool is a function in your program; the model only requests calls, and your code decides whether to run them.
- Describe each tool with a clear name, a purpose-and-limits description, and a typed parameter schema.
- A tool call travels app to model to app to tool and back, so one user question can involve several model calls.
- Treat model-produced arguments as untrusted input: validate type, presence, and allowed values first.
- Return specific, safe error messages so the model can correct itself, and retry only temporary failures with a cap and backoff.
- Make tools with side effects idempotent, for example with idempotency keys, so retries cannot duplicate actions.
- Design narrow, least-privilege tools with allow-lists and approval for irreversible steps.
