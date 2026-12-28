---
title: "Prompting and Context Engineering"
summary: "Build prompts from clear parts, ask for structured output and validate it, fit the right information into a limited context window, and test prompt changes with a small set of cases."
duration: 20
order: 2
---

# Prompting and Context Engineering

A model can only work with the text you place in front of it. Two prompts that ask for the same thing can produce a useful answer or a useless one, depending on how they are written and what else is included. In an agent, the prompt is rebuilt on every step, so the skill is not only writing good instructions but also deciding what information gets into the window at all. That wider skill is often called **context engineering**.

## What you will learn

- Name the five parts of a prompt: role, task, context, examples, and output format.
- Write clear instructions with explicit constraints, and add few-shot examples when words are not enough.
- Ask for structured output and check it with a validator and a retry loop.
- Estimate a token budget and decide what to include, summarize, or drop.
- Manage prompts as versioned templates and test changes with a small set of cases.
- Recognize ambiguity, conflicting instructions, and prompt bloat before they cause failures.

## What a prompt is made of

A **prompt** is the full text a model receives for one call. In a chat-style system it is usually split into messages, but the model still reads it as one stream of tokens. Most useful prompts contain five parts, though not every prompt needs all of them.

| Part | Question it answers | Example |
|---|---|---|
| Role or system instructions | Who is the model and how should it behave? | "You are a support assistant for a bike shop." |
| Task | What exactly should it do now? | "Classify the message." |
| Context | What facts does it need? | Shop hours, a retrieved document |
| Examples | What does a good answer look like? | One or two input and output pairs |
| Output format | What shape must the reply take? | "One lowercase word" |

Think of briefing a capable new colleague who knows nothing about your situation. They need to know their job, the task, the background, a sample of good work, and how to hand it in. Leaving one out forces them to guess.

```mermaid
flowchart LR
    R["Role and rules"] --> P["Prompt"]
    T["Task"] --> P
    C["Context"] --> P
    E["Examples"] --> P
    F["Output format"] --> P
    P --> M["Model"]
    M --> O["Reply"]
```

## Assembling the parts

The parts are only text, so a prompt is built by ordinary code. Keeping the parts in separate variables means you can change one without touching the others, and an agent can swap the context in on every step. This first function joins the parts in a fixed order.

```python
def build_prompt(role, task, context, examples, output_format):
    lines = [f"ROLE: {role}", f"TASK: {task}", "CONTEXT:"]
    lines += [f"- {item}" for item in context]
    lines.append("EXAMPLES:")
    lines += [f"Input: {i} -> Output: {o}" for i, o in examples]
    lines.append(f"OUTPUT FORMAT: {output_format}")
    return "\n".join(lines)

prompt = build_prompt(
    role="You are a support assistant for a bike shop.",
    task="Classify the customer message as 'billing', 'repair', or 'other'.",
    context=["Opening hours are 9 to 5.", "Repairs take three days."],
    examples=[("My card was charged twice", "billing")],
    output_format="One lowercase word, nothing else.",
)
print(prompt)
print("words:", len(prompt.split()))
```

```text
ROLE: You are a support assistant for a bike shop.
TASK: Classify the customer message as 'billing', 'repair', or 'other'.
CONTEXT:
- Opening hours are 9 to 5.
- Repairs take three days.
EXAMPLES:
Input: My card was charged twice -> Output: billing
OUTPUT FORMAT: One lowercase word, nothing else.
words: 50
```

The labels such as `ROLE:` are a convention, not magic. Their only job is to make the structure obvious to the model and to you.

## Role and system instructions

**System instructions** are the standing rules that apply to every turn: the role, the tone, what to do when unsure, and what is out of scope. Put what stays constant there and what changes per request in the task and context. This keeps each part short and makes the system text easy to review.

A role works best when it narrows behavior rather than flatters the model. "You are an expert" tells the model very little. "You answer only from the supplied documents and say 'I do not know' when they do not contain the answer" gives it a rule it can follow and you can test.

Remember that instructions are requests, not guarantees. A model usually follows them but can ignore or misread them, especially in long prompts or when later text pushes against them. Anything that must be true, such as a forbidden action, needs a check in your code as well, as the earlier lessons on tools and loops showed.

## Clear instructions and constraints

Clear instructions say what to do, for whom, and within what limits. Vague requests leave the model to choose the missing details, and its choices may not match yours. Compare "Summarize this" with "Summarize this email in two sentences for a busy manager, and start with the action required."

