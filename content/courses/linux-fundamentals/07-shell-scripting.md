---
title: "Shell Scripting"
summary: "Write, run and debug Bash scripts that use variables, conditions, loops, functions and arguments, fail safely, and automate a real backup-style task."
duration: 15
order: 7
---

# Shell Scripting

Every command you type in a terminal can also be saved in a file and run again later, exactly the same way. That is a shell script, and it turns a ten-minute routine into a one-second command. Scripts are how administrators back up data, set up machines and glue tools together. In this lesson you will learn the building blocks, the habits that stop a script from doing damage when something goes wrong, and you will run a real script from start to finish.

## What you will learn

- Explain what a script is, and how the shebang and the executable bit make it runnable
- Use variables, quoting, conditionals, loops and functions correctly
- Handle arguments and exit codes, and explain what `set -euo pipefail` does
- Read input from the user and from files
- Build and run a safe backup-style script
- Debug with `bash -x` and ShellCheck-style habits

## What a script is

A **shell** is a program that reads commands and runs them. When you type at a prompt, the shell reads one line at a time from your keyboard. A **script** is simply a text file of commands that the shell reads from the file instead. Nothing more is hidden in it.

Bash is the most common shell on Linux, so this lesson uses it. macOS also includes Bash, though an older version, and its default interactive shell is Zsh; basic scripts like these run on both. Scripts are best for gluing together existing programs: copying files, checking conditions, running tools in order. For heavy calculation or complex data structures, a general-purpose language such as Python is usually a better choice.

The value of a script is repeatability. A person who types ten commands makes a different slip each time. A script makes the same steps in the same order every time, and it can be read, reviewed and kept under version control like any other code.

## The shebang and the executable bit

The first line of a script usually begins with `#!`, called the **shebang**. It names the program that should interpret the file:

```bash
#!/usr/bin/env bash
echo "Hello from a script"
```

When you run the file directly, the kernel reads those first two characters, sees `#!`, and starts the named program with the script's path as its argument. Using `/usr/bin/env bash` searches your `PATH` for Bash, which helps when Bash is not at the same location on every system. A script that must run on very small systems may use `#!/bin/sh` instead, but then you may only use basic POSIX features, not Bash extras.

The file must also have the **executable bit** set, otherwise the system refuses to run it directly:

```bash
chmod +x hello.sh
./hello.sh
bash hello.sh
```

Without `chmod +x`, `./hello.sh` fails with "Permission denied" (exit code 126), but `bash hello.sh` still works, because then Bash is the program being run and it merely reads the file. The `./` is needed because the current directory is not normally on your `PATH`.

## How a script runs

The following flowchart traces what happens from the moment you press Enter. Keep it in mind whenever a script surprises you, because most surprises come from one of these steps.

```mermaid
flowchart TD
    A["You run ./backup.sh"] --> B{"Executable bit set?"}
    B -->|"No"| C["Permission denied (126)"]
    B -->|"Yes"| D["Kernel reads the shebang"]
    D --> E["Interpreter (bash) starts"]
    E --> F["Read next line"]
    F --> G["Expand variables, globs, substitutions"]
    G --> H["Run the command"]
    H --> I{"More lines?"}
    I -->|"Yes"| F
    I -->|"No"| J["Exit with last status"]
```

Notice step G. The shell rewrites each line before running it, replacing `$name` with its value and `*.txt` with matching file names. Many puzzling bugs come from forgetting that this rewriting happens first. Notice also that the script ends with the status of its last command unless you choose otherwise, and the caller can read that status.

## Variables

A **variable** stores a piece of text under a name. You assign with `=` and no spaces around it, and you read it with a dollar sign:

```bash
name="Ada Lovelace"
echo "Hello, $name"
echo "Length: ${#name}"
echo "${missing:-default}"
count=$((2 + 3))
today=$(date +%A)
```

The braces in `${name}` mark where the name ends, which matters in text like `${name}_backup`. `${#name}` gives the length. `${missing:-default}` means "use `default` if the variable is unset or empty". `$((...))` does integer arithmetic, and `$(...)` is **command substitution**, which runs a command and puts its output in place.

Variables are text by default, and the shell has no types. Assigning with spaces, as in `name = "Ada"`, is a classic mistake: the shell thinks `name` is a command and `=` is its argument. By convention, ordinary variables use lowercase and variables that other programs read (the environment) use uppercase.

