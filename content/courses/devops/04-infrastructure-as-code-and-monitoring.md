---
title: "Infrastructure as Code and Monitoring"
summary: "Describe infrastructure as code, state, drift and idempotency, handle secrets safely, and use logs, metrics, traces, SLOs and well-designed alerts to run a service and learn from incidents."
duration: 15
order: 4
---

# Infrastructure as Code and Monitoring

Servers, networks and databases used to be set up by hand, one click at a time, and nobody could say exactly how a given server came to be. Modern teams describe infrastructure in files and then watch the running system closely. Code makes infrastructure repeatable, and monitoring tells you whether it is actually working for users.

## What you will learn

- Explain infrastructure as code and the difference between declarative and imperative styles.
- Describe state, drift and idempotency, and why each matters.
- Distinguish provisioning from configuration management.
- Handle secrets without putting them in code.
- Describe logs, metrics and traces, and define SLIs and SLOs.
- Design alerts that avoid fatigue and describe the stages of an incident.

## Why infrastructure as code

**Infrastructure as code (IaC)** means defining servers, networks, databases and other resources in text files that tools read and apply, instead of creating them by hand in a console.

Manual setup has predictable problems. It cannot be repeated exactly, so a test environment slowly differs from production. It leaves no history, so nobody knows who changed what. And it does not scale: building ten environments by clicking takes ten times as long and invites ten different mistakes.

When infrastructure is code, you gain what you already have for application code. Files live in version control, so every change has an author, a reason and a history. Changes go through review. You can create an identical copy of an environment on demand, and you can rebuild after a disaster. The environment becomes something you can read, not a mystery to remember.

## Declarative vs imperative

There are two styles of describing what you want.

An **imperative** approach gives step-by-step commands: create a server, then attach a disk, then open a port. You control the order, but you must also handle what already exists. Running the same script twice might create two servers.

A **declarative** approach describes the end state you want: "there should be one server of this size with these ports open." The tool compares that description with reality and works out the steps. You say what, and the tool decides how.

| Aspect | Imperative | Declarative |
| --- | --- | --- |
| You write | Steps | Desired end state |
| Re-running | Can duplicate or fail | Safe if tool is well designed |
| Handles existing resources | You must check | Tool compares and reconciles |
| Reads like | A recipe | A blueprint |

Many modern IaC tools are declarative because the blueprint style is easier to review and keep consistent. Imperative scripts remain useful for one-off tasks.

## State and drift

To compare desired and actual infrastructure, a declarative tool needs to know what it already created. It records this in **state**, a stored record that maps each resource in your files to a real resource in the world.

```mermaid
flowchart LR
    code["Desired state<br/>(your files)"] --> plan["Plan: compare"]
    state["Recorded state"] --> plan
    real["Real infrastructure"] --> plan
    plan --> apply["Apply only the differences"]
```

The tool reads your files, the recorded state and the real system, and produces a **plan**, a preview of what it would add, change or remove. You review it, and only then apply it. Reading the plan before applying is one of the most valuable habits in IaC.

**Drift** happens when real infrastructure no longer matches the files, usually because someone changed it by hand in a console. Drift is dangerous because the next apply may undo the manual fix, or the files may describe something that no longer exists. Reduce drift by making code the only way to change things, and by running periodic checks that compare reality with the files.

State often holds sensitive details and must not be edited casually. Teams typically store it in a shared, access-controlled location so two people do not apply conflicting changes at once.

## Idempotency

An operation is **idempotent** if running it once or many times leaves the system in the same final state. Setting a light switch to "on" is idempotent: pressing "set on" twice still leaves it on. Toggling is not, since two toggles return to off.

Idempotency matters because automation runs repeatedly. A pipeline may retry after a network error, or you may re-run a change to fix a half-finished attempt. If the operation is idempotent, retrying is safe. If not, you may create duplicates or break things.

You can see the difference in a tiny illustration.

```python
def ensure_line(lines, wanted):
    if wanted not in lines:      # check first: idempotent
        lines.append(wanted)
    return lines

config = ["port=80"]
ensure_line(config, "debug=off")
ensure_line(config, "debug=off")
print(config)
```

```text
['port=80', 'debug=off']
```

Running `ensure_line` twice still produces one `debug=off` line, because it checks the current state before acting. Declarative tools do exactly this at a large scale.

## A small declarative example

Here is a clearly illustrative description of a small environment. It does not belong to any specific tool, and real tools use their own syntax.

```yaml
# Illustrative only: real IaC tools use their own syntax
network:
  name: app-network
  address_range: "10.0.0.0/16"

server:
  name: web-1
  size: small
  network: app-network
  open_ports: [80, 443]

database:
  name: app-db
  engine: relational
  private: true
```

Notice what the file does not say. It does not say how to create a network or in what order. It states desired facts, such as the server being attached to the network, and the tool derives the order from those relationships. Because the file is plain text, a reviewer can see that the database is private and that only two ports are open. A security mistake becomes visible in a diff instead of hidden in a console.

## Provisioning vs configuration management

These two jobs are related but different.

**Provisioning** creates the infrastructure itself: networks, virtual machines, databases, load balancers, and storage. It answers "what resources exist?"

**Configuration management** sets up the software and settings on those machines: which packages are installed, which files exist, and which services run. It answers "what is the state inside each machine?"

Different tools often specialise in one or the other, and some cover both. In a container-based setup, much of configuration management moves into the image build, so a server is replaced rather than modified. This leads to the idea of **immutable infrastructure**: you never patch a running server in place. You build a new image or machine from code, switch to it and throw the old one away. That avoids servers that slowly become unique, sometimes called snowflakes, which nobody can reproduce.

