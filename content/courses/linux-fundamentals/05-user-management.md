---
title: "User and Group Management"
summary: "Understand how Linux identifies users and groups, read the account files, manage accounts with the standard tools, use sudo wisely, and set up a directory a whole team can share safely."
duration: 15
order: 5
---

# User and Group Management

Linux was built from the start as a system many people could use at the same time, and that single decision shapes almost everything about it. Every file, every process and every network service belongs to someone. If you understand who "someone" is and what they are allowed to do, you understand most of Linux security. This lesson shows how accounts work, how to manage them, and how to share files with a team without handing out the keys to the whole machine.

## What you will learn

- Explain what users, groups, UIDs and GIDs are and how the kernel uses them
- Read the fields of `/etc/passwd`, `/etc/shadow` and `/etc/group`
- Create, modify and lock accounts with `useradd`, `usermod`, `passwd` and `groupadd`
- Use `sudo` according to the principle of least privilege
- Read and change permissions, including the setuid, setgid and sticky bits
- Build a shared directory for a team and verify that it works

## Why accounts exist

Imagine a shared apartment with one front door key. Anyone can open every room, read every diary and throw away every plate. That is a computer without accounts. An **account** gives each person (or each program) its own identity, so the system can answer one question over and over: "Is this identity allowed to do this thing to that object?"

Accounts are not only for humans. A web server, a database and a print service each run under their own account too. If an attacker breaks into the web server, the damage is limited to what that account may touch. This is why a well-run Linux machine has many accounts that nobody ever logs in to.

An account has a name such as `alice`, a numeric identity, a home directory where personal files live, and a **login shell**, which is the program started when the person signs in. Some accounts deliberately have a shell that refuses logins, which marks them as service accounts.

## UIDs and GIDs

Names are for people. The kernel does not care about names; it works with numbers. Each user has a **UID** (user ID) and each group has a **GID** (group ID). When a file is created, the kernel stores the owner's UID and the group's GID in the file's metadata, not the names. Tools such as `ls -l` look the numbers up and print names to be friendly.

The account with UID 0 is **root**, the superuser. The kernel skips most permission checks for UID 0, which is why root is powerful and dangerous. It is the number that matters, not the name: any account with UID 0 is a superuser.

Distributions reserve low numbers for system accounts and start ordinary people at a higher number; the exact boundaries are a distribution convention, not a law. Every user also has one **primary group**, which becomes the group owner of files they create, and may belong to any number of **supplementary groups**. Use `id` to see all of this for yourself:

```bash
id
```

```text
uid=1001(alice) gid=1001(alice) groups=1001(alice),27(sudo),1002(project)
```

## The account files

Linux keeps account data in plain text files under `/etc`. This is the whole "database" for local accounts, which is why you can understand it by reading. Three files matter. `/etc/passwd` lists accounts, `/etc/shadow` holds password hashes and ageing rules, and `/etc/group` lists groups and their members.

The next diagram shows how the files relate. Notice that the user record points at a group by number, and that the shadow record is linked to the user by name.

```mermaid
erDiagram
    PASSWD ||--o| SHADOW : "same user name"
    PASSWD }o--|| GROUP : "primary GID"
    GROUP }o--o{ PASSWD : "member list"
    PASSWD {
        string name
        int uid
        int gid
        string home
        string shell
    }
    SHADOW {
        string name
        string password_hash
        int ageing_rules
    }
    GROUP {
        string name
        int gid
        string members
    }
```

Read the diagram from the middle outward. Every account in `passwd` has exactly one primary group, but a group can list many members, and a user can appear in many groups. Programs normally do not edit these files by hand. They use the account tools, which keep the files consistent and locked while changing them.

## Reading /etc/passwd

Each line of `/etc/passwd` is one account, split into seven fields by colons. Here is an example line (a made-up account, shown for explanation):

```text
alice:x:1001:1001:Alice Example:/home/alice:/bin/bash
```

From left to right the fields are the login name, a password placeholder, the UID, the primary GID, a free-text comment (often the full name), the home directory and the login shell. The `x` in the second field means "the real hash lives in `/etc/shadow`".

