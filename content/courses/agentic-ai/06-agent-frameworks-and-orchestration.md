---
title: "Agent Frameworks and Orchestration"
summary: "Compare orchestration styles, build and run a small graph-based workflow engine with checkpoints, understand how tools are shared through a common message format, and decide whether to build or adopt."
duration: 20
order: 6
---

# Agent Frameworks and Orchestration

Every agent you have met so far runs on the same few ingredients: a loop, tools, state, and a model. Once a project grows, you must decide how those pieces are wired together. That wiring is called **orchestration**, and **agent frameworks** are libraries that provide it ready-made. Knowing what orchestration really does lets you judge a framework calmly, or write a small one yourself.

## What you will learn

- List what a framework typically provides: loop, tool registry, state, retries, and tracing.
- Describe four orchestration styles: single loop, workflow graph, event-driven, and supervisor and worker.
- Build and run a small graph runner with nodes, edges, conditional routing, and shared state.
- Checkpoint a run and resume it after a failure without repeating finished steps.
- Explain how a client discovers and calls tools from servers through a common message format.
- Weigh building against adopting, and spot pitfalls such as hidden prompts and unbounded loops.

## What a framework gives you

A **framework** is a library that supplies the repeated parts of an agent so you write only what is specific to your task. The parts are the ones you have already built by hand in this course.

| Piece | What it does | Where you met it |
|---|---|---|
| Loop | Calls the model, handles its decision, repeats until done or stopped | From LLMs to Agents |
| Tool registry | Describes tools, validates arguments, dispatches calls | Tools and Function Calling |
| State | Holds the goal, history, and intermediate results | Planning and Memory |
| Retries and limits | Repeats temporary failures, caps steps and time | Tools and Function Calling |
| Tracing | Records each step for debugging | Evaluating and Securing Agents |

The value is not magic. A framework saves you from rewriting and re-debugging this plumbing, gives teammates a shared structure, and often adds conveniences such as saving state or running steps in parallel. If you can read the single-loop code from the first lesson, you already understand what is inside.

## What a framework costs

Every convenience has a price, and agent frameworks have a few recurring ones. The first is **abstraction**: when something goes wrong, you debug through someone else's layers instead of your own forty lines. The second is **hidden behavior**: a framework may add its own instructions to the prompt, rewrite messages, or retry on its own, and you must know where to look to see it.

The third is **coupling**. Your code takes on the framework's concepts, names, and update schedule. The fourth is **fit**: a framework is designed around certain patterns, and a task that does not match them can need awkward workarounds. Finally there is learning cost, since the team must learn the framework as well as the problem.

None of this means frameworks are bad. It means the decision should be made by comparing real costs to real savings, not by assuming that more structure is automatically better. Small agents with one loop and a few tools are often clearer without any framework.

## Single loop and workflow graph

**Orchestration styles** are the common ways to arrange control flow. The simplest is the **single loop**, which you have used since the first lesson: the model repeatedly picks the next action. Its strength is flexibility; its weakness is that the path lives inside the model's decisions, so it is harder to predict and test.

```mermaid
flowchart LR
    A["Model decides"] --> B{"Finished?"}
    B -->|"no"| C["Run tool"]
    C --> A
    B -->|"yes"| D["Answer"]
```

A **workflow graph**, also called a state machine, moves the path out of the model and into your code. You define nodes (steps) and edges (which step may follow which). Some edges are conditional: a function looks at the state and picks the next node. The model may be used inside nodes, but the overall route is explicit.

```mermaid
flowchart LR
    A["Classify"] --> B{"Type?"}
    B -->|"billing"| C["Billing step"]
    B -->|"repair"| D["Repair step"]
    C --> E["Reply"]
    D --> E
```

The graph is predictable: you can draw it, test each node alone, and see every possible path. The price is that anything not drawn cannot happen.

## Event-driven and supervisor styles

In an **event-driven** design, nothing runs in a fixed order. Components react to **events**, such as a message arriving or a task finishing, and may emit new events. Work waits in a queue, and handlers pick items up when they can. This suits long-running agents that must respond to many outside signals.

