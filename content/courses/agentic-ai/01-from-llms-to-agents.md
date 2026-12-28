---
title: "From LLMs to Agents"
summary: "Explain what a language model does and where it falls short, define what makes a system an agent, and decide when a plain workflow is the better design."
duration: 15
order: 1
---

# From LLMs to Agents

A language model, on its own, is a text-in, text-out function. It cannot open a file, check a calendar, or run a calculation unless something around it makes that possible. An **agent** is the system you build around a model so it can pursue a goal by taking actions and reacting to the results. Understanding that difference tells you what agents can do, why they sometimes fail, and when you should not build one at all.

## What you will learn

- Describe what a language model does and why its context window and training limit what it can do alone.
- Name the five parts of an agent: goal, loop, tools, memory, and environment.
- Draw and explain the perceive-decide-act loop.
- Choose between a fixed workflow and an agent for a given task.
- Run a minimal agent loop with a mock model and read its output step by step.
- Recognize two common failure modes, runaway loops and hallucinated actions, and guard against them.

## What a language model does

A **language model** is a program that predicts which piece of text is likely to come next. The pieces are called **tokens**: short chunks such as whole words, parts of words, or punctuation. Given the tokens so far, the model produces a probability for each possible next token, one is chosen, and the process repeats until the reply is complete.

The real thing is far larger, but you can see the idea in a tiny version that only counts which word followed which in a sample sentence.

```python
from collections import Counter, defaultdict

text = "the cat sat on the mat the cat ate the fish".split()
table = defaultdict(Counter)
for current, following in zip(text, text[1:]):
    table[current][following] += 1

print(table["the"])
print(table["the"].most_common(1)[0][0])
```

```text
Counter({'cat': 2, 'mat': 1, 'fish': 1})
cat
```

After the word "the", this toy model has seen "cat" twice and "mat" and "fish" once each, so "cat" is the most likely continuation. A real model uses far more context than one previous word, but the job is the same: continue the text plausibly.

## The context window

A model does not remember earlier conversations by itself. Everything it can use for one prediction must be placed in its input, and that input has a fixed maximum size called the **context window**, measured in tokens. The window holds your instructions, the conversation so far, any documents you paste in, and the reply being written.

Think of the window as a desk of limited size. Only what fits on the desk can be used for the next step. If a task needs more material than fits, something must be left off, summarized, or fetched later. Each new call also starts with a clean desk: the model keeps nothing between calls unless the surrounding program puts it back into the input.

This is why the words "the model remembers" are slightly misleading. The application stores the history and sends it again each time. Whenever you read about agent memory in this course, remember that it is built outside the model.

## Limits of a model on its own

Because a model continues text plausibly, it has predictable weak spots. These are not bugs in one product. They follow from how the technique works.

- **No actions.** A model can write the words "I have emailed Sam", but it has not sent anything. Words are all it produces.
- **Fixed knowledge.** What it learned came from training data gathered up to some point. It cannot know about events or private data it never saw.
- **Plausible but wrong output.** Fluent text is not the same as true text. A model can state an invented fact confidently. This is often called **hallucination**.
- **Weak exact work.** Long arithmetic, precise counting, and exact lookups are tasks where a calculator or database is more dependable than a guess.
- **Limited context.** Large jobs may not fit in one window.

The next sections show how an agent works around these limits: not by changing the model, but by surrounding it with tools and a loop.

## What makes a system an agent

A system is an agent when it pursues a **goal** by repeatedly choosing actions, using what it observes to decide what to do next. Five parts appear in almost every design.

| Part | What it is | Example |
|---|---|---|
| Goal | The outcome to achieve, stated in the input | "Find the cheapest train and summarize it" |
| Loop | The repeated cycle of observing, deciding, acting | Run until done or stopped |
| Tools | Functions the model may ask the program to run | Search, calculator, file reader |
| Memory | What is carried from one step to the next | The history of actions and results |
| Environment | The outside world the tools touch | A website, a folder, a database |

The key word is **choosing**. In a normal program, the developer decides the order of steps in advance. In an agent, the model decides at run time which step comes next, based on what just happened. That freedom is the source of both its flexibility and its risk.

## The perceive-decide-act loop

The core of every agent is a cycle. The agent **perceives** by reading the goal and any new results, **decides** what to do next, and **acts** by calling a tool or finishing. The result of the action becomes the next thing it perceives.

