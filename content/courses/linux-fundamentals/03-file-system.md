---
title: "Linux File System"
summary: "Navigate the Linux directory tree with confidence, understand inodes, hard and symbolic links, read and set file permissions, and check how much disk space is in use."
duration: 15
order: 3
---

# Linux File System

Almost everything you do on Linux involves files: programs are files, settings are files, even hardware shows up as files. Knowing where things live and who may touch them lets you find a configuration in seconds, avoid breaking your system, and understand a "Permission denied" message instead of fearing it. This lesson shows how the file system is organised and how it protects itself.

## What you will learn

- Describe the single directory tree and what the main top-level directories are for.
- Write absolute and relative paths correctly.
- Explain inodes, and tell hard links and symbolic links apart.
- Read a permission string, convert it to octal, and change permissions with `chmod`.
- Explain mounting and the purpose of different file system types.
- Check free space and find what is using it with `df` and `du`.

## One tree for everything

On some operating systems every drive gets its own letter. Linux works differently: there is a **single directory tree** that begins at one place called the **root directory**, written `/`. Every file on the machine, whichever disk it is physically stored on, appears somewhere below `/`.

Why design it this way? A single tree means programs and scripts never need to know about hardware. A program reads `/var/log/syslog` or `/home/anna/photo.jpg` and does not care whether those live on one disk or five. The administrator decides where physical storage is attached in the tree, and everything just works.

Two words you will see often. A **directory** (sometimes called a folder) is a file that lists other files. A **path** is the address that tells you how to reach a file by walking down the tree, with `/` separating each step. Names are case-sensitive: `Report.txt` and `report.txt` are different files.

```mermaid
flowchart TB
    R["/ (root)"] --> etc["/etc"]
    R --> home["/home"]
    R --> usr["/usr"]
    R --> var["/var"]
    R --> tmp["/tmp"]
    home --> anna["/home/anna"]
    usr --> bin["/usr/bin"]
    var --> log["/var/log"]
```

Read the diagram top to bottom. Each box is a directory and each line shows containment. Notice that `/home/anna` is reached by walking from `/` to `home` to `anna`, and there is only ever one route from the root to any item.

## The Filesystem Hierarchy Standard

If every distribution put files wherever it liked, learning Linux would mean relearning each time. The **Filesystem Hierarchy Standard** (FHS) is a shared agreement about what each top-level directory is for. Distributions follow it closely, so your knowledge transfers.

| Directory | Purpose |
|---|---|
| `/bin`, `/sbin` | Essential commands for all users and for administration |
| `/boot` | Files needed to start the system, such as the kernel |
| `/dev` | Device files that represent hardware |
| `/etc` | System-wide configuration files |
| `/home` | Personal directories of ordinary users |
| `/lib` | Shared libraries needed by programs |
| `/proc`, `/sys` | Virtual files exposing the kernel's view of the system |
| `/root` | Home directory of the administrator account |
| `/tmp` | Temporary files |
| `/usr` | Most installed programs, libraries and documentation |
| `/var` | Data that changes while the system runs, such as logs |

On many modern distributions `/bin` and `/lib` are not separate directories but shortcuts (symbolic links) to places inside `/usr`. You do not need to worry about this yet; the commands work the same either way.

A handy way to remember the split: `/usr` is for software, `/etc` is for settings, `/var` is for changing data, and `/home` is for you.

## What lives in /etc, /var, /home, /usr and /tmp

Five directories cover most of your daily work, so it pays to know them well.

**/etc** holds configuration, almost always as plain text you can read and edit. Network settings, the list of users, and the settings for services live here. Because a mistake can stop a service, administrators often copy a file before editing it.

**/var** holds **variable** data, files that grow and change while the machine runs. The best-known child is `/var/log`, where programs write logs. If a disk fills up unexpectedly, `/var` is a common culprit because logs, caches and mail queues accumulate there.

**/home** has one directory per user, such as `/home/anna`. Your documents and personal settings live in your home, and the shortcut `~` always points to it. Only you can change files in your own home by default, which keeps users apart.

**/usr** contains the bulk of installed programs. `/usr/bin` holds commands, and `/usr/lib` holds the libraries they need.

**/tmp** is a scratch space anyone can write to. Many systems clear it at reboot, so never keep anything important there.

## Absolute and relative paths

An **absolute path** starts with `/` and describes the route from the root. It means the same thing no matter where you are. A **relative path** does not start with `/`; it is interpreted from your **current working directory**, the place you are right now.

Three special names make relative paths practical: `.` means the current directory, `..` means the parent directory (one level up), and `~` means your home directory.

Suppose you are in `/home/anna/project`:

```bash
pwd
ls src
ls ./src
ls ../photos
ls /home/anna/photos
cd ~
```

The first command prints where you are. `ls src` and `ls ./src` are the same thing, because the leading `./` just says "from here". `ls ../photos` climbs to `/home/anna` and goes into `photos`. The next line reaches the same place with an absolute path. `cd ~` jumps home from anywhere.

Which should you use? Absolute paths are unambiguous, so they are safest in scripts. Relative paths are quicker for interactive work. Mixing them up is the cause of many "No such file or directory" errors, so run `pwd` when in doubt.

