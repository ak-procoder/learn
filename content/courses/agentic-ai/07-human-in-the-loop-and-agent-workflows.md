---
title: "Human-in-the-Loop and Agent Workflows"
summary: "Decide how much autonomy an agent should have, place people where they add the most value, build approval gates and handoffs, and pick the right workflow pattern for the job."
duration: 20
order: 7
---

# Human-in-the-Loop and Agent Workflows

The most dependable agents are rarely the most autonomous ones. They are the ones whose designers decided, step by step, what the system may do alone, what needs a person's consent, and what a person must do themselves. This lesson is about making those decisions on purpose, and about the workflow shapes that let you get real value from a model without handing it the keys.

## What you will learn

- Choose a level of autonomy for a task by weighing cost of error, reversibility, and how easily results can be checked.
- Place people in the loop as approvers, reviewers, correctors, or takers-over.
- Build an approval gate that scores risk and decides to auto-approve, ask, or block.
- Design escalations, handoffs, and oversight screens that a busy person can act on quickly, with an audit trail behind them.
- Compare five workflow patterns and decide between a workflow, an agent, and a human.
- Recognize and reduce automation complacency.

## Why people stay in the loop

A model can be fluent, fast, and wrong in the same sentence. It may misread a request, trust text it should not, or take a reasonable-looking action that is wrong for this one customer. In the lesson on evaluating and securing agents, we treated such mistakes as certain to happen sometimes. A **human in the loop** is a person who takes part in the agent's run at defined points, so that some of those mistakes are caught before they reach the real world.

People are not a cure-all. They are slow, they get tired, and they are expensive. The design question is therefore never "should a human be involved?" but "where does a human's attention buy the most safety for the least delay?" The rest of this lesson gives you tools for answering that question deliberately instead of by habit.

## Choosing a level of autonomy

The first lesson introduced four **levels of autonomy**: suggest only, act after approval, act then be reviewed, and act alone within limits. The skill is choosing a level per task, not per product. One assistant can suggest replies, tag tickets on its own, and ask before issuing refunds.

Four questions guide the choice:

| Question | Pushes toward more autonomy when... | Pushes toward less when... |
|---|---|---|
| How costly is a mistake? | Small and local | Money, safety, or reputation at stake |
| Can it be undone? | Easily reversed | Permanent or external, such as a sent message |
| Can a result be checked cheaply? | Yes, by code or a quick glance | Only an expert can tell |
| How often does it happen? | Thousands of times, so approval would not scale | Rare, so a person can look at each one |

Start low and earn your way up. Run a task at "suggest only", measure how often people accept the suggestion unchanged, and raise the level only when the data and the narrow permissions justify it.

## Where humans belong

People can take four different roles, and mixing them up leads to confused designs. An **approver** says yes or no before an action. A **reviewer** looks at results after the fact and flags problems. A **corrector** edits the agent's draft or fixes its labels, and their edits become data for improvement. A **taker-over** handles the case entirely when the agent cannot.

```mermaid
flowchart LR
    A["Agent proposes"] --> B{"Risk level?"}
    B -->|"low"| C["Agent acts<br/>reviewer samples later"]
    B -->|"medium"| D["Approver decides<br/>before action"]
    B -->|"unclear"| E["Corrector edits<br/>the draft"]
    B -->|"too hard or too risky"| F["Taker-over<br/>handles the case"]
```

Read the diagram from the proposal. The risk decision routes the case to the lightest human role that is still safe. Notice that "unclear" is its own branch: when the agent is unsure, a person correcting a draft is cheaper than a person starting from nothing. Each route also leaves a record, which is what turns human effort into lasting improvement.

## Approval gates for risky actions

An **approval gate** sits between the model's request and the tool that would carry it out. Since lesson three we have said that a tool call is an untrusted request. The gate is where you decide what happens to that request based on how much damage it could do.

A simple approach is **risk scoring**: give every proposed action a number. Start with a base score for the tool, add points for things that make it worse, such as being irreversible, leaving your system, or involving a large amount of money, and compare the total to two thresholds. Below the first, the action is **auto-approved**. Between the two, the system **asks** a person. At or above the second, the action is **blocked**, meaning the agent may not do it at all and the case goes to a person who does it by another route.

