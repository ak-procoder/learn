---
title: "SAGE: Specs as Issues, Agents as Teammates"
summary: How we turned stakeholder conversations into governed, tested, deployed code, with GitHub as the only system of record.
date: 2026-11-29
tags: [agentic-ai, github, devops, architecture]
---

*How we turned stakeholder conversations into governed, tested, deployed code, with GitHub as the only system of record.*

## The problem

Most teams split their work across several places. Requirements live in documents, specs in a wiki or a `specs/` folder, tasks in an issue tracker, and the code somewhere else. Each hand-off loses information. A spec drifts from the code, a task loses its acceptance criteria, and nobody can say whether a requirement was actually tested.

**SAGE** (Spec-driven Agentic Governance Engine) is a template repository that removes those hand-offs. It uses GitHub Discussions, Issues, Projects, Actions and Copilot agents as one pipeline, from the first conversation to production.

## The idea in one paragraph

A stakeholder discussion is refined into a **Spec** (a GitHub issue). Approved specs are decomposed by an agent into an **Epic -> Feature -> Task** hierarchy. A Product Owner approves the plan with a label, a builder agent implements each Task with a 1:1 test and updated docs, a guardian agent reviews the PR against the governance rules, and a gitflow pipeline promotes the change through dev and prod Kubernetes clusters. Every artifact is an issue or a PR, and every step is visible on one board.

## Architecture at a glance

```mermaid
flowchart TD
    D[Stakeholder Discussion<br/>labeled spec-ready] --> S

    subgraph SPEC[Spec layer - Wombat skills]
        S[Spec issues<br/>initiative / feature / capability]
        S --> SL{{Board status<br/>Draft - Final - Locked - Promoted}}
    end

    S -- "Spec: #n" --> A[sage-architect agent<br/>01-discussion-to-issues]

    subgraph PLAN[Planning layer]
        A --> E[Epic]
        E --> F[Feature]
        F --> T[Task / Bug<br/>acceptance criteria, test plan, doc impact]
    end

    T --> PR1[Plan Review]
    PR1 -- "Product Owner applies plan-approved" --> B[sage-builder agent<br/>02-assign-sage-builder]

    subgraph BUILD[Delivery layer]
        B --> BR[Branch feature/sage-n-slug]
        BR --> CODE[src/ code + k8s/ manifests]
        CODE --> TEST[tests/ 1:1 test file<br/>docs/ + README updates]
        TEST --> PR[Pull Request to develop]
        PR --> G[sage-guardian agent<br/>tests, docs, kustomize, branch rules,<br/>spec conformance]
    end

    G -- approved --> M[Merge to develop]

    subgraph PIPE[03-gitflow-k8s-pipeline]
        M --> DEV[Deploy to dev K8s]
        DEV --> GATE{PO gate}
        GATE -- approved --> REL[release/next -> main]
        REL --> PROD[Deploy to prod K8s]
        PROD --> CLEAN[04-cleanup-merged-branch]
    end

    BOARD[(SAGE Delivery Board<br/>00-project-sync)]
    S -.-> BOARD
    T -.-> BOARD
    PR -.-> BOARD
    DEV -.-> BOARD
    PROD -.-> BOARD
```

## The five layers

### 1. Specs are issues, not files

SAGE bundles a subset of the Wombat skill pack: discover, author and evolve skills for features, initiatives and capabilities, plus audits that check requirement coverage. In a normal Wombat repo the output is markdown files in a `specs/` folder. In SAGE the storage layer is replaced:

- Every spec is a GitHub issue of the native Issue Type `Spec`, with a title such as `[feature] user-profile-creation` or `[capability] profile-permission-evaluation 1.0.0`.
- Feature specs are sub-issues of their initiative, and e2e-architecture issues are sub-issues of their feature.
- Generated contracts (OpenAPI, examples) are named comments on the capability issue.
- `scripts/spec-issue.sh` is the only code that reads or writes specs, so skills never touch paths.
- The lifecycle is the **board Status**: `Spec Draft`, `Spec Final`, `Spec Locked`, `Spec Promoted`, `Spec Archived`. Only `Spec Draft` is editable, and the script refuses updates otherwise.