```mermaid
flowchart LR
    A["Goal and history"] --> B["Perceive<br/>read new information"]
    B --> C["Decide<br/>model picks next step"]
    C --> D{"Done?"}
    D -->|"no"| E["Act<br/>run a tool"]
    E --> F["Environment"]
    F -->|"result"| A
    D -->|"yes"| G["Final answer"]
```

Follow the arrows clockwise. The loop only exits through the diamond: either the model says it is done, or the surrounding program stops it. Notice that the tool result goes back into the history, so the next decision can use it. Without that feedback arrow you would have a one-shot script, not an agent.

## A minimal agent loop

Now we turn the diagram into code. The model here is a **mock model**: a plain function that returns a fixed decision so the example runs offline and gives the same output every time. It stands in for a real model, which would read the history and choose an action itself.

```python
def calculator(expression):
    left, right = expression.split(" * ")
    return str(int(left) * int(right))

TOOLS = {"calculator": calculator}

def mock_model(history):
    last = history[-1]
    if last["role"] == "user":
        return {"action": "calculator", "input": "2481 * 3907"}
    return {"action": "finish", "input": f"The product is {last['content']}."}

def run_agent(goal, max_steps=5):
    history = [{"role": "user", "content": goal}]
    for step in range(1, max_steps + 1):
        decision = mock_model(history)
        print(f"step {step}: {decision['action']}({decision['input']!r})")
        if decision["action"] == "finish":
            return decision["input"]
        result = TOOLS[decision["action"]](decision["input"])
        history.append({"role": "tool", "content": result})
    return "stopped: step limit reached"

print(run_agent("What is 2481 * 3907?"))
```

## Reading the run

```text
step 1: calculator('2481 * 3907')
step 2: finish('The product is 9693267.')
The product is 9693267.
```

Walk through it. The history starts with only the user's goal, so the mock model asks for the calculator. The program looks the action up in `TOOLS`, runs it, and appends the result to the history. On the second pass the last message is a tool result, so the model chooses `finish` and the loop returns.

Three details matter in every real agent. The history is the agent's memory, so growing it is how information flows between steps. The `TOOLS` dictionary is the complete list of things the agent can do. And `max_steps` is a safety limit: the loop cannot run forever even if the model never says it is done. We return to that limit shortly.

## Workflows versus agents

A **workflow** is a fixed sequence of steps written by a developer. A model may be used inside some steps, for example to summarize a document, but the path itself never changes. An agent differs because the model controls the path.

```mermaid
flowchart TB
    subgraph W["Workflow: path fixed by code"]
        W1["Fetch text"] --> W2["Model summarizes"] --> W3["Save result"]
    end
    subgraph G["Agent: path chosen at run time"]
        G1["Model decides"] --> G2{"Which tool?"}
        G2 --> G3["Search"]
        G2 --> G4["Read file"]
        G2 --> G5["Finish"]
        G3 --> G1
        G4 --> G1
    end
```

The workflow on top is predictable: the same steps run every time, so you can test them one by one. The agent below can take different routes for different inputs, which helps when you cannot list the steps ahead of time, but it is harder to predict and to debug.

## When a fixed pipeline is better

Start with the simplest design that works. A workflow is usually the better choice when the steps are known and stable, because it is cheaper, faster, and easier to test. Extra model calls cost time and money, and every decision the model makes is another place for an error.

| Situation | Better fit |
|---|---|
| Steps are known in advance and rarely change | Workflow |
| Errors are expensive and must be predictable | Workflow |
| Task is a single transformation, such as classify or summarize | Single model call |
| Steps depend on what is found along the way | Agent |
| The set of useful actions is large and the order is unclear | Agent |

A good habit is to climb a ladder only when forced: try one model call, then a fixed workflow, and use an agent only if the task truly needs run-time decisions. Many tasks that sound like agent problems turn out to be three fixed steps.

## Levels of autonomy

Autonomy is not all or nothing. It describes how much the system may do without a person checking. Choosing the level is a design decision you make per task, based on how costly a mistake would be.

```mermaid
flowchart LR
    L1["Level 1<br/>Suggests only"] --> L2["Level 2<br/>Acts after approval"]
    L2 --> L3["Level 3<br/>Acts, human reviews results"]
    L3 --> L4["Level 4<br/>Acts alone within limits"]
```

