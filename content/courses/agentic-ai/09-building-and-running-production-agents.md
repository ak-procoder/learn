---
title: "Building and Running Production Agents"
summary: "Design a small agent end to end, from requirements and architecture to guardrails, reliability, cost control, staged rollout, and incident handling, using runnable pure-Python building blocks."
duration: 20
order: 9
---

# Building and Running Production Agents

A demo agent has to work once. A production agent has to work on an ordinary Tuesday, on the day a dependency is slow, and on the day someone sends it something strange, and it has to keep working while you change it. This capstone pulls together everything in the course by walking through the design of one small agent and the operational habits that keep it healthy.

## What you will learn

- Turn a vague idea into requirements, non-goals, and a component architecture.
- Design tools, state, and guardrails using least privilege and the approval ideas from earlier lessons.
- Record traces, metrics, and structured logs so that failures can be explained.
- Make calls reliable with timeouts, retries with backoff, idempotency keys, circuit breakers, and fallbacks.
- Control cost and latency with budgets, caching, model routing, and parallel calls, and protect the system with rate limits and queues.
- Roll out in stages, handle incidents, and judge readiness with a checklist and a maturity roadmap.

## The scenario and its requirements

Our running example is a **hypothetical** support-ticket triage and resolution assistant for an imaginary online shop. It is an illustration for learning, not a description of any real system. Customers send tickets. The assistant should read each one, label it, look up facts, draft or send a reply for simple cases, and pass everything else to a person.

Write requirements before any code. **Functional requirements** say what it does: classify the ticket as billing, shipping, or other; look up order status; answer status questions; draft replies for review; and propose refunds. **Quality requirements** say how well: replies must be grounded in looked-up facts, a ticket must never be handled twice, and every action must be explainable afterward.

Equally important are **non-goals**, the things you deliberately will not do yet. Here: no deleting accounts, no changing prices, and no refunds without approval. Non-goals keep the first version small and make the permission design obvious. Finally, choose a starting autonomy level, as the previous lesson taught: replies as drafts, refunds as proposals.

## Architecture and data flow

An architecture diagram shows the components and how data moves between them. Ours has a queue so bursts do not overwhelm the model, a controller that runs the loop, and guarded access to everything outside.

```mermaid
flowchart LR
    T["Ticket intake"] --> Q["Queue"]
    Q --> C["Controller<br/>loop, budgets, limits"]
    C <--> M["Model"]
    C --> G["Guardrails and<br/>approval gate"]
    G --> TL["Tools<br/>orders, docs, reply"]
    G --> H["Human review queue"]
    C --> S[("State store")]
    C --> O["Traces, metrics, logs"]
```

Read it from the left. A ticket enters the queue and the controller takes it. The controller is ordinary code that owns the loop, the budget, and the step limit, and it talks to the model. Every action the model proposes passes through guardrails before reaching a tool or a person. State is saved to a store, and every step emits observability data.

Notice that the model is one box among several. Most of the engineering is in the boxes around it, which is why a good agent is mostly a good system.

## Tool design with least privilege

Lesson three taught that a tool call is an untrusted request, so design the smallest set of narrow tools that meets the requirements. Each tool gets only the access it needs.

| Tool | Access | Side effects | Gate |
|---|---|---|---|
| `lookup_order` | Read one order by ID, for the ticket's own customer | None | Auto |
| `search_help_docs` | Read-only over published help pages | None | Auto |
| `add_ticket_label` | Write one label on the current ticket | Small, reversible | Auto |
| `draft_reply` | Save text for review | None until sent | Auto |
| `send_reply` | Send to the ticket's customer only | External, irreversible | Ask, then idempotency key |
| `propose_refund` | Create a proposal record, not a payment | None until approved | Ask |

Notice what is missing: there is no general database tool, no arbitrary web fetch, and no tool that pays money directly. Even a hijacked agent can only read one customer's order, label a ticket, or propose. Scope each tool to the current ticket in code, not in the prompt, so the model cannot ask for someone else's record.

## State and memory choices

Decide what the agent must remember, for how long, and where. Do not add memory because it sounds useful. Each kind has a cost.

**Run state** is what the current ticket needs: the conversation so far, tool results, step count, and budget used. Keep it in a store keyed by ticket ID so that a crashed run can resume, and a duplicate run can be detected. **Short-term memory**, as in the planning lesson, is the part of this that fits in the context window; summarize older steps rather than letting the window overflow.

