---
title: "Introduction to Linux"
summary: "Explain what Linux really is, how the kernel, distributions and userland fit together, why it powers servers, phones and clouds, and open your first safe terminal session."
duration: 15
order: 1
---

# Introduction to Linux

Linux quietly runs a huge share of the computing world: web servers, cloud platforms, phones, routers, smart TVs and the containers that package modern software. If you want to work in software, data, security or operations, you will meet it sooner or later. This lesson gives you an accurate mental model of what Linux is, so the rest of the course feels logical instead of magical.

## What you will learn

- Separate the three ideas that people blur together: the kernel, a distribution and userland.
- Describe in plain words how Linux grew out of earlier systems and a shared community.
- Explain what open source and a software license mean in practice.
- Name the places where Linux runs and why it suits servers, containers and clouds.
- Try Linux safely without risking your own data, and read your first terminal session.

## Linux is a kernel, not a whole system

Strictly speaking, **Linux** is a **kernel**. The kernel is the core program of an operating system. It starts first, stays in memory the whole time the computer is on, and controls the hardware: the processor, memory, disks and network cards.

Why does that matter? Programs such as a web browser or a text editor must not talk to hardware directly. If every program wrote to the disk in its own way, they would overwrite each other and one crash could take down everything. Instead, programs ask the kernel to do hardware work on their behalf, and the kernel decides who gets what and when.

Think of the kernel as the building manager of an apartment block. Tenants (programs) live in their own flats, but the manager controls the electricity, water and keys. A tenant who needs more water asks the manager; they do not open the main valve themselves.

On its own, a kernel is not very useful to a person. You cannot browse files or type commands with a kernel alone. You need other software around it, which brings us to the next idea.

## Kernel, userland and distribution

Everything that runs on top of the kernel is called **userland** (also called user space software). It includes the **shell** (the program that reads your typed commands), tools such as `ls` and `cp`, system libraries, background services, the desktop, and your applications.

A **distribution**, usually shortened to **distro**, is a complete, ready-to-install package: a Linux kernel, a selection of userland software, an installer, and a way to install and update programs. When someone says "I installed Linux", they really installed a distribution.

```mermaid
flowchart TB
    A["Your applications<br/>browser, editor, database"] --> B["Userland<br/>shell, tools, libraries, services"]
    B --> C["Linux kernel"]
    C --> D["Hardware<br/>CPU, memory, disk, network"]
```

Read the diagram from top to bottom. Each layer only talks to the layer directly beneath it. Applications use userland libraries, userland asks the kernel, and only the kernel touches hardware. A distribution is the whole stack above the hardware, assembled and tested by one group of people. That is why two distros can feel quite different while sharing the same kernel idea underneath.

## A short history in plain words

Linux did not appear from nowhere. Long before it existed, researchers built an operating system called **Unix**. Its ideas were powerful: small programs that do one job well, everything organised in files, many users sharing one machine. Unix spread through universities and companies, but much of it was owned and expensive.

A group of developers then set out to write a free replacement for Unix, program by program. They produced the compiler, the shell, the core command-line tools and many libraries, but they still lacked a finished kernel.

At that point a student named Linus Torvalds wrote a kernel as a personal project and shared it openly so others could read it and help. His kernel fit the missing piece perfectly. Combined with the free tools, it formed a complete, free operating system. Volunteers and, later, large companies kept improving it together.

Notice the lesson here: Linux succeeded because the pieces were open. Anyone could fix a bug, add hardware support or build a variant, and the best changes were shared back to everyone.

```mermaid
timeline
    title How the pieces came together
    Unix era : Powerful ideas, but owned software
    Free tools : Volunteers rewrite the tools as free software
    Missing kernel : The tools still need a kernel
    Linux kernel : Shared openly and joined with the tools
    Distributions : Teams package kernel and tools for everyone
```

The timeline is an order of events, not a calendar. The point is that Linux is the meeting of two efforts: free tools and a free kernel.

## Open source and licensing

**Open source** means the source code, the human-readable instructions that make a program, is available for you to read, change and share. A **license** is the legal document that says exactly what you are allowed to do with that code. Without a license, code is usually off limits even if you can see it.