## Managing secrets

A **secret** is a value that grants access, such as a password, an API key or a private certificate key. Infrastructure code needs them, but they must not appear in files in version control. Version history is permanent and widely copied, so a leaked secret must be treated as compromised even after you delete it.

Safer approaches follow a few rules.

- Store secrets in a dedicated **secrets manager** or the secret feature of your platform, and let the application or pipeline fetch them at run time.
- Give each service its own credential with the **least privilege**, the minimum access it needs.
- **Rotate** secrets, meaning replace them regularly and immediately after any suspected leak.
- Keep secrets out of logs, error messages and container images.
- Use short-lived credentials when your platform supports them.

In IaC files, refer to a secret by name or reference, never by value. Add automated secret scanning to your pipeline so accidental commits are caught early.

## Monitoring and the three pillars of observability

**Monitoring** means collecting data about a running system to check its health. **Observability** is the broader ability to understand what is happening inside a system from the data it produces, including questions you did not plan for. Three kinds of data are often called its pillars.

```mermaid
flowchart TB
    obs["Observability"] --> logs["Logs<br/>what happened"]
    obs --> metrics["Metrics<br/>how much, how often"]
    obs --> traces["Traces<br/>where time was spent"]
```

**Logs** are timestamped records of events, such as an error message. They give detail but are bulky. **Metrics** are numbers measured over time, such as requests per second or memory use. They are compact and good for dashboards and alerts. **Traces** follow one request as it passes through several services, showing where time was spent.

They work together. A metric alert says error rate is high. A trace shows which service is slow. Logs from that service explain why. Structured logs, with consistent fields such as request identifiers, make this search far easier.

## SLIs and SLOs

"Is the service good enough?" needs a precise answer. A **service level indicator (SLI)** is a measurement of one aspect of user experience, such as the fraction of requests that succeed, or the fraction that finish within a given time. A **service level objective (SLO)** is a target for that indicator over a period, such as "most requests succeed over a rolling window." The exact target is a business and engineering decision.

The gap between perfect and the SLO is the **error budget**: the amount of unreliability you can spend. If you have budget left, the team can ship faster and take risks. If the budget is spent, the team slows feature work and invests in reliability.

Why not aim for perfect? Because the cost of each extra bit of reliability rises steeply, and users cannot tell the difference beyond a point. SLOs turn the argument between "ship faster" and "be safer" into a shared, measurable rule. Pick SLIs that reflect what users feel, not internal numbers like CPU use.

## Alerting without fatigue

An **alert** notifies a person that something needs attention. Too many alerts cause **alert fatigue**: people start ignoring them, and a real emergency is lost in the noise.

Good alerting follows a few principles.

- **Alert on symptoms, not causes.** Page someone when users are affected (errors, slowness), not just because CPU is high.
- **Every alert must be actionable.** If there is nothing a person should do right now, it should not wake anyone up.
- **Separate urgency.** Send urgent issues to a pager and low-priority ones to a ticket or a daily summary.
- **Attach context.** Include a link to a dashboard and a **runbook**, a short guide that says how to investigate and fix.
- **Review regularly.** Delete or tune alerts that are noisy or never acted on.

A useful test: if an alert fires and the right response is to do nothing, the alert is wrong.

## The incident lifecycle

An **incident** is an unplanned event that disrupts or degrades a service. Handling incidents well is a skill that improves with a clear process.

```mermaid
flowchart LR
    detect["Detect"] --> respond["Triage and respond"]
    respond --> mitigate["Mitigate"]
    mitigate --> resolve["Resolve"]
    resolve --> review["Blameless review"]
    review --> improve["Improve system and alerts"]
    improve -.-> detect
```

First, monitoring **detects** the problem. The responder **triages**, which means judging severity and impact. The priority then is to **mitigate**: restore service quickly, often by rolling back a change or shifting traffic, even before the root cause is known. Later comes full **resolution**, followed by a blameless review that feeds improvements back into tests, alerts and automation.

Notice that stopping the harm comes before finding the cause. During an incident, clear roles help: one person coordinates, others investigate, and someone communicates status to users.

## Common mistakes

- **Changing infrastructure by hand.** It causes drift. Make changes in code, review the plan and apply.
- **Committing secrets to version control.** Use a secrets manager, rotate anything exposed, and scan for leaks.
- **Alerting on every metric.** Alert on user-facing symptoms and make each alert actionable.
- **Skipping the plan preview.** Always read what will be added, changed or destroyed before applying.
- **Setting SLOs on internal numbers.** Base them on what users experience, such as success and latency.

## Quick check

1. What is the difference between declarative and imperative IaC?

**Answer:** Declarative code states the desired end state and lets the tool work out the steps. Imperative code lists the steps to run.

2. What is drift, and how do you reduce it?

**Answer:** Drift is real infrastructure differing from the code, usually through manual changes. Reduce it by changing things only through code and checking regularly.

3. Why is idempotency important in automation?

**Answer:** Automation retries and re-runs, and an idempotent operation gives the same end state however many times it runs.

4. What should come first in an incident, mitigation or finding the root cause?

**Answer:** Mitigation. Restore service first, then investigate the cause and learn from it.

## Key takeaways

- Infrastructure as code makes environments repeatable, reviewable and versioned.
- Declarative tools compare desired state, recorded state and reality to produce a plan before applying.
- Drift appears when infrastructure is changed outside code; idempotent operations make re-running safe.
- Provisioning creates resources; configuration management sets up what runs on them.
- Keep secrets out of code, use least privilege and rotate credentials.
- Logs, metrics and traces answer different questions and work best together.
- SLIs and SLOs define good enough, and symptom-based, actionable alerts prevent fatigue.