**Long-term memory** is the harder choice. Customer preferences might help, but stored notes can be stale, wrong, or sensitive. Our first version stores none about customers. It retrieves from published help pages, using the retrieval approach from the earlier lesson, and nothing more.

When you do store something, record where it came from and when, give it an owner who can delete it, and keep personal data out of long-lived stores unless there is a clear need.

## Guardrails

**Guardrails** are checks in ordinary code around the model. They apply the defenses from the lesson on evaluating and securing agents, so we only place them here.

On the way in, treat the ticket text as untrusted data, not instructions, and cap its length. Before a tool runs, validate arguments, check scope, and pass the action through the approval gate from the human-in-the-loop lesson: low risk runs, medium risk asks a person, high risk is blocked. On the way out, check that a draft reply cites only facts that came from a tool result, and scan for patterns that look like secrets or another customer's data.

Add the limits that stop runaway behavior: a step limit, a time limit, and a cost limit, shown in code below. Finally, define the escape hatch: when any guardrail trips, the ticket goes to the human queue with a handoff packet, and the customer is told honestly that a person will follow up. A guardrail that fails closed into a person is worth far more than one that fails open.

## Observability and a trace recorder

When something goes wrong in production, you need to reconstruct what happened. Three kinds of data work together. **Traces** record one run as a tree or list of timed steps. **Metrics** are numbers aggregated over many runs, such as how many tickets were handled, how many escalated, and how long calls took. **Structured logs** are events written as key-value records, not free text, so that you can search and count them.

A shared identifier ties them together: give each ticket run a run ID and put it on every span, metric label, and log line. Record sizes and identifiers, not full customer text.

To keep this runnable we need a stand-in for the model. The `MockModel` below is fake and deterministic. It advances a fake clock instead of waiting, and can be scripted to time out on chosen calls. The `Clock` is just a number we control.

```python
import json

class Clock:
    def __init__(self):
        self.now = 0.0

class MockModel:
    """Fake model: fixed text, fixed latency, scripted timeouts."""
    def __init__(self, clock, fail_on=(), latency=1.0):
        self.clock, self.fail_on, self.latency = clock, set(fail_on), latency
        self.calls = 0

    def __call__(self, prompt, timeout=5.0):
        self.calls += 1
        if self.calls in self.fail_on:
            self.clock.now += timeout
            raise TimeoutError(f"no reply within {timeout}s")
        self.clock.now += self.latency
        return {"text": "label=billing", "tokens": 50 + len(prompt)}
```

## A tiny trace recorder

The recorder wraps any step in a **span**: a named, timed record with a status. It writes the record even when the step fails, using `finally`, and re-raises the error so the caller still sees it. Add this below the mock model.

```python
class Tracer:
    def __init__(self, clock):
        self.clock, self.spans = clock, []

    def span(self, name, fn, **attrs):
        start = self.clock.now
        record = {"id": len(self.spans) + 1, "name": name, **attrs}
        try:
            result = fn()
            record["status"] = "ok"
            return result
        except Exception as exc:
            record["status"], record["error"] = "error", str(exc)
            raise
        finally:
            record["ms"] = round((self.clock.now - start) * 1000)
            self.spans.append(record)
```

Now run two tickets through it, with the second model call scripted to time out.

```python
clock = Clock()
model = MockModel(clock, fail_on={2})
tracer = Tracer(clock)

def triage(ticket):
    reply = tracer.span("model_call", lambda: model(ticket), prompt_chars=len(ticket))
    return reply["text"]

for ticket in ["Charged twice", "Refund please"]:
    try:
        print(triage(ticket))
    except TimeoutError as exc:
        print("failed:", exc)
for span in tracer.spans:
    print(json.dumps(span))
```

```text
label=billing
failed: no reply within 5.0s
{"id": 1, "name": "model_call", "prompt_chars": 13, "status": "ok", "ms": 1000}
{"id": 2, "name": "model_call", "prompt_chars": 13, "status": "error", "error": "no reply within 5.0s", "ms": 5000}
```

The trace shows the failure and its cost. The span stores `prompt_chars`, a size, not the ticket text. A real system would add the run ID, token counts, and the prompt version.

## Reliability building blocks

Dependencies fail: networks stall, services are slow, and models return errors. Reliability is a set of small habits that keep one failure from becoming an outage.

