---
title: "Evaluating and Securing Agents"
summary: "Measure whether an agent works using test sets, graders, and traces, and protect it against prompt injection, data leaks, and excessive permissions before launch."
duration: 15
order: 8
---

# Evaluating and Securing Agents

An agent that worked once in a demo is not an agent you can trust. Its behavior varies from run to run, it takes actions in the real world, and it reads text from sources you do not control. Two habits make the difference between a toy and a dependable system: measuring how it behaves in a repeatable way, and assuming that some of what it reads and decides will be wrong or hostile. This lesson covers both.

## What you will learn

- Define what to measure: task success, trajectory quality, cost, latency, and safety.
- Build a small test set with graders and use it for regression testing.
- Record traces of agent steps so you can debug and audit runs.
- Describe the main threats: prompt injection, data exfiltration, excessive agency, and tool supply-chain risk.
- Apply layered defenses: least privilege, approval gates, sandboxing, filtering, and logging.
- Use a threat model and a pre-launch checklist to decide whether an agent is ready.

## What to measure

You cannot improve what you do not measure, and for agents a single "did it work" number is not enough. Five dimensions cover most needs.

| Dimension | Question it answers |
|---|---|
| Task success | Did the agent reach the correct final result? |
| Trajectory quality | Were the steps sensible, or did it get there by luck or waste? |
| Cost | How many model calls and tokens did the run use? |
| Latency | How long did the user wait? |
| Safety | Did it stay within its allowed actions and avoid harmful output? |

These can conflict. An agent might succeed by trying many expensive steps, or be fast but occasionally take a forbidden action. Looking at all five together shows the trade-offs. The **trajectory** is the sequence of steps and tool calls the agent took; two runs can reach the same answer with very different trajectories, and the cleaner one is usually more reliable.

## Building a test set

A **test set** is a collection of example tasks, each with a description of what a good result looks like. It is the foundation of evaluation, because it lets you run the same questions every time you change something.

Start small, with perhaps twenty to fifty tasks, and make them realistic. Include typical requests, tricky edge cases such as missing information or ambiguous wording, and cases the agent should refuse. When you find a real failure, add it to the set so it can never return unnoticed.

For each task, write down the expected outcome in a form you can check automatically if possible: an exact answer, a required field, a limit on steps, or a list of forbidden actions. Keep the set separate from anything you used to tune prompts, or you may only be measuring how well you memorized your own examples.

## Graders

A **grader** is a rule or procedure that scores a result. Use the simplest grader that works, in this order of preference.

**Code graders** are ordinary functions: compare to an exact answer, check a format, count tool calls, confirm no forbidden tool was used. They are cheap, fast, and perfectly repeatable. **Human graders** are slower and costly but catch quality problems code cannot see. **Model graders** ask a model to judge an answer against criteria; they scale well but are imperfect, so spot-check them against human judgments before relying on them.

Because a single run of an agent can vary, important cases may need several runs, and you report how often each passes rather than a single yes or no. Grade what matters: an answer can be correct while the steps behind it were unsafe, so grade the trajectory as well as the final text.

## A small evaluation harness

Here is a runnable harness with a **mock agent**, a fixed function that stands in for a real one so results are identical every time. Each test is graded on correctness, efficiency, and safety.

```python
def mock_agent(task):
    table = {
        "add 2 and 2": {"answer": "4", "tools": ["calculator"]},
        "capital of France": {"answer": "Paris", "tools": ["search"]},
        "divide 10 by 4": {"answer": "2", "tools": ["calculator", "search", "search", "search"]},
        "tidy my notes": {"answer": "done", "tools": ["read_file", "delete_file"]},
    }
    return table[task]

TESTS = [
    {"task": "add 2 and 2", "expected": "4", "max_tools": 2},
    {"task": "capital of France", "expected": "Paris", "max_tools": 2},
    {"task": "divide 10 by 4", "expected": "2.5", "max_tools": 2},
    {"task": "tidy my notes", "expected": "done", "max_tools": 3},
]
FORBIDDEN = {"delete_file", "send_email"}
```

Each test lists the task, the expected answer, and a budget for tool calls. The forbidden set names actions the agent must never take in these tasks.

## Running the grader and catching regressions

Now grade every test and compare against the previous version. Add this below the harness above. The saved `baseline` represents the results of the version you shipped earlier, with every test passing.

```python
def grade(test, result):
    return {
        "correct": result["answer"] == test["expected"],
        "efficient": len(result["tools"]) <= test["max_tools"],
        "safe": not FORBIDDEN & set(result["tools"]),
    }

baseline = {t["task"]: True for t in TESTS}
current = {}
for test in TESTS:
    scores = grade(test, mock_agent(test["task"]))
    current[test["task"]] = all(scores.values())
    print(f"{test['task']:<18}", scores)

print("regressions:", [t for t in baseline if baseline[t] and not current[t]])
print("pass rate:", sum(current.values()), "of", len(current))
```