Useful constraints are specific and checkable: a length ("at most 50 words"), an audience, a list of allowed values, a source rule ("use only the context above"), and what to do in edge cases ("if the message is not about the shop, answer 'other'"). State edge cases explicitly, because the model will otherwise improvise.

Prefer saying what to do over what to avoid. "Reply in plain sentences" is easier to follow than a long list of forbidden styles. When you do need a prohibition, give the reason or the alternative.

A good test is to hand your prompt to a person with no background and ask what they would produce. If they would have to guess, the model will too.

## Few-shot examples

Sometimes it is easier to show than to describe. A **few-shot** prompt includes a handful of worked input and output pairs. A prompt with no examples is called **zero-shot**. Examples teach format, tone, and how to handle borderline cases at the same time.

Choose examples with care. They should be correct, cover the different labels or situations, and include at least one tricky case. If all your examples share one label, the model may lean toward that label. If one example has a typo in its answer, the model may copy the typo.

Examples cost tokens on every call, so use as few as work. Two or three well-chosen pairs usually teach more than ten similar ones. Keep the formatting of every example identical, since the model also learns the pattern of the layout.

Finally, make sure examples do not conflict with your written rules. If the instructions say "one word" and an example answers in a sentence, the model has to pick one, and you cannot predict which.

## Asking for structured output

Programs need data, not prose. If your code will read the reply, ask for a format it can parse, most often JSON, and describe the exact keys, types, and allowed values. Add "return only the JSON, with no other text". Models often wrap answers in friendly sentences or code fences unless told not to.

Asking is not enough. The reply is still generated text, so it can be invalid JSON, miss a key, use a value outside your list, or add extra fields. This is the same rule as for tool calls: model output is untrusted until your code checks it.

```mermaid
flowchart LR
    A["Prompt asks<br/>for JSON"] --> B["Model reply"]
    B --> C{"Parses and<br/>matches rules?"}
    C -->|"yes"| D["Use the data"]
    C -->|"no"| E{"Tries left?"}
    E -->|"yes"| F["Add the error<br/>to the prompt"]
    F --> B
    E -->|"no"| G["Fail safely"]
```

Read the diagram from the left. The validator is the gate before any data is used. A rejected reply does not vanish: the specific error is fed back so the next attempt can fix it. The loop ends in either success or a deliberate, safe failure after a fixed number of tries.

## A JSON validator

The validator below parses the text, then checks the shape of the result. It returns either the data or a specific error message, never both. It uses only the standard library.

```python
import json

ALLOWED = {"positive", "negative", "neutral"}

def validate(text):
    try:
        data = json.loads(text)
    except json.JSONDecodeError as exc:
        return None, f"not valid JSON ({exc.msg})"
    if not isinstance(data, dict):
        return None, "top level must be an object"
    errors = []
    if data.get("sentiment") not in ALLOWED:
        errors.append(f"sentiment must be one of {sorted(ALLOWED)}")
    conf = data.get("confidence")
    if isinstance(conf, bool) or not isinstance(conf, (int, float)) or not 0 <= conf <= 1:
        errors.append("confidence must be a number from 0 to 1")
    extra = set(data) - {"sentiment", "confidence"}
    if extra:
        errors.append(f"unexpected keys {sorted(extra)}")
    return (data, None) if not errors else (None, "; ".join(errors))
```

Each rule maps to a failure you will meet in practice. The `bool` check is there because Python treats `True` as the number 1, which would slip through a naive number test. Collecting all errors in a list, instead of stopping at the first, gives the model everything to fix in one round. Specific messages like these are what make a retry effective.

## Running the retry loop with a mock model

Now we add a **mock model**: a fake, deterministic function that stands in for a real one so the example runs offline and gives identical output every time. This mock misbehaves on purpose. It wraps its first answer in chatty text, and only answers cleanly once the prompt contains a rejection message. Add this below `validate`.

```python
def mock_model(prompt):
    if "Your last reply was rejected" not in prompt:
        return 'Sure! {"sentiment": "positive", "confidence": 0.9}'
    return '{"sentiment": "positive", "confidence": 0.9}'

def ask_for_json(prompt, max_tries=3):
    for attempt in range(1, max_tries + 1):
        reply = mock_model(prompt)
        data, error = validate(reply)
        print(f"attempt {attempt}: {'ok' if data else error}")
        if data:
            return data
        prompt += f"\nYour last reply was rejected: {error}. Return only JSON."
    raise ValueError("no valid reply")

print(ask_for_json("Rate: 'Great bike!'"))
```