A **timeout** sets the longest you will wait for one call; without it, one stuck call can hold a run forever. A **retry** repeats a failed call, and **exponential backoff** waits longer each time, so a struggling service is not hammered. Adding **jitter**, a small random spread to each wait, stops many clients from retrying at the same instant.

Retrying is only safe for calls that can safely repeat. For actions with side effects, use an **idempotency key**, a unique label for one intended action, as in the tools lesson, so a retry cannot send the reply twice.

A **circuit breaker** watches failures. After too many in a row, it opens and rejects calls immediately for a while, giving the dependency time to recover, then lets a trial call through.

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: "too many failures"
    Open --> HalfOpen: "cool-down ends"
    HalfOpen --> Closed: "trial call succeeds"
    HalfOpen --> Open: "trial call fails"
```

In the closed state calls flow normally. In the open state they fail fast. Half-open is a cautious test. A **fallback** says what to do while it is open: use a simpler path, serve a cached answer, or send the ticket to a person.

## A retry wrapper with backoff

This wrapper retries only timeouts, waits longer each time, and gives up after a fixed number of attempts. It uses the fake clock, so nothing really sleeps and the output is deterministic. The `jitter` parameter is a function you could replace with a random spread in real use. Add this below the earlier code.

```python
def retry_with_backoff(fn, clock, attempts=3, base=0.5, cap=4.0, jitter=lambda d: d):
    for attempt in range(1, attempts + 1):
        try:
            return fn()
        except TimeoutError as exc:
            if attempt == attempts:
                raise
            delay = jitter(min(cap, base * 2 ** (attempt - 1)))
            print(f"attempt {attempt} failed ({exc}); waiting {delay}s")
            clock.now += delay

clock = Clock()
model = MockModel(clock, fail_on={1, 2})
print(retry_with_backoff(lambda: model("Charged twice"), clock)["text"], "at t =", clock.now)
clock = Clock()
model = MockModel(clock, fail_on={1, 2, 3})
try:
    retry_with_backoff(lambda: model("Charged twice"), clock)
except TimeoutError as exc:
    print("gave up:", exc)
```

```text
attempt 1 failed (no reply within 5.0s); waiting 0.5s
attempt 2 failed (no reply within 5.0s); waiting 1.0s
label=billing at t = 12.5
attempt 1 failed (no reply within 5.0s); waiting 0.5s
attempt 2 failed (no reply within 5.0s); waiting 1.0s
gave up: no reply within 5.0s
```

The first run recovers on the third attempt. The clock reads 12.5 because two five-second timeouts, two waits, and one successful second add up. That total matters: retries consume your time budget, which is why the next guard exists. The second run exhausts its attempts and raises, so the caller can use a fallback. Never retry caller errors, and derive idempotency keys from the ticket and the action so that a retry reuses the same key.

## Cost and latency control

Every model call costs money and time, and agent loops multiply both. Controlling them is a design task, not a cleanup task.

**Budgets** are hard limits per run: a maximum number of model calls, tokens, and seconds. When a budget runs out, the run stops safely, usually by escalating. **Caching** stores the result of a repeated, deterministic lookup, such as a help-page search, so it is not recomputed. Cache only data that is safe to share and set an expiry, because stale answers are a quiet source of errors.

**Model routing** is the concept of sending easy work, such as labeling a ticket, to a smaller and cheaper model, and reserving a more capable one for hard cases. Routing needs evaluation: measure that the cheaper path is good enough on your test set before you rely on it.

**Parallel calls** help latency. If two lookups do not depend on each other, run them at the same time; the wait is roughly the slower one, not the sum. Shorter prompts, fewer steps, and trimmed tool outputs also reduce both cost and time. Measure cost and latency per ticket and watch the worst cases, not only the average.

## A budget-and-timeout guard

The guard sits between your controller and the model. Before each call it checks the deadline, the call count, and the token total, and it passes the model only the time that remains. When any limit is reached it raises `BudgetExceeded`, which the controller turns into an escalation. Add this below the earlier code.

```python
class BudgetExceeded(Exception):
    pass

class Guard:
    def __init__(self, clock, max_tokens, max_calls, deadline):
        self.clock, self.max_tokens, self.max_calls = clock, max_tokens, max_calls
        self.deadline_at = clock.now + deadline
        self.tokens = self.calls = 0

    def call(self, model, prompt):
        if self.clock.now >= self.deadline_at:
            raise BudgetExceeded("deadline reached")
        if self.calls >= self.max_calls:
            raise BudgetExceeded("call limit reached")
        if self.tokens >= self.max_tokens:
            raise BudgetExceeded("token budget used")
        reply = model(prompt, timeout=min(5.0, self.deadline_at - self.clock.now))
        self.calls += 1
        self.tokens += reply["tokens"]
        return reply
