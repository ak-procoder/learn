---
title: "System Administration"
summary: "Inspect and control processes and services, read logs, schedule jobs with cron, check disk, memory and network health, and follow a calm routine for backups and troubleshooting."
duration: 15
order: 8
---

# System Administration

A Linux server can run for months without anyone touching it, and that is exactly why administration matters: problems grow quietly. A disk fills up, a service crashes, a backup silently stops. A good administrator builds the habit of looking before acting, knows a small set of dependable commands, and follows a routine. This lesson gives you those commands and, more importantly, a way of thinking that turns "the server is broken" into a short list of questions you can answer.

## What you will learn

- Inspect processes and send signals with `ps`, `top` and `kill`
- Explain what systemd services are and manage them with `systemctl` and `journalctl`
- Read logs and schedule recurring jobs with cron
- Check disk, memory and network health with `df`, `du`, `free`, `ip` and `ss`
- Plan backups and a sensible maintenance routine
- Follow a flowchart to diagnose a slow or failing server

## The administrator's approach

Most administration mistakes come from acting before observing. Restarting a service can hide the evidence of why it failed. Deleting files to free space can remove the one thing a program needs. So the working rhythm is: observe, form a guess, change one thing, observe again.

Two other habits help. First, use the least privilege that works: do everything you can as a normal user, and use `sudo` only for the step that needs it. Most of the commands in this lesson only read information and need no special rights. Second, keep notes of what you changed and why, so that you (or a teammate) can undo it later.

Many commands in this lesson are Linux-specific, such as `free`, `ip` and `ss`. On macOS the equivalents differ, for example `vm_stat` and `ifconfig`. Example outputs below are illustrative: your numbers will differ, and it is the shape of the output that matters.

## Processes

A **process** is a running program. The kernel gives each one a **PID** (process ID) and records its **PPID**, the PID of the parent that started it. Every process except the very first has a parent, so processes form a tree. When you start a program from your shell, the shell is its parent.

`ps` takes a snapshot of the process list. On Linux, this form shows the most useful columns, sorted by CPU use:

```bash
ps -eo pid,ppid,stat,pcpu,pmem,comm --sort=-pcpu | head -4
```

```text
  PID  PPID STAT %CPU %MEM COMMAND
 2210     1 Ssl   2.1  1.4 nginx
  988     1 Ss    0.3  0.2 sshd
 4121  3980 R+    0.1  0.0 ps
```

The **STAT** column shows the process state. The next diagram shows the main ones. A process is mostly sleeping: waiting for input, a timer or the network is normal and costs nothing.

```mermaid
stateDiagram-v2
    [*] --> Running : "started"
    Running --> Sleeping : "waits for input or timer"
    Sleeping --> Running : "event arrives"
    Running --> Stopped : "SIGSTOP or Ctrl+Z"
    Stopped --> Running : "SIGCONT"
    Running --> Zombie : "exits, parent has not collected status"
    Zombie --> [*] : "parent reads exit status"
```

Read it as a life cycle. A **zombie** is a finished process whose parent has not yet read its exit status; it uses no CPU, only a table entry. A state `D` (uninterruptible sleep) means waiting on slow disk or network input and output, and many processes stuck in `D` often point at a storage problem.

## top and load

`ps` is a photograph; `top` is a live video. It refreshes every few seconds and shows the busiest processes at the top, along with a summary of CPU, memory and load. Inside `top`, pressing `P` sorts by CPU, `M` sorts by memory and `q` quits. Many systems also have `htop`, which is friendlier, though it may need installing.

The **load average** appears in `top` and in the `uptime` command as three numbers: the average over the last one, five and fifteen minutes. On Linux it counts processes that are running, waiting for a CPU, or stuck in uninterruptible sleep. The trick to reading it is to compare it with the number of CPU cores, which `nproc` prints. On a four-core machine, a load near 4 means the cores are fully used, and a load much higher means work is queuing.

The three numbers tell a story too. If the one-minute figure is far higher than the fifteen-minute figure, the trouble just started. If all three are high, it has lasted a while. High load with low CPU use often means processes are waiting on disk or network, so check those next.

## Signals and kill

You control a process by sending it a **signal**, a small message from the kernel or another process. The `kill` command is badly named: it sends any signal, and the default is a polite request to stop.