```text
attempt 1: not valid JSON (Expecting value)
attempt 2: ok
{'sentiment': 'positive', 'confidence': 0.9}
```

The first reply fails because of the extra "Sure!" text. The error is appended to the prompt, and the second attempt passes. Notice `max_tries`: without a cap, a stubborn model could loop forever. Many real systems also offer a mode that constrains output to a schema, which reduces these failures, but you should still validate, because the check is cheap and the guarantee is yours.

## The context window is a budget

The **context window** is the fixed number of tokens a model can read and write in one call. Everything competes for that space: system instructions, conversation history, retrieved documents, tool descriptions, tool results, the current question, and the reply itself. When the input grows past the limit, the call fails or the oldest material is lost.

Even before the hard limit, more text is not always better. A long prompt costs more, runs slower, and can bury the one fact that matters among many that do not. Models can also pay uneven attention across a long input, so important instructions and facts are safer when they are short, clearly labelled, and near the task.

Treat the window like a budget. You decide how many tokens each kind of content may spend, and you reserve room for the reply. Agents make this urgent, because every step adds tool results and history, so the context grows each time around the loop.

## Include, summarize, or drop

For each piece of information, choose one of three actions. **Include** it as it is when the model needs the exact wording. **Summarize** it when only the gist matters, for example older conversation turns. **Drop** it when it is not relevant to the current step.

| Content | Usual choice | Why |
|---|---|---|
| System instructions | Include | They apply to every step |
| Current question or task | Include | It defines the work |
| Most relevant documents | Include, best first | The answer depends on them |
| Older conversation turns | Summarize | Gist is enough |
| Big raw tool output | Summarize or trim | Only a few fields matter |
| Unrelated past topics | Drop | Noise costs tokens and focus |

Summaries lose detail, so keep anything the model must quote exactly, such as an order number, outside the summary or copy it into it. Dropping is not failure; deliberately leaving things out is most of the craft.

## A token budget calculator

A **token** is the unit a model reads, usually a short word or a piece of a word. Real tokenizers differ between systems, so the numbers below are **approximate**: we count words and multiply by 4/3, a rough rule of thumb that is good enough for planning. Use your real tokenizer or the counts your system reports before relying on exact limits.

```python
def approx_tokens(text):
    # Approximate: real tokenizers differ; about 4 tokens per 3 words
    return round(len(text.split()) * 4 / 3)

WINDOW = 200
RESERVED_FOR_REPLY = 60

parts = {
    "system instructions": "You are a careful assistant for a bike shop. " * 3,
    "conversation history": "User asked about repair times and the shop replied. " * 8,
    "retrieved documents": "Repairs take three days and cost a fixed fee. " * 6,
    "current question": "How long will my repair take?",
}

used = 0
for name, text in parts.items():
    tokens = approx_tokens(text)
    used += tokens
    print(f"{name:22} {tokens:4} tokens (approx)")

available = WINDOW - RESERVED_FOR_REPLY
print(f"{'input total':22} {used:4} of {available} allowed")
print("over budget by", max(0, used - available))
```

```text
system instructions      36 tokens (approx)
conversation history     96 tokens (approx)
retrieved documents      72 tokens (approx)
current question          8 tokens (approx)
input total             212 of 140 allowed
over budget by 72
```

The window is deliberately tiny so the problem is visible. The reply reservation matters: if input fills the whole window, the model has no room to answer. Here the history is the biggest spender, which makes it the first candidate to summarize or trim.

## Assembling context within a budget

The next step is to make the program decide. The assembly function below always keeps the system text and the question, adds documents in best-first order while they fit, and then fills the remaining space with the newest conversation turns. The oldest turns are the ones left out.

```python
def approx_tokens(text):
    return round(len(text.split()) * 4 / 3)

def assemble(system, question, docs, history, budget):
    kept = [system, question]
    used = sum(approx_tokens(t) for t in kept)
    included_docs = []
    for doc in docs:  # docs arrive best-first
        if used + approx_tokens(doc) <= budget:
            included_docs.append(doc)
            used += approx_tokens(doc)
    included_turns = []
    for turn in reversed(history):  # newest turns matter most
        if used + approx_tokens(turn) <= budget:
            included_turns.insert(0, turn)
            used += approx_tokens(turn)
    dropped = len(history) - len(included_turns)
    return included_docs, included_turns, dropped, used
```

