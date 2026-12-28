---
title: "Command Line Essentials"
summary: "Use the shell to move around, inspect and manage files safely, combine small commands with pipes and redirection, search with find and grep, and look up help on your own."
duration: 15
order: 4
---

# Command Line Essentials

The command line looks plain, but it is one of the most powerful tools a programmer or administrator has. A few dozen commands, joined together with pipes, can do in one line what would take many clicks in a graphical program, and the same line can be saved and repeated forever. This lesson teaches the core habits that everything else in Linux builds on.

## What you will learn

- Explain how the shell reads and splits a command into parts.
- Navigate the file system and inspect files with `ls`, `cd`, `pwd`, `cat`, `less`, `head` and `tail`.
- Copy, move and remove files safely, and use globbing and quoting correctly.
- Control where input and output go with redirection and pipes.
- Build multi-step pipelines with `grep`, `sort`, `uniq`, `wc` and `cut`.
- Find files and text with `find` and `grep`, and get help with `man` and `--help`.

## The shell and the command loop

The **terminal** is the window; the **shell** is the program inside it that interprets what you type. The most common shell on Linux is **bash**. The shell runs a simple loop: print a prompt, read a line, work out what you meant, run it, show the result, and repeat.

The shell does not do all the work itself. For most commands it asks the kernel to start a new program (a process), waits for it to finish, and then prompts again. Some commands, such as `cd`, are **builtins**: they run inside the shell itself, because a separate process could not change the shell's own current directory.

```mermaid
flowchart LR
    A["You type a line"] --> B["Shell splits it<br/>into words"]
    B --> C["Expands wildcards,<br/>variables, quotes"]
    C --> D["Finds the program<br/>or builtin"]
    D --> E["Runs it"]
    E --> F["Prints result<br/>and a new prompt"]
```

Follow the flow left to right. Notice that wildcards and variables are expanded by the shell before the program ever starts. The program only receives the final list of words. This one fact explains a surprising number of beginner puzzles, as you will see in the globbing and quoting sections.

## How a command is parsed

Take this line:

```bash
ls -l /etc
```

The shell splits it on spaces into three **words**. The first word is the **command**: `ls`. The rest are **arguments**. Arguments starting with a dash, like `-l`, are usually **options** that change behaviour, and the others name what to act on. Short options can be combined: `ls -la` means `ls -l -a`.

How does the shell find the program `ls`? Through a variable called `PATH`, which holds a list of directories separated by colons. The shell checks each in order and runs the first match. You can ask where a command comes from:

```bash
type cd
type ls
echo "$PATH"
```

`type cd` reports that `cd` is a shell builtin. `type ls` shows the file it will run, or an alias if one is defined. This also explains the error `command not found`: either you mistyped the name, or the program is not in any `PATH` directory.

A line can hold several commands. Use `;` to run them one after another, `&&` to run the second only if the first succeeds, and `||` to run the second only if the first fails.

## Navigating: pwd, ls and cd

Three commands get you around. `pwd` (print working directory) says where you are. `ls` lists what is there. `cd` (change directory) moves you.

```bash
pwd
ls
ls -l
ls -a
ls -lh
cd project
cd ..
cd ~
cd -
```

Plain `ls` shows names. `-l` gives the long format with permissions, owner, size and date. `-a` includes **hidden files**, those whose names begin with a dot, such as `.bashrc`. `-h` combined with `-l` prints sizes like `4.0K` instead of raw bytes. `cd ..` goes up one level, `cd ~` (or just `cd`) goes home, and `cd -` jumps back to the previous directory, which is a lovely time saver.

If a name contains spaces, wrap it in quotes, for example `cd "My Documents"`. When you are lost, run `pwd` first.

Two keyboard aids make navigation fast. Press **Tab** to complete a name after typing the first letters, and press the **Up arrow** to bring back earlier commands. The `history` command lists them all.

## Looking inside files

Several commands show file contents, each for a different size of job.

`cat` (concatenate) prints a whole file. It is perfect for short files, and `cat -n` adds line numbers. For long files, `cat` floods your screen, so use `less`, a **pager** that shows one screen at a time. In `less`, press Space to go forward, `b` to go back, `/word` to search, `n` for the next match, and `q` to quit.

