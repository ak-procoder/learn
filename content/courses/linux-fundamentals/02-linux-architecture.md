---
title: "Linux System Architecture"
summary: "Describe how the kernel, system calls, processes, memory management and drivers work together, and trace a Linux machine from power-on to a running system."
duration: 15
order: 2
---

# Linux System Architecture

When you type a command, dozens of invisible steps happen: the shell creates a process, the kernel schedules it, memory is handed out, a disk is read and the result is drawn on your screen. Knowing the architecture turns odd behaviour, such as a slow server, a frozen program or a machine that will not boot, into problems you can reason about. This lesson builds that picture piece by piece.

## What you will learn

- Explain the split between kernel space and user space and why it exists.
- Describe how a program asks the kernel for help through a system call.
- Distinguish processes from threads and explain how the scheduler shares the processor.
- Explain virtual memory and paging in simple terms.
- Describe how drivers and the "everything is a file" idea hide hardware details.
- List the steps of the boot process from power button to login.

## Two worlds: kernel space and user space

Modern processors can run code at different **privilege levels**. Linux uses two of them. **Kernel space** is the privileged level: code here can touch any memory and any hardware instruction. **User space** is the restricted level where ordinary programs run: they can only use their own memory and cannot talk to hardware directly.

Why split things this way? Imagine every program could write anywhere in memory. A single bug in a music player could overwrite part of your web browser, or the operating system itself, and the whole machine would crash. The hardware enforces the split, so a user-space program that reaches outside its box is stopped by the processor and ended by the kernel, while everything else continues.

```mermaid
flowchart TB
    subgraph US["User space (restricted)"]
        A["Shell"]
        B["Web browser"]
        C["Database"]
    end
    subgraph KS["Kernel space (privileged)"]
        D["Process scheduler"]
        E["Memory manager"]
        F["File systems"]
        G["Device drivers"]
    end
    US -->|"system calls"| KS
    KS --> H["Hardware"]
```

The diagram shows a one-way door. Everything in user space can only reach the kernel through the narrow gate labelled system calls. Only kernel space touches the hardware. A crash in a user-space program is usually an inconvenience; a bug in kernel space can bring down the entire system, which is why kernel code is reviewed so carefully.

## System calls: the front door to the kernel

A **system call** (often "syscall") is a request from a program to the kernel for something only the kernel may do. Opening a file, reading from it, creating a process, sending data over a network and exiting are all system calls. Programs rarely call them by hand; languages and libraries wrap them in friendly functions.

Here is the mechanism. The program puts the number of the call and its arguments in agreed places, then runs a special processor instruction. The processor switches into kernel mode and jumps to the kernel's handler. The kernel checks the request (does this program have permission to open that file?), does the work, places the result back, and returns to user mode. The program continues as if it had made an ordinary function call.

```mermaid
sequenceDiagram
    participant P as "Program"
    participant K as "Kernel"
    participant D as "Disk"
    P->>K: "read(file, buffer, 100)"
    K->>K: "check permissions"
    K->>D: "fetch data"
    D-->>K: "data"
    K-->>P: "100 bytes copied into buffer"
```

Notice that the program never sees the disk. It sees only the result. Because every request crosses the same gate, the kernel can enforce permissions in one place.

Calls such as `open`, `read`, `write`, `fork`, `execve` and `exit` are the vocabulary of Linux. A Linux tool called `strace`, if installed, prints the system calls a command makes, which is a fascinating way to see what a simple command really does.

## Processes: programs in motion

A **program** is a file on disk. A **process** is a running instance of that program, with its own memory, open files and an identity number called the **process ID** (PID). Run the same program twice and you get two processes with different PIDs.

New processes are created in two steps. First, the `fork` system call makes a copy of the current process; the original is the **parent** and the copy is the **child**. Second, the child usually calls `exec`, which replaces its contents with another program. This is how your shell starts every command: it forks itself, and the child execs `ls`.

You can see this relationship yourself:

```bash
echo "shell pid: $$"
sleep 2 &
echo "child pid: $!"
wait
ps -o pid,ppid,comm -p $$
```

`$$` holds the shell's own PID and `$!` the PID of the most recent background job. `ps -o pid,ppid,comm` prints the PID, the parent PID and the command name. The `ppid` column is how Linux records the family tree: every process except the very first has a parent.

## Process states and life cycle