## Inodes: how a file is really stored

What is a file, really? The name you see is only part of the story. Linux stores each file's details in a structure called an **inode** (index node). The inode records who owns the file, its permissions, its size, timestamps and where its data blocks sit on disk. Notice what is missing: the inode does not contain the file's name or its data.

Names live in directories. A **directory** is a table that maps names to inode numbers. When you open `/home/anna/notes.txt`, the kernel looks up `notes.txt` in the directory, finds an inode number, reads the inode, and follows its pointers to the data.

```mermaid
flowchart LR
    A["Directory entry<br/>name: notes.txt<br/>inode: 1042"] --> B["Inode 1042<br/>owner, permissions,<br/>size, timestamps"]
    B --> C["Data blocks<br/>on disk"]
```

The arrows show the lookup chain: name, then inode, then data. This separation is the key to understanding links, and it explains two odd behaviours. First, a disk can be "full" even when `df` shows free space, if it has run out of inodes, usually from millions of tiny files. Second, renaming a file inside one file system only edits a directory entry, which is why it is instant even for huge files.

You can see inode numbers with `ls -i`.

## Hard links

A **hard link** is an additional name for the same inode. Both names are equal citizens: neither is the "original". The inode keeps a **link count**, the number of names pointing at it, and the data is only deleted when the count reaches zero and no program is using it.

Try it in a scratch directory:

```bash
echo "hello" > notes.txt
ln notes.txt hard.txt
ls -li notes.txt hard.txt
rm notes.txt
cat hard.txt
```

```text
1042 -rw-r--r-- 2 student student 6 notes.txt
1042 -rw-r--r-- 2 student student 6 hard.txt
hello
```

The first column is the inode number. Identical numbers prove both names reach the same inode, and the `2` is the link count. After `rm notes.txt` the data is still there, because `hard.txt` keeps the link count above zero.

```mermaid
flowchart LR
    A["notes.txt"] --> I["Inode 1042<br/>link count: 2"]
    B["hard.txt"] --> I
    I --> D["Data blocks"]
```

Hard links have two limits. They cannot cross file systems, because inode numbers are only unique inside one file system. And they normally cannot point at directories, which prevents loops in the tree.

## Symbolic links

A **symbolic link** (symlink) is a different idea. It is a tiny file with its own inode whose content is just a path to another file, like a shortcut. When you open it, the kernel follows the path.

```bash
ln -s notes.txt soft.txt
ls -l soft.txt
cat soft.txt
```

```text
lrwxrwxrwx 1 student student 9 soft.txt -> notes.txt
hello
```

The leading `l` marks a link, and the arrow shows its target. Because a symlink stores a path, it can point to a directory, cross file systems and even point to something that does not exist yet.

```mermaid
flowchart LR
    S["soft.txt<br/>own inode<br/>contains path"] -->|"names"| N["notes.txt"]
    N --> I["Inode<br/>and data"]
```

The consequence: if you delete or move `notes.txt`, `soft.txt` becomes a **dangling link** that points at nothing, and reading it fails with "No such file or directory". Hard links survive deletion of the other name; symlinks do not.

| Feature | Hard link | Symbolic link |
|---|---|---|
| Points to | The inode | A path name |
| Survives target deletion | Yes | No, it dangles |
| Can cross file systems | No | Yes |
| Can link directories | Normally no | Yes |

## Reading permissions

Linux is multi-user, so every file records who may do what. Run `ls -l`:

```text
-rwxr-x--- 1 anna team 220 report.sh
```

The first ten characters are the **mode**. The first character is the type: `-` for a regular file, `d` for a directory, `l` for a symlink. The remaining nine are three groups of three, for three audiences: the **owner** (`anna`), the **group** (`team`), and **others**, everyone else. Each group uses the same letters: `r` read, `w` write, `x` execute, or `-` when that right is missing.

So `rwxr-x---` says: the owner can read, write and execute; the group can read and execute; others have no access at all.

The meaning of the letters changes slightly for directories. `r` lets you list the names inside, `w` lets you create, rename and delete entries inside, and `x` lets you enter the directory and reach things within it. A directory with `r` but no `x` is a classic puzzle: you can see the names, but you cannot use them.

For a script to be run as a program, it needs the `x` bit. That is the most common reason for the error "Permission denied" when running your own script.

## Octal permissions and chmod

Permissions can also be written as numbers. Give each right a value: read is 4, write is 2 and execute is 1. Add the values for each audience, and you get one digit per audience.

| Symbolic | Calculation | Octal |
|---|---|---|
| `rwx` | 4 + 2 + 1 | 7 |
| `r-x` | 4 + 0 + 1 | 5 |
| `rw-` | 4 + 2 + 0 | 6 |
| `r--` | 4 + 0 + 0 | 4 |
| `---` | 0 | 0 |

So `rwxr-x---` is 750, and `rw-r--r--` is 644. These two come up all the time: 644 for ordinary files, 755 for programs and directories. A private file such as a secret key is 600.

The command `chmod` (change mode) accepts either style:

```bash
touch script.sh
chmod 644 script.sh
chmod u+x script.sh
chmod 750 script.sh
chmod go-rwx script.sh
ls -l script.sh
```

```text
-rwx------ 1 student student 0 script.sh
```

In symbolic form, `u` means owner, `g` group, `o` others and `a` all; `+` adds, `-` removes. Each command above changes the mode: 644, then adds owner execute, then sets 750, then removes group and other rights, leaving 700.

Avoid 777. It lets anyone change the file and is almost never the real fix.

## Ownership and default permissions

Each file has an owner and a group. `chown` changes them, and normally only the administrator may use it. `chgrp` changes only the group. You will meet these commands properly in the user management lesson, so for now just recognise them.

New files do not start fully open. A setting called **umask** removes rights from the starting point, which is 666 for files and 777 for directories. With the common umask of 022, the write rights for group and others are subtracted, giving 644 for new files and 755 for new directories. Run `umask` to see yours.

This explains a frequent surprise. When you create a script with a text editor, it is not executable, because new files never get `x` automatically. You add it deliberately with `chmod`.

## Mounting and file system types

A **file system** is the structure written on a disk or partition that organises files into inodes, directories and data blocks. Before Linux can use one, it must be **mounted**: attached at a directory called a **mount point**. After mounting, the contents of that disk appear inside the tree at that spot.

```mermaid
flowchart TB
    R["/ (root file system)<br/>disk one"] --> H["/home"]
    R --> M["/mnt/usb"]
    H -.->|"mounted"| D2["Separate disk<br/>for home"]
    M -.->|"mounted"| D3["USB stick"]
```

The dotted lines show devices attached at directories. This is how the single tree hides many disks. Linux mounts the root file system at boot using instructions in a file called `/etc/fstab`, and removable media is usually mounted automatically on a desktop. The commands `mount` (with no arguments) and `lsblk` on Linux list what is attached.

Different file systems make different trade-offs:

| Type | Typical use |
|---|---|
| ext4 | Common general-purpose default on many distributions |
| XFS | Large files and servers |
| Btrfs | Snapshots and built-in volume features |
| FAT32 and exFAT | USB sticks shared with other operating systems |
| tmpfs | Files kept in memory, for example `/tmp` on some systems |
| NFS | Files stored on another machine and shared over the network |

Always unmount removable drives (`umount`) before pulling them out, so that cached writes reach the disk.

## Checking disk usage

Two commands answer different questions. `df` (disk free) reports on whole file systems: how big, how full, where mounted. `du` (disk usage) reports how much space files and directories use.

```bash
df -h .
du -sh project
du -h -d 1 . | sort -h
df -i .
```

The `-h` option means **human readable**: sizes are printed as K, M or G instead of raw numbers. `df -h .` shows the file system holding the current directory. `du -sh project` prints one summary total for a directory, with `-s` standing for summary. `du -h -d 1 .` lists each directory one level down, and piping to `sort -h` puts the biggest last, which makes finding space hogs easy. Finally `df -i` shows inode usage, which matters when you suspect the "out of inodes" problem.

Both Linux and macOS accept these forms. A practical routine: run `df -h` to find the full file system, then repeat `du -h -d 1` deeper and deeper into the largest directory.

## Common mistakes

- **Confusing relative and absolute paths in scripts.** A script that works from your home directory may fail elsewhere. Use absolute paths in scripts, or check `pwd`.
- **Fixing every permission error with chmod 777.** This opens the file to everyone. Find out which user needs which right and grant only that.
- **Expecting a symlink to behave like a copy.** If the target moves, the link dangles. Use a copy or a hard link if you need the data to survive.
- **Storing important files in /tmp.** Temporary space can be cleared at reboot. Keep real work in your home directory.
- **Forgetting that directories need x.** If you cannot enter a directory, check execute permission on it and on every directory above it.

## Quick check

1. In `ls -l` output what does `drwxr-x---` mean?

**Answer:** It is a directory. The owner can list, change and enter it, the group can list and enter it, and others have no access.

2. What is the octal value of `rw-r-----`?

**Answer:** 640, because owner is 4+2, group is 4 and others is 0.

3. You delete the original file. Which still works, a hard link or a symbolic link?

**Answer:** The hard link works, because it points directly at the inode. The symbolic link dangles because its stored path no longer exists.

4. Which command shows how much space each subdirectory uses, and which shows free space on a file system?

**Answer:** `du -h -d 1` shows per-directory usage, and `df -h` shows file system size and free space.

## Key takeaways

- Linux has one directory tree starting at `/`; disks are attached into it by mounting.
- The FHS gives each top-level directory a purpose: `/etc` settings, `/var` changing data, `/home` users, `/usr` software, `/tmp` scratch.
- Absolute paths start with `/`; relative paths start from your current directory, with `.`, `..` and `~` as shortcuts.
- An inode stores a file's details and data locations; directories map names to inodes.
- Hard links are extra names for one inode; symbolic links are files that store a path and can dangle.
- Permissions have read, write and execute for owner, group and others, with values 4, 2 and 1 in octal.
- Use `df` to see file systems and `du` to find what fills them.