`head` shows the start of a file and `tail` shows the end; both default to ten lines, and `-n` sets the count.

```bash
seq 1 20 > numbers.txt
head -n 3 numbers.txt
tail -n 2 numbers.txt
tail -n +19 numbers.txt
```

```text
1
2
3
19
20
19
20
```

`seq 1 20` prints the numbers one to twenty, and `>` stores them in a file, which we explain soon. `tail -n +19` is a handy variant: it starts at line 19 and shows everything after. On log files, `tail -f logfile` keeps the file open and prints lines as they are added, so you can watch a program in real time. Press `Ctrl+C` to stop.

`wc` (word count) counts: `wc -l` lines, `wc -w` words, `wc -c` bytes.

## Copying, moving and removing safely

The commands `cp`, `mv` and `rm` change your files, and the shell will not ask "are you sure?" by default. **There is no recycle bin on the command line**: a removed file is gone. Develop safe habits from the start.

```bash
mkdir -p demo/backup
cp notes.md demo/backup/
cp -r src demo/backup/src-copy
mv demo/backup/notes.md demo/backup/notes-old.md
rm -i demo/backup/notes-old.md
```

`mkdir -p` creates a directory and any missing parents without complaint. `cp` copies a file, and `cp -r` copies a directory and everything inside (r is for recursive). `mv` moves a file, and renaming is just moving to a new name in the same place. Both `cp` and `mv` silently overwrite an existing target, so add `-i` to be asked first.

`rm -i` asks before each deletion. `rm -r` removes directories and their contents, and it is the command to respect most. Habits that protect you: run `ls` with exactly the same pattern before running `rm`; never run `rm -rf` on a path built from a variable that might be empty; and keep experiments inside a practice directory. `rmdir` removes only empty directories, so it is naturally safe.

## Globbing: letting the shell match names

Typing every filename is tedious, so the shell supports **globbing**: wildcard patterns that it expands into matching file names before running the command.

| Pattern | Matches |
|---|---|
| `*` | Any number of characters, including none |
| `?` | Exactly one character |
| `[abc]` | One character from the set |
| `[a-c]` | One character in the range |

Suppose a directory holds `a.txt`, `b.txt`, `c.log` and `my file.txt`:

```bash
ls *.txt
ls ?.txt
ls [ab].txt
echo *.log
```

```text
a.txt  b.txt  my file.txt
a.txt  b.txt
a.txt  b.txt
c.log
```

Even `echo` shows the key insight: the shell replaced `*.log` with `c.log` before `echo` ran. The command never sees the star. If nothing matches, bash leaves the pattern as typed, and the command usually reports that no such file exists.

Globs do not match hidden files by default, and they do not look inside subdirectories. For deeper searching you will use `find`, covered shortly. Because `rm *` expands to every visible file in the directory, always preview a glob with `ls` or `echo` first.

## Quoting: controlling what the shell touches

Sometimes you do not want the shell to interpret a character. **Quoting** switches expansion off, fully or partly.

Single quotes keep everything literal. Double quotes keep spaces together but still allow variables (`$name`) and command substitution (`$(command)`). A backslash protects the next single character.

```bash
name=Ada
echo "Hello $name"
echo 'Hello $name'
echo "Folder: $(basename "$PWD")"
echo "price: \$5"
```

```text
Hello Ada
Hello $name
Folder: learn
price: $5
```

The folder name in the third line depends on where you are. The reason quoting matters most is spaces. Try this in a scratch directory:

```bash
touch my file.txt
ls
```

You get two files, `my` and `file.txt`, because the shell split the line into two arguments. The fix is `touch "my file.txt"`. The same rule applies when you use variables: write `"$file"` instead of `$file`, so a name with a space stays one word. Using double quotes around variables is a habit that prevents many scripting bugs.

## Standard streams

Every program starts with three ready-made channels called **standard streams**. **Standard input** (stdin) is where it reads data, by default from your keyboard. **Standard output** (stdout) is where it writes normal results, by default to your screen. **Standard error** (stderr) is a separate channel for error messages, also shown on the screen by default.

```mermaid
flowchart LR
    K["Keyboard<br/>or file"] -->|"stdin (0)"| P["Program"]
    P -->|"stdout (1)"| S["Screen<br/>or file"]
    P -->|"stderr (2)"| E["Screen<br/>or file"]
```