Linux uses a family of licenses often called **copyleft**. In simple terms, the kernel's license says: you may use it, study it, change it and redistribute it, but if you distribute your modified version you must give recipients the same freedoms and the source code of your changes. This keeps improvements flowing back into the community.

Other open source licenses are more relaxed. **Permissive** licenses let you use the code in almost any project, even closed products, as long as you keep a copyright notice. Both kinds are open source; they differ in what they require from people who redistribute.

Two points often confuse beginners. First, "free" here is about freedom, not price. Many Linux distributions cost nothing, but companies can also sell support, hardware or services around them. Second, open source does not mean "no rules". You must still follow the license of any code you reuse, so always read it.

## Why Linux runs servers

A **server** is a computer whose job is to answer requests from other computers, such as sending a web page or storing a database. Servers run for months without a break, usually with nobody sitting in front of them. Linux fits this life well for several reasons.

It can be managed entirely from the command line, which means an administrator can control a machine on the other side of the world over a network connection. It does not need a graphical desktop, so a server can save its memory for real work. Most changes take effect without restarting the machine.

Linux also has a strong **permission** system: every file and every program belongs to an owner, and ordinary users cannot change things they do not own. A mistake or a piece of malicious software running as an ordinary user is limited in the damage it can do.

Finally, there is no per-machine license fee, so companies can start a thousand servers as easily as one, and the openness means problems can be investigated down to the source code. The combination of stability, control, security and low friction explains why so much server software is written for Linux first.

## Phones, containers and clouds

Servers are only one home for the kernel. Many phones and tablets run an operating system built on the Linux kernel, with a very different userland on top. Routers, TVs, cars and many other embedded devices do the same, because a small, configurable kernel is easy to adapt to custom hardware.

A **container** is a way to run a program in an isolated box with its own view of files, processes and the network, while still sharing the host's kernel. Containers rely on features inside the Linux kernel to build that isolation. Because they share the kernel instead of running a whole operating system each, they start quickly and use little memory.

Public clouds such as AWS, Azure and Google Cloud rent you virtual machines, and Linux is the most common operating system people choose to run in them. When you deploy a web application, it is very likely running in a Linux container, on a Linux virtual machine, in a data centre full of Linux hosts.

This is why learning Linux pays off everywhere: the same commands you use on a practice machine work on the real systems that run your future projects.

## A map of distribution families

With hundreds of distributions available, how do you choose? Most belong to a few **families** that share a package format and many conventions. Learning one distro in a family prepares you for the others.

| Family | Examples | Typical use | Package tool style |
|---|---|---|---|
| Debian family | Debian, Ubuntu, Linux Mint | Desktops, servers, beginners | `apt` |
| Red Hat family | Fedora, Rocky Linux, AlmaLinux | Enterprise servers | `dnf` |
| Arch family | Arch Linux, Manjaro | Enthusiasts who want control | `pacman` |
| Minimal | Alpine Linux | Small containers | `apk` |

For this course, any mainstream distribution works. If you have no preference, pick one from the Debian family because it has the most beginner tutorials and answers online. Most commands you learn are identical everywhere; the main difference is how software is installed, which a later lesson covers.

The best distro is the one you will actually use. Do not spend a week comparing them before you start; your skills transfer between all of them.

## Trying Linux safely

You can learn Linux without touching your current computer's data. Each method below keeps your real files out of harm's way, with different trade-offs.

```mermaid
flowchart LR
    A["I want to try Linux"] --> B{"Which fits me?"}
    B -->|"Safe, full system"| C["Virtual machine"]
    B -->|"Try on real hardware"| D["Live USB"]
    B -->|"Nothing to install"| E["Cloud shell"]
    B -->|"Windows user"| F["Windows Subsystem for Linux"]
```

A **virtual machine** (VM) is a pretend computer running inside a window on your real one, using programs such as VirtualBox or UTM. You install a distro into a virtual disk file. If you break it, you delete the file and start again. This is the safest full experience.

