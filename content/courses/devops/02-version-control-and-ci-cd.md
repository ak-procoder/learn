---
title: Version Control and CI/CD
summary: Use a Git branching workflow with code review, and describe how continuous integration and delivery pipelines automate releases.
duration: 18
order: 2
---

# Version Control and CI/CD

Version control records every change to your code, and a CI/CD pipeline checks and ships those changes automatically. Together they make frequent, safe releases possible.

## Why version control

A **version control system** such as **Git** stores the full history of a project. You can see who changed what and why, compare versions, and return to an earlier state if something breaks.

It also lets many people work at once. Each person works on their own copy of the code and later merges the results. Everything in a DevOps pipeline starts from a commit, so a shared repository becomes the single source of truth.

## A Git branching workflow

A **branch** is an independent line of work. A common approach keeps a stable `main` branch that is always releasable, and creates a short-lived branch for each change.

```bash
git switch main
git pull
git switch -c add-login-page

# edit files, then:
git add .
git commit -m "Add login page"
git push -u origin add-login-page
```

Keep branches small and short-lived. Long-running branches drift from `main` and cause painful merges.

## Branch flow

```mermaid
flowchart LR
    A[main] --> B[Create branch]
    B --> C[Commit changes]
    C --> D[Open review request]
    D --> E[Automated checks]
    E --> F[Merge to main]
```

## Pull and merge request review

A **pull request** (also called a **merge request**) asks teammates to review your branch before it joins `main`. Reviewers read the changes, leave comments, and approve or request fixes.

Good reviews:

* Check correctness, clarity, and test coverage.
* Stay kind and specific, and discuss the code rather than the person.
* Stay small. Changes that are easy to read get better feedback.

Automated checks run on the request, so reviewers can focus on design instead of style or obvious failures.

## Continuous integration

**Continuous integration (CI)** means developers merge changes into the shared branch often, and every change triggers an automatic build and test run. A CI server does this work.

The goal is fast feedback. A broken change is caught within minutes, while the author still remembers what they did. Fixing a problem found on the same day is much cheaper than one found weeks later.

A healthy CI practice needs fast tests and a team habit of fixing a failing build right away.

## Delivery versus deployment

The "CD" in CI/CD has two meanings that are easy to mix up.

| Term | What happens | Production release |
| --- | --- | --- |
| Continuous delivery | Every change that passes is ready to release | A person approves it |
| Continuous deployment | Every change that passes is released | Automatic, no approval |

Both rely on the same automated pipeline. Continuous deployment simply removes the final manual gate, and it demands strong tests and monitoring.

## Pipeline stages

A **pipeline** is an automated sequence of stages. If a stage fails, the pipeline stops and reports the problem.

```mermaid
flowchart LR
    A[Checkout] --> B[Build]
    B --> C[Test]
    C --> D["Package artifact"]
    D --> E["Deploy to staging"]
    E --> F["Deploy to production"]
```

An **artifact** is the packaged output of a build, such as a container image. The same artifact moves through every environment, so what you tested is exactly what you ship.

## A sample pipeline

Every CI service has its own syntax, but most use YAML with a similar shape. This generic example defines stages and the commands for each job.

```yaml {5-7}
stages: [build, test, deploy]

build:
  stage: build
  script:
    - npm ci
    - npm run build

test:
  stage: test
  script:
    - npm test

deploy:
  stage: deploy
  script:
    - ./deploy.sh staging
  only: [main]
```

Lines 5 to 7 show the build job running its commands in order. The `only: [main]` rule deploys only changes that reached the main branch.

## Pipeline best practices

Keep these habits in mind when you design a pipeline:

* **Fail fast.** Run quick checks such as linting before slow ones.
* **Build once.** Create the artifact one time and promote it between environments.
* **Keep secrets out of code.** Store credentials in the CI service's secret storage and inject them at run time.
* **Make it reproducible.** Pin dependency versions so a run today matches a run next month.
* **Keep it fast.** A pipeline that takes an hour will be ignored or bypassed.

## Quick check

What is the difference between continuous delivery and continuous deployment?

1. Delivery needs a manual approval before production; deployment releases automatically
2. Delivery only runs tests; deployment only builds code
3. They are two names for exactly the same thing

**Answer:** Option 1, because continuous delivery keeps changes ready to release with a human decision, while continuous deployment removes that final step.
