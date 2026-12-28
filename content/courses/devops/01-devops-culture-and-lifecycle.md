---
title: "DevOps Culture and Lifecycle"
summary: "Explain the problem DevOps solves, describe the delivery lifecycle as a loop, and use CALMS, delivery metrics, small batches and blameless reviews to judge how healthy a team's way of working is."
duration: 15
order: 1
---

# DevOps Culture and Lifecycle

Writing code that works on your laptop is only half the job. Software creates value only when it reaches users and keeps running for them. DevOps is the set of habits, team structures and automation that makes that journey fast, safe and repeatable.

## What you will learn

- Describe the silo problem that led to DevOps and why it produces slow, risky releases.
- Explain shared ownership and why "you build it, you help run it" changes behaviour.
- Walk through the eight stages of the delivery lifecycle and say what feedback flows back.
- Use the CALMS framework to assess a team's culture, automation and measurement.
- Explain the idea behind delivery metrics such as lead time and change failure rate without needing exact numbers.
- Recognise common anti-patterns that look like DevOps but are not.

## The problem: two teams, opposite incentives

Imagine a company with two teams. The **development** team is judged on how many features it ships. The **operations** team is judged on keeping the system up. Every release is a risk to operations and a goal for development, so the two teams want opposite things.

Developers finish a feature, package it and hand it over. Operations receives something it did not see being built, in an environment it may not match the developer's laptop. If it breaks, the first question is whose fault it is. This is called a **silo**: a group that works with its own goals, tools and vocabulary, separated from the groups next to it.

Silos are not caused by bad people. They are caused by structure and incentives. Fixing them means changing the structure, not asking people to try harder.

## Why silos make releases slow and risky

Handoffs cost time. Each time work waits in a queue for another team (a ticket for a test environment, a change approval, a deployment window), it sits idle. Idle time often dwarfs the time anyone actually spends working.

Handoffs also make releases bigger. If deploying is painful and happens only a few times a year, each release gathers months of changes. A big release has many moving parts, so when something fails, finding the cause is slow. Fear of failure then makes teams release even less often, and the batches grow further.

```mermaid
flowchart LR
    A["Releases are painful"] --> B["Teams release rarely"]
    B --> C["Each release is large"]
    C --> D["Failures are hard to diagnose"]
    D --> A
```

Read the diagram as a vicious circle. Pain leads to fewer releases, which lead to bigger releases, which lead to more pain. DevOps breaks the circle by making releases small, frequent and boring.

## Culture and shared ownership

**DevOps** is the practice of uniting software development and operations so that one group of people shares responsibility for a change from idea to production and beyond. It is a way of working first, and a toolset second.

The central cultural idea is **shared ownership**. The people who write a change care how it behaves in production, and the people who run production have a say in how software is built. A common way to put this into practice is for the team that builds a service to also take a turn being **on call**, which means being the first person alerted when it misbehaves.

Why does this work? When the author of a slow database query is the one woken at night by it, the query gets fixed properly. Feedback reaches the person who can act on it. Ownership also removes the "not my problem" handoff that silos create.

DevOps is not a job title or a product you can buy. A team can have a person titled "DevOps engineer" and still run silos around them.

## The delivery lifecycle as a loop

Software delivery is often drawn as a line from idea to release. DevOps draws it as a loop, because what you learn from running software feeds the next round of planning.

```mermaid
flowchart LR
    plan["Plan"] --> code["Code"]
    code --> build["Build"]
    build --> test["Test"]
    test --> release["Release"]
    release --> deploy["Deploy"]
    deploy --> operate["Operate"]
    operate --> monitor["Monitor"]
    monitor -->|"feedback"| plan
```

Notice the arrow from Monitor back to Plan. Data from production, such as errors and how people use a feature, decides what the team works on next. Without that arrow you have a pipeline, not a loop.

## The eight stages in plain words

Each stage has a clear purpose.

- **Plan:** decide what to build and why, and break it into small pieces of work.
- **Code:** write the change and keep it in version control so every edit is recorded.
- **Build:** turn source code into something runnable, such as a package or a container image.
- **Test:** check automatically that the change works and did not break anything else.
- **Release:** mark a specific, tested version as ready to go out.
- **Deploy:** put that version onto the servers where users reach it.
- **Operate:** run the service day to day, including scaling and fixing problems.
- **Monitor:** watch behaviour and health, and turn what you see into new plans.

The later lessons in this course cover Git and pipelines (Code to Deploy), containers (Build), and infrastructure and monitoring (Operate and Monitor). The loop is the map that shows where each skill belongs.

## Lean thinking and small batches

DevOps borrows from **lean** manufacturing, which tries to remove waste and keep work flowing. In software, one of the most powerful lean ideas is the **small batch**: ship changes in small pieces instead of saving them up.

Consider two ways to move house. You could pack everything for six months and move in one huge trip, or you could move one box at a time. If a box breaks, in the second approach you know exactly which one, and the loss is small. A large trip is faster only if nothing goes wrong.

