---
title: Planning, Memory, and Multi-Agent Systems
summary: Break goals into steps, give agents useful memory, and choose when multiple cooperating agents are worth their cost.
duration: 17
order: 3
---

# Planning, Memory, and Multi-Agent Systems

Simple tool loops handle short tasks. Longer tasks need a plan, a way to remember information, and sometimes several agents working together. This lesson covers each and the trade-offs involved.

## Planning and decomposition

Complex goals fail when attempted in one leap. **Decomposition** breaks a goal into smaller steps that are easier to complete and check.

For the goal "Prepare a summary of last month's failed payments", a plan might be:

1. Query payments with status "failed" for last month.
2. Group them by failure reason.
3. Write a short summary with counts.

Agents can plan in two ways. In **plan then execute**, the model writes the full plan first and then follows it. In **interleaved planning**, it chooses one step at a time and adjusts after each observation. Upfront plans are easier to inspect, while interleaved planning handles surprises better.

## A planning step in code

A simple pattern asks the model for a plan as data, then executes each step.

```python {4-5}
def plan_and_execute(goal):
    plan = call_model([{"role": "user", "content": f"List steps as JSON for: {goal}"}])
    results = []
    for step in parse_steps(plan):
        results.append(run_agent(step, max_steps=4))
    return results
```

Here `parse_steps` is a hypothetical helper that turns the model's JSON list into Python strings. Real code should validate the plan, since a model may return malformed output. It should also allow re-planning when a step fails.

## Short-term memory

An agent's **short-term memory** is the conversation so far: the goal, its past actions, and tool results. It lives in the model's **context window**, which has a fixed size limit.

As a task grows, the context fills up. Long tool outputs are the usual culprit. Common remedies include:

- Truncating or summarizing old tool results.
- Keeping a running summary in place of the full history.
- Storing large outputs elsewhere and passing only a reference or excerpt.

Everything in the window costs money and time on every call, so keep it focused.

## Long-term memory and retrieval

**Long-term memory** persists beyond a single run. Examples are user preferences, past decisions, or a company knowledge base. Because it cannot all fit in the context window, the agent **retrieves** only the relevant pieces.

```mermaid
flowchart LR
    A[Question] --> B[Search stored notes]
    B --> C[Top matching pieces]
    C --> D[Add to the prompt]
    D --> E[Model answers]
```

Retrieval often uses **embeddings**: numeric vectors that place similar text close together, so a search for "refund policy" finds documents about returns. This pattern is called **retrieval-augmented generation**. Retrieved text is data that can be wrong or outdated, so it should be treated with care.

## Memory comparison

| Aspect | Short-term | Long-term |
| --- | --- | --- |
| Where it lives | Model context window | External store, such as a database |
| Lifetime | One run or session | Across sessions |
| Size | Limited by context size | Very large |
| Access | Always visible to the model | Retrieved on demand |
| Main risk | Overflow and noise | Stale or irrelevant retrieval |

## Multi-agent patterns

Sometimes one agent is split into several, each with its own prompt and tools. Three patterns are common.

- **Orchestrator-worker**: a coordinating agent splits the task and delegates pieces to specialist workers, then combines their results.
- **Pipeline**: agents run in sequence, each passing output to the next, such as draft then review.
- **Peer debate or critique**: one agent produces work and another critiques it.

```mermaid
flowchart TD
    A[Orchestrator] --> B[Research worker]
    A --> C[Data worker]
    A --> D[Writing worker]
    B --> E[Combined result]
    C --> E
    D --> E
```

## Why use more than one agent?

Splitting work can help in specific cases:

- A narrow prompt and a small tool set make each agent more focused.
- Independent subtasks can run in parallel.
- Separate contexts keep one worker's long output from crowding out the others.
- A reviewer with fresh context may catch mistakes the author missed.

Multi-agent systems are not automatically smarter. Many tasks work well with one agent and good tools, so add agents only for a demonstrated need.

## Cost, latency, and reliability

Every extra agent is extra model calls, and mistakes can compound across hand-offs.

| Design choice | Cost | Latency | Reliability |
| --- | --- | --- | --- |
| Single agent, few steps | Low | Low | Easier to test |
| Plan then execute | Moderate | Moderate | Plans can be inspected |
| Orchestrator with workers | High | Lower if parallel, higher if sequential | More points of failure |

Set step limits, budgets, and timeouts, and measure whether added complexity actually improves results before keeping it.

## Quick check

An agent's task keeps failing because the conversation history has grown too long and filled with large tool outputs. What is the best first step?

1. Add more worker agents
2. Summarize or truncate old tool results to keep the context focused
3. Remove the goal from the prompt

**Answer:** Summarize or truncate old tool results, because the problem is context overflow, and trimming noise directly addresses it without extra cost.
