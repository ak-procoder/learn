---
title: "Version Control and CI/CD"
summary: "Use Git's snapshot model, choose a branching strategy, and explain how a CI/CD pipeline, a test pyramid and safe deployment strategies get changes to users with confidence."
duration: 15
order: 2
---

# Version Control and CI/CD

Every team that ships software needs two things: a trustworthy record of what changed, and a repeatable way to check and release each change. Version control gives you the record. Continuous integration and delivery give you the repeatable path. Together they let a team ship small changes many times without fear.

## What you will learn

- Explain Git's mental model: commits as snapshots, branches as movable labels, and merges.
- Compare trunk-based development with long-lived feature branches and name the trade-offs.
- Describe what a good pull request review does and does not do.
- Distinguish continuous integration, continuous delivery and continuous deployment.
- Read a pipeline definition and explain the order of its stages.
- Choose between rolling, blue-green and canary deployments for a given risk.

## Git's mental model: snapshots, not differences

**Version control** is a system that records changes to files over time so you can see history, compare versions and go back. **Git** is the most widely used version control system, and it is distributed, which means every developer has a full copy of the history.

The key idea is that a **commit** is a snapshot of your whole project at one moment, plus a message and a pointer to its parent commit. Git stores the snapshot efficiently, but you can think of each commit as a complete picture. Because every commit points to its parent, commits form a chain, and the chain is the history.

Each commit gets an identifier computed from its contents, so two different commits never share one by accident, and history cannot be silently altered.

A common confusion is thinking Git stores "the changes". When you ask Git to show a change, it compares two snapshots on the fly.

## Branches and merges

A **branch** is just a movable label that points at one commit. Creating a branch is cheap, since it only adds a new label. When you commit while on a branch, the label moves forward to the new commit.

A **merge** brings the work from one branch into another. If both branches have gained commits since they split, Git creates a **merge commit** with two parents to combine them.

```mermaid
gitGraph
    commit id: "A"
    commit id: "B"
    branch feature
    checkout feature
    commit id: "C"
    commit id: "D"
    checkout main
    commit id: "E"
    merge feature
    commit id: "F"
```

Read this from left to right. The main line carries commits A, B, E and F. The feature branch splits after B, adds C and D, and then merges back into main. The merge commit has two parents: E and D. Notice that main kept moving while the feature was in progress, which is why merges sometimes need conflicts resolved.

A **merge conflict** happens when two branches changed the same lines differently. Git cannot guess, so it asks you to choose. Small, short-lived branches make conflicts rare.

## Everyday Git commands

You will use a handful of commands constantly. The remote name `origin` is the usual default for your Git hosting service.

```bash
git switch -c add-login-page   # create and move to a new branch
git add src/login.py           # stage a file for the next commit
git commit -m "Add login page" # record a snapshot
git push -u origin add-login-page  # publish the branch to your Git remote
git switch main                # go back to the main branch
git pull                       # fetch and integrate the latest main
git merge add-login-page       # bring the branch into main
```

Staging with `git add` lets you choose exactly which changes go into a commit, so each commit can be one logical step. Write the message so a teammate can understand the intent months later: say what and why, not "fix stuff".

## Branching strategies: trunk-based vs feature branches

A **branching strategy** is an agreement about how a team uses branches. The two common poles are quite different.

In **trunk-based development**, everyone integrates into one shared main branch (the trunk) at least daily. Branches, if used at all, live for hours or a day or two. Unfinished work is hidden behind a **feature flag**, a switch in the code that keeps a half-built feature off for users.

With **feature branches**, each feature or fix lives on its own branch, sometimes for weeks, and merges when done.

| Aspect | Trunk-based | Long-lived feature branches |
| --- | --- | --- |
| Integration | Continuous, small | Delayed, large |
| Merge conflicts | Rare and small | More frequent and larger |
| Needs | Strong automated tests, feature flags | Less up-front tooling |
| Risk | A broken trunk affects everyone | Surprises appear at merge time |