Why was it split? Long ago the hashes lived in `passwd` itself. But many programs need to translate a UID into a name, so `passwd` has to be readable by everybody. Anyone could then copy the hashes and try to guess passwords offline. Moving hashes to a file only privileged programs can read fixed that.

Service accounts usually have a shell like `/usr/sbin/nologin`. If someone tries to log in as that account, the shell simply prints a refusal and exits. The account exists so that a program can run as it, not so that a person can sit at it.

## /etc/shadow and /etc/group

`/etc/shadow` has one line per account, again colon-separated. The first field is the name and the second is the **password hash**: a one-way scrambled version of the password, made with a random "salt", so that two people with the same password get different hashes. The system never stores your password itself. At login it scrambles what you typed the same way and compares the results. The later fields hold ageing information, such as the day the password last changed and when it must be replaced.

A hash field that starts with `!` or is just `*` means no password login is possible for that account. This is how a locked or service account is expressed. Ordinary users cannot read `/etc/shadow`, which you can confirm safely: trying `cat /etc/shadow` as a normal user prints "Permission denied".

`/etc/group` has four fields: group name, a password placeholder rarely used today, the GID, and a comma-separated list of members. Note that this list names only the supplementary members. A user's primary group comes from the `passwd` line, so a person can belong to a group without being named in its member list. That surprises many beginners.

## Creating accounts and groups

Changing accounts needs **administrator rights**, usually through `sudo` (explained below). The examples in this lesson are shown for reading and are not meant to be run on a machine you do not manage. Commands that need those rights are marked with a comment.

```bash
# Needs administrator rights
sudo useradd -m -s /bin/bash alice
sudo passwd alice
sudo groupadd project
```

`useradd` creates the account record. The `-m` flag also creates the home directory, and `-s` picks the login shell; without `-m`, some systems create no home directory at all, depending on their defaults. `passwd alice` prompts for the password twice and stores its hash in shadow. `groupadd` creates an empty group.

Debian-style distributions also provide `adduser`, a friendlier wrapper that asks questions and creates the home directory by default. Red Hat-style systems rely on `useradd` directly. Because defaults differ between distributions, it is wise to state your options explicitly, as above, rather than trust whatever the default happens to be.

## Modifying and removing accounts

Once an account exists, `usermod` changes it. The most common job is adding a user to a group. There is one famous trap, shown next.

```bash
# Needs administrator rights
sudo usermod -aG project alice
sudo usermod -L alice
sudo usermod -U alice
```

`-G` sets the supplementary group list, and `-a` means append. If you forget `-a`, the list is replaced, and the user silently loses every other supplementary group, possibly including the one that grants `sudo`. Always write `-aG` together. `-L` locks the account by putting a `!` in front of the hash, and `-U` unlocks it again.

Group changes do not affect sessions that are already running. A process receives its group list when the user logs in, so after adding alice to `project`, she must log out and in again (or start a fresh login session) before the change applies. Run `id` to see what your current session actually has.

To delete an account, `userdel` removes the record, and `userdel -r` also removes the home directory. Deletion is permanent, so many administrators lock an account first and delete it only after they are sure its files are not needed.

---

## sudo and least privilege

Working as root all the time is like carrying a master key everywhere: one slip, such as a mistyped path in a delete command, and the machine pays for it. The **principle of least privilege** says every user and program should have only the access needed for its job, and nothing more.

`sudo` ("superuser do") puts the principle into practice. A permitted user runs one command with extra rights, and returns to normal afterwards. By default sudo asks for your own password, not root's, and it records who ran which command in the system log. Who may use it is set in the sudoers policy, which is edited with `visudo` because that tool checks the syntax before saving; a broken sudoers file can lock everyone out.

```mermaid
sequenceDiagram
    participant U as "alice"
    participant S as "sudo"
    participant P as "sudoers policy"
    participant C as "Command (as root)"
    U->>S: "sudo systemctl restart nginx"
    S->>P: "Is alice allowed this?"
    P-->>S: "Yes"
    S->>U: "Ask for alice's password"
    U-->>S: "Password"
    S->>C: "Run with root rights"
    C-->>U: "Result (action is logged)"
```