## Quoting

Quoting controls the rewriting step, and it is the most important skill in shell scripting. After expanding a variable, the shell splits the result into words at spaces. Quotes prevent that splitting.

```bash
name="Ada Lovelace"
echo Hello $name
echo "Hello $name"
echo 'Hello $name'
```

```text
Hello Ada Lovelace
Hello Ada Lovelace
Hello $name
```

The first two lines look the same here, but the difference appears with file names. If `file="my notes.txt"`, then `rm $file` becomes two arguments, `my` and `notes.txt`, which can delete the wrong files. `rm "$file"` stays one argument. The rule: put double quotes around every variable expansion unless you specifically want splitting.

Double quotes allow `$variable` and `$(command)` to expand. Single quotes treat everything literally, which is handy for text containing a dollar sign. This is the habit ShellCheck, a tool described later, enforces most often.

## Conditionals

An `if` statement runs a command and checks whether it succeeded, meaning exit status 0. The command is very often `[[ ... ]]`, a Bash test:

```bash
file=${1:-notes.txt}
if [[ -f $file && -r $file ]]; then
  echo "$file is a readable file"
elif [[ -d $file ]]; then
  echo "$file is a directory"
else
  echo "$file is missing"
fi
```

Common tests: `-f` is a regular file, `-d` a directory, `-e` anything that exists, `-r` readable, `-x` executable, `-z` empty text, `-n` non-empty text. Numbers use `-eq`, `-ne`, `-lt`, `-le`, `-gt`, `-ge`, or the arithmetic form `(( n > 5 ))`. Text compares with `==` and `!=`.

The older single-bracket form `[ ... ]` works in every shell, but it is an ordinary command, so you must quote variables and use `-a` and `-o` instead of `&&`. Inside `[[ ... ]]` Bash handles unquoted variables safely and allows `&&`, `||` and patterns like `[[ $f == *.txt ]]`. Remember the spaces: `[[ -f $file ]]` needs a space after `[[` and before `]]`.

For choosing between many fixed options, `case` is tidier than a chain of `if` statements: `case $1 in start) ... ;; stop) ... ;; *) ... ;; esac`.

## Loops

A `for` loop repeats commands for each item in a list. A `while` loop repeats as long as a command succeeds.

```bash
for f in data/*.txt; do
  echo "file: $f"
done

n=0
while [[ $n -lt 3 ]]; do
  echo "n=$n"
  n=$((n + 1))
done
```

In the first loop the shell expands the `*.txt` pattern (called a **glob**) into the matching file names before the loop starts. If nothing matches, Bash leaves the pattern as plain text, so a loop can run once with a literal `data/*.txt`. Guarding with `[[ -f $f ]] || continue` is the usual fix. Because the glob expands to whole names, it handles spaces correctly as long as you quote `"$f"` inside the loop.

Never build a file list by parsing `ls` output: names with spaces or odd characters will break it. Use globs, or the `find` command, instead. Use `break` to leave a loop early and `continue` to skip to the next item.

## Functions and arguments

A **function** names a block of commands you can call repeatedly. Inside it, `$1`, `$2` and so on are the function's own arguments, and `local` keeps variables private to the function.

```bash
greet() {
  local who=${1:-world}
  echo "Hello, $who"
}
greet
greet Ada
```

A script receives its arguments the same way: `$1` is the first, `$#` counts them, `$0` is the script's name, and `"$@"` expands to all of them, each kept as a separate word. Always write `"$@"` with the quotes. Compare the two loops over arguments `one "two words" three`: `for a in "$@"` prints three items, while the unquoted `for a in $@` splits again and prints four.

Functions do not return text through `return`; `return` only sets an exit status (0 to 255). To produce a value, print it and capture it: `result=$(square 7)`. Functions must be defined before they are called, so scripts put them near the top.

## Exit codes

Every command ends with an **exit code**, a number from 0 to 255 that reports how it went. By convention 0 means success and anything else means some kind of failure. You read the last one with `$?`. `if`, `&&` and `||` all work on these codes, which is why `grep -q pattern file && echo found` works.

Your own scripts should follow the same rule so that other tools can rely on them. Finish with `exit 0` (or just let the last command decide) when everything worked, and use `exit 1` or another small non-zero number for errors. A few codes have a standard meaning: 126 means a file was found but cannot be executed, 127 means command not found, and 128 plus N means the process was killed by signal N.