A process is not always running. Most of the time it is waiting for something, such as a key press, a network packet or a disk read. The kernel tracks a **state** for each process.

```mermaid
stateDiagram-v2
    [*] --> Ready: "created by fork"
    Ready --> Running: "scheduler picks it"
    Running --> Ready: "time slice ends"
    Running --> Waiting: "needs input or disk"
    Waiting --> Ready: "input arrives"
    Running --> Zombie: "exits"
    Zombie --> [*]: "parent collects status"
```

Follow the arrows. A process that is ready is queued for the processor. When it runs it either uses up its turn and goes back to ready, or it blocks waiting for slow I/O (input and output), which frees the processor for someone else. When it finishes, it becomes a **zombie**: it is dead and uses no processor time, but its entry stays in the process table until the parent reads its exit status.

Zombies confuse beginners. They are harmless in small numbers and cannot be "killed" because they are already dead; the fix is for the parent to collect them or for the parent itself to exit.

## Threads: sharing the same house

A **thread** is a path of execution inside a process. Every process has at least one. Extra threads in the same process share the process's memory and open files, but each has its own current position in the code and its own small stack for local variables.

Because threads share memory, they communicate easily and are cheap to create. A web browser can use one thread to draw the page and another to download images without copying data between processes. The price is risk: if two threads change the same data at the same time without coordination, results become unpredictable. A crash in one thread can also end the whole process.

Processes, by contrast, are isolated by default. Two processes cannot read each other's memory unless they explicitly set up sharing, which is safer but slower to coordinate.

| Property | Process | Thread |
|---|---|---|
| Memory | Own private space | Shared with its process |
| Creation cost | Higher | Lower |
| Isolation | Strong | Weak |
| One crashes | Others usually continue | Whole process may end |

In the Linux kernel both are scheduled as units of work called tasks, so the scheduler treats them very similarly.

## Scheduling: sharing the processor fairly

A computer usually has more runnable tasks than processor cores. The **scheduler** is the part of the kernel that decides which task runs on which core, and for how long. The idea is **time slicing**: each task runs for a short slice, then is paused so another can run. The slices are so short that everything seems to run at once.

A good scheduler balances several goals. It should be fair so no task starves, responsive so your keyboard and mouse feel instant, and efficient so the processor is rarely idle. Tasks that mostly wait for input, like an editor, are given the processor promptly when they wake. Tasks that compute heavily, like video encoding, use full slices.

You can influence this with a **niceness** value. A task with a higher nice value is "nicer" to others and gets less preference; a lower value asks for more. Ordinary users can only make their tasks nicer.

```bash
nice -n 10 sleep 1
```

This runs `sleep` at lower priority. For a sleeping command the effect is invisible, but for a long calculation, being nice keeps the rest of the system smooth.

## Virtual memory: every process gets its own map

Physical memory (RAM) is a limited, shared resource. If programs used real addresses directly, two programs could collide and one could read the other's secrets. Linux solves this with **virtual memory**: each process sees its own private range of addresses, and the kernel with the processor's memory management unit translates them to real locations.

Think of a hotel. Guests see room numbers 101, 102 and so on, and every floor in a different hotel uses the same numbers. The front desk keeps the table that says which physical room each guest's "101" really is. Two processes can both use address 4096 and never touch the same memory, because the translation sends them to different places.

This gives three advantages. Isolation: a process cannot even name another process's memory. Simplicity: every program can be laid out the same way. Flexibility: the kernel can place data wherever there is room, and can even keep some of it on disk.

## Paging: memory in small blocks

The kernel divides memory into fixed-size blocks called **pages**, commonly four kilobytes each. A **page table** records, for each virtual page of a process, which physical block holds it, or that it is not currently in RAM.

```mermaid
flowchart LR
    A["Process asks for<br/>a virtual address"] --> B{"Page in RAM?"}
    B -->|"Yes"| C["Translate and access"]
    B -->|"No (page fault)"| D["Kernel loads page<br/>from disk"]
    D --> C
```

When a program touches a page that is not in RAM, the processor raises a **page fault**. This is not always an error. The kernel finds the data, perhaps in the program file or in **swap** (disk space used as an emergency overflow for memory), loads it into a free block, updates the page table and resumes the program as if nothing happened.