Follow the arrows from top to bottom. The policy check comes before the password prompt, and only the single command runs as root. On Debian-style systems the administrators are the `sudo` group, and on Red Hat-style systems the `wheel` group. A better habit than giving someone full sudo is granting only the commands they need, which is possible in the policy.

## Ownership and permissions revisited

Every file has an owner, a group, and three sets of permission bits: for the **user** (owner), for the **group**, and for **others**. Each set contains **read** (`r`), **write** (`w`) and **execute** (`x`). In `ls -l` output the first character is the file type and the next nine are these bits:

```text
-rwxr-x---  1 alice project  120 notes.sh
drwxrwx---  2 alice project 4096 shared
```

For `notes.sh`, alice may read, write and run it, members of `project` may read and run it, and everyone else gets nothing. Octal numbers are shorthand: read is 4, write is 2, execute is 1, and you add them per set. So `rwxr-x---` is 750.

The meanings change for directories, which is a frequent source of confusion. `r` on a directory means you may list the names inside. `x` means you may pass through it, for instance to reach a file inside by path. `w` means you may create, rename and delete entries, and it only works together with `x`. A directory with `r` but no `x` lets you see names yet not open anything.

```bash
chmod 640 report.txt
chmod u+x,g+w script.sh
chown alice:project report.txt
```

`chmod` changes the bits using octal or symbolic form. `chown` changes owner and group, and ordinary users cannot give files away, so it needs administrator rights.

## How the kernel decides

When a process touches a file, the kernel does not combine all three permission sets. It picks exactly one and stops, which has a consequence many people miss: an owner can be denied something that "others" are allowed.

```mermaid
flowchart TD
    A["Process requests access"] --> B{"UID is 0 (root)?"}
    B -->|"Yes"| G["Allowed (most checks skipped)"]
    B -->|"No"| C{"UID equals file owner?"}
    C -->|"Yes"| D["Use the user bits"]
    C -->|"No"| E{"GID or supplementary group matches?"}
    E -->|"Yes"| F["Use the group bits"]
    E -->|"No"| H["Use the other bits"]
```

Follow the questions in order. As soon as one answer is yes, that set of bits decides, and the rest are ignored. If a file is `-----rwx` (owner has nothing, others have everything), its owner is still refused, because the owner check matched first. This is rare in practice, but it shows that the system picks one rule, not the most generous one.

Newly created files start from a default and then have the **umask** subtracted. A umask of 022 turns the default 666 for files into 644, and the default 777 for directories into 755. Run `umask` to see yours.

## Special permission bits

Three extra bits sit in front of the nine you know. They are easy to misuse, so we go slowly.

**setuid** on an executable file makes the program run with the identity of the file's owner, not the person who started it. The classic example is `passwd`: it must edit `/etc/shadow`, which ordinary users cannot write, so it is owned by root with setuid. This is powerful, so setuid root programs must be written with great care. Linux ignores the bit on scripts, which is a deliberate safety measure.

**setgid** on a file does the same for the group. On a **directory**, it has a different and very useful meaning: new files and subdirectories inside inherit the directory's group instead of the creator's primary group.

The **sticky bit** on a directory means that although several people may write there, only a file's owner (or the directory owner or root) can delete or rename it. The `/tmp` directory is the standard example.

| Bit | Octal | Shows as | On a file | On a directory |
|-----|-------|----------|-----------|----------------|
| setuid | 4000 | `s` in user execute spot | Run as the file owner | Usually no effect on Linux |
| setgid | 2000 | `s` in group execute spot | Run with the file's group | New items inherit the group |
| sticky | 1000 | `t` in others execute spot | Usually no effect | Only owner may delete or rename |

A capital `S` or `T` means the bit is set but the matching execute bit is not.

## Worked example: a shared team directory

The goal: three teammates, alice, bob and carol, share `/srv/project`. Members can read and write everything, nobody else can even look inside, and files keep the group `project` automatically. The commands that need administrator rights are marked.