Small batches give four benefits. Problems are easier to locate because few things changed. Rollbacks are easy because there is little to undo. Feedback arrives sooner. And reviewers can actually understand a small change, which makes review more effective.

The trade-off is that small batches only work when each release is cheap. That is why automation matters: it makes frequent releases affordable.

## CALMS: a checklist for a healthy team

**CALMS** is a framework for judging how well a team practises DevOps. The letters stand for Culture, Automation, Lean, Measurement and Sharing.

| Letter | Question to ask |
| --- | --- |
| Culture | Do people share goals and trust each other with problems? |
| Automation | Are builds, tests, and deploys done by repeatable scripts instead of by hand? |
| Lean | Do we work in small batches and remove waiting? |
| Measurement | Do we measure outcomes and use the data to improve? |
| Sharing | Do we share knowledge, tools and lessons across teams? |

Treat CALMS as a conversation starter, not a score. A team strong in Automation but weak in Culture will have fast pipelines and still blame each other when things fail. The letters work together: automation without measurement cannot show whether it helped.

## Measuring delivery: the DORA-style ideas

How do you know whether a team delivers well? Research programmes on software delivery, often called **DORA** metrics, describe four ideas. We describe them conceptually here, because the exact thresholds are less important than the habit of measuring.

- **Lead time for changes:** how long it takes from a change being committed to it running in production. Short lead time means fast feedback.
- **Deployment frequency:** how often the team deploys. High frequency usually signals small batches.
- **Change failure rate:** what fraction of deployments cause a problem that needs a fix, rollback or hotfix.
- **Time to restore service:** how long it takes to recover when something does go wrong.

The first two measure speed, and the last two measure stability. A key finding of this kind of research is that speed and stability tend to improve together rather than trade off. Small, frequent, automated releases are easier to get right.

Be careful with measurement. Metrics are for improving the system, not for ranking people. If you reward raw deploy counts, people will split changes into meaningless pieces to inflate the number.

## Blameless post-incident learning

Systems fail. The useful question is what the team learns. A **blameless postmortem** (also called a post-incident review) is a written review held after an incident that focuses on how the system and process allowed the failure, instead of who made the mistake.

Blameless does not mean consequence-free or careless. It means we assume people acted sensibly with the information they had, then ask what made the wrong action look reasonable. If one person's typo can take down production, the real finding is that nothing caught the typo.

A good review records a timeline of events, the impact, contributing factors, what went well, and concrete follow-up actions with owners. The actions matter most. A review that produces no changes to tooling, tests, alerts or process is only a story.

People who fear blame hide mistakes. People who feel safe report near misses early, and that is when problems are cheapest to fix.

## Anti-patterns to watch for

An **anti-pattern** is a common approach that looks helpful but causes harm. These ones appear often in teams that believe they are doing DevOps.

- **The DevOps team as a new silo.** A separate team that deploys and runs everything for developers recreates the wall with a new name.
- **Tools without culture.** Buying a pipeline product while keeping handoffs and blame changes little.
- **Manual approvals everywhere.** If every deploy needs sign-off from people who cannot judge the change, you add delay and no safety.
- **Automating a broken process.** Automation makes a bad process faster. Simplify first.
- **Hero culture.** If one person always rescues the release, the system depends on luck. Fix the system.

## Common mistakes

- **Treating DevOps as a job title or toolchain.** Start with shared goals and feedback, then choose tools to support them.
- **Measuring individuals instead of the system.** Use delivery metrics to find bottlenecks, not to rank people.
- **Chasing speed alone.** Pair delivery frequency with stability measures so quality does not quietly drop.
- **Running reviews that hunt for a culprit.** Ask what in the system allowed the error, and finish with owned actions.
- **Trying to change everything at once.** Pick one slow, painful step, improve it, measure, then continue.

## Quick check

1. Why do silos between development and operations lead to large, risky releases?

**Answer:** Handoffs are slow and painful, so teams release rarely. Rare releases collect many changes, which makes failures harder to diagnose and fear of releasing stronger.

2. What does the arrow from Monitor back to Plan represent?

**Answer:** Feedback from production, such as errors and usage, that informs what the team builds or fixes next. It turns the pipeline into a loop.

3. Which two of the four delivery metrics describe stability?

**Answer:** Change failure rate and time to restore service. Lead time and deployment frequency describe speed.

4. What makes a post-incident review blameless?

**Answer:** It looks at how the system and process allowed the failure rather than who caused it, assumes people acted reasonably, and ends with concrete follow-up actions.

## Key takeaways

- DevOps solves the problem of siloed teams with opposing incentives that produce slow, risky, large releases.
- Shared ownership puts feedback in front of the people who can fix problems.
- The lifecycle is a loop: plan, code, build, test, release, deploy, operate, monitor, then back to planning.
- CALMS (Culture, Automation, Lean, Measurement, Sharing) is a conversation tool for assessing a team.
- Lead time, deployment frequency, change failure rate and time to restore describe speed and stability together.
- Small batches make changes easier to test, review, deploy and undo.
- Blameless reviews improve systems; anti-patterns such as a separate DevOps silo recreate the original problem.
