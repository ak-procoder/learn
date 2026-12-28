---
title: "Operating in the Cloud: Automation, Observability, and Reliability"
summary: "Automate infrastructure and delivery, scale with policies, observe systems with metrics, logs and traces, and manage reliability with SLOs, error budgets, runbooks and incident response."
duration: 20
order: 15
---

# Operating in the Cloud: Automation, Observability, and Reliability

Building a cloud system is the easy half. The harder half is running it every day while it changes, grows and occasionally breaks. Cloud operations is the craft of making that routine: automating repeatable work, seeing what the system is doing, and agreeing in advance how reliable it needs to be. Teams that do this well deploy often and sleep well; teams that do not spend their time fighting fires.

## What you will learn

- Explain infrastructure as code and why declared, version-controlled infrastructure beats manual setup.
- Describe a CI/CD pipeline for a cloud application and the common deployment strategies.
- Write and reason about an autoscaling policy, including its limits.
- Distinguish metrics, logs and traces by the questions each one answers.
- Calculate an SLI, an SLO, an error budget and a burn rate in a worked example.
- Outline incident response and runbooks, and describe the operational feedback loop.

## Why operations needs automation

A cloud environment is made of hundreds of settings: networks, permissions, machines, databases and rules. If a person sets them by hand in a web console, several problems appear. Nobody can say exactly what was configured, two environments that should match slowly differ, and rebuilding after a disaster depends on someone's memory. Manual work also does not scale: ten servers can be clicked through, ten thousand cannot.

Automation solves this by turning operational knowledge into text that a machine can run. The text can be reviewed by colleagues, stored with history, tested, and executed again and again with the same result. This is the foundation of everything else in this lesson. Autoscaling, deployment pipelines and recovery procedures all rely on the ability to create and change infrastructure without human hands.

The aim is not to remove people. It is to move their effort from repeating steps to designing, reviewing and improving the system. A good rule of thumb: if you have done a task by hand twice and expect to do it again, automate it.

## Infrastructure as code

**Infrastructure as code** (IaC) means describing your cloud resources in files and letting a tool create them. Tools exist from each provider and from independent vendors, and many can work across providers. The files live in version control (Git), so every change has an author, a date and a reason.

Most IaC tools are **declarative**. You state the desired end result, such as "three medium web machines and one private database", and the tool works out the steps. The opposite, **imperative**, style lists the steps themselves. Declarative is safer to repeat: running it twice gives the same state, a property called **idempotence**.

The tool compares your description with what actually exists and produces a plan, a list of changes. The simplified program below imitates that comparison with plain dictionaries. It does not call any cloud; it only shows the idea.

```python
desired = {
    "web-vm": {"size": "medium", "count": 3},
    "app-bucket": {"versioning": True},
    "db": {"backups": True},
}
actual = {
    "web-vm": {"size": "medium", "count": 2},
    "app-bucket": {"versioning": True},
    "old-test-vm": {"size": "large", "count": 1},
}

def plan(desired, actual):
    for name in desired:
        if name not in actual:
            yield f"create {name}"
        elif desired[name] != actual[name]:
            yield f"update {name}: {actual[name]} -> {desired[name]}"
    for name in actual:
        if name not in desired:
            yield f"delete {name}"

for step in plan(desired, actual):
    print(step)
```

```text
update web-vm: {'size': 'medium', 'count': 2} -> {'size': 'medium', 'count': 3}
create db
delete old-test-vm
```

## Drift and review

The plan above shows why IaC helps. The machine count differs from the description, the database is missing, and a stray test machine exists that nobody declared. That difference between declared and real is called **drift**. It usually appears when someone fixes a problem by hand in the console during an emergency and forgets to update the code.

Because the plan is a readable list, people can review it before anything changes. Reviewing a plan catches errors such as an accidental delete, which is far cheaper than discovering it afterwards. Pay particular attention to any line that destroys or replaces a resource that holds data.

---

Treat the code as the single source of truth. When you must change something by hand in an emergency, record it and bring the code back in line afterwards. Some teams run a scheduled drift check that reports differences without changing anything.

Two further habits make IaC safer. Keep secrets such as passwords out of the files, and read them from a dedicated secrets service at run time. And keep state, the record of what the tool believes exists, in a protected shared location so two people cannot apply conflicting changes at once. Starting small, with one network or one storage bucket, builds confidence quickly.

## CI/CD for cloud applications