```mermaid
flowchart LR
    S["Event source"] --> Q["Event queue"]
    Q --> H1["Handler A"]
    Q --> H2["Handler B"]
    H1 -->|"emits event"| Q
    H2 -->|"emits event"| Q
```

In a **supervisor and worker** design, one component, the supervisor, splits a job and sends parts to specialized workers, as covered in the lesson on multi-agent systems. The supervisor decides who works next and merges what comes back.

```mermaid
flowchart TB
    U["Supervisor"] --> W1["Worker: research"]
    U --> W2["Worker: write"]
    W1 -->|"result"| U
    W2 -->|"result"| U
```

These styles mix freely. A supervisor can be a graph, a worker can be a single loop, and an event can start a graph. The useful question is always where the control decisions live: in the model, or in code you can read.

## Building a graph runner: the structure

A graph runner needs surprisingly little code. We will make one with three ideas. **Nodes** are functions that take the shared **state**, a plain dictionary, and return the new state. **Edges** say which node comes next, either as a fixed name or as a function that reads the state and returns a name. A special name `END` stops the run.

The class below stores nodes and edges and knows how to execute one step. Each node receives a copy of the state, and the step records which node ran in a trace.

```python
import json

END = "END"

class Graph:
    def __init__(self):
        self.nodes, self.edges = {}, {}

    def node(self, name, fn):
        self.nodes[name] = fn

    def edge(self, src, dst):  # dst: a node name, END, or a function state -> name
        self.edges[src] = dst

    def step(self, current, state):
        state = self.nodes[current](dict(state))
        state["trace"] = state.get("trace", []) + [current]
        target = self.edges[current]
        return (target(state) if callable(target) else target), state
```

Giving each node a copy and requiring it to return the new state makes ownership clear. A node cannot quietly change the dictionary another part is holding; what it returns is what the next node sees.

## Building a graph runner: nodes and routing

The `run` function repeats `step` until the route reaches `END`, with a hard step limit so a bad route cannot loop forever. Then we need nodes. This example is a draft-and-review workflow. The nodes are mocks: plain deterministic functions standing in for model calls. The first draft is deliberately too long, so the reviewer rejects it and the graph loops back.

```python
def run(graph, start, state, max_steps=20):
    current = start
    for _ in range(max_steps):
        if current == END:
            return state
        current, state = graph.step(current, state)
    raise RuntimeError(f"step limit {max_steps} reached")

def write(state):
    attempt = state.get("attempts", 0) + 1
    long = "Our shop offers repairs, fittings, and sales every day of the week"
    short = "We offer repairs and fittings daily"
    return {**state, "attempts": attempt, "draft": long if attempt == 1 else short}

def review(state):
    return {**state, "approved": len(state["draft"].split()) <= 8}

def publish(state):
    return {**state, "published": state["draft"]}

def after_review(state):
    if state["approved"]:
        return "publish"
    return "write" if state["attempts"] < 3 else END
```

The function `after_review` is the conditional edge. It reads the state and chooses between publishing, trying again, and stopping after three attempts. That attempt counter is a second guard against endless loops, next to `max_steps`.

## Running the graph

Now we register the nodes, add the edges, and run. This code goes below the previous block.

```python
g = Graph()
for name, fn in [("write", write), ("review", review), ("publish", publish)]:
    g.node(name, fn)
g.edge("write", "review")
g.edge("review", after_review)
g.edge("publish", END)

final = run(g, "write", {"topic": "shop intro"})
print(final["trace"])
print(final["attempts"], "attempts ->", final["published"])
```

```text
['write', 'review', 'write', 'review', 'publish']
2 attempts -> We offer repairs and fittings daily
```

The trace shows the path: write, review, rejected, write again, review again, publish. The same graph as a picture makes the loop visible.

