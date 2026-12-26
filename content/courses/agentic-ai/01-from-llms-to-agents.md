---
title: From LLMs to Agents
summary: Define what an agent is, distinguish it from a plain model call or a fixed workflow, and decide when an agent is the wrong choice.
duration: 14
order: 1
---

# From LLMs to Agents

You have probably used a chat model: you send a message and get text back. An agent builds on that by letting the model take actions and react to what happens. This lesson explains the difference and when it matters.

## Starting point: a single model call

A language model call is a function from messages to a reply. It cannot look anything up, run code, or change anything on its own.

```python
messages = [{"role": "user", "content": "What is 2,481 * 3,907?"}]
reply = call_model(messages)
print(reply)
```

Here `call_model` is a hypothetical function that sends a list of messages to a model and returns its response. We use it throughout this course so the ideas stay independent of any vendor. A single call is stateless, limited to what the model already knows, and may get the arithmetic wrong.

## What is an agent?

An **agent** is a system in which a language model decides what to do next, in a loop, using tools, to reach a goal.

Four parts make an agent:

- **Model**: the reasoning component that chooses the next step.
- **Tools**: functions the model can request, such as search or a calculator.
- **Loop**: the cycle that runs steps until the work is done.
- **Goal**: the task that defines when to stop.

The key property is that the model, not your code, chooses the path. The sequence of steps is not fixed in advance.

## LLM, workflow, or agent

These three designs are often confused.

| Design | Who controls the steps | Example | Predictability |
| --- | --- | --- | --- |
| Single LLM call | Nobody, one step | Summarize this paragraph | High |
| Workflow | Your code, fixed path | Extract fields, then validate, then save | High |
| Agent | The model, at run time | Investigate why an order failed | Lower |

A **workflow** may call a model at several points, but the order is written by you. An agent decides the order itself. Many successful systems are workflows, and that is often the better choice.

## The perceive-reason-act loop

Every agent runs a cycle. It **perceives** the current state, **reasons** about what to do, and **acts**. The result of the action becomes the next observation.

```mermaid
flowchart LR
    A[Goal and context] --> B[Model reasons]
    B --> C["Finished?"]
    C -->|No| D[Call a tool]
    D --> E[Observe result]
    E --> B
    C -->|Yes| F[Final answer]
```

The loop ends when the model decides it has an answer, or when a safety limit such as a maximum step count is reached.

## A loop in miniature

Here is the skeleton in plain Python. The details of tool calling come in the next lesson.

```python {4-6}
def run_agent(goal, max_steps=5):
    messages = [{"role": "user", "content": goal}]
    for _ in range(max_steps):
        step = call_model(messages)
        if step["type"] == "final":
            return step["content"]
        result = run_tool(step["tool"], step["args"])
        messages.append({"role": "tool", "content": str(result)})
    return "Stopped: step limit reached"
```

Notice the `max_steps` limit. Without it, a confused agent could loop forever and spend money doing so.

## A concrete example

Suppose a user asks, "Why did order 1042 not ship?" An agent might:

1. Call `get_order(1042)` and see the status is "on hold".
2. Call `get_hold_reason(1042)` and see "payment failed".
3. Reply: "Order 1042 is on hold because its payment failed."

You never wrote that sequence. If the order had been on hold for an address problem, the agent would have taken a different path. That flexibility is the main benefit, and also the main source of risk.

## When not to use an agent

Agents add cost, latency, and unpredictability. Prefer something simpler when you can.

| Situation | Better choice |
| --- | --- |
| The steps are known and always the same | A workflow with fixed code |
| One question needs one answer | A single model call |
| Errors are very costly and must be exact | Deterministic code, with a model only for assistance |
| A rule-based or database query solves it | Plain software |

A good rule: start with the simplest design that works, and add autonomy only when the task truly needs open-ended decisions.

## What can go wrong

Because the model chooses actions, new failure modes appear.

- It may pick the wrong tool or pass bad arguments.
- It may loop without progress.
- It may confidently report success when a step failed.
- Each extra step multiplies cost and delay.

The rest of this course shows how to give agents tools, plan, remember, and then evaluate and secure them so these failures are manageable.

## Quick check

A nightly job always extracts invoice fields, checks them against a database, and saves the result. Which design is most appropriate?

1. An agent that decides the steps each night
2. A fixed workflow that may call a model for the extraction step
3. A single model call with no other code

**Answer:** A fixed workflow, because the steps never change, so autonomy would only add cost and unpredictability.