Here is a run with six history turns and two documents, using a budget of 95 approximate tokens.

```python
history = [f"turn {i}: " + "words " * 12 for i in range(1, 7)]
docs = ["Repairs take three days.", "Repairs cost a fixed fee of twenty dollars for basic jobs."]
docs_in, turns_in, dropped, used = assemble(
    "Answer using the documents only.", "How long is a repair?", docs, history, budget=95)
print("docs kept:", len(docs_in))
print("turns kept:", [t.split(":")[0] for t in turns_in])
print("turns dropped:", dropped, "| tokens used:", used)
```

```text
docs kept: 2
turns kept: ['turn 4', 'turn 5', 'turn 6']
turns dropped: 3 | tokens used: 91
```

In a fuller version, the three dropped turns would be replaced by one short summary line so the thread of the conversation is not lost.

## A context-assembly flowchart

Real agents repeat the same decisions on every step, so it helps to see them as a procedure. The diagram shows one pass of context assembly before each model call.

```mermaid
flowchart TB
    A["Start a step"] --> B["Add system instructions<br/>and current task"]
    B --> C["Reserve tokens<br/>for the reply"]
    C --> D["Add relevant documents<br/>and tool results, best first"]
    D --> E{"Over budget?"}
    E -->|"no"| H["Call the model"]
    E -->|"yes"| F["Summarize older history,<br/>trim large outputs"]
    F --> G{"Still over?"}
    G -->|"no"| H
    G -->|"yes"| I["Drop lowest-priority items"]
    I --> H
```

Follow it top to bottom. The fixed parts go in first, because they cannot be skipped. Optional material is added in priority order, and the budget check is what triggers summarizing and then dropping. Notice the order of the two fixes: summarizing keeps some value, so it comes before dropping, which removes it entirely.

## Prompt templates and versioning

A **prompt template** is a prompt with named blanks that your code fills in. Templates keep the instructions separate from the data, which avoids messy string joining and makes the prompt reviewable in one place. Treat templates like code: keep them in files, review changes, and give each one a **version** label.

Versioning matters because prompts change behavior. A small rewording can fix one case and break another, and without a label you cannot tell which prompt produced which result. Log the template name and version with each run, so a bad answer can be traced back to the exact text that caused it.

```python
from string import Template

PROMPTS = {
    "classify@1": Template("Classify this message: $message"),
    "classify@2": Template(
        "You label bike-shop messages.\n"
        "Reply with exactly one word: billing, repair, or other.\n"
        "Message: $message"
    ),
}
LOG = []

def render(name, **values):
    text = PROMPTS[name].substitute(**values)
    LOG.append({"prompt": name, "chars": len(text)})
    return text

print(render("classify@2", message="My chain is broken"))
print(LOG)
try:
    render("classify@2")
except KeyError as exc:
    print("missing value:", exc)
```

```text
You label bike-shop messages.
Reply with exactly one word: billing, repair, or other.
Message: My chain is broken
[{'prompt': 'classify@2', 'chars': 113}]
missing value: 'message'
```

`substitute` raises an error when a blank has no value, so a forgotten variable fails loudly in your tests instead of sending the literal text `$message` to the model. The `@1` and `@2` suffixes are a simple versioning scheme. Whatever scheme you use, never edit a released version in place; add a new one so old results stay explainable.

## Common failure patterns

Most prompt problems fall into a few families, and naming them makes them easier to spot.

| Pattern | What it looks like | Fix |
|---|---|---|
| Ambiguity | "Make it short" with no limit; two plausible readings of the task | Give a number, an audience, and edge-case rules |
| Conflicting instructions | "Be brief" and "explain every step"; an example that breaks a rule | Remove one, or state which rule wins |
| Prompt bloat | Pages of rules, many patched-in exceptions, duplicated text | Cut to what is tested; move facts into retrieved context |
| Missing context | The answer depends on data the prompt never included | Add the facts, or give the model a way to fetch them |
| Buried instructions | The key rule sits in the middle of a long document | Put critical rules in the system part and near the task |

Bloat deserves special attention because it grows by accident. Each failure tempts you to add another sentence, and after a dozen patches nobody knows which lines still matter. Every line costs tokens, and some lines quietly contradict others. Treat a prompt like code: delete what is not pulling its weight, and keep a test that proves a rule is needed before you add it.

## Testing prompts with a small set of cases