Two design rules matter. Unknown tools get the highest score, so a surprise is never silently allowed. And the scoring lives in ordinary code, outside the model, so the model cannot talk its way into a lower score.

## An approval gate simulation: scoring

Here is the scoring half of a gate in pure Python. The tool names belong to the hypothetical support assistant we use throughout this lesson.

```python
BASE = {"search_docs": 0, "add_tag": 10, "send_email": 40,
        "issue_refund": 50, "delete_account": 90}

def risk_score(tool, args):
    score = BASE.get(tool, 100)
    if args.get("external"):
        score += 20
    score += min(args.get("amount", 0) // 10, 30)
    return min(score, 100)

def decide(score, ask_at=30, block_at=80):
    if score >= block_at:
        return "block"
    if score >= ask_at:
        return "ask"
    return "auto"
```

`BASE.get(tool, 100)` gives unknown tools the maximum score. External actions add 20, and money adds one point per ten units, capped at 30 so one huge number cannot overflow the scale. The thresholds are parameters, because you will tune them from real outcomes.

## Running the gate and recording decisions

The second half runs a list of requests through the gate. A stand-in `approver` function plays the human: it approves emails and rejects refunds. Every decision is appended to an audit list. Add this below the previous block.

```python
import json
audit = []

def gate(tool, args, approver):
    score = risk_score(tool, args)
    decision, by = decide(score), "policy"
    if decision == "ask":
        by = "human"
        decision = "approved" if approver(tool, args) else "rejected"
    elif decision == "auto":
        decision = "auto-approved"
    audit.append({"n": len(audit) + 1, "tool": tool, "score": score,
                  "outcome": decision, "by": by})
    return decision in ("auto-approved", "approved")

approver = lambda tool, args: tool == "send_email"
CASES = [("search_docs", {}), ("add_tag", {}), ("send_email", {"external": True}),
         ("issue_refund", {"amount": 20}), ("issue_refund", {"amount": 900}),
         ("delete_account", {}), ("format_disk", {})]
for tool, args in CASES:
    print(f"{tool:<15} runs: {gate(tool, args, approver)}")
for entry in audit:
    print(json.dumps(entry))
```

```text
search_docs     runs: True
add_tag         runs: True
send_email      runs: True
issue_refund    runs: False
issue_refund    runs: False
delete_account  runs: False
format_disk     runs: False
{"n": 1, "tool": "search_docs", "score": 0, "outcome": "auto-approved", "by": "policy"}
{"n": 2, "tool": "add_tag", "score": 10, "outcome": "auto-approved", "by": "policy"}
{"n": 3, "tool": "send_email", "score": 60, "outcome": "approved", "by": "human"}
{"n": 4, "tool": "issue_refund", "score": 52, "outcome": "rejected", "by": "human"}
{"n": 5, "tool": "issue_refund", "score": 80, "outcome": "block", "by": "policy"}
{"n": 6, "tool": "delete_account", "score": 90, "outcome": "block", "by": "policy"}
{"n": 7, "tool": "format_disk", "score": 100, "outcome": "block", "by": "policy"}
```

## Reading the simulation

The small refund scored 52 and went to a person, who rejected it. The 900-unit refund scored 80 and was blocked outright, without anyone being asked. The unknown `format_disk` tool scored 100 and was blocked. Only the two low-risk actions and the approved email ran.

Notice three design choices. First, the human is asked only for the middle band, so people see a small share of traffic and each question is a real one. Second, blocking is different from rejecting: a block is a policy statement that this action is not the agent's to take. Third, every line records who decided, `policy` or `human`. That field is the seed of an audit trail, which we return to shortly.

The simulation is deliberately crude. Real scoring would use more signals and be tuned against past cases, but the structure, a score, two thresholds, and a log, carries over unchanged.

## Escalation and handoff design

**Escalation** is the agent's decision to stop and pass a case to a person. A **handoff** is the transfer itself. Good ones feel like a relay race, not a dropped baton. The worst handoff is the one that makes the person start over: the customer repeats everything and the human re-reads the whole thread.

