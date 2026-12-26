---
title: DevOps Culture and Lifecycle
summary: Explain what DevOps is, why it removes silos between teams, and how the lifecycle loop, delivery metrics, and CALMS fit together.
duration: 14
order: 1
---

# DevOps Culture and Lifecycle

DevOps is a way of working that helps teams deliver software changes quickly and reliably. It is as much about people and habits as it is about tools.

## What DevOps is

**DevOps** combines **development** (building software) and **operations** (running it in production). Instead of one group writing code and handing it to another group to deploy and support, the people involved share goals and responsibility.

DevOps is not a job title, a single tool, or a product you buy. It is a set of cultural values and practices, supported by automation, that shorten the path from an idea to working software in front of users.

## The wall between teams

Traditionally, developers were rewarded for shipping features, while operations teams were rewarded for stability. Those goals pull in opposite directions.

The result was a **silo**: developers threw code "over the wall," and operations received it with little context. Releases became rare, large, and risky. When something broke, each side blamed the other.

DevOps removes the wall. Teams share ownership of the whole journey, so the person who writes a change also cares how it behaves in production.

## Breaking down silos

Practical ways teams break down silos include:

* Building **cross-functional teams** that include people with development, testing, and operations skills.
* Sharing on-call duty so developers feel the impact of their changes.
* Using the same tools and the same dashboards for everyone.
* Holding **blameless postmortems**, which examine what failed in the system instead of who made a mistake.

Trust grows when people learn from incidents together rather than assigning fault.

## The DevOps lifecycle

Work flows through a continuous loop, not a straight line. Feedback from running software shapes the next round of planning.

```mermaid
flowchart LR
    A[Plan] --> B[Code]
    B --> C[Build]
    C --> D[Test]
    D --> E[Release]
    E --> F[Deploy]
    F --> G[Operate]
    G --> H[Monitor]
    H --> A
```

## What happens in each phase

| Phase | Purpose | Example activity |
| --- | --- | --- |
| Plan | Decide what to build | Prioritize a backlog |
| Code | Write the change | Commit to version control |
| Build and test | Prove it works | Run automated tests |
| Release and deploy | Deliver it | Roll out to production |
| Operate and monitor | Keep it healthy | Watch metrics, respond to alerts |

Automation connects these phases so that a change moves from one to the next without manual hand-offs.

## Measuring delivery performance

How do you know whether a team is delivering well? Research programs such as DORA identify four delivery measures. We describe them qualitatively here.

* **Deployment frequency**: how often the team releases to production.
* **Lead time for changes**: how long a committed change takes to reach production.
* **Change failure rate**: how often a release causes a problem that needs a fix.
* **Time to restore service**: how quickly the team recovers from a failure.

The first two describe speed. The last two describe stability.

## Speed and stability together

A common belief is that you must choose between moving fast and staying safe. Delivery research has repeatedly found that strong teams do well on both.

The reason is batch size. Small, frequent changes are easier to test, easier to understand, and easier to undo. A release with ten lines changed is far less risky than one with ten thousand.

Use these measures to spot trends and find bottlenecks, not to rank people or teams against each other.

## CALMS framework

**CALMS** is a memory aid for the pillars of a DevOps approach.

| Letter | Pillar | Meaning |
| --- | --- | --- |
| C | Culture | Shared responsibility, trust, and learning |
| A | Automation | Repeatable builds, tests, and deployments |
| L | Lean | Small batches, limited work in progress, less waste |
| M | Measurement | Decisions guided by data |
| S | Sharing | Knowledge and feedback flow openly |

If a team adopts tooling but ignores culture, the silos usually come back.

## Quick check

Which statement best describes DevOps?

1. A tool that automatically deploys code
2. A job title for the person who manages servers
3. A culture and set of practices that share responsibility for building and running software

**Answer:** Option 3, because DevOps is about shared ownership and automation across the whole lifecycle, not a single tool or role.