The numbers in the diagram are **file descriptors**: 0, 1 and 2. They matter when you redirect. Why two output channels? So that errors do not get mixed into your results. If you save a program's output to a file, you still want to see its complaints on screen rather than buried in the data.

This design, where programs read from a stream and write to a stream without caring what is on the other end, is what makes it possible to connect them like pipes in a plumbing system.

## Redirection

**Redirection** sends a stream somewhere other than the default. It is set with special characters, and the shell does it before the command starts.

| Syntax | Effect |
|---|---|
| `> file` | Write stdout to a file, replacing its contents |
| `>> file` | Append stdout to the end of a file |
| `< file` | Read stdin from a file |
| `2> file` | Write stderr to a file |
| `2>&1` | Send stderr to wherever stdout is going |
| `> /dev/null` | Throw output away |

```bash
echo hi > out.txt
echo more >> out.txt
ls nothing 2> err.txt
ls nothing out.txt > both.txt 2>&1
wc -l < out.txt
```

The first line creates `out.txt`, the second adds to it. `ls nothing` fails, and its message goes into `err.txt` instead of your screen. In the fourth line, the order matters: `> both.txt` first points stdout at the file, then `2>&1` points stderr at the same place, so both end up in `both.txt`. The last line reports `2` because the file now has two lines.

Be careful with a single `>`. It truncates an existing file immediately, even if the command then fails. When unsure, use `>>`, or write to a new name.

## Pipes

A **pipe**, written `|`, connects the stdout of one command directly to the stdin of the next. No temporary file is needed. This is the signature idea of the Unix tradition: write small tools that each do one job, then combine them.

```mermaid
flowchart LR
    A["cat access.log"] -->|"pipe"| B["grep 404"]
    B -->|"pipe"| C["wc -l"]
    C --> D["Count shown"]
```

Data flows from left to right, and the commands run at the same time, each starting to work as soon as data arrives. Only stdout travels through a pipe; stderr still goes to your screen unless you redirect it.

Here are the stars of most pipelines:

- `grep pattern` keeps only lines that match.
- `sort` orders lines; `sort -n` orders by number and `sort -r` reverses.
- `uniq` collapses **adjacent** duplicate lines, and `uniq -c` also counts them, so it is nearly always preceded by `sort`.
- `wc -l` counts lines.
- `cut -d' ' -f1` splits each line on a delimiter and keeps chosen fields.

Why is `sort` needed before `uniq`? Because `uniq` only compares neighbouring lines. If duplicates are scattered, it will not notice them. Sorting brings the same lines together first.

## Worked pipelines

Let us analyse a small web server log, saved as `access.log`. Each line has an address, a method, a page and a status code.

```text
10.0.0.5 GET /index.html 200
10.0.0.7 GET /about.html 200
10.0.0.5 GET /missing.html 404
10.0.0.9 POST /login 302
10.0.0.7 GET /index.html 200
10.0.0.5 GET /index.html 200
10.0.0.9 GET /missing.html 404
```

**Question 1: how many requests were there?**

```bash
wc -l < access.log
```

The answer is 7.

**Question 2: which pages gave a 404?**

```bash
grep ' 404$' access.log | cut -d' ' -f3 | sort -u
```

`grep ' 404$'` keeps lines ending in 404 (the `$` means end of line), `cut -d' ' -f3` takes the third field, the page, and `sort -u` sorts and removes duplicates. Output: `/missing.html`.

## Worked pipelines continued

**Question 3: which addresses made the most requests?**

```bash
cut -d' ' -f1 access.log | sort | uniq -c | sort -rn
```

```text
      3 10.0.0.5
      2 10.0.0.9
      2 10.0.0.7
```

Step by step: `cut` extracts the address, the first `sort` groups identical addresses together, `uniq -c` collapses each group and prefixes the count, and the final `sort -rn` orders the counts from largest to smallest. This **sort, uniq -c, sort -rn** pattern is one of the most useful shapes in all of shell work. Add `| head -n 3` to keep only the top three.

**Question 4: what are the most requested pages?**

```bash
cut -d' ' -f3 access.log | sort | uniq -c | sort -rn | head -n 2
```