This gives specs the things GitHub already does well: history, comments, notifications, permissions and search. It also keeps spec churn out of the git history and out of code review.

### 2. A planning agent turns consensus into work

When a Discussion is marked `spec-ready`, the `sage-architect` agent reads the thread and any matching Spec issues. It creates one Epic, then Feature sub-issues, then atomic Task sub-issues. Each Task carries:

- acceptance criteria, with the spec's requirement ids cited (`Spec: #n`)
- an implementation plan naming exact files in `src/` and `k8s/`
- a test plan naming the exact test file `tests/task_<issue>_<slug>.test.*`
- the documentation files that must change

Tasks land in **Plan Review**. Nothing is built until a human applies `plan-approved`.

### 3. A builder agent implements, one Task at a time

Applying `plan-approved` moves the Task to **In Progress** and assigns `sage-builder`. The builder:

1. branches `feature/sage-<issue>-<slug>` off `develop`
2. implements in `src/` (and `k8s/` if needed), against the cited spec contracts
3. writes the 1:1 test and runs the suite
4. updates `README.md` and `docs/`
5. opens a PR to `develop` and posts a structured summary on the Task

The branch name matters. The board sync workflow derives the Task number from it.

### 4. A guardian agent enforces the rules

`sage-guardian` reviews every PR. It checks the base branch and branch name, that each changed module has a matching test and the tests pass, that docs were updated in the same PR, and that `kubectl kustomize` renders the dev and prod overlays. When the Task cites a spec, it also checks that each cited requirement is implemented and tested and that the code matches the capability contract.

### 5. Gitflow with Kubernetes gates

```text
feature/sage-* -> develop -> dev K8s -> PO gate -> main -> prod K8s -> cleanup
```

Merging to `develop` deploys to the dev cluster through Kustomize overlays. After the Product Owner gate, production promotion goes through `release/next`, deploys to prod, closes the delivered issues, and deletes the merged feature branch. `develop` and `main` are never deleted.

## One board, one status model

A single Project board tracks everything. The sync workflow places each item by its type and events:

| Event | Status |
| --- | --- |
| Epic or Feature opened | Backlog |
| Task or Bug opened | Plan Review |
| Spec opened | Spec Draft |
| `plan-approved` applied | In Progress |
| PR opened | PR Review |
| Deployed to dev / prod | Dev Deployed / Prod Deployed |

Spec statuses (`Spec Final`, `Spec Locked`, `Spec Promoted`, `Spec Archived`) are set by the Wombat lifecycle skills, not by workflows.

## Governance rules, enforced everywhere

- **Code lives in `src/`**, deployment config in `k8s/`, tests in `tests/`, and docs in `docs/`.
- **Every Task or Bug has a 1:1 test file.** No test, no merge.
- **Living documentation**: a PR that changes `src/` or `k8s/` must update the docs in the same PR.
- **No type labels.** Epics, Features, Tasks and Bugs are native Issue Types linked as sub-issues.
- **Humans hold the gates.** People approve the plan (`plan-approved`) and the production release. Agents never apply either.

These rules live in `.github/copilot-instructions.md`, so the agents and the Copilot reviewer read the same text people do.

## Bootstrapping a new project

1. Create a repository from the template.
2. `bootstrap-sage.yml` scaffolds the structure, creates `develop`, sets branch protection, GitHub Environments and the Project board.
3. Add the organization secrets (Copilot token, agent token, dev and prod kubeconfigs, registry credentials, admin token).
4. An org admin creates the `Spec` issue type.
5. Start a Discussion.

## Trade-offs

- **Issue bodies have a size limit** (about 65,000 characters), so very long specs must be split.
- **Specs are not in the git history.** The issue's edit history is the audit trail, so code and spec changes are not tied to one commit.
- **Some Wombat skills are only lightly adapted.** The core author, evolve and lifecycle skills work with issues. The audit and principle skills mostly rely on a general instruction to use issues instead of files.
- **Agent quality bounds the pipeline.** The human gates are what make that acceptable.

## Takeaway

SAGE treats the delivery process as the product. The pipeline from spec to production is built from tools the team already uses, and the rules are written in a form that both people and agents can follow. Humans decide what to build and when to ship. Agents do the decomposition, implementation and review in between.