A **live USB** boots a complete Linux from a USB stick without installing anything. Your internal disk stays untouched unless you choose to install. Be careful with the installer step: it can erase a disk, so read each screen.

A **cloud shell** is a Linux terminal in your browser that a provider hosts for you. It needs no installation, which is perfect for quick practice. Windows users can also enable the Windows Subsystem for Linux for a real Linux command line next to their normal programs.

## Your first terminal session

A **terminal** is a window where you type commands; the **shell** inside it reads and runs them. Open one and look at the **prompt**, the text waiting for you to type. It often looks like this:

```text
student@linuxbox:~$
```

Read it in parts. `student` is your username, `linuxbox` is the computer's name, `~` is your current location (the tilde is shorthand for your home directory) and `$` means an ordinary user. A `#` ending instead usually means the all-powerful administrator account, which deserves extra care.

Try these harmless commands. Type each one and press Enter:

```bash
whoami
pwd
uname -s
echo "Hello, Linux"
```

An example of the output:

```text
student
/home/student
Linux
Hello, Linux
```

`whoami` prints your username. `pwd` prints your working directory, meaning where you are. `uname -s` prints the kernel name, and `echo` prints the text you give it. Your names will differ, and on a Mac `uname -s` prints `Darwin`, because macOS is a different Unix-family system.

## Why the terminal feels different

A graphical interface is fine for single, one-off tasks. A command line shines when you need to repeat, combine and automate work. Typing a command is a precise sentence: a **command** (the verb), optional **options** that change its behaviour, and **arguments** (what to act on).

```bash
ls -l /etc
```

Here `ls` is the command, `-l` is an option that asks for a detailed listing, and `/etc` is the argument, the directory to list. Because commands are text, you can save them in a file, share them, and run them again identically on a thousand machines.

The shell is also forgiving about learning. Press the Up arrow to bring back your previous command, and press Tab to complete file and command names, which saves typing and prevents spelling mistakes. The command `clear` tidies the screen, and `Ctrl+C` stops a command that is stuck. You will use these shortcuts constantly, so start building the habit on day one.

## Common mistakes

- **Thinking Linux and a distribution are the same thing.** Linux is the kernel; Ubuntu or Fedora is a distribution. When you search for help, mention your distro, because package commands differ.
- **Equating "free" with "no rules".** Open source software still has a license. Read it before reusing code in a project.
- **Installing over a disk by accident.** When using a live USB or a first installation, use a virtual machine until you are comfortable, and back up your files before touching real partitions.
- **Pasting commands you do not understand.** A command copied from a web page can delete or change things. Read it, look up unfamiliar parts, and test in a disposable VM.
- **Practising only by reading.** The terminal is a skill. Type every example yourself and vary it.

## Quick check

1. What is the difference between the Linux kernel and a Linux distribution?

**Answer:** The kernel is the core program that controls hardware and shares it among programs. A distribution bundles a kernel with userland software, an installer and a package system into a complete, installable operating system.

2. Why does a program ask the kernel to use the disk instead of writing to it directly?

**Answer:** So the kernel can protect and share hardware fairly. Direct access would let programs overwrite each other's data and crash the whole machine.

3. Name two safe ways to practise Linux without risking your own files.

**Answer:** A virtual machine and a cloud shell. A live USB and Windows Subsystem for Linux are also valid.

4. In the prompt `student@linuxbox:~$`, what do `~` and `$` mean?

**Answer:** `~` is shorthand for your home directory, your current location. `$` shows you are an ordinary user rather than the administrator.

## Key takeaways

- Linux is a kernel; a distribution adds userland software, an installer and package management to make a usable system.
- Programs never touch hardware directly; they ask the kernel, which shares and protects resources.
- Linux grew from the meeting of free tools and a shared kernel, and its openness drives its progress.
- Open source means readable, changeable code governed by a license, and "free" refers to freedom more than price.
- Servers, containers, clouds, phones and many devices run Linux, so your skills transfer widely.
- A virtual machine, live USB or cloud shell lets you practise without risking your data.
- A command is a verb plus options and arguments, and typed commands can be repeated and automated.