```mermaid
sequenceDiagram
    participant A as "Agent"
    participant Q as "Review queue"
    participant H as "Person"
    participant C as "Customer"
    A->>A: "Trigger fires: low agreement or high risk"
    A->>Q: "Handoff packet: summary, evidence, proposed action"
    A->>C: "Honest status: a person will follow up"
    Q->>H: "Case, ordered by urgency"
    H->>Q: "Decision and notes"
    Q->>A: "Outcome recorded for learning"
```

The packet is the key part. It should say why the case was escalated, summarize it in a few lines, list the evidence and what the agent already tried, and state the action it proposes and how to undo it. Decide triggers in advance: risk above a threshold, repeated tool failures, a user asking for a person, or a topic outside the agent's scope. Always tell the customer honestly what happens next.

## Confidence and uncertainty signals

An escalation rule needs a signal that the agent might be wrong. The tempting signal is to ask the model "how confident are you?" That is unreliable. A model's stated confidence is more text it generated, not a measurement, and it can sound equally sure when wrong. Treat a self-reported number as, at most, a weak hint.

Prefer signals measured from outside the model. **Agreement across repeated attempts** asks the same question several times and checks whether the answers match. **Rule-based checks** test results against known facts, such as whether an order number exists. **Missing evidence** notes when retrieval found nothing to support an answer. **Validation failures** count how often tool calls were malformed. **Novelty** flags requests unlike anything in your test set.

None of these is perfect, and agreement can be high for a consistently wrong answer. They are still better than the model's opinion of itself, and you should check each signal against real outcomes before trusting it.

## A confidence signal in code

This snippet measures agreement over five attempts. The answers are canned lists standing in for repeated model calls, so the output is the same every time.

```python
from collections import Counter

def agreement(answers):
    label, count = Counter(answers).most_common(1)[0]
    return label, count / len(answers)

def route(answers, threshold=0.8):
    label, share = agreement(answers)
    if share < threshold:
        return f"escalate to a person (agreement {share:.0%})"
    return f"auto-handle as {label} (agreement {share:.0%})"

print(route(["refund"] * 5))
print(route(["refund", "escalate", "refund", "close", "escalate"]))
print(route(["refund", "refund", "refund", "refund", "close"]))
```

```text
auto-handle as refund (agreement 100%)
escalate to a person (agreement 40%)
auto-handle as refund (agreement 80%)
```

The scattered answers fall below the threshold and go to a person. The third case sits exactly on it. Where you set the threshold is a business choice: a lower one means fewer escalations and more errors, a higher one the reverse. Pick it by measuring both costs, and remember that agreement is only a signal to combine with risk, not a replacement for it.

## Designing the interface for oversight

A person can only oversee what they can understand quickly. If approving means reading a raw transcript, they will skim, then rubber-stamp. Design the review screen as carefully as the agent.

Start with a **clear summary**: what is being asked, in one or two plain sentences, with the proposed action first. Show the **evidence** the agent used, with links to the source. Show a **diff**, which highlights exactly what would change, because people spot a changed number faster than they spot a wrong paragraph. Provide **undo** whenever possible, since reversible actions make approval a lighter decision. And make the safe choice easy: reject and edit should be as quick as approve.

```python
import difflib

before = ["Hello Sam,", "Your refund of 20 will arrive in 5 days.", "Thanks for waiting."]
after = ["Hello Sam,", "Your refund of 200 will arrive in 5 days.",
         "Thanks for waiting.", "Reply to this email with questions."]
for line in difflib.unified_diff(before, after, "draft_v1", "draft_v2", lineterm="", n=0):
    print(line)
```

```text
--- draft_v1
+++ draft_v2
@@ -2 +2 @@
-Your refund of 20 will arrive in 5 days.
+Your refund of 200 will arrive in 5 days.
@@ -3,0 +4 @@
+Reply to this email with questions.
```

Lines starting with `-` are removed and `+` are added. A reviewer sees at once that the refund amount changed tenfold, a detail that is easy to miss in a full paragraph.