Print error messages to **standard error** with `>&2`, so that they do not mix with a script's normal output when someone pipes it into another command. A common pattern is a small helper called `die` that prints a message to standard error and exits. You will see one in the worked example.

## Strict mode: set -euo pipefail

By default a script keeps going after an error. That is dangerous: a failed `cd` followed by `rm *` deletes files in the wrong directory. Three options, often written together on line two, make scripts fail early.

`set -e` exits the script when a command fails. `set -u` treats use of an unset variable as an error, which catches typos such as `$undefined_name`. `set -o pipefail` makes a pipeline fail if any stage fails, not only the last. Without it, `false | true` has status 0.

Here is a four-line script, saved as `strict.sh`, and what happens when it runs:

```bash
#!/usr/bin/env bash
set -euo pipefail
echo "before"
echo "typo: $undefined_name"
echo "after"
```

```text
before
strict.sh: line 4: undefined_name: unbound variable
```

The script stops at the typo and never prints "after". Without `set -u`, the variable would expand to nothing and the script would carry on with wrong data.

Know the limits. `set -e` does not fire for commands inside an `if` condition or on the left of `&&` and `||`, so a check can fail quietly. When a failure is expected, handle it on purpose: `grep -q text file || echo "not found"`. Strict mode is a safety net, not a replacement for thinking about what can fail.

A closing habit is to clean up after yourself. Use `tmp=$(mktemp -d)` to get a private temporary directory and `trap 'rm -rf "$tmp"' EXIT` to delete it when the script ends, however it ends.

## Reading input

A script can ask questions with `read`. The `-r` flag stops Bash from treating backslashes specially, and `-p` shows a prompt.

```bash
read -r -p "Your name: " name
echo "Hello, $name"

while IFS= read -r line; do
  echo "line: $line"
done < notes.txt
```

The second form reads a file one line at a time. Setting `IFS=` for that command preserves leading spaces, and `< notes.txt` feeds the file into the loop. Input can also come through a pipe: `printf 'Ada\n' | ./ask.sh` answers the question without a keyboard, which makes scripts easy to test. When the input is not a terminal, the prompt text from `-p` is not shown.

Interactive prompts are poor for automation, because a script waiting for a keypress at 3 a.m. simply hangs. Prefer arguments for anything that should run unattended, and use prompts only for steps where a person must decide. For passwords use `read -s`, which hides what is typed, and never put secrets in a script file or on the command line.

---

## Worked example: a backup script

Our goal: a script that archives a directory into a timestamped file and checks the archive afterwards. It takes two arguments, the source and the destination, and it writes only into the destination you give it. Save this first half as `backup.sh`. It sets strict mode, defines two helpers and validates the arguments:

```bash
#!/usr/bin/env bash
# backup.sh - archive a directory into a timestamped .tar.gz
set -euo pipefail

log() { printf '[%s] %s\n' "$(date +%H:%M:%S)" "$*"; }
die() { log "ERROR: $*" >&2; exit 1; }

[[ $# -eq 2 ]] || die "usage: $0 SOURCE_DIR DEST_DIR"
src=$1
dest=$2
[[ -d $src ]] || die "$src is not a directory"
```

Now add the second half, which does the work:

```bash
mkdir -p "$dest"
archive="$dest/backup-$(date +%Y%m%d-%H%M%S).tar.gz"

count=0
for f in "$src"/*; do
  [[ -f $f ]] || continue
  count=$((count + 1))
done
log "found $count files in $src"

tar -czf "$archive" -C "$src" .
tar -tzf "$archive" > /dev/null || die "archive failed verification"
log "created $archive"
```

Look at the design. Every variable is quoted. Errors go through `die`, which prints to standard error and exits non-zero. The final `tar -tzf` lists the archive contents to prove it can be read, and discards the list. Nothing in the script deletes anything.

## Running the script

The flowchart shows the decisions the script makes. Every failure branch ends in `die`, so the script stops with a clear message and a non-zero status instead of carrying on.

```mermaid
flowchart TD
    A["Start"] --> B{"Exactly 2 arguments?"}
    B -->|"No"| X["die: print usage, exit 1"]
    B -->|"Yes"| C{"Source is a directory?"}
    C -->|"No"| X
    C -->|"Yes"| D["Create destination, count files"]
    D --> E["tar creates archive"]
    E --> F{"tar can list the archive?"}
    F -->|"No"| X
    F -->|"Yes"| G["Log success, exit 0"]
```