**Continuous integration** (CI) means that every change to the code is automatically built and tested. **Continuous delivery** (CD) means that tested changes can be released to an environment automatically, and **continuous deployment** goes one step further by releasing every passing change to production without a manual approval. The shared goal is to make releases small, frequent and boring.

```mermaid
flowchart LR
    A["Commit<br/>to Git"] --> B["Build"]
    B --> C["Automated<br/>tests"]
    C --> D["Package<br/>artifact"]
    D --> E["Deploy to<br/>staging"]
    E --> F{"Checks<br/>pass?"}
    F -->|"Yes"| G["Deploy to<br/>production"]
    F -->|"No"| H["Stop and<br/>notify team"]
```

Read the pipeline left to right. A commit triggers a build and tests. If they pass, the result is packaged once as an **artifact**, such as a container image, and that same artifact moves through each environment. Building once and promoting the same artifact is important, because it guarantees that what you tested is what you ship. If any stage fails, the pipeline stops and the team is told.

Small changes are the secret. A release with one change is easy to understand and easy to undo. A release with two hundred changes hides its own bugs. Pipelines can also run infrastructure code, so application and infrastructure changes follow the same reviewed path.

## Deployment strategies

How a new version reaches users matters for reliability. Three strategies are common.

A **rolling deployment** replaces instances gradually, a few at a time, so capacity never drops to zero. It needs no extra environment, but during the rollout old and new versions run side by side, so they must be compatible.

A **blue-green deployment** keeps two full environments. Users are served by blue while you deploy and test the new version on green. You then switch traffic to green. If something is wrong, you switch back, which makes rollback fast. The cost is running two environments for a while.

---

A **canary deployment** sends a small share of real traffic to the new version first, watches key metrics, and increases the share only if the metrics stay healthy. It limits the damage of a bad release to a few users.

All three depend on being able to measure health automatically, which is why observability comes next. A related technique is the **feature flag**: code ships switched off and is turned on later for some users, separating deployment from release. Database changes need extra care, because a schema change that breaks the old version prevents rollback. A common pattern is to make changes in steps that stay compatible with both versions.

## Autoscaling policies

**Autoscaling** adds or removes capacity automatically as demand changes. It exists so that you neither pay for idle machines at night nor fall over at peak. A **policy** is the rule that decides when to scale.

The most common policy is **target tracking**: choose a metric such as average CPU utilisation, set a target, and let the system adjust the instance count to keep the metric near it. The calculation is simply the current count multiplied by the ratio of the observed metric to the target, rounded up, then limited by a minimum and a maximum.

```python
import math

def desired_count(current, metric, target, minimum=2, maximum=10):
    wanted = math.ceil(current * metric / target)
    return max(minimum, min(maximum, wanted))

count = 2
for cpu in [40, 90, 85, 70, 50, 30, 20]:
    count = desired_count(count, cpu, target=50)
    print(f"cpu {cpu:>3}% -> {count} instances")
```

```text
cpu  40% -> 2 instances
cpu  90% -> 4 instances
cpu  85% -> 7 instances
cpu  70% -> 10 instances
cpu  50% -> 10 instances
cpu  30% -> 6 instances
cpu  20% -> 3 instances
```

The readings are simplified: in a real system, adding instances would spread the load and lower the reading. The sketch still shows the key behaviour, including the cap at the maximum and the floor at the minimum, which keeps some redundancy.

## Making autoscaling behave

A naive policy can misbehave. If it scales out when load rises and in the moment load dips, the group oscillates, a problem called **flapping**. Real systems add a **cooldown**, a waiting period after each action, and usually scale out quickly but scale in slowly. Starting a new instance also takes time, so demand can outrun the response. Keeping some spare headroom, or scaling on a metric that leads the problem such as queue length, helps.

Autoscaling has limits you should know. It only helps if the application can run as several identical copies, which means keeping session data and files out of individual machines. It cannot fix a slow database that every instance shares, because more web servers just send it more work. And it needs a maximum, or a bug or attack could scale you into an enormous bill.

Alongside reactive policies, teams use **scheduled scaling** for predictable patterns, such as more capacity before a known morning peak. Test your policy with a load test before relying on it. Choosing the metric deserves care: CPU suits compute-heavy work, request count or latency suits web traffic, and queue depth suits background workers.

## Observability: metrics, logs and traces

**Observability** is how well you can understand what is happening inside a system from the data it emits. Three kinds of data work together, and each answers a different question.