Trunk-based development fits continuous delivery well, but it demands good tests and discipline. Feature branches feel safer day to day, yet they only postpone integration problems. Many teams settle between the two: short-lived branches that merge within a day or two.

## Pull request review

A **pull request** (sometimes called a merge request) is a proposal to merge one branch into another, shown on your Git hosting service so others can read, comment and approve it before it lands.

Review serves several purposes: catching bugs, spreading knowledge about the code, keeping style consistent, and checking that the change matches its goal. It is also where automated checks report their results, so reviewers do not need to check things a machine can check.

Good pull requests are small, with a clear description of what changed and why. A reviewer can truly read two hundred lines. Nobody can truly read two thousand, so large reviews turn into rubber stamps.

As a reviewer, focus on correctness, clarity and risk, and leave formatting to automated tools. As an author, treat comments as feedback on the code and not on you. Slow reviews are a bottleneck, so aim to respond within the same working day.

## Continuous integration

**Continuous integration (CI)** is the practice of merging changes into the shared branch frequently and automatically building and testing every change. A CI server runs a defined set of steps each time someone pushes or opens a pull request.

The reason is simple: the longer code stays apart, the harder it is to combine. CI turns "does it still work together?" from a surprise at release time into a question answered within minutes of each change.

CI works only if the build stays fast and the tests are trustworthy. A suite that takes an hour will be ignored, and a suite with random failures (**flaky tests**) teaches people to click "retry" instead of investigating. When the main branch goes red, fixing it should become the team's top priority.

## Continuous delivery vs continuous deployment

These two terms differ by one decision. **Continuous delivery** means every change that passes the pipeline is ready to release at any time, but a person chooses when to press the button. **Continuous deployment** goes further: every change that passes is released to production automatically with no manual step.

Both need the same foundation: automated tests, a repeatable build and a safe way to deploy. Delivery suits teams that need a human or business decision about timing, such as coordinating with a marketing launch. Deployment suits teams with strong automated checks and quick rollback, who want the fastest feedback.

Neither is "better". The important part is that the software is always in a releasable state, so releasing is a business choice instead of a technical struggle.

## A pipeline from commit to production

A **pipeline** is an automated sequence of stages that takes a change from commit to a running release. Each stage must pass before the next begins, so problems are caught as early and as cheaply as possible.

```mermaid
flowchart LR
    A["Commit"] --> B["Build"]
    B --> C["Unit tests"]
    C --> D["Integration tests"]
    D --> E["Package artifact"]
    E --> F["Deploy to staging"]
    F --> G{"Approve?"}
    G -->|"yes"| H["Deploy to production"]
    G -->|"no"| I["Stop and fix"]
```

Cheap, fast checks run first. If a unit test fails you learn in seconds, and you never waste time deploying. The **artifact**, the packaged result of the build, is built once and promoted through environments, so what you tested is exactly what ships. The approval gate is present in continuous delivery and removed in continuous deployment.

## A generic pipeline definition

Most CI tools let you describe a pipeline in a YAML file stored in the repository, so the pipeline is versioned like code. The syntax varies by tool, so treat this as an illustration of the ideas, not something to paste into a specific product.

```yaml
# Illustrative pipeline: key names and syntax vary by CI tool
pipeline:
  trigger:
    on: [push, pull_request]   # run for every change
  stages:
    - name: build
      steps:
        - run: "install dependencies"
        - run: "compile or package the app"
    - name: test
      steps:
        - run: "run unit tests"
        - run: "run integration tests"
    - name: deploy-staging
      only: main               # only the main branch
      steps:
        - run: "deploy artifact to staging"
    - name: deploy-production
      only: main
      manual_approval: true    # remove for continuous deployment
      steps:
        - run: "deploy artifact to production"
```

Notice how readable it is. The file states when to run, what stages exist, their order, and which ones have conditions. Keeping this file in the same repository as the code means changing the pipeline goes through review too.