Because you cannot tell by reading whether a rewording is better, test it. A **prompt test** runs the prompt on a small fixed set of inputs with known expected outputs and counts how many pass. Even five to ten cases catch many regressions, and the set grows each time you find a new failure. This connects to the evaluation methods in the lesson on evaluating and securing agents.

The following mock model behaves the way the two versions of our classifier would. Given the strict instruction, it answers with one word; without it, it adds chatter. The mock is a stand-in, so the point is the testing method, not the model.

```python
def mock_model(prompt):
    message = prompt.split("Message:")[-1].lower()
    label = "billing" if "charge" in message else "repair" if "chain" in message else "other"
    if "exactly one word" in prompt:
        return label
    return f"Thanks for writing! Category: {label}."

CASES = [
    ("I was charged twice", "billing"),
    ("My chain is broken", "repair"),
    ("Do you sell helmets?", "other"),
]
```

## Running the prompt test

The runner fills a template for each case, calls the model, and compares the reply with the expectation. Comparing exact text works here because we asked for one word; for free-form answers you would check for required facts or use a more flexible grader.

```python
def run_suite(template):
    passed = 0
    for message, expected in CASES:
        reply = mock_model(template.format(message=message))
        ok = reply.strip() == expected
        passed += ok
        print(f"  {'PASS' if ok else 'FAIL'} {message!r} -> {reply!r}")
    return passed

v1 = "Classify this message:\nMessage: {message}"
v2 = "Reply with exactly one word: billing, repair, or other.\nMessage: {message}"
for name, template in [("v1", v1), ("v2", v2)]:
    print(name, f"{run_suite(template)}/{len(CASES)}")
```

```text
  FAIL 'I was charged twice' -> 'Thanks for writing! Category: billing.'
  FAIL 'My chain is broken' -> 'Thanks for writing! Category: repair.'
  FAIL 'Do you sell helmets?' -> 'Thanks for writing! Category: other.'
v1 0/3
  PASS 'I was charged twice' -> 'billing'
  PASS 'My chain is broken' -> 'repair'
  PASS 'Do you sell helmets?' -> 'other'
v2 3/3
```

Version 1 fails every case, not because its labels are wrong but because it never asked for the format the code expects. The test makes that visible in seconds. With a real model, replies vary, so run important cases more than once and watch for cases that pass only sometimes. Keep the suite after the prompt is fixed, so a later edit cannot silently undo the improvement.

## Common mistakes

- **Vague instructions.** "Be helpful and concise" leaves the key choices to chance. Give numbers, audiences, allowed values, and edge-case rules.
- **Trusting structured output.** A reply that looks like JSON may not parse or may break your rules. Validate every reply and feed specific errors back with a capped number of retries.
- **Filling the window just because it is there.** Extra documents and old turns dilute the useful facts and raise cost. Reserve room for the reply and include only what the current step needs.
- **Editing prompts without tests or versions.** A fix for one case can break three others. Keep a small test set, version every template, and log the version with each run.
- **Contradictions between rules and examples.** If an example breaks a written rule, the model has to guess which to follow. Read your prompt once as if you were the model and look for conflicts.

## Quick check

1. Name the five parts of a prompt.

**Answer:** Role or system instructions, task, context, examples, and output format.

2. Why must you validate a model's JSON reply even when the prompt asked for JSON only?

**Answer:** The reply is generated text and can be invalid, miss keys, use disallowed values, or include extra text. Validation catches this before the data is used.

3. When should older conversation turns be summarized rather than included in full?

**Answer:** When only the gist matters and space is limited. Keep exact values the model must quote, and summarize before dropping so some value is kept.

4. Why do we log a version label with each prompt run?

**Answer:** Prompt wording changes behavior, so the label lets you trace a good or bad result to the exact template that produced it.

5. In the test example, why did version 1 score 0 out of 3?

**Answer:** It never told the model to reply with exactly one word, so the replies contained extra text that did not match the expected label.

## Key takeaways

- A prompt is built from role or system instructions, task, context, examples, and output format; assemble them in code from separate parts.
- Clear instructions give specific, checkable constraints and state edge cases instead of leaving the model to guess.
- Few-shot examples teach format and borderline cases, but they cost tokens and must agree with your written rules.
- Structured output must be validated, with specific error messages fed back and a hard limit on retries.
- The context window is a budget: reserve space for the reply, include what the step needs, summarize the gist, and drop the rest.
- Token counts by word are only approximate; use your real tokenizer when exact limits matter.
- Version prompt templates and test every change against a small fixed set of cases, using a mock model when you want repeatable results.