| Signal | What it is | Question it answers | Example |
|---|---|---|---|
| **Metrics** | Numbers measured over time | Is something wrong, and how big is it? | Error rate, latency, CPU use |
| **Logs** | Timestamped records of events | What exactly happened? | A line describing a failed payment |
| **Traces** | The path of one request across services | Where did the time go? | A checkout call passing through five services |

Metrics are cheap to store and quick to graph, so they drive dashboards and alerts. They tell you that something is wrong but rarely why. Logs hold the detail. Good logs are **structured**, meaning machine-readable fields such as a request ID and user ID, so you can search and filter them. Traces follow one request through many services, showing which step was slow or failed. They are especially valuable in microservice systems, where no single log shows the whole story.

The signals link together through a shared identifier. If every log line and trace carries the same request ID, you can jump from a spike on a graph to a failing trace to the exact log lines. Never log secrets or personal data, and watch log volume, because logging is also a cost meter. Monitoring tells you about problems you anticipated, while observability helps you investigate those you did not.

## SLIs, SLOs and error budgets

Alerting on every blip creates noise. To decide what matters, teams define reliability targets from the user's point of view.

A **service level indicator** (SLI) is a measurement of behaviour users care about, usually a ratio such as the proportion of requests that succeeded quickly. A **service level objective** (SLO) is the target for that indicator over a period, for example "99.9 percent of requests succeed over 30 days". An **error budget** is the amount of failure the SLO permits: 100 percent minus the target.

The budget is a powerful idea because it makes reliability a trade-off. A 99.9 percent target over 30 days allows 0.1 percent failure, which is 43.2 minutes of full outage in 43,200 minutes. While budget remains, the team can ship features and take risks. When it is used up, the team focuses on stability instead. This replaces arguments with a shared number.

---

Why not aim for 100 percent? It is impractical, extremely expensive, and users cannot tell the difference beyond a point, since their own networks and devices fail more often. Each additional nine, as in 99.99 percent, cuts the allowed failure by ten times and typically costs far more effort.

An **SLA** (service level agreement) is different: it is a contract, often with refunds, that a provider promises customers. SLOs are internal targets and are normally stricter than the SLA.

## A worked error-budget example

This is a hypothetical service with an SLO of 99.9 percent of requests succeeding over 30 days. After ten days it has served 5,000,000 requests, of which 3,200 failed. The program calculates the SLI, the budget and the burn rate, which is how fast the budget is being consumed compared with an even pace.

```python
SLO = 0.999
total_requests = 5_000_000
bad_requests = 3_200

sli = (total_requests - bad_requests) / total_requests
budget = round(total_requests * (1 - SLO))
used = bad_requests / budget

print(f"SLI: {sli:.4%}")
print(f"Error budget: {budget} bad requests")
print(f"Budget used: {used:.0%}, remaining: {budget - bad_requests}")

days_elapsed, window_days = 10, 30
burn_rate = used / (days_elapsed / window_days)
print(f"Burn rate: {burn_rate:.2f}x")
print(f"Budget gone after about {window_days / burn_rate:.1f} days at this pace")
```

```text
SLI: 99.9360%
Error budget: 5000 bad requests
Budget used: 64%, remaining: 1800
Burn rate: 1.92x
Budget gone after about 15.6 days at this pace
```

For simplicity the budget here is calculated on requests served so far. The SLI of 99.936 percent meets the 99.9 percent objective today, so the service looks fine. But 64 percent of the budget is gone after only a third of the period. A burn rate of 1.92 means the service fails almost twice as fast as the budget allows. At this pace the budget runs out around day 16, so the team should investigate now, not at the end of the month. This is why teams alert on burn rate rather than only on the raw SLI.

## Incident response basics

An **incident** is an unplanned event that harms or threatens the service. Even excellent systems have them, so what matters is how calmly and quickly you respond. A simple lifecycle helps.

```mermaid
stateDiagram-v2
    [*] --> Detected
    Detected --> Triaged: "Alert acknowledged"
    Triaged --> Mitigating: "Severity and owner set"
    Mitigating --> Resolved: "Users recovered"
    Resolved --> Reviewed: "Blameless review"
    Reviewed --> [*]
```

The diagram shows five stages. **Detection** comes from an alert or a user report. **Triage** decides how serious it is and who leads. **Mitigation** comes before diagnosis: the first goal is to restore service, for example by rolling back a release or shifting traffic, and only then to find the root cause. Many beginners make the mistake of debugging while users are still affected.

