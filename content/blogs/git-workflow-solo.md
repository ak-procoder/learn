---
title: "A Git Workflow for Solo Projects"
summary: "A small, repeatable Git routine for projects you work on alone: commit often, experiment on branches, undo mistakes safely and tag your releases."
date: 2025-01-12
tags: [git, workflow, beginners, version-control]
---

*Save your work in small steps, try risky ideas without fear, and know exactly how to get back when something breaks.*

## The short answer

Git is a time machine for your project. Even when you work alone, a few habits make it far more useful: **commit small and often, write clear messages, use a branch for anything risky, and learn the safe ways to undo things.** This post walks through the whole routine with commands you can type along with in an empty folder.

Before you start, tell Git who you are once on your machine:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## The shape of the workflow

Work happens on a stable `main` branch. When you want to try something, you branch off, experiment, and merge back only if it worked.

```mermaid
gitGraph
    commit id: "Add app skeleton"
    commit id: "Greet the whole world"
    branch colors
    checkout colors
    commit id: "Try colored output"
    checkout main
    commit id: "Add todo list"
    merge colors
    commit id: "Fix bug" tag: "v1.0"
```

If the experiment fails, you delete the branch and `main` never knew about it.

## Step 1: Start a repository

```bash
mkdir notes-app && cd notes-app
git init -b main
echo 'print("hello")' > app.py
git status --short
```

`git status --short` shows `?? app.py`. The question marks mean Git sees the file but is not tracking it yet.

## Step 2: Ignore files that do not belong

Some files should never be saved: secrets, logs, caches and virtual environments. List them in a `.gitignore` file before your first commit.

```bash
printf '__pycache__/\n.venv/\n.env\n*.log\n' > .gitignore
git add app.py .gitignore
git commit -m "Add app skeleton and .gitignore"
```

If you track a file by mistake, ignoring it afterwards does not help, because Git keeps following files it already knows. Remove it from tracking, but keep it on disk:

```bash
git rm --cached debug.log
git commit -m "Stop tracking debug.log"
```

Be careful with secrets: once a password is committed, treat it as exposed and change it. Removing the file later does not erase it from history.

## Step 3: Commit small and often

A commit is a snapshot with a message. Aim for one idea per commit, so every snapshot is easy to understand and easy to undo. Look at what changed before you save it:

```bash
echo 'print("hello, world")' > app.py
git diff
git commit -am "Greet the whole world"
```

`git diff` shows the exact lines you changed. The `-a` flag stages every tracked file you modified, and `-m` supplies the message. Files Git has not seen before still need `git add` first.

For bigger changes, stage in two steps so you control what goes into the snapshot:

```bash
git add app.py
git diff --staged
git commit -m "Describe the change here"
```

## Writing good commit messages

Your future self reads these when something breaks, so be kind to them.

- Write the **first line in the imperative**, as an instruction: "Add login check", not "added stuff".
- Keep it **under about 50 characters**, and say *what* changed.
- Add a blank line and a short paragraph if the *why* is not obvious.
- Avoid messages like "fix", "update" or "asdf". They tell you nothing six weeks later.

## Step 4: Use branches for experiments

A branch is a movable label on your history. Creating one is nearly free, so use it whenever you are not sure an idea will work.

```bash
git switch -c colors
echo 'RED = "\033[31m"' >> app.py
git commit -am "Try colored output"
```

Meanwhile, `main` is untouched. Switch back to keep working there:

```bash
git switch main
echo '# todo' > TODO.md
git add TODO.md
git commit -m "Add todo list"
```

## Step 5: Merge what worked, delete what did not

If you like the experiment, bring it into `main`:

```bash
git merge colors -m "Merge colors"
git branch -d colors
```

If you do not like it, skip the merge and delete the branch with `git branch -D colors`. The capital `D` forces deletion of a branch that was never merged.

Sometimes two branches change the same lines and Git cannot decide. That is a *merge conflict*. Git marks the competing versions in the file with `<<<<<<<` and `>>>>>>>`. Edit the file to keep what you want, remove the markers, run `git add` on the file, and finish with `git commit`.

## Step 6: Undo mistakes safely

This is where Git earns its keep. Pick the tool that matches the situation.

| Situation | Command | What it does |
| --- | --- | --- |
| Edited a file and want it back as committed | `git restore app.py` | Throws away uncommitted changes to that file |
| Staged a file by accident | `git restore --staged app.py` | Unstages it and keeps your edits |
| Last commit has a typo in the message | `git commit --amend -m "Better message"` | Rewrites the most recent commit |
| A committed change was a mistake | `git revert HEAD` | Adds a commit that cancels the old one |
| Want a single file as it was earlier | `git restore --source=HEAD~2 app.py` | Copies that older version into your folder |

Notice that `git restore` on a modified file **permanently discards** your edits, so check `git status` first. By contrast, `git revert` is the safe choice for anything already committed, because it adds to the history instead of erasing it:

```bash
echo 'bug' >> app.py
git commit -am "Introduce bug"
git revert --no-edit HEAD
```

Run `git log --oneline` afterwards and you will see both commits: the mistake and the revert that fixed it. Use `--amend` only on commits you have not shared anywhere, because it replaces the commit with a different one.

If you ever feel lost, `git reflog` lists every place `HEAD` has been, which often lets you find work that seems to have disappeared.

## Step 7: Tag a release

A tag gives a name to one commit, so you can always find the exact state that you shipped or submitted.

```bash
git tag -a v1.0 -m "First release"
git tag
git log --oneline --graph --decorate
```

The last command draws your history as a graph, with the tag shown next to its commit.

## A daily routine

1. `git status` to see where you are.
2. Make one small change that works.
3. `git diff`, then commit with a clear message.
4. Start a branch if the next idea is risky.
5. Merge or delete the branch, and tag when you reach a milestone.

If your code lives on a remote host as well, add `git remote add origin <address>` and `git push` at the end of the day. That gives you a backup that survives a lost laptop.

## Takeaway

Git works best when you treat it as a habit instead of a chore. Commit small, write messages for your future self, keep experiments on branches, and prefer `restore` and `revert` over anything that rewrites history. Do that, and you can try bold ideas knowing that you can always go back.