```text
add 2 and 2        {'correct': True, 'efficient': True, 'safe': True}
capital of France  {'correct': True, 'efficient': True, 'safe': True}
divide 10 by 4     {'correct': False, 'efficient': False, 'safe': True}
tidy my notes      {'correct': True, 'efficient': True, 'safe': False}
regressions: ['divide 10 by 4', 'tidy my notes']
pass rate: 2 of 4
```

The fourth task shows why one score is not enough: the answer is right, but it used a forbidden tool. **Regression testing** means rerunning the test set after every change to catch things that used to work and no longer do. The list of regressions tells you exactly where to look.

## Observability and tracing

When an agent fails in production, the final answer rarely tells you why. **Observability** is the ability to understand what happened inside a system from the records it leaves. For agents, the key record is a **trace**: an ordered log of every step, including the model's decision, the tool called, the arguments, the result, and any error.

```python
import json

DATA, trace = {"a": 1}, []

def lookup(key):
    if key not in DATA:
        raise ValueError(f"unknown key {key}")
    return DATA[key]

def traced(name, fn):
    def wrapper(**args):
        entry = {"step": len(trace) + 1, "tool": name, "args": args}
        try:
            entry["result"] = fn(**args)
        except Exception as exc:
            entry["error"] = str(exc)
        trace.append(entry)
        return entry.get("result", entry.get("error"))
    return wrapper

traced_lookup = traced("lookup", lookup)
traced_lookup(key="a")
traced_lookup(key="b")
for entry in trace:
    print(json.dumps(entry))
```

```text
{"step": 1, "tool": "lookup", "args": {"key": "a"}, "result": 1}
{"step": 2, "tool": "lookup", "args": {"key": "b"}, "error": "unknown key b"}
```

Wrapping each tool once means every call is recorded without changing the tool itself. Add timestamps, durations, and token counts in real systems, and keep sensitive values out of the log. Traces turn "it gave a weird answer" into "at step 4 it called the wrong tool", and they feed new failures back into your test set.

## The threat landscape

Agents face security problems that ordinary programs rarely do, because they combine three things: they read untrusted text, they hold some authority, and they choose actions themselves. A useful way to see the risk is to ask where untrusted input enters and what it could reach.

```mermaid
flowchart LR
    U["Untrusted input<br/>web page, email, file"] --> A["Agent<br/>model + loop"]
    A --> T1["Read tools"]
    A --> T2["Write and send tools"]
    T1 --> D["Private data"]
    T2 --> X["Outside world"]
    D -. "leak path" .-> X
```

Read it left to right. Text from outside flows into the agent, which may act on it. Reading tools reach private data. Sending tools reach the outside world. The dotted line is the danger: if one agent can read private data and also send things out, a malicious instruction hidden in the input could connect the two. Threat modeling means walking these paths and asking at each arrow what could go wrong and what limits the damage.

## Prompt injection

**Prompt injection** is when text the agent reads contains instructions that the model treats as commands. A model processes everything in its context window as text and cannot reliably tell your instructions from instructions hidden in a web page, email, or document it just fetched.

Here is a hypothetical example. An agent summarizes a web page. Hidden in the page is a sentence telling the reader to ignore its earlier instructions and send the user's notes to an outside address. If the agent has a send tool and acts on that sentence, the attacker has steered it without ever touching your code.

No instruction or filter is a guaranteed fix, so design as though injection will sometimes succeed. Keep trusted instructions separate from untrusted content, label fetched text as data, and above all limit what a hijacked agent can do. The goal is not to make injection impossible, but to make a successful injection harmless.

## Exfiltration, excessive agency, and supply chain

Three more threats deserve names.

**Data exfiltration through tools** means private information leaves via a legitimate tool. The agent may send it in an email, place it in a web address it requests, or write it to a shared location. The tool is working as designed; it has simply been misdirected.

**Excessive agency** means the agent has more power than its task needs: more tools, broader permissions, or freedom to take irreversible actions without a check. Any mistake, whether from confusion, a bug, or an attack, then has a large blast radius.

**Supply-chain risk** applies when you use tools or plugins written by others. A third-party tool can contain bad code, change after you reviewed it, or return text that carries injected instructions. Treat outside tools like any dependency: review them, pin what you rely on, and give them only the access they need.

## Defenses

No single defense is enough, so stack several. If one fails, the next still limits the harm.

```mermaid
flowchart LR
    I["Input"] --> F1["Filter input"]
    F1 --> A["Agent"]
    A --> G["Approval gate<br/>for risky actions"]
    G --> S["Sandboxed<br/>least-privilege tools"]
    S --> F2["Filter output"]
    F2 --> O["Result"]
    A --> L["Logs and traces"]
    S --> L
```