```bash
# Needs administrator rights
sudo groupadd project
sudo usermod -aG project alice
sudo usermod -aG project bob
sudo mkdir -p /srv/project
sudo chown root:project /srv/project
sudo chmod 2770 /srv/project
```

Check the design piece by piece. `chown root:project` makes the group the owner group. `2770` stands for setgid (2), full access for owner and group (77) and none for others (0). Because of setgid, a file bob creates is owned by bob but belongs to group `project`, so alice can reach it.

There is one more catch. If bob's umask is 022, his new files are mode 644, so teammates can read them but not edit them. For a collaborative directory, members should use a umask of 002, set in their shell startup file, or an administrator can add a default ACL with `setfacl -d -m g:project:rwx /srv/project`. If members must not delete each other's files, add the sticky bit and use mode 3770. Each choice is a trade-off between convenience and protection.

## Verifying the result

Never assume a permission setup works. Test it as a member and as an outsider. The commands below need no administrator rights; run them as a team member:

```bash
ls -ld /srv/project
id
touch /srv/project/test-file
ls -l /srv/project/test-file
```

Example output (date and time columns trimmed):

```text
drwxrws---  2 root project 4096 /srv/project
uid=1001(alice) gid=1001(alice) groups=1001(alice),1002(project)
-rw-r--r--  1 alice project 0 /srv/project/test-file
```

Look at the directory line: the `s` in the group position confirms setgid, and `---` at the end shows others have no access. The test file belongs to group `project`, as intended, but its mode is `rw-r--r--`: that is the umask at work, and teammates can read it but not write it. Finding this in a test, rather than during a deadline, is the point of testing. Then log in as a user who is not a member and confirm that `ls /srv/project` prints "Permission denied".

## Common mistakes

- **Forgetting `-a` in `usermod -G`.** The group list is replaced, not extended. Always use `usermod -aG group user`, and check with `id` afterwards.
- **Expecting group changes to apply immediately.** Existing sessions keep their old group list. Log out and back in, then verify with `id`.
- **Using `chmod 777` to "fix" permission errors.** This gives every user write access and hides the real problem. Find which of owner, group or others should have access, and grant only that.
- **Working as root for everyday tasks.** Use a normal account and `sudo` for the single commands that need it, so mistakes have a small blast radius.
- **Editing `/etc/passwd` or sudoers with a normal editor.** A syntax slip can lock you out. Use `useradd`, `usermod` and `visudo`, which validate their changes.

## Quick check

1. Why does `/etc/passwd` contain an `x` instead of the password hash?

**Answer:** Everyone must be able to read `/etc/passwd` to map UIDs to names, so the hashes were moved to `/etc/shadow`, which only privileged programs can read.

2. A user is in group `project` but the file `data.txt` is `rw-------` owned by someone else in the group. Can they read it?

**Answer:** No. The group bits are `---`, and the kernel uses only the group set for a group member.

3. What does `chmod 2770 dir` do for a shared directory?

**Answer:** It gives the owner and the group full access, gives others nothing, and sets setgid so new files inherit the directory's group.

4. Which command adds `bob` to `project` without removing his other groups?

**Answer:** `sudo usermod -aG project bob`

5. Why does `passwd` work for ordinary users even though `/etc/shadow` is protected?

**Answer:** The program is owned by root and has the setuid bit, so it runs with root's identity while it edits the file.

## Key takeaways

- The kernel identifies users by UID and groups by GID; names are only a convenience. UID 0 is root.
- `/etc/passwd`, `/etc/shadow` and `/etc/group` are the plain-text account database, and hashes are kept apart from the world-readable data.
- Account changes need administrator rights; use `useradd`, `usermod -aG`, `passwd` and `groupadd` rather than editing files.
- `sudo` grants rights command by command, which supports least privilege and leaves an audit trail.
- Permissions are chosen as owner, group or other (first match wins), and directory bits mean list, traverse and modify.
- setuid, setgid and sticky solve specific problems; setgid on a directory is the key to team sharing.
- Always test a permission design as a member and as an outsider, and mind the umask.