## Audit trails

An **audit trail** is a durable, ordered record of what happened, who or what decided, and why. It differs from a debugging trace in purpose. A trace helps developers fix the system. An audit trail lets someone else, later, answer "who approved this refund, and what did they see?"

Useful entries record the time, the case identifier, the proposed action and its arguments, the risk score and the rule that produced the decision, whether a person or policy decided, the person's identity and their note, and the outcome. The `by` field in our simulation is the smallest version of this.

Protect the trail: store it where the agent cannot edit it, restrict who can read it, and keep sensitive values out. Log that a customer's email address was used, not the full message body, unless you truly need it. Audit trails also feed improvement: patterns of rejections show where the agent is weak, and patterns of rubber-stamped approvals show where the gate is too noisy.

## Workflow patterns: chaining and routing

Not every problem needs a free-roaming agent. Five **workflow patterns** give structure in which the code, not the model, owns the path. We cover them in turn, since each suits different work.

**Prompt chaining** splits a task into a fixed sequence of model calls, each taking the previous output, with checks between steps. Use it when the task has clear stages, such as extract facts, then draft, then format.

```mermaid
flowchart LR
    A["Input"] --> B["Step 1: extract"]
    B --> C{"Check"}
    C -->|"pass"| D["Step 2: draft"]
    D --> E["Step 3: format"]
    C -->|"fail"| F["Stop or retry"]
```

**Routing** classifies the input first and sends it to a specialized path. Use it when inputs fall into distinct categories that need different instructions or tools, such as billing versus technical questions.

```mermaid
flowchart LR
    A["Input"] --> B["Classifier"]
    B -->|"billing"| C["Billing path"]
    B -->|"technical"| D["Technical path"]
    B -->|"unsure"| E["Human queue"]
```

Notice that routing has a natural human branch: when the classifier is unsure, send the case to a person.

## Workflow patterns: parallelization and orchestrator-worker

**Parallelization** runs independent calls at the same time and combines the results. There are two forms: **sectioning**, where different pieces of a task run side by side, and **voting**, where the same task runs several times and the answers are compared, which is exactly the agreement signal from earlier. Use it for speed or for extra confidence.

```mermaid
flowchart LR
    A["Input"] --> B["Call A"]
    A --> C["Call B"]
    A --> D["Call C"]
    B --> E["Combine"]
    C --> E
    D --> E
```

**Orchestrator-worker**, introduced in the lesson on planning, memory, and multi-agent systems, uses a model to decide the subtasks at run time and hand them to workers. Use it when you cannot predict the subtasks in advance, such as changes across an unknown number of files.

```mermaid
flowchart TB
    A["Task"] --> B["Orchestrator<br/>decides subtasks"]
    B --> C["Worker 1"]
    B --> D["Worker 2"]
    B --> E["Worker N"]
    C --> F["Merge results"]
    D --> F
    E --> F
```

The difference from parallelization is who chooses the pieces. In parallelization, you do, in code. Here, the model does, so it costs more and needs closer supervision.

## Workflow patterns: evaluator-optimizer

**Evaluator-optimizer** pairs a generator with an evaluator. One call produces a draft, another judges it against criteria and returns feedback, and the generator revises until the evaluator accepts or a retry limit is reached. Use it when you have clear criteria and revision genuinely improves the result, such as a reply that must follow a tone guide.

```mermaid
flowchart LR
    A["Task"] --> B["Generator"]
    B --> C["Draft"]
    C --> D{"Evaluator"}
    D -->|"accept"| E["Output"]
    D -->|"feedback"| B
    D -->|"retries used up"| F["Human review"]
```

Two cautions. The evaluator is only as good as its criteria, so write them down. Prefer checks that do not rely on a model's opinion, as the planning lesson advised, and always cap the loop. Notice the last edge: when the limit is hit, the case goes to a person instead of looping or silently shipping a weak draft.

All five patterns can include human steps. A person can approve between chain stages, handle the unsure route, or review what the evaluator could not fix.

## Avoiding automation complacency