```

## Running the guard

To see each limit trigger, this helper runs a loop that would never end on its own. Each call here is a 40-character prompt, so it costs 90 tokens and one second of fake time.

```python
def run(max_tokens, max_calls, deadline, latency):
    clock = Clock()
    guard = Guard(clock, max_tokens, max_calls, deadline)
    model = MockModel(clock, latency=latency)
    try:
        while True:
            guard.call(model, "x" * 40)
    except BudgetExceeded as exc:
        print(f"stopped: {exc} after {guard.calls} calls, {guard.tokens} tokens, t={clock.now}")

run(max_tokens=300, max_calls=10, deadline=60, latency=1.0)
run(max_tokens=1000, max_calls=10, deadline=3.5, latency=1.0)
run(max_tokens=1000, max_calls=3, deadline=60, latency=1.0)
```

```text
stopped: token budget used after 4 calls, 360 tokens, t=4.0
stopped: deadline reached after 4 calls, 360 tokens, t=4.0
stopped: call limit reached after 3 calls, 270 tokens, t=3.0
```

Each limit fires on its own. The token check happens before a call, so the total can overshoot slightly, as 360 shows; budgets are guard rails, not exact meters. Passing the remaining time as the call's timeout means a slow call cannot outlive the deadline. Combine this guard with the retry wrapper: retries count against the same deadline.

## Rate limiting and queues

Traffic is bursty. If a hundred tickets arrive in one minute and your system tries to process them all at once, you may exceed what the model service or your tools allow, and failures cascade. Two mechanisms smooth this out.

A **rate limit** caps how many calls you make per unit of time. A common design is a **token bucket**: a bucket refills at a steady rate, each call takes a token, and an empty bucket means wait or be rejected. Apply limits per customer too, so one noisy sender cannot starve the rest.

A **queue** holds work until a worker is free. Workers pull tickets at a pace you control, and the queue absorbs bursts. Add a **dead-letter queue**, a side queue for tickets that failed repeatedly, so one poisonous ticket does not block the line and a person can inspect it.

```mermaid
flowchart LR
    A["Incoming tickets"] --> B["Queue"]
    B --> C["Workers<br/>limited by rate limit"]
    C -->|"success"| D["Done"]
    C -->|"repeated failure"| E["Dead-letter queue"]
    E --> F["Human inspection"]
```

Queues also give you a safe control knob: you can pause workers during an incident without losing tickets. Make processing idempotent by ticket ID, because queues commonly deliver an item more than once.

## Versioning prompts and tools

A prompt is code. A changed sentence can change behavior as much as a changed function, so give prompts the same discipline: keep them in version control, give each a version identifier, review changes, and tag every trace with the versions in use. The same applies to **tool definitions**, including names, descriptions, and schemas, since the model reads them. Keep the model setting and guardrail configuration versioned too.

Why this matters: when quality drops on Thursday, you need to answer "what changed?" in minutes. With versions on every trace you can compare runs before and after a change, and roll back one component instead of guessing.

Before any change ships, rerun the test set from the evaluation lesson. Add a case for every failure you find in production. Treat a change to the prompt, a tool description, the model, or a limit as a release, with the same review and rollback plan as a code change.

## Staged rollout

Do not turn a new agent on for everyone at once. Move through stages that increase exposure only as evidence accumulates.

```mermaid
flowchart LR
    A["Offline tests<br/>test set passes"] --> B["Shadow mode<br/>runs, no effects"]
    B --> C["Suggest-only<br/>humans see drafts"]
    C --> D["Canary<br/>small share acts"]
    D --> E["Full rollout<br/>with monitoring"]
