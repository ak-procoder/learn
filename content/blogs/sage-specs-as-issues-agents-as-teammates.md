---
title: "SAGE Explained for Students: Specs as Issues, Agents as Teammates"
summary: A student-friendly walk through SAGE, a template where an idea becomes a spec, a plan, tested code and a deployment, all tracked on GitHub.
date: 2026-11-29
tags: [agentic-ai, github, devops, architecture]
---

*A student-friendly walk through SAGE, a template where an idea becomes a spec, a plan, tested code and a deployment, all tracked in one place.*

## Why a student should care

Anyone who has done a group project knows the pain. The requirements are in one chat, the plan is in a shared document, the tasks are on a sticky note and the code is in a repository. By week three nobody remembers what the teacher actually asked for, and two people have built the same feature in different ways.

Professional teams have the same problem at a larger scale. **SAGE** (Spec-driven Agentic Governance Engine) is a template repository that tries to fix it. It keeps the whole journey from first idea to running software inside GitHub, and it uses AI agents for the repetitive parts. It is a good case study in how software is likely to be built in the years ahead, so it is worth understanding even before you have a job.

This post explains the idea in plain terms and ties each part back to things you already know from coursework.

## The idea in one paragraph

A conversation about what to build becomes a **Spec**, which is just a GitHub issue. An agent breaks the approved spec into an **Epic, then Features, then small Tasks**. A human approves the plan with a label. A builder agent writes the code for one Task at a time, together with a matching test and updated docs. A guardian agent reviews the pull request against a rulebook. Then the change moves through a development cluster and a production cluster. Every step is an issue or a pull request, so everything is visible on one board.

If it helps, think of it as a well-run group project where the work is always written down, the grading rubric is checked automatically, and the teacher (the human) still decides what gets submitted.

## The big picture

```mermaid
flowchart LR
    D[Discussion<br/>what should we build?] --> S[Spec<br/>a GitHub issue]
    S --> P[Planning agent<br/>Epic, Features, Tasks]
    P --> H1{Human approves<br/>the plan}
    H1 --> B[Builder agent<br/>code, test, docs]
    B --> G[Guardian agent<br/>reviews the pull request]
    G --> DEV[Dev cluster]
    DEV --> H2{Human approves<br/>the release}
    H2 --> PROD[Production cluster]
```

Notice the two diamonds. Agents do the work between them, but a person decides at both points.

## The five layers, student edition

### 1. Specs are issues, not files

A **spec** is a written description of what the software must do. Normally it sits in a document or a `specs/` folder. In SAGE every spec is a GitHub issue with a status such as Draft, Final, Locked or Promoted.

Why is that clever? Issues already come with history, comments, notifications, search and permissions. You get all of that for free instead of building it yourself. It is the same reason you might use a shared task board for a project instead of emailing files around.

A good habit to copy right now is to write down what "done" means before you start coding. That single habit makes assignments and capstone projects much less stressful.

### 2. A planning agent turns the discussion into tasks

Big goals are hard to start on. Once a discussion is marked ready, a planning agent reads it and creates a hierarchy.

- An **Epic** is the big goal.
- A **Feature** is one slice of it.
- A **Task** is a small piece that one person (or agent) can finish.

Each Task lists its acceptance criteria, the files to change, the exact test file to write and the docs to update. If you have ever been told to "break the problem down", this is the same skill, made very explicit.

### 3. A builder agent does one Task at a time

After a human adds the `plan-approved` label, the builder agent creates a branch, writes the code, writes a test, updates the docs and opens a pull request. Working on one small Task per branch is something you can practise today. Small pull requests are easier to review, easier to undo and much less scary to merge.

### 4. A guardian agent checks the rules

The guardian is like a very patient teaching assistant. It checks that the branch name follows the convention, that each changed module has a test, that the tests pass, that the docs were updated and that the deployment files still build. When a Task points to a spec, it also checks that the code really matches what the spec asked for.

### 5. Gitflow with human gates

```text
feature branch -> develop -> dev cluster -> human gate -> main -> production
```

Changes land on `develop` first and are deployed to a safe dev environment. Only after a human approves does the change move to `main` and production. This staged path is how real teams avoid breaking a live product, and it is worth learning early.

## One board for everything

A single project board shows where every item stands. The status changes automatically as things happen.

| Event | Board status |
| --- | --- |
| Epic or Feature opened | Backlog |
| Task or Bug opened | Plan Review |
| Spec opened | Spec Draft |
| `plan-approved` label applied | In Progress |
| Pull request opened | PR Review |
| Deployed to dev or production | Dev Deployed or Prod Deployed |

Because the board updates itself, nobody has to ask "what is the status?" in a chat.

## The rules that keep it honest

- **Every Task or Bug has its own test.** No test, no merge.
- **Docs change with the code**, in the same pull request.
- **Code, deployment config, tests and docs each have a fixed folder.**
- **Humans hold the gates.** People approve the plan and the production release. Agents never do.

These rules live in one instructions file, so people and agents read the same text. That is a nice lesson in itself, because a rule that only exists in someone's head is not really a rule.

## Trade-offs worth noticing

No design is perfect, and noticing the downsides is how you learn to judge designs.

- **Issues have a size limit**, so a very long spec has to be split up.
- **Specs are not in the git history.** The issue's edit history is the audit trail, so a code change and a spec change are not tied to one commit.
- **The pipeline is only as good as the agents.** The human gates are what make that acceptable.

## What I would take away as a student

1. **Write it down first.** A clear spec saves more time than it costs.
2. **Break big goals into small tasks.** Each one should be testable on its own.
3. **Tests are part of the work**, not an extra step at the end.
4. **Automate the boring checks** so people can spend their attention on decisions.
5. **Keep a human in charge of the important gates.** AI can draft and review, but accountability stays with people.
6. **Learn the tools around the code.** Issues, pull requests, branches and CI are part of the job, not side topics.

## Try a mini version yourself

You do not need a cluster to practise this. For your next team project, try the following.

1. Open an issue that describes the goal and what "done" looks like.
2. Split it into small issues that each have a checklist.
3. Work on one branch per issue and open a small pull request.
4. Add at least one test for each change.
5. Ask a teammate (or an AI assistant) to review against your checklist, then merge only when you agree.

That is SAGE at classroom scale, and the habits carry straight over to real teams.

## Takeaway

SAGE treats the delivery process as the product. It is built from tools many students already use, and its rules are written so that both people and agents can follow them. Humans decide what to build and when to ship. Agents handle the planning, building and reviewing in between. Understanding that split is a head start for anyone entering software today.