Paging explains why a machine with little free RAM becomes painfully slow: the kernel keeps moving pages between RAM and disk, and disks are far slower than memory. If memory runs out completely, Linux may stop a process to protect the system. That is an out-of-memory kill, a good thing to check for when a service disappears.

## Device drivers and everything is a file

Hardware varies wildly. A **device driver** is kernel code that knows how to speak to one kind of hardware and presents it to the rest of the system in a standard way. Many drivers are **kernel modules** that can be loaded when needed, so the kernel can support new hardware without restarting.

Linux then follows a powerful design idea inherited from Unix: **everything is a file**. Devices appear as special files in the `/dev` directory, and programs use the same open, read and write calls on them as on ordinary files. The kernel also publishes information as virtual files, such as `/proc` for processes and `/sys` for devices.

```bash
echo "this vanishes" > /dev/null
head -c 4 /dev/zero | wc -c
```

`/dev/null` accepts anything you write and discards it. `/dev/zero` produces an endless stream of zero bytes, and `head -c 4` takes just four of them, so `wc -c` counts four. The same tools that handle text files work on these streams, which is why a small set of commands can do so much.

On Linux you can also run `ls -l /dev/null`. The first letter `c` in the output marks a character device.

## The boot process step by step

Booting is a relay race: each stage is small and simple, and its only job is to find and start the next, more capable stage.

```mermaid
flowchart TB
    A["Power on"] --> B["Firmware<br/>BIOS or UEFI<br/>checks hardware"]
    B --> C["Bootloader<br/>for example GRUB"]
    C --> D["Kernel loads into memory<br/>with a temporary root<br/>(initramfs)"]
    D --> E["Kernel mounts real<br/>root file system"]
    E --> F["Init system starts<br/>as PID 1"]
    F --> G["Services start<br/>network, logging, login"]
```

Read the flow downward. The **firmware** is code stored on the motherboard. It runs a basic hardware self-check, then looks for a bootable device. The firmware hands control to the **bootloader**, a small program on disk that lets you choose an operating system and loads the kernel into memory.

The kernel starts, sets up memory, the scheduler and drivers, and uses a small temporary file system called **initramfs** to load the drivers it needs to reach the real disk. It then mounts the real root file system.

Finally the kernel starts the first user-space process, PID 1, called the **init system**. On most distributions this is **systemd**. Init starts every other service in order and finally shows a login prompt or desktop. If PID 1 ever stops, the system halts, which shows how central it is.

## Common mistakes

- **Treating "Linux" as only the commands you type.** Commands live in user space; the kernel does the real work. When a tool misbehaves, ask which layer is involved.
- **Believing a process and a program are the same.** One program can run as many processes. Killing one process does not delete the program.
- **Panicking about high memory use.** Linux uses spare memory to cache files, which makes the system faster. Judge by whether the machine is swapping heavily, not by the "used" number alone.
- **Trying to kill a zombie.** A zombie is already finished. Look at its parent process instead.
- **Confusing the bootloader with the kernel.** If the machine stops before the kernel message appears, suspect firmware or the bootloader; if it stops after, suspect the kernel, drivers or services.

## Quick check

1. Why can a user-space program not read the disk directly?

**Answer:** The processor restricts user mode so programs cannot execute hardware instructions. They must make a system call, and the kernel checks permission and performs the work.

2. What are the two steps Linux uses to start a new program from the shell?

**Answer:** The shell calls `fork` to create a child copy of itself, then the child calls `exec` to replace itself with the new program.

3. What is a page fault, and is it always an error?

**Answer:** It happens when a program touches a virtual page that is not currently in RAM. It is usually normal: the kernel loads the page and the program continues.

4. List the boot stages in order.

**Answer:** Firmware, bootloader, kernel (with initramfs), mounting the root file system, init system as PID 1, then services and login.

## Key takeaways

- Kernel space is privileged and controls hardware; user space is restricted, which keeps one broken program from taking down the machine.
- System calls are the single controlled gateway from programs to the kernel.
- A process is a running program with its own memory and PID; threads share one process's memory.
- The scheduler time-slices the processor among tasks, and niceness hints at priority.
- Virtual memory gives every process a private address map, and paging moves fixed-size blocks between RAM and disk.
- Drivers hide hardware differences, and everything is a file means one small toolset works on many things.
- Booting hands control from firmware to bootloader to kernel to init, each stage starting the next.