| Signal | Number | Meaning | Can the program catch it? |
|--------|--------|---------|---------------------------|
| `SIGTERM` | 15 | Please terminate (the default) | Yes, so it can clean up |
| `SIGINT` | 2 | Interrupt (what Ctrl+C sends) | Yes |
| `SIGHUP` | 1 | Hang up; daemons often reload config | Yes |
| `SIGKILL` | 9 | Terminate immediately | No, the kernel enforces it |
| `SIGSTOP` | (varies) | Pause the process | No |

The order matters. Always try `SIGTERM` first: it lets the program close files, finish writes and remove temporary data. Use `SIGKILL` only when a process ignores the polite request, because it gives the program no chance to clean up and can leave corrupt files. A safe demonstration, which starts a harmless sleeping process and stops it, is:

```bash
sleep 300 &
pid=$!
kill "$pid"
wait "$pid" 2>/dev/null
echo "exit status: $?"
```

```text
exit status: 143
```

The status 143 is 128 plus 15, which tells you the process ended because of signal 15. To find processes by name use `pgrep nginx`, and `pkill nginx` signals them; check the match first, because a name can match more processes than you intend. You may only signal your own processes unless you have administrator rights.

## Services and systemd

A **service** (or daemon) is a program that runs in the background, such as a web server or an SSH server. Most distributions use **systemd** as the first process (PID 1) and as the manager of all services. It starts them in the right order at boot, restarts ones that crash if told to, and records their output.

systemd describes everything it manages as a **unit**, defined in a small text file. A `.service` unit describes a program to run, a `.timer` unit describes a schedule, and a `.target` groups units into a boot goal. Unit files shipped by packages live under `/usr/lib/systemd/system` (the exact path varies slightly), and your own changes belong under `/etc/systemd/system`, which takes priority.

```mermaid
flowchart LR
    A["Boot"] --> B["systemd (PID 1)"]
    B --> C["Default target"]
    C --> D["Enabled services start"]
    E["systemctl start"] --> F["Running now"]
    G["systemctl enable"] --> H["Starts at every boot"]
    D --> F
```

The diagram highlights the idea beginners miss: **start** and **enable** are separate. `start` runs the service now but does nothing about the next boot. `enable` arranges for it to start at boot but does not start it now. `sudo systemctl enable --now nginx` does both. Stopping and disabling follow the same split.

## Managing services

These are the commands you will use constantly. Reading status needs no special rights; changing state does.

```bash
systemctl status nginx
systemctl is-active nginx
systemctl --failed
# Needs administrator rights
sudo systemctl restart nginx
sudo systemctl enable --now nginx
```

`status` shows whether the unit is loaded, whether it is active, its main PID, and the last few log lines. A healthy service reports `active (running)`. `--failed` lists every unit that has crashed or refused to start, which makes it a perfect first check on a misbehaving machine.

Prefer `reload` over `restart` when the service supports it. A reload asks the program to re-read its configuration without dropping connections, while a restart stops and starts it, briefly interrupting users. If a service will not start after you changed its configuration, the cause is almost always in your change, and the log will say which line is wrong.

## Logs

Logs are a machine's diary, and reading them is the quickest way to learn why something failed. On a systemd machine, the **journal** collects the output of every service, and `journalctl` reads it.

```bash
journalctl -u nginx --since "1 hour ago"
journalctl -u nginx -f
journalctl -p err -b
```

`-u` limits output to one unit, `--since` limits the time range, `-f` follows new lines as they arrive (stop with Ctrl+C), `-p err` shows only errors and worse, and `-b` limits output to the current boot. Reading the journal for other users' services may need administrator rights or membership of a log-reading group.

Many programs also write plain text files under `/var/log`. Names differ between families; for example, Debian-style systems often use `auth.log` for login events and Red Hat-style systems use `secure`. Use `less` to read a file, `tail -f file` to watch it grow, and `grep -i error file` to search it. Because logs grow without limit, a tool called **logrotate** compresses and removes old ones on a schedule. When a disk fills up, oversized logs are a common culprit.

## Scheduling with cron

**Cron** runs commands on a schedule, which is how backups, cleanups and reports run without anyone present. Each user has a **crontab**, a table of jobs. Edit yours with `crontab -e` and list it with `crontab -l`. Each line has five time fields, then the command.

| Field | Allowed values | Meaning |
|-------|----------------|---------|
| 1 | 0 to 59 | Minute |
| 2 | 0 to 23 | Hour |
| 3 | 1 to 31 | Day of the month |
| 4 | 1 to 12 | Month |
| 5 | 0 to 7 | Day of the week (0 and 7 are Sunday) |