At the first level the system only proposes, and a person does everything. At the second, it can act, but each action waits for a yes. At the third, it acts and a person reviews afterward. At the fourth, it runs by itself inside strict limits. Moving right saves human time but raises the cost of a wrong action, so higher autonomy should be earned with testing and narrow permissions, not assumed.

## Failure mode: runaway loops

Because the model chooses each step, nothing forces it to stop. A model can keep searching for the same thing, retry a failing action unchanged, or bounce between two steps. This is a **runaway loop**. It wastes time and money and, if the actions have side effects, can cause real damage.

Two cheap defenses catch most cases. A hard **step limit** ends the run after a fixed number of iterations, as `max_steps` did above. A **repeat check** notices when the same action with the same input is requested twice and stops or changes approach. Neither is smart, and that is the point: they are simple rules in ordinary code that do not depend on the model behaving well.

## Failure mode: hallucinated actions

A model may ask for a tool that does not exist, or pass inputs that make no sense. This is a **hallucinated action**. Your program must never trust the model's request blindly. It should check the tool name against the list of allowed tools before running anything.

```python
def looping_model(history):
    return {"action": "search", "input": "weather"}

def hallucinating_model(history):
    return {"action": "teleport", "input": "Paris"}

def guarded_run(model, tools, goal, max_steps=4):
    history = [{"role": "user", "content": goal}]
    seen = set()
    for _ in range(max_steps):
        decision = model(history)
        key = (decision["action"], decision["input"])
        if key in seen:
            return f"stopped: repeated action {key}"
        seen.add(key)
        if decision["action"] not in tools:
            return f"stopped: unknown tool {decision['action']!r}"
        result = tools[decision["action"]](decision["input"])
        history.append({"role": "tool", "content": result})
    return "stopped: step limit reached"

tools = {"search": lambda query: "no useful result"}
print(guarded_run(looping_model, tools, "Find the weather"))
print(guarded_run(hallucinating_model, tools, "Go to Paris"))
```

```text
stopped: repeated action ('search', 'weather')
stopped: unknown tool 'teleport'
```

The first model repeats itself, and the repeat check catches it on the second step. The second invents a tool, and the allow-list check refuses it. In a real system you would usually report the problem back to the model so it can correct itself, but the guard must always exist in your code.

## Common mistakes

- **Building an agent when a workflow would do.** If you can write the steps down, write them as code. Add autonomy only where the path truly varies.
- **Treating the model as the whole system.** The model only predicts text. Reliability comes from the loop, the tools, and the checks around it.
- **No stopping rule.** Always set a step limit and a repeat check. Never rely on the model to decide to stop.
- **Running whatever the model asks for.** Validate that the requested tool exists and that its inputs make sense before executing.
- **Assuming the model remembers.** If information is not in the input for this call, the model does not have it. Store and resend what matters.

## Quick check

1. Why does a model need a program around it to do something like send an email?

**Answer:** A model only produces text. Sending an email is an action in the outside world, so a program must read the model's request and run a tool that actually does it.

2. Name the five parts of an agent.

**Answer:** Goal, loop, tools, memory, and environment.

3. What is the difference between a workflow and an agent?

**Answer:** In a workflow, developer code fixes the order of steps. In an agent, the model chooses the next step at run time based on what it observes.

4. Give two cheap protections against a runaway loop.

**Answer:** A hard step limit, and a check that stops when the same action with the same input repeats.

5. When is a fixed pipeline the better choice?

**Answer:** When the steps are known and stable, or when predictability, cost, and easy testing matter more than flexibility.

## Key takeaways

- A language model predicts likely next tokens from the text in its context window and keeps nothing between calls on its own.
- Alone, a model cannot act, has fixed knowledge, and can produce fluent but wrong text.
- An agent is a goal, a loop, tools, memory, and an environment wrapped around a model that chooses actions at run time.
- The perceive-decide-act loop feeds each result back into the history so the next decision can use it.
- Prefer a single call or a fixed workflow when the steps are known; use an agent only when the path must be decided as the task unfolds.
- Autonomy comes in levels, and higher levels need narrower permissions and stronger testing.
- Guard every agent with a step limit, a repeat check, and a check that requested tools exist.