```mermaid
stateDiagram-v2
    [*] --> write
    write --> review
    review --> publish: "approved"
    review --> write: "rejected, attempts left"
    review --> [*]: "rejected, no attempts left"
    publish --> [*]
```

Read the diagram as the contract of the workflow. Every path ends at the end marker, and the only loop is the rejected edge, which the attempt counter bounds. If you can draw your agent like this, you can test it.

## Checkpointing and resuming

A long run can fail halfway: a service goes down, a process restarts, a person closes the laptop. Without precautions you must start over, repeating slow model calls and possibly repeating actions with side effects. A **checkpoint** is a saved copy of the run's state plus the name of the next node. **Resuming** loads the checkpoint and continues from there.

For this to work, the state must be plain data that can be saved, such as numbers, strings, lists, and dictionaries, and it should be saved after each step. In the code below the "store" is just a dictionary holding a JSON string. In a real system it would be a file or a database, but the idea is identical.

Checkpointing does not make actions safe by itself. If a crash happens after a tool ran but before the checkpoint was written, a resumed run may repeat that step. So tools that change the outside world should still be idempotent, as described in the lesson on tools. Checkpoints save time and work; idempotency prevents duplicates.

```mermaid
sequenceDiagram
    participant R as "Runner"
    participant S as "Store"
    R->>R: "Run node"
    R->>S: "Save next node and state"
    R->>R: "Run node (fails)"
    Note over R,S: "Process stops"
    R->>S: "Load checkpoint"
    R->>R: "Continue from saved node"
```

## Resuming a run in code

We now replace `run` with a version that takes a store, saves after every step, and loads a checkpoint if one exists. We also wrap the nodes so we can count calls and simulate an outage in `publish`. The outage flag is a test device, like a mock model.

```python
def run(graph, start, state, store, max_steps=20):
    current = start
    if "checkpoint" in store:
        saved = json.loads(store["checkpoint"])
        current, state = saved["next"], saved["state"]
    for _ in range(max_steps):
        if current == END:
            return state
        current, state = graph.step(current, state)
        store["checkpoint"] = json.dumps({"next": current, "state": state})
    raise RuntimeError(f"step limit {max_steps} reached")

calls, outage = [], {"on": True}

def counted(fn):
    def wrapper(state):
        calls.append(fn.__name__)
        if fn is publish and outage["on"]:
            raise ConnectionError("publish service down")
        return fn(state)
    return wrapper
```

Next, build the graph from the wrapped nodes and run it twice with the same store: first with the outage, then after it ends.

```python
checked = Graph()
for fn in (write, review, publish):
    checked.node(fn.__name__, counted(fn))
checked.edge("write", "review")
checked.edge("review", after_review)
checked.edge("publish", END)

store = {}
try:
    run(checked, "write", {"topic": "shop intro"}, store)
except ConnectionError as exc:
    print("crashed:", exc)
print("calls so far:", calls)
print("saved next node:", json.loads(store["checkpoint"])["next"])

outage["on"] = False
final = run(checked, "write", {"topic": "shop intro"}, store)
print("calls after resume:", calls)
print("published:", final["published"])
```

```text
crashed: publish service down
calls so far: ['write', 'review', 'write', 'review', 'publish']
saved next node: publish
calls after resume: ['write', 'review', 'write', 'review', 'publish', 'publish']
published: We offer repairs and fittings daily
```

The crash happened in `publish`, and the checkpoint already said the next node was `publish`. On the second run, only `publish` ran again; `write` and `review` were not repeated. The second call to `run` passed the same starting state, but the saved state took priority.

## Standard ways to connect tools

Until now, each tool was a function inside your own program. As the number of tools grows, teams want tools built by others, running in separate processes, and reusable across agents. That calls for a standard. Several **tool-connection protocols** exist for this, and they share one shape: a **client** (the agent side) talks to one or more **servers** (which expose tools) using agreed-upon messages.

```mermaid
sequenceDiagram
    participant C as "Client (agent side)"
    participant S as "Server (exposes tools)"
    C->>S: "List the tools you offer"
    S-->>C: "Names, descriptions, parameter schemas"
    Note over C: "Client gives descriptions to the model"
    C->>S: "Call this tool with these arguments"
    S-->>C: "Result or error"
```