Now create a throwaway scratch area, with a source folder and two small files, and run the script against it. Everything is written inside `scratch`, in your current directory:

```bash
mkdir -p scratch/data
printf 'alpha\n' > scratch/data/a.txt
printf 'beta\n' > scratch/data/b.txt
chmod +x backup.sh
./backup.sh scratch/data scratch/out
tar -tzf scratch/out/backup-*.tar.gz
```

```text
[14:03:07] found 2 files in scratch/data
[14:03:07] created scratch/out/backup-YYYYMMDD-HHMMSS.tar.gz
./
./b.txt
./a.txt
```

The time and the date in the name will match your own clock. The order of the files inside the archive may differ between systems. Now try the failure paths. Running `./backup.sh` with no arguments prints the usage message and returns exit code 1, and `./backup.sh nope scratch/out` reports that `nope` is not a directory and also returns 1. Check with `echo $?` right after.

Because the script uses exit codes properly, another script, or the cron scheduler you will meet in the next lesson, can tell whether the backup worked. When you are finished, remove the scratch folder yourself with `rm -r scratch`, after checking you are in the right directory.

## Debugging and good habits

When a script misbehaves, ask Bash to show its work. Running `bash -x script.sh` prints each command after expansion, prefixed with `+`, just before it runs. Take this small `count.sh`:

```bash
#!/usr/bin/env bash
count=0
for f in scratch/data/*.txt; do
  count=$((count + 1))
done
echo "total $count"
```

Running `bash -x ./count.sh` prints:
```text
+ count=0
+ for f in scratch/data/*.txt
+ count=1
+ for f in scratch/data/*.txt
+ count=2
+ echo 'total 2'
total 2
```

The trace shows what the shell really executed, so you can see exactly where a variable held something you did not expect. To trace only part of a script, wrap it in `set -x` and `set +x`. Add `echo` in front of a dangerous command to preview what it would do.

**ShellCheck** is a free tool that reads your script without running it and warns about common errors: unquoted variables, unused variables, and risky constructs. Run `shellcheck backup.sh` after every edit; it reports a specific warning code with an explanation. Also keep scripts short, give variables meaningful names, test on harmless data first, and read your own script as if someone else wrote it.

## Common mistakes

- **Leaving variables unquoted.** `rm $file` breaks on names with spaces. Write `"$file"` everywhere.
- **Putting spaces around `=` in an assignment.** `name = "Ada"` runs a command called `name`. Write `name="Ada"`.
- **Forgetting `chmod +x`.** The script fails with "Permission denied". Run `chmod +x` or call it with `bash script.sh`.
- **Assuming a script stops on errors.** Without `set -euo pipefail`, later lines still run after a failure. Add strict mode and test the failure paths.
- **Looping over `ls` output.** Names with spaces split into pieces. Use a glob such as `for f in dir/*`.

## Quick check

1. What does the shebang `#!/usr/bin/env bash` do?

**Answer:** It tells the kernel which interpreter to start for the file, here Bash found through the user's PATH, so the script can be run directly.

2. What is the difference between `"$@"` and `$@`?

**Answer:** `"$@"` keeps each argument as one word, even if it has spaces. Unquoted `$@` splits arguments at spaces and expands patterns.

3. Why does `false | true` have exit status 0 by default, and how do you change that?

**Answer:** A pipeline normally reports the status of its last command only. `set -o pipefail` makes it report a failure from any stage.

4. What does `set -u` protect you from?

**Answer:** Using a variable that was never set, usually caused by a typo, which could otherwise silently expand to nothing.

5. What does `bash -x script.sh` show?

**Answer:** Every command after expansion, prefixed with `+`, as the script runs, which reveals the real values being used.

## Key takeaways

- A script is a text file of commands; the shebang chooses the interpreter and the executable bit lets you run it directly.
- The shell expands variables, globs and substitutions before running each line, so quoting decides what a command really receives.
- Quote every variable expansion, and use `"$@"` to pass arguments along intact.
- Exit codes are the language of automation: 0 is success, anything else is failure, and errors belong on standard error.
- `set -euo pipefail` makes scripts fail early, but it has limits, so handle expected failures explicitly.
- Build scripts that are safe by design: validate arguments, write only where intended, and verify the result.
- Debug with `bash -x`, and run ShellCheck on every script you write.