**Automation complacency** is the habit of trusting an automated system too much because it is usually right. A reviewer who approves hundreds of correct items starts approving without reading. The cause is not laziness. Attention fades when the task is repetitive and nearly always succeeds.

You can design against it. Keep the approval queue small by auto-approving the truly safe and blocking the truly dangerous, so each question deserves a look. Show the reasons and the diff, not just a button. Occasionally inject known-bad test items and see whether reviewers catch them. Sample auto-approved actions for after-the-fact review. Track approval rates and review time: an approver who accepts everything in two seconds is a warning sign about the system, not about the person. Rotate reviewers, and let them easily say "this looks wrong" without justification.

## Choosing: workflow, agent, or human

You now have three families of answer: a fixed workflow, an agent that chooses its own path, and a person. Use the questions in this flowchart, from top to bottom, to pick the simplest one that works.

```mermaid
flowchart TB
    A["New task"] --> B{"Can you write<br/>the steps down?"}
    B -->|"yes"| C["Use a workflow<br/>chaining, routing, parallel"]
    B -->|"no"| D{"Is a mistake costly<br/>or irreversible?"}
    D -->|"yes"| E{"Can a gate and<br/>narrow tools contain it?"}
    D -->|"no"| F["Agent with limits<br/>and review by sampling"]
    E -->|"yes"| G["Agent with approval gates"]
    E -->|"no"| H["Human decides,<br/>agent only assists"]
```

Read it as a ladder of caution. If the steps are known, code them. If they are not and mistakes are cheap, an agent with limits is fine. If mistakes are costly, the agent needs gates and narrow tools, and when even those cannot contain the harm, a person decides while the agent drafts and summarizes. Revisit the choice as evidence accumulates: tasks can move up or down.

## Common mistakes

- **Choosing one autonomy level for everything.** Decide per task using cost of error, reversibility, checkability, and volume.
- **Asking the model how confident it is.** Self-reported confidence is just generated text. Use agreement, rule checks, and missing-evidence signals measured outside the model.
- **Flooding reviewers.** If people approve everything, they stop reading. Auto-approve the safe, block the dangerous, and ask about the middle.
- **Handoffs with no context.** A person who must start over wastes the time the agent saved. Send a summary, evidence, what was tried, and the proposed action.
- **No audit trail.** Without a record of who decided and why, you cannot investigate a bad outcome or learn from it.

## Quick check

1. Name the four roles a person can play in the loop.

**Answer:** Approver (yes or no before an action), reviewer (checks results afterward), corrector (edits drafts or labels), and taker-over (handles the case entirely).

2. In the gate simulation, why does the 900-unit refund get blocked instead of sent to a person?

**Answer:** Its score reached the block threshold, which means the action is not the agent's to take at all. Policy decides it, and the case follows a different route.

3. Why is a model saying "I am 95 percent sure" an unreliable signal?

**Answer:** It is generated text, not a measurement, and a model can sound just as sure when wrong. Signals measured outside the model, such as agreement across attempts, are better.

4. How does parallelization differ from orchestrator-worker?

**Answer:** In parallelization, your code chooses the independent pieces in advance. In orchestrator-worker, a model decides the subtasks at run time.

5. What is one design change that reduces automation complacency?

**Answer:** Keep the approval queue small, show diffs and reasons, inject known-bad test items, or sample auto-approved actions for review.

## Key takeaways

- Choose autonomy per task by weighing cost of error, reversibility, checkability, and volume, and earn higher levels with evidence.
- People can approve, review, correct, or take over; match the role to the situation.
- An approval gate scores risk in ordinary code and auto-approves, asks, or blocks, with unknown tools scoring highest.
- A good handoff sends a summary, evidence, attempted steps, the proposed action, and how to undo it.
- Model self-reported confidence is unreliable; prefer agreement, rule checks, and missing-evidence signals.
- Oversight screens need summaries, diffs, and undo, and every decision belongs in an audit trail.
- Chaining, routing, parallelization, orchestrator-worker, and evaluator-optimizer give structure; use a workflow when you can write the steps down, and keep people in the places where mistakes cost most.