The top page is `/index.html` with 3 requests, followed by `/missing.html` with 2.

To build a pipeline yourself, add one command at a time and look at the output after each step. If a result looks wrong, you know exactly which stage caused it.

## Finding things with find and grep

Two commands search, and they search different things. `find` looks for **files** by name, type, size or age. `grep` looks for **text inside** files.

```bash
find demo -name "*.py"
find demo -type f -name "*.md"
find demo -type d
find demo -name "*.txt" -size -1k
find demo -name "*.py" -exec wc -l {} +
```

The first argument is where to start looking, and it searches every level beneath. `-type f` means regular files and `-type d` means directories. `-name` takes a pattern, which you must quote so the shell does not expand it first. `-size -1k` means smaller than one kilobyte. `-exec command {} +` runs a command on the matches, with `{}` standing for the found names. The results come in no guaranteed order, so pipe to `sort` when you need stability.

```bash
grep "draft" notes.txt
grep -i "draft" notes.txt
grep -rn "draft" demo
grep -rl "DRAFT" demo
grep -c 200 access.log
grep -v GET access.log
```

`-i` ignores case, `-r` searches directories recursively, `-n` shows line numbers, `-l` lists only file names, `-c` counts matching lines, and `-v` inverts the match to show lines that do not contain the pattern.

## Getting help

You will never memorise every option, so learning to look things up is a core skill. There are four places to look.

`man command` opens the **manual page**, the official reference. It is shown in a pager: Space scrolls, `/text` searches, `q` quits. A page lists the name, synopsis, description and every option. Read the synopsis first; square brackets mean optional.

```bash
man ls
ls --help
help cd
type cd
```

`command --help` prints a short usage summary and is often enough. On Linux this works for most GNU tools; the version of `ls` that comes with macOS does not accept `--help`, so use `man ls` there. Shell builtins like `cd` have no manual page of their own, so use `help cd` in bash. `man -k word` (or `apropos word`) searches manual descriptions when you do not know the command name.

When you meet a new command, a good routine is: read `--help` for a quick idea, check `man` for options, then try it on a throwaway file before using it on real data.

## Common mistakes

- **Running `rm` with a wildcard you have not previewed.** First run `ls` with the same pattern and check the list. Use `rm -i` while learning.
- **Forgetting quotes around names with spaces.** `rm my file.txt` tries to delete two items. Quote the name, or press Tab to complete it with the right escaping.
- **Using `uniq` without `sort`.** Only adjacent duplicates are merged, so counts come out wrong. Sort first.
- **Overwriting a file with `>`.** A single `>` empties the target immediately. Use `>>` to append, or pick a new file name.
- **Expecting error messages in a pipe.** Pipes carry only stdout. To include errors, redirect with `2>&1` before piping.

## Quick check

1. What is the difference between `echo '$HOME'` and `echo "$HOME"`?

**Answer:** Single quotes print the literal text `$HOME`. Double quotes let the shell replace the variable with your home directory path.

2. Why does `sort | uniq -c` work but `uniq -c` alone on an unsorted file give poor counts?

**Answer:** `uniq` only merges adjacent duplicate lines. Sorting puts identical lines next to each other first.

3. Write a command that appends the text `done` to `log.txt` and hides any error messages.

**Answer:** `echo done >> log.txt 2> /dev/null`. The `>>` appends, and `2> /dev/null` discards stderr.

4. Which command lists every file ending in `.md` below the current directory?

**Answer:** `find . -type f -name "*.md"`.

## Key takeaways

- The shell splits your line into words, expands wildcards, variables and quotes, and then runs the program with the final arguments.
- `pwd`, `ls` and `cd` navigate; `cat`, `less`, `head` and `tail` inspect; `cp`, `mv` and `rm` change files and have no undo.
- Globs such as `*` and `?` are expanded by the shell, and quotes switch that expansion off.
- Every program has stdin, stdout and stderr; `>`, `>>`, `<` and `2>` redirect them.
- Pipes connect one command's output to the next one's input, so small tools combine into powerful pipelines.
- The pattern `sort | uniq -c | sort -rn` ranks anything by how often it appears.
- `find` locates files, `grep` locates text, and `man`, `--help` and `help` answer questions about commands.