```

In **shadow mode**, the agent processes real tickets but its outputs are only logged and compared with what humans did. Nothing reaches a customer. This reveals problems your test set missed. Next, in suggest-only, people see drafts and accept or edit them; their edits are valuable data. In a **canary** release, a small, chosen share of traffic is handled for real, while you watch metrics and keep the rest on the old path.

Define in advance what must hold to move forward and what triggers going back, such as a rise in escalations, rejected drafts, or errors. Advancing is a decision made from data, not from the calendar.

## Incident handling and rollback

Incidents will happen. Preparation decides whether they are small. Start with a **kill switch**: a single configuration flag that stops the agent from acting and routes tickets to people. Test it before launch, and make sure the on-call person can use it without a deploy.

When something looks wrong, follow a short routine. First, **contain**: flip the kill switch or reduce the canary to nothing. Second, **assess**: use traces filtered by version and run ID to find what happened and which customers were affected. Third, **restore**: roll back the prompt, tool, or model setting that changed. Fourth, **repair**: fix affected tickets, and where an action was wrong, use the undo path. Last, **learn**: write a short blameless review, add the failure to the test set, and add or tighten a guardrail or alert.

Rollback is only fast if earlier versions are kept and the system can run them. Alerts should fire on symptoms users feel: error rates, escalation spikes, long queues, and budget stops, not just on server health.

## A pre-launch checklist and maturity roadmap

Before real customers see the agent, confirm each line. This extends the checklist in the evaluation lesson to operations.

| Area | Ready when |
|---|---|
| Requirements | Goals, non-goals, and starting autonomy level are written down |
| Tools | Each is narrow and scoped in code, and irreversible ones are gated and idempotent |
| Evaluation | Test set includes edge, refusal, and injection cases and passes |
| Limits | Step, token, time, and rate limits are enforced in code |
| Reliability | Timeouts, capped retries, circuit breaker, and fallback to a person exist |
| Observability | Traces, metrics, and logs carry run ID and versions, without secrets |
| Rollout | Shadow and canary plans have go and no-go criteria |
| Operations | Kill switch is tested, rollback works, and someone owns the on-call |

Maturity grows in stages. At the first stage, the agent suggests and people do the work, with basic logs. Next come tests, traces, and approval gates for risky actions. Then budgets, caching, and routing control cost, and staged rollouts become routine. At the highest stage, evaluation runs automatically on every change, incidents feed the test set, and autonomy is raised or lowered per task based on measured results. Skipping a stage is how teams end up with an impressive demo and an unreliable service.

## Common mistakes

- **Launching without a kill switch.** If you cannot stop the agent quickly, every incident lasts longer. Build and test the off switch first.
- **Retrying everything.** Retrying caller errors wastes budget, and retrying side effects without an idempotency key causes duplicates. Retry only safe calls, with caps.
- **Unversioned prompts and tools.** If nothing records which prompt ran, you cannot find the cause of a regression. Version everything the model reads.
- **Skipping shadow mode.** Test sets miss real traffic. Run on live inputs without effects before anything acts.
- **Logging customer text and secrets.** Traces are a data store too. Log identifiers and sizes, redact sensitive values, and restrict access.

## Quick check

1. Why does the architecture put the controller, not the model, in charge of budgets and step limits?

**Answer:** The controller is ordinary code that does not depend on the model behaving well, so limits are enforced outside the model.

2. What do exponential backoff and jitter each add to a retry?

**Answer:** Backoff waits longer after each failure so a struggling service is not flooded. Jitter spreads the waits randomly so many clients do not retry at the same moment.

3. What does a circuit breaker do, and what is a fallback for?

**Answer:** After repeated failures it opens and fails calls fast so the dependency can recover. A fallback decides what happens meanwhile, such as a simpler path or a person.

4. What is the difference between shadow mode and a canary?

**Answer:** In shadow mode the agent runs on real inputs but its outputs have no effect. In a canary, a small share of traffic is handled for real while the rest stays on the old path.

5. Why tag every trace with prompt and tool versions?

**Answer:** So that when quality changes, you can compare runs before and after a change and roll back the component that caused it.

## Key takeaways

- Start from written requirements and non-goals, then design the system around the model: controller, guarded tools, state, queue, and observability.
- Scope narrow tools in code, so even a hijacked agent can do little, and gate irreversible actions with approval and idempotency keys.
- Guardrails fail closed into a person: when a check trips, hand the case over with context and be honest with the customer.
- Traces, metrics, and structured logs sharing a run ID, without secrets, make failures explainable.
- Timeouts, capped retries with backoff, circuit breakers, and fallbacks keep one failing dependency from becoming an outage.
- Budgets, caching, routing, and parallel calls control cost and latency, while rate limits and queues absorb bursts.
- Version prompts and tools, roll out through shadow mode and canary, keep a tested kill switch, and treat each incident as a new test case.