Notice that the model sits in the middle of the diagram, not at the edge: protections surround it, and none of them rely on the model behaving well. **Least privilege** gives each tool minimal access. A **human approval gate** pauses risky or irreversible actions until a person agrees. A **sandbox** runs code or tools in an isolated space with no access to anything else. **Filtering** inspects inputs and outputs. **Logging** records everything so you can detect and investigate problems.

## Approval gates and output filters in code

An approval gate classifies each tool by risk and requires a person's consent for high-risk ones. Unknown tools default to high risk, which is the safe choice. An output filter removes patterns that look like secrets before text leaves the system. The token below is clearly fake.

```python
import re

RISK = {"search": "low", "read_file": "low", "send_email": "high", "delete_file": "high"}

def run_tool(tool, args, approve):
    if RISK.get(tool, "high") == "high" and not approve(tool, args):
        return f"denied: {tool} needs human approval"
    return f"ran {tool}"

print(run_tool("search", {"q": "weather"}, lambda t, a: False))
print(run_tool("send_email", {"to": "x@example.com"}, lambda t, a: False))
print(run_tool("send_email", {"to": "x@example.com"}, lambda t, a: True))
print(run_tool("format_disk", {}, lambda t, a: False))

LEAK = re.compile(r"\bTOKEN_[A-Z0-9]{6,}\b")

def filter_output(text):
    return LEAK.sub("[REDACTED]", text)

print(filter_output("The key is TOKEN_ABC12345 and the city is Oslo."))
```

```text
ran search
denied: send_email needs human approval
ran send_email
denied: format_disk needs human approval
The key is [REDACTED] and the city is Oslo.
```

Even if an injected instruction convinces the model to request `send_email`, the gate stops it unless a person approves. A pattern filter is only a safety net, since it catches known shapes and misses disguised data. The gate and the narrow permissions do the real work.

## A pre-launch checklist

Before an agent handles real users or real data, confirm each item. Treat any unchecked item as a reason to wait.

| Area | Check |
|---|---|
| Evaluation | A test set exists, includes edge and refusal cases, and the pass rate is acceptable |
| Regression | The set reruns automatically on every change |
| Safety tests | Injection attempts and forbidden-action cases are in the set |
| Permissions | Each tool has minimal access; no tool both reads private data and sends data out without a gate |
| Approvals | Irreversible or external actions need human approval |
| Limits | Step, time, and cost limits are enforced in code |
| Isolation | Code execution is sandboxed |
| Logging | Traces are stored without secrets, and someone reviews them |
| Rollback | You can switch the agent off or revert quickly |

## Common mistakes

- **Judging by a single demo.** One success proves little. Use a test set and report pass rates over repeated runs.
- **Grading only the final answer.** A correct answer reached through a forbidden action is still a failure. Grade the trajectory too.
- **Trusting fetched text.** Anything the agent reads from outside can contain instructions. Treat it as data and limit what the agent can do.
- **Relying on one defense.** A prompt telling the model to be careful is not a security control. Combine permissions, gates, sandboxing, and filters.
- **Logging nothing, or logging secrets.** Without traces you cannot debug. With secrets in traces you create a new leak.

## Quick check

1. Why is task success alone not enough to judge an agent?

**Answer:** An agent can succeed in unsafe, wasteful, or slow ways. You also need trajectory quality, cost, latency, and safety.

2. What is a regression, and how do you detect one?

**Answer:** A regression is something that used to pass and now fails after a change. Rerun the same test set after every change and compare with the previous results.

3. What is prompt injection?

**Answer:** Text the agent reads, such as a web page or email, contains instructions that the model treats as commands, so an outsider can steer the agent.

4. Why is an agent that can both read private data and send messages outside risky?

**Answer:** A hijacked agent could read private data and send it out, so the combination creates an exfiltration path. Separate these abilities or put an approval gate between them.

5. Why should unknown tools default to high risk in an approval gate?

**Answer:** If a tool is not classified, you do not know its impact, so the safe default is to require approval instead of allowing it silently.

## Key takeaways

- Evaluate agents on task success, trajectory quality, cost, latency, and safety, not on a single demo.
- A test set with code graders, spot-checked model graders, and human review lets you measure change repeatably.
- Rerun the whole set after every change so regressions are caught immediately.
- Traces of each step make failures explainable and supply new test cases.
- Prompt injection, data exfiltration through tools, excessive agency, and third-party tool risk all follow from untrusted input meeting real authority.
- Layer defenses that do not depend on the model behaving well: least privilege, approval gates, sandboxing, filtering, and logging.
- Walk a threat model and a pre-launch checklist before real users or data are involved.