The key step is discovery. Instead of hard-coding every tool, the client asks each server what it offers, and the server answers with the same kind of description you wrote by hand earlier: a name, a purpose, and a parameter schema. The client then forwards the model's tool calls to the right server. Because the message format is common, a tool written once can be used by any client that speaks it.

This does not remove the safety rules. A tool from a server is still an outside dependency: review it, limit its permissions, and treat its results as untrusted text.

## An illustrative message exchange

The messages below are **illustrative only**. Real protocols define their own method names and fields, so treat these as a sketch of the idea rather than any specification. First the client asks for the list, and the server replies.

```json
{"id": 1, "method": "list_tools"}
```

```json
{"id": 1, "result": {"tools": [
  {"name": "get_temp",
   "description": "Temperature for a city",
   "parameters": {"type": "object",
                  "properties": {"city": {"type": "string"}},
                  "required": ["city"]}}
]}}
```

Then the client calls a tool and receives the outcome.

```json
{"id": 2, "method": "call_tool",
 "params": {"name": "get_temp", "arguments": {"city": "Oslo"}}}
```

```json
{"id": 2, "result": {"content": 4}}
```

Notice the `id`: each reply carries the id of the request it answers, so a client can keep several requests in flight and still match them up. Errors travel in the same envelope, in an `error` field instead of `result`.

## A toy client and servers

Here is a small in-process version so you can run the idea. Each "server" is a function that accepts a message dictionary and returns one. The toy uses the same invented method names as above. In real use the messages would travel over a connection, but the logic of discovery and dispatch is the same.

```python
def make_server(tools):
    def handle(message):
        method = message["method"]
        if method == "list_tools":
            result = {"tools": [{"name": n, "description": t["description"]}
                                for n, t in tools.items()]}
        elif method == "call_tool":
            params = message["params"]
            result = {"content": tools[params["name"]]["fn"](**params["arguments"])}
        else:
            return {"id": message["id"], "error": f"unknown method {method}"}
        return {"id": message["id"], "result": result}
    return handle

weather = make_server({"get_temp": {"description": "Temperature for a city",
                                    "fn": lambda city: {"Oslo": 4}.get(city)}})
notes = make_server({"add_note": {"description": "Save a note",
                                  "fn": lambda text: f"saved: {text}"}})
```

The client discovers tools from both servers, builds a registry, and calls one.

```python
registry = {}
for server in (weather, notes):
    reply = server({"id": 1, "method": "list_tools"})
    for tool in reply["result"]["tools"]:
        registry[tool["name"]] = server
print(sorted(registry))

call = {"id": 2, "method": "call_tool",
        "params": {"name": "get_temp", "arguments": {"city": "Oslo"}}}
print(registry["get_temp"](call))
print(notes({"id": 3, "method": "delete_everything"}))
```

```text
['add_note', 'get_temp']
{'id': 2, 'result': {'content': 4}}
{'id': 3, 'error': 'unknown method delete_everything'}
```

The registry maps each tool name to the server that owns it. An unknown method gets an error reply instead of a crash. A real client would also validate arguments against the schema before forwarding a call.

## Build or adopt

Whether to write your own orchestration or use a framework is a judgement call with no universal answer. The graph runner above is under thirty lines, so the real question is how much else you need.

| Factor | Leans toward building | Leans toward adopting |
|---|---|---|
| Complexity | One loop, a few tools, a simple graph | Many steps, parallel branches, long-running work |
| Team | One or two people who know the code | Several people who need a shared structure |
| Needs | Control and transparency matter most | You need saved state, tracing, and concurrency soon |
| Risk | You must see and test every prompt and step | You accept some indirection for speed |

A sensible path is to start with plain code, since it teaches you what the problem needs. Move to a framework when you notice yourself rebuilding the same plumbing: persistence, retries, tracing, and concurrency. If you adopt one, read how it builds prompts and handles errors before you depend on it. Adopting does not replace understanding; it only moves your understanding to a different layer.