Good practice includes a named **incident commander** who coordinates, a single channel for communication, regular status updates, and clear severity levels. Afterwards, a **blameless review** examines what happened, why the system allowed it, and what to change. The focus is on process and design, not on punishing a person, because people who fear blame hide information. Each review should end with concrete actions that someone owns.

## Runbooks

A **runbook** is a written procedure for handling a known situation, such as "database disk almost full" or "queue backing up". It exists so that the person on call at three in the morning, who may not be the expert, can act correctly without improvising.

A good runbook is short and specific. It states what the alert means, how to confirm it, the exact steps to take with commands or links, how to tell whether the fix worked, and when and whom to escalate to. It should link to the relevant dashboard. Prefer steps that are safe to repeat.

Runbooks rot as systems change, so they need an owner and should be updated after every incident that reveals a gap. A strong sign of maturity is that a runbook step becomes a script, and eventually the script runs by itself. Automatically restarting a crashed process is simply a runbook that no longer needs a human.

Every alert should link to a runbook. If an alert has no clear action, it is noise and should be removed or turned into a dashboard. Alerts that wake people should describe user-visible symptoms, such as high error rates, not low-level causes that may be harmless.

## The operational feedback loop

All of these practices form one loop. You change the system through code and pipelines, measure its behaviour with observability, compare the results with your objectives, and use what you learn to change the system again.

```mermaid
flowchart LR
    A["Build and<br/>deploy via CI/CD"] --> B["Run and<br/>autoscale"]
    B --> C["Observe<br/>metrics, logs, traces"]
    C --> D["Compare with<br/>SLOs and budget"]
    D --> E["Respond and<br/>learn from incidents"]
    E --> F["Improve code,<br/>runbooks, IaC"]
    F --> A
```

Start at the left. A pipeline deploys a version, the platform runs and scales it, and telemetry flows out. SLOs turn raw data into a decision: are users happy, and is there budget left? Incidents and reviews produce lessons that become code changes, better alerts and better runbooks, which re-enter the pipeline.

The loop has an important property: each pass makes the next one safer. Teams that deploy small changes often, measure honestly and fix causes, not symptoms, tend to improve steadily. The tools matter less than keeping the loop short and closed.

## Common mistakes

- **Changing production by hand and not updating the code.** This creates drift that surprises the next deployment. Make emergency fixes in the console only when necessary and record them in code afterwards.
- **Alerting on causes, not symptoms.** High CPU may be harmless, while a rising error rate always hurts users. Alert on user-visible symptoms and burn rate.
- **Autoscaling with no maximum or cooldown.** Runaway scaling and flapping both cost money and stability. Set limits, scale in slowly and load test.
- **Collecting data nobody uses.** Unstructured logs with no request ID are hard to search and costly to keep. Use structured logs with shared identifiers.
- **Setting an SLO of 100 percent.** It is unattainable and leaves no room for change. Choose a target users actually need and use the budget to balance speed and stability.

## Quick check

1. Why is a declarative infrastructure description safer to run repeatedly than a list of manual steps?

**Answer:** Running it again moves the system to the same declared state, so repeated runs give the same result (idempotence), and changes can be reviewed as a plan first.

2. Which observability signal would you use to find which service made a request slow?

**Answer:** Traces, because they follow a single request across services and show how long each step took.

3. A service has a 99.9 percent SLO. What is its error budget?

**Answer:** 0.1 percent of requests (or time) may fail within the period, for example about 43 minutes of full outage in 30 days.

4. In the worked example, why is a burn rate of 1.92 a warning even though the SLI meets the SLO?

**Answer:** Because it means the budget is being consumed almost twice as fast as an even pace, so it would run out well before the end of the period.

5. What should come first during an incident, mitigation or root-cause analysis?

**Answer:** Mitigation. Restore service for users first, then investigate the cause once the impact has ended.

## Key takeaways

- Automation turns operational knowledge into reviewable, repeatable text; infrastructure as code makes environments reproducible and auditable.
- CI/CD builds once, tests automatically and promotes the same artifact, and rolling, blue-green and canary strategies limit release risk.
- Autoscaling policies track a metric against a target, need minimum, maximum and cooldown settings, and work only for horizontally scalable designs.
- Metrics show that something is wrong, logs show what happened, and traces show where the time went; shared request IDs connect them.
- SLIs measure, SLOs set targets, and error budgets turn reliability into a trade-off; burn rate shows how fast the budget is being used.
- Incident response puts mitigation first, uses blameless reviews, and relies on runbooks that are kept current and eventually automated.
- Operations is a feedback loop: change, measure, compare, learn and improve.
