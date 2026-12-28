---
title: "Planning, Memory, and Multi-Agent Systems"
summary: "Break goals into steps, let an agent check and correct its own work, give it short-term and long-term memory, and decide when several agents are better than one."
duration: 10
order: 5
---

# Planning, Memory, and Multi-Agent Systems

A single loop that calls tools can handle short tasks. Real goals, such as researching a topic or fixing a bug across several files, need more: a way to split the work into steps, a way to notice mistakes, and a way to keep track of what has happened. Some designs also split the work among several cooperating agents. This lesson explains each idea, how it works, and what it costs, so you can choose the simplest design that does the job.

## What you will learn

- Decompose a goal into steps and compare plan-then-act with interleaved planning.
- Use reflection and self-checking to catch errors before they spread.
- Distinguish short-term memory from long-term memory, and explain how retrieval works.
- Read a state diagram of an agent run.
- Compare orchestrator-worker and other multi-agent patterns, including their coordination cost.
- Run a small planner and executor with mock functions, and judge when one agent is enough.

## Task decomposition

**Task decomposition** means splitting a large goal into smaller steps that can each be done and checked on their own. People do this naturally: "plan a trip" becomes pick dates, book transport, book lodging, and pack.

Decomposition helps an agent for three reasons. Each step fits in the context window more easily than the whole job. Each step has a clear result you can verify. And when something fails, you know which step to redo instead of starting over.

Good steps are specific, ordered by their dependencies, and small enough to check. "Research the topic" is too vague to verify. "Find three sources and list one claim from each" is concrete. Notice that decomposition has a cost: too many tiny steps means many model calls, so you aim for steps that are small enough to be reliable, not as small as possible.

## Plan-then-act

In **plan-then-act**, the agent first writes the whole plan, then carries it out step by step. A planner produces the list, and an executor runs each item.

```mermaid
flowchart LR
    A["Goal"] --> B["Planner<br/>writes all steps"]
    B --> C["Step 1"]
    C --> D["Step 2"]
    D --> E["Step 3"]
    E --> F["Result"]
```

The strength is predictability. You can read, review, or even approve the plan before anything runs, which is valuable when actions are costly. It is also efficient, since the planner is called once.

The weakness is brittleness. The plan is written before the agent has seen any results, so it rests on guesses. If step 2 reveals that step 3 is pointless, a rigid executor carries on anyway. Plan-then-act works best when the task is well understood and the world does not change much while you work.

## Interleaved planning

In **interleaved planning**, the agent decides one step at a time, looking at the latest result before choosing the next. This is the same perceive-decide-act loop from the first lesson. There is no full plan up front, only a running choice of what to do next.

```mermaid
flowchart LR
    A["Goal"] --> B["Think<br/>choose next step"]
    B --> C["Act<br/>run a tool"]
    C --> D["Observe<br/>read result"]
    D --> B
    D -->|"goal met"| E["Result"]
```

The strength is adaptivity: each decision uses fresh information, so surprises are handled naturally. The weaknesses are drift and cost. With no overall plan, an agent can wander, repeat itself, or lose sight of the goal, and every step needs a model call.

Many practical systems combine both: write a short plan first, then follow it step by step while allowing the agent to revise the plan when results contradict it.

## Reflection and self-checking

**Reflection** means the agent reviews its own output or progress and decides whether it is good enough. **Self-checking** is a more concrete form: a test applied to a result before the agent moves on. A model asked to review its work can catch some errors it would otherwise pass along, but it can also be wrongly confident, so checks that do not rely on the model's opinion are stronger.

Prefer checks with an independent source of truth. If a step computes an area, recompute it with ordinary code. If a step writes code, run the tests. If a step cites a document, confirm the text exists. A check that only asks the same model "are you sure?" is weak because it can repeat the same mistake.

When a check fails, send the specific problem back as feedback and retry, with a limit on retries. Unlimited retrying is just a runaway loop in disguise. If the limit is reached, fail clearly and report what happened rather than pretending to succeed.

## A planner and executor example

Here is a small runnable version. The planner and the first attempt at a step are **mocks**: plain deterministic functions standing in for a model, with one deliberate mistake so the check has something to catch. First, the plan and the steps.