## Portability and lock-in

**Lock-in** is the cost of leaving a tool once your code depends on it. With frameworks, it shows up as prompts, tool definitions, and state formats that only work inside one library. You cannot remove the risk entirely, but you can keep it small.

- Keep **prompts in your own files** as plain text templates, not buried in framework classes.
- Write **tool functions as ordinary code** with clear schemas, so any loop can call them.
- Keep **state as plain data** such as dictionaries or simple records that you can save and reload anywhere.
- Put the framework behind a **thin adapter** of your own, so only one file knows its details.
- Prefer **common message formats** for tools, since a tool that speaks a standard can move between clients.

The test is simple: if you had to swap the framework next month, how many files would change? If the answer is one or two, you have kept control. If it is every file, the framework owns your design.

## Common pitfalls

Three problems appear in framework-based and hand-built systems alike.

**Hidden prompts.** A framework may add system text, wrap tool results, or reformat messages. If you never read the final text sent to the model, you are debugging blind. Log the complete prompt of a run and read it at least once.

**Unbounded loops.** A loop that depends only on the model saying "done" may never end. Use a step limit, a time limit, and a repeat check, like the `max_steps` in the runner. Retries need caps too, and a graph with a loop edge needs a counter.

**Unclear state ownership.** If two nodes both write the same key, the last writer wins and bugs appear that depend on order. Decide which node owns each piece of state, document it, and keep state plain, saveable data. Our runner hands each node a copy and takes back a new state, which makes ownership explicit.

## Common mistakes

- **Adopting a framework before understanding the loop.** Without the basics, you cannot tell framework behavior from your own bugs. Build a small loop first, then compare.
- **Never reading the final prompt.** Hidden instructions change behavior. Log and inspect the exact text sent to the model.
- **No limits on loops and retries.** Always set step caps, attempt counters, and timeouts outside the model's control.
- **State that cannot be saved.** Keeping open connections or functions in state blocks checkpointing. Store plain data and rebuild live objects when resuming.
- **Letting the framework define your design.** Keep prompts, tools, and state in your own formats so you can change tools later.

## Quick check

1. Name three things a framework typically provides.

**Answer:** Any three of: the agent loop, a tool registry with validation, state handling, retries and limits, and tracing.

2. How does a workflow graph differ from a single loop?

**Answer:** In a graph, your code defines the nodes and the allowed routes, including conditional edges. In a single loop, the model decides the next action at run time.

3. Why did only `publish` run again after the crash in the checkpoint example?

**Answer:** The checkpoint stored the state and the name of the next node, so the resumed run loaded them and continued from `publish` instead of repeating earlier steps.

4. What is the purpose of tool discovery in a common message format?

**Answer:** The client asks each server which tools it offers and gets names, descriptions, and schemas, so tools do not have to be hard-coded and can be reused across clients.

5. Give two ways to reduce framework lock-in.

**Answer:** Keep prompts as plain templates in your own files, write tools as ordinary functions with schemas, keep state as plain data, or wrap the framework in a thin adapter.

## Key takeaways

- Orchestration is the wiring of the loop, tools, state, retries, and tracing; a framework packages those parts and charges in abstraction, hidden behavior, and coupling.
- Four common styles are single loop, workflow graph, event-driven, and supervisor and worker; the key question is whether control decisions live in the model or in readable code.
- A graph runner needs only nodes that return new state, edges that may be conditional, an end marker, and hard limits.
- Checkpointing saves the state and the next node after each step so a failed run can resume, but side-effecting tools still need idempotency.
- Tool-connection protocols let a client discover tools from servers through a common message format, while the safety rules for untrusted tools still apply.
- Start with plain code, adopt a framework when you keep rebuilding plumbing, and read the exact prompts it produces.
- Reduce lock-in with plain-text prompts, ordinary tool functions, plain-data state, and a thin adapter.