A `*` means "every value", `*/15` means "every 15th", `1-5` is a range and `1,15` is a list. Here are examples:

```text
30 2 * * *     /home/alice/bin/backup.sh
*/15 * * * *   /home/alice/bin/check.sh
0 9 * * 1-5    /home/alice/bin/report.sh
0 0 1 * *      /home/alice/bin/monthly.sh
```

The first runs at 02:30 every day, the second every 15 minutes, the third at 09:00 on weekdays, and the last at midnight on the first of each month. If you restrict both day of month and day of week, most cron versions run the job when either matches, which surprises many people.

## Cron pitfalls

Cron jobs fail more often than they should, for a few predictable reasons. Cron starts jobs with a minimal environment: a short `PATH`, no login settings, and no terminal. A script that works when you run it by hand may fail under cron because it relied on something in your normal environment. The fix is to use full paths to programs and files, or to set `PATH` at the top of the crontab.

Output is the next trap. A job's output is normally mailed to the user, or silently discarded if mail is not set up. Redirect it to a file so you can see what happened:

```text
30 2 * * * /home/alice/bin/backup.sh >> /home/alice/backup.log 2>&1
```

Here `>>` appends standard output to the file and `2>&1` sends standard error to the same place. Also remember that a percent sign has a special meaning in a crontab, so escape it with a backslash when a command needs one, for example inside a `date` format.

Finally, test the command by hand first, then watch the log after the first scheduled run. A job you never confirmed is a job you are only hoping works. Systemd **timers** are an alternative that integrates with the journal and handles missed runs, but cron remains universal.

## Disk space

A full disk causes odd failures: databases refuse writes, logins fail, and services crash. Two commands answer most questions. `df` (disk free) reports free space per file system, and `du` (disk usage) reports how much a directory contains. The `-h` flag prints human-readable sizes.

```bash
df -h
du -h --max-depth=1 /var | sort -h
```

```text
Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        40G   31G  7.0G  82% /
tmpfs           1.9G     0  1.9G   0% /dev/shm
```

The workflow is two steps: `df` finds which file system is full, then repeated `du` runs narrow down which directory is responsible. On macOS use `du -h -d 1` instead of `--max-depth=1`. Common culprits are logs, caches and forgotten backups. `df -i` checks **inodes**, the records that describe files: a disk can run out of inodes, through millions of tiny files, while still showing free space.

One subtle case: if you delete a large file that a running process still has open, the space is not released until that process closes it or restarts, so `df` still looks full.

## Memory

Linux uses spare memory to cache files, because unused memory is wasted memory. That makes the `free` command easy to misread.

```bash
free -h
```

```text
               total        used        free      shared  buff/cache   available
Mem:           7.7Gi       2.1Gi       1.2Gi        40Mi       4.4Gi       5.3Gi
Swap:          2.0Gi          0B       2.0Gi
```

Ignore the `free` column on its own. The cache is given back to programs whenever they need it, so the column to watch is **available**, the kernel's estimate of memory programs can obtain without swapping. Small `free` with large `available` is perfectly healthy.

**Swap** is disk space used as overflow memory. A little swap use is fine, but a machine that constantly reads and writes swap becomes extremely slow, a state called thrashing. If memory runs out entirely, the kernel's **OOM killer** (out-of-memory killer) chooses a process and terminates it to protect the system. If a service vanishes without a trace, search the logs for "out of memory". Use `top` and press `M` to see which process is responsible.

## Network checks

When a network service does not respond, work from the bottom up. Is the interface up? Does it have an address? Can it reach its gateway? Can it resolve names? Does the remote service answer? Each question rules out a layer.

```mermaid
flowchart LR
    A["Interface up and has IP?<br/>ip addr"] --> B["Route to gateway?<br/>ip route"]
    B --> C["Reach a remote IP?<br/>ping"]
    C --> D["Name resolves?<br/>getent hosts"]
    D --> E["Service answers?<br/>ss and curl"]
```

Follow the chain left to right and stop at the first failure; that layer is your suspect. For example, if pinging an IP address works but pinging a name fails, the problem is DNS, not the link.

```bash
ip -brief address
ip route
ss -tlnp
```