## The test pyramid

Not all tests are equal. The **test pyramid** is a guide for how many tests of each kind to write.

```mermaid
flowchart TB
    A["End-to-end tests: few, slow, broad"]
    B["Integration tests: some, medium speed"]
    C["Unit tests: many, fast, focused"]
    A --- B --- C
```

Read it from the top. **Unit tests** check one small piece in isolation. They run in milliseconds, so you can have thousands. **Integration tests** check that parts work together, for example your code with a real database. **End-to-end tests** drive the whole system the way a user would, and they are slow and more fragile.

The pyramid shape says: put most checks at the bottom where they are fast and precise, and keep only a few at the top. Teams that invert the pyramid, with mostly slow end-to-end tests, get slow pipelines and hard-to-diagnose failures.

## Deployment strategies: rolling, blue-green, canary

Passing tests does not guarantee a safe release, so how you deploy matters. A **deployment strategy** controls how new versions replace old ones.

In a **rolling** deployment, instances are updated a few at a time, so capacity stays up while the new version spreads. During the roll, old and new versions run side by side, so they must be compatible.

```mermaid
flowchart LR
    subgraph before["Before"]
        v1a["v1"]
        v1b["v1"]
        v1c["v1"]
    end
    subgraph during["During"]
        v2a["v2"]
        v1d["v1"]
        v1e["v1"]
    end
    before --> during
```

The diagram shows one of three instances being replaced first. If it fails health checks, the rollout stops.

## Blue-green and canary

In a **blue-green** deployment, you keep two full environments. Blue serves users while you deploy the new version to green and test it. Then you switch traffic to green all at once. Rolling back means switching back to blue. The cost is running two environments during the switch.

```mermaid
flowchart LR
    users["Users"] --> router["Router"]
    router -->|"live"| blue["Blue: old version"]
    router -.->|"after switch"| green["Green: new version"]
```

In a **canary** release, the new version first receives a small share of real traffic while you watch error rates and speed. If it looks healthy, you increase the share step by step. If not, you send everything back to the old version. A canary limits the number of users a bad release can affect, but it needs good monitoring to notice problems.

All three strategies rely on being able to roll back quickly. Database changes are the hard part, since data written by the new version must still work with the old one.

## Common mistakes

- **Giant pull requests.** Split work into small, focused changes that a person can truly review.
- **Ignoring a red main branch.** Treat a failing build as the first priority, so trust in CI survives.
- **Rebuilding for each environment.** Build the artifact once and promote that same artifact through staging to production.
- **Too many slow end-to-end tests.** Push checks down the pyramid into fast unit and integration tests.
- **Deploying without a rollback plan.** Decide how you will undo a release before you release it, including database changes.

## Quick check

1. What does a Git commit store?

**Answer:** A snapshot of the project at one moment, a message, and a pointer to its parent commit.

2. Why do long-lived feature branches cause trouble?

**Answer:** Integration is delayed, so branches drift apart and merges become large, conflict-heavy and surprising.

3. What is the difference between continuous delivery and continuous deployment?

**Answer:** In delivery every passing change is releasable but a person decides when to release. In deployment every passing change is released automatically.

4. How does a canary release limit risk?

**Answer:** The new version serves only a small share of traffic first, so a problem affects few users, and you can send traffic back if monitoring shows trouble.

## Key takeaways

- Commits are snapshots linked to their parents, and branches are movable labels pointing at commits.
- Short-lived branches or trunk-based development with feature flags reduce merge pain.
- Small pull requests get better reviews and let automation handle routine checks.
- CI builds and tests every change quickly; delivery keeps software releasable, and deployment releases automatically.
- A pipeline runs cheap checks first and promotes one built artifact through environments.
- The test pyramid favours many fast unit tests and few slow end-to-end tests.
- Rolling, blue-green and canary deployments trade cost, speed and risk differently, and all need a rollback plan.
