---
title: Tools and Function Calling
summary: Define tools with clear schemas, execute the model's requests safely, and build a minimal tool loop in Python.
duration: 18
order: 2
---

# Tools and Function Calling

A model alone can only produce text. **Tools** are ordinary functions that let an agent read data and take actions. This lesson shows how to describe tools, run them, and feed results back to the model.

## What function calling means

In **function calling**, you tell the model which tools exist. Instead of answering in prose, the model can reply with a structured request such as "call `get_weather` with city set to Paris".

The model never runs anything itself. Your code receives the request, decides whether to execute it, runs the function, and sends the result back as a new message. The model then continues with that information.

```mermaid
sequenceDiagram
    participant U as User
    participant A as Your code
    participant M as Model
    participant T as Tool
    U->>A: Question
    A->>M: Messages and tool list
    M->>A: Request to call a tool
    A->>T: Run with arguments
    T->>A: Result
    A->>M: Result as a message
    M->>A: Final answer
```

## Anatomy of a tool schema

A tool is described to the model by a **schema**: a name, a description, and the parameters it accepts, usually written as JSON Schema.

```python {2-3}
get_order_schema = {
    "name": "get_order",
    "description": "Look up one order by its numeric ID. Returns status and items.",
    "parameters": {
        "type": "object",
        "properties": {
            "order_id": {"type": "integer", "description": "The order number"},
        },
        "required": ["order_id"],
    },
}
```

Exact field names differ between providers, so check your provider's documentation. The ideas stay the same: a name, a description, and typed parameters.

## Writing good descriptions

The model decides which tool to call by reading names and descriptions, so they are effectively prompts.

| Weak | Stronger |
| --- | --- |
| `search`: "Searches" | `search_orders`: "Search orders by customer email. Use when the user asks about past purchases." |
| `id` parameter, no description | `order_id`: "Integer order number, for example 1042" |
| One tool that does everything | Several small tools with one clear purpose each |

State what the tool returns and when to use it. Prefer few, well-separated tools, because many overlapping tools make wrong choices more likely.

## Structured arguments

The model produces arguments as data, typically a JSON object. Treat them as **untrusted input**, because the model can make mistakes or be manipulated.

Validate before acting: check required fields, types, and allowed ranges. Prefer enumerated values over free text where possible, for example `"status": {"enum": ["open", "closed"]}`. Validation also gives you precise error messages to return when the model gets it wrong.

## Executing tools

Keep a registry that maps tool names to Python functions.

```python
def get_order(order_id: int) -> dict:
    orders = {1042: {"status": "on hold", "reason": "payment failed"}}
    if order_id not in orders:
        raise ValueError(f"No order with id {order_id}")
    return orders[order_id]

TOOLS = {"get_order": get_order}
```

Using a dictionary means the model can only trigger functions you chose to expose. Never pass a model-provided name to `eval`, `getattr` on arbitrary modules, or a shell.

## Returning results and errors

Whatever the tool produces must go back to the model as text. Returning errors, not crashing, lets the model recover.

```python {4-7}
def run_tool(name, args):
    if name not in TOOLS:
        return f"Error: unknown tool '{name}'"
    try:
        return TOOLS[name](**args)
    except Exception as exc:
        return f"Error: {exc}"
```

If the model passes a missing order, it sees "No order with id 9999" and can ask the user or try another approach. Keep error messages short and actionable, and avoid leaking internal details such as stack traces or credentials.

## A minimal tool loop

This loop combines everything. We assume `call_model(messages)` returns a dictionary: either `{"type": "final", "content": ...}` or `{"type": "tool_call", "tool": ..., "args": ...}`.

```python
def run_agent(question, max_steps=6):
    messages = [{"role": "user", "content": question}]
    for _ in range(max_steps):
        step = call_model(messages)
        if step["type"] == "final":
            return step["content"]
        result = run_tool(step["tool"], step["args"])
        messages.append({"role": "assistant", "content": f"called {step['tool']}"})
        messages.append({"role": "tool", "content": str(result)})
    return "Stopped: step limit reached"
```

This shape is hypothetical. Real providers define their own message formats, but they follow this request, execute, report cycle.

## Design tips for reliable tools

A few habits prevent most tool problems.

- **Make tools idempotent** when possible, so a retried call does not duplicate an action.
- **Return only what is needed.** Huge outputs waste context and hide the useful part.
- **Separate read from write.** Reading an order is safer than refunding one, and can be allowed more freely.
- **Set timeouts** so a slow tool cannot stall the whole loop.
- **Return stable, structured output** such as dictionaries with predictable keys.

## Quick check

A model asks to call `get_order` with `order_id` set to `"banana"`. What should your code do?

1. Pass it to the function and let the program crash
2. Validate the arguments and return a clear error message to the model
3. Silently ignore the request and stop the loop

**Answer:** Validate and return a clear error, because model-produced arguments are untrusted and a specific message lets the model correct itself.