`ip -brief address` lists interfaces with their state and addresses, and `ip route` shows the default gateway. `ss` ("socket statistics") shows connections. In `-tlnp`, `t` means TCP, `l` listening sockets only, `n` numeric ports, and `p` the owning process (seeing other users' processes needs administrator rights). If you expect a web server on port 80 and `ss` does not list it, the service is not listening; if it does but outsiders cannot connect, suspect a firewall.

## Backups and maintenance

A backup is a copy you can restore from, and the key word is "restore". Many people discover only during a disaster that their backups were empty, incomplete or unreadable. The widely used **3-2-1 rule** gives a sturdy plan: keep three copies of your data, on two different kinds of storage, with one copy somewhere else, such as another site or a cloud storage service. Redundant disks (RAID) are not backups, because they happily mirror a deleted file or a ransomware infection.

Automate backups with the script you wrote in the previous lesson and a cron entry, log the result, and, most importantly, test a restore into a scratch directory on a schedule. For syncing directory trees, `rsync -a source/ destination/` copies only what changed, and `--dry-run` shows what it would do first. Encrypt backups that leave your control.

| Frequency | Routine task |
|-----------|--------------|
| Daily | Check `systemctl --failed`, disk space with `df -h`, and that last night's backup finished |
| Weekly | Apply security updates, skim logs for repeated login failures, check load trends |
| Monthly | Test a restore, review user accounts and `sudo` access, remove unused packages |
| After any change | Confirm services run, and write down what you changed |

## Troubleshooting a slow or failing server

Now combine everything. When someone reports "the server is slow", avoid random guessing. Follow a fixed order, from the cheapest checks to the deepest, and let each answer narrow the problem.

```mermaid
flowchart TD
    A["Server slow or failing"] --> B{"Can you log in?"}
    B -->|"No"| C["Check network, console access, disk full"]
    B -->|"Yes"| D["uptime: load vs CPU count"]
    D --> E{"CPU busy?"}
    E -->|"Yes"| F["top: find process, check its log"]
    E -->|"No"| G{"Memory or swap pressure?"}
    G -->|"Yes"| H["free -h, top sorted by memory"]
    G -->|"No"| I{"Disk full or slow?"}
    I -->|"Yes"| J["df -h, du to find culprit"]
    I -->|"No"| K["systemctl --failed, journalctl, ss"]
```

Read it top to bottom. Each branch ends in a specific command, so even a worried person at midnight knows the next step. Whatever you find, change one thing at a time, then re-check the symptom. If a recent change preceded the problem, such as an update or a new configuration, suspect it first, and use the logs to confirm before you undo it.

## Common mistakes

- **Reaching for `kill -9` first.** It gives the process no chance to clean up. Send `SIGTERM` (plain `kill`), wait, and only then escalate.
- **Misreading `free`.** Low "free" memory is normal because Linux caches files. Judge memory by the "available" column and by swap activity.
- **Writing cron jobs that depend on your login environment.** Cron has a minimal `PATH`. Use full paths and redirect output to a log file.
- **Confusing `start` with `enable`.** `start` runs a service now; `enable` makes it start at boot. You usually want both.
- **Never testing a restore.** A backup that has not been restored is only a hope. Schedule restore tests.

## Quick check

1. What is the difference between `SIGTERM` and `SIGKILL`?

**Answer:** `SIGTERM` politely asks a process to stop and can be handled so it cleans up. `SIGKILL` is enforced by the kernel immediately and cannot be caught.

2. What does the cron line `*/15 * * * *` mean?

**Answer:** Run the command every 15 minutes, at every hour, day, month and weekday.

3. `df -h` shows a file system at 100% use. Which command helps find which directory is responsible?

**Answer:** `du -h --max-depth=1 /path | sort -h`, repeated on the largest directory each time to drill down.

4. A service works now but is gone after a reboot. What was missed?

**Answer:** The service was started but not enabled. Use `sudo systemctl enable servicename` so it starts at boot.

5. What does the 3-2-1 backup rule say?

**Answer:** Keep three copies of your data, on two different kinds of storage, with one copy offsite.

## Key takeaways

- Observe before you change: read-only commands first, then one change at a time.
- Processes have PIDs and parents; signals control them, and `SIGTERM` comes before `SIGKILL`.
- systemd manages services as units; `start` and `enable` are separate, and `journalctl` reads their logs.
- Cron runs scheduled jobs with five time fields; use full paths and redirect output to a log.
- Use `df`, `du`, `free` and `uptime` to check capacity, and read "available" memory and load against CPU count.
- Check networking bottom-up with `ip` and `ss`, stopping at the first failing layer.
- Follow the 3-2-1 rule, test your restores, and keep a regular maintenance routine.