```python
def mock_planner(goal):
    return ["get_dimensions", "compute_area", "write_report"]

def get_dimensions(state, feedback):
    return {"width": 6, "length": 7}

def compute_area(state, feedback):
    dims = state["get_dimensions"]
    if feedback is None:
        return dims["width"] + dims["length"]
    return dims["width"] * dims["length"]

def write_report(state, feedback):
    return f"The room is {state['compute_area']} square metres."

STEPS = {"get_dimensions": get_dimensions, "compute_area": compute_area,
         "write_report": write_report}
```

The mock `compute_area` adds instead of multiplying on its first try, imitating a model error. Only when it receives feedback does it answer correctly.

## Running the executor

The executor runs each planned step, applies that step's check if one exists, and retries with feedback when the check fails. Add this below the previous block.

```python
def check_area(state, result):
    dims = state["get_dimensions"]
    if result != dims["width"] * dims["length"]:
        return "area must equal width times length"

CHECKS = {"compute_area": check_area}

def execute(goal, max_retries=1):
    state = {}
    for step in mock_planner(goal):
        feedback = None
        for attempt in range(1, max_retries + 2):
            result = STEPS[step](state, feedback)
            problem = CHECKS.get(step, lambda s, r: None)(state, result)
            print(f"{step} attempt {attempt}: {result!r}", "| check:", problem or "ok")
            if problem is None:
                break
            feedback = problem
        else:
            return f"failed at {step}"
        state[step] = result
    return state["write_report"]

print(execute("Report the area of a 6 by 7 room"))
```

```text
get_dimensions attempt 1: {'width': 6, 'length': 7} | check: ok
compute_area attempt 1: 13 | check: area must equal width times length
compute_area attempt 2: 42 | check: ok
write_report attempt 1: 'The room is 42 square metres.' | check: ok
The room is 42 square metres.
```

The wrong answer, 13, never reaches the report, because the independent check caught it. The `state` dictionary carries results between steps, which is a simple form of memory. Notice the structure: plan once, execute in order, check each step, retry within a limit.

## Short-term and long-term memory

An agent needs to remember things at two time scales. **Short-term memory** is what sits in the context window during the current run: the goal, the recent steps, and tool results. It is fast and directly visible to the model, but it is limited in size and disappears when the run ends.

**Long-term memory** is information stored outside the model so it can be used in later runs: user preferences, past decisions, documents, or notes. The model cannot read it directly. A program must find the relevant pieces and place them into the context window.

| | Short-term | Long-term |
|---|---|---|
| Where it lives | Context window | External storage |
| Lifetime | One run | Across runs |
| Size | Limited by the window | Can be large |
| Access | Always visible | Must be retrieved |

The practical challenge of long-term memory is not storing, but choosing: bringing back only what is useful right now.

## Retrieval

**Retrieval** is the step that selects relevant items from long-term memory for the current question. A simple method scores each stored note by how much it overlaps with the question. Real systems often compare meanings rather than exact words, but the shape is the same: score, rank, take the top few.

```python
import re

NOTES = [
    "The user prefers metric units.",
    "The project deadline is Friday.",
    "The user's favorite language is Python.",
]

def words(text):
    return set(re.findall(r"[a-z]+", text.lower()))

def retrieve(query, notes, k=1):
    ranked = sorted(notes, key=lambda n: len(words(n) & words(query)), reverse=True)
    return ranked[:k]

print(retrieve("When is the deadline?", NOTES))
print(retrieve("Which units does the user like?", NOTES))
```

```text
['The project deadline is Friday.']
['The user prefers metric units.']
```

Each question pulls back the matching note. This toy counts common words, so filler words like "the" add noise. Retrieval can return irrelevant or outdated items, and the agent will treat whatever you retrieve as true, so quality here directly affects answers.

## The state of an agent run

It helps to see a whole run as a set of states with rules for moving between them. In each state the agent is doing one kind of thing, and events such as a failed check cause a move to another.

```mermaid
stateDiagram-v2
    [*] --> Planning
    Planning --> Acting: "plan ready"
    Acting --> Checking: "step done"
    Checking --> Acting: "check passed, next step"
    Checking --> Revising: "check failed"
    Revising --> Acting: "retry with feedback"
    Revising --> Failed: "retries used up"
    Checking --> Done: "all steps passed"
    Done --> [*]
    Failed --> [*]
```

Read it from the start marker. The agent plans, acts, and checks in a cycle. A failed check goes through revising, which either retries or ends in failure. Notice that there are two exits, Done and Failed. A well-built agent always reaches one of them, never an endless middle. Drawing this diagram for your own agent is a good test: if you cannot name every state and exit, the behavior is not under control.

## Multi-agent patterns

A **multi-agent system** uses several model-driven agents, each with its own instructions, tools, and context, that cooperate on a larger job. The most common shape is **orchestrator-worker**: one agent splits the task, hands pieces to specialists, and combines their results.

```mermaid
flowchart TB
    O["Orchestrator<br/>splits and merges"]
    O --> W1["Worker: research"]
    O --> W2["Worker: write"]
    O --> W3["Worker: review"]
    W1 --> O
    W2 --> O
    W3 --> O
```

The orchestrator is the only one that sees the whole picture, and workers see only their own piece. Notice that every arrow passes through the orchestrator, so workers do not talk to each other.

Other patterns exist. In a **pipeline**, agents work in a fixed order, each passing output to the next. In a **debate or review** pattern, one agent produces and another critiques. In a **peer** arrangement, agents message each other freely, which is the most flexible and the hardest to control.

## Trade-offs and coordination cost

Splitting work among agents helps in some situations. Specialists can have short, focused instructions and only the tools they need, which also supports least privilege. Independent pieces can run at the same time. A separate reviewer brings a different viewpoint.

But every extra agent adds **coordination cost**: more model calls, more messages, more tokens, and more chances for information to be lost or garbled in a handoff. A worker that gets a vague instruction returns a vague result. Errors can compound across agents, and debugging means reading several separate transcripts.

Use this rule of thumb: begin with one agent and good tools. Add agents only when you have a concrete reason, such as a context window that overflows, tasks that are truly parallel, or a need to isolate permissions. If one agent with a clear plan and checks does the job, it is almost always the better design: cheaper, faster, and easier to understand.

## Common mistakes

- **Planning too rigidly.** A fixed plan written before any results can go stale. Allow revision when new information contradicts it.
- **Checks that only ask the model.** Prefer independent checks such as recomputing a value or running tests, and always cap retries.
- **Storing everything and retrieving carelessly.** Memory is only useful if the right items come back. Keep notes focused and test retrieval on real questions.
- **Treating retrieved text as certain.** Memory can be stale or wrong. Record where a note came from and when, where possible.
- **Adding agents by default.** Each agent adds cost and failure points. Justify every extra agent with a concrete need.

## Quick check

1. What is the main weakness of plan-then-act?

**Answer:** The plan is written before any results are seen, so it can become wrong or pointless when early steps reveal something unexpected.

2. Why is an independent check stronger than asking the model "are you sure?"

**Answer:** An independent check, such as recomputing a value or running tests, does not share the model's mistake, while the same model may confidently repeat it.

3. How does short-term memory differ from long-term memory?

**Answer:** Short-term memory is the content of the context window for the current run. Long-term memory is stored outside the model and must be retrieved into the window to be used.

4. In orchestrator-worker, which agent sees the whole task?

**Answer:** The orchestrator. Workers typically see only the piece assigned to them.

5. Name one cost of adding more agents.

**Answer:** Coordination cost: more model calls and messages, information lost in handoffs, and harder debugging.

## Key takeaways

- Decomposing a goal into small, checkable steps makes agents more reliable and failures easier to localize.
- Plan-then-act is predictable and reviewable but brittle; interleaved planning adapts but can drift and costs more calls.
- Checks based on an independent source of truth beat self-assessment, and retries must have a limit.
- Short-term memory is the context window for one run; long-term memory lives outside the model and depends on good retrieval.
- Model an agent run as states with clear exits, so every run ends in Done or Failed.
- Orchestrator-worker, pipeline, review, and peer patterns trade flexibility against control and coordination cost.
- Start with a single agent and add more only for a concrete reason such as parallel work or isolated permissions.
