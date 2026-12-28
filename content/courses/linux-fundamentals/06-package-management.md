---
title: "Package Management"
summary: "Install, update, search and remove software on Linux with apt and dnf, understand how repositories and dependencies work, and decide when to trust, build or isolate software."
duration: 15
order: 6
---

# Package Management

On most operating systems you find a program on a website, download an installer and click through it. On Linux the usual way is different: you ask a tool to fetch the software from a trusted collection, check it, install it and keep it updated. This is faster and safer than hunting for downloads, and it is how a Linux machine stays patched. Learning package management is learning how software arrives on your system and who vouches for it.

## What you will learn

- Explain what a package, a repository and a dependency are
- Compare apt (Debian-style) and dnf (Red Hat-style) commands for common tasks
- Install, search, inspect, update and remove software
- Describe how signatures protect you from tampered software
- Decide between a system package, a build from source and a language package manager
- Follow a sensible routine for keeping a system patched

## Why packages exist

A program is more than one file. It has executable code, libraries it depends on, configuration files, documentation, and sometimes a user account or a background service to set up. If you copied these by hand, you would soon lose track of what belongs to what. Removing the program later would leave stray files behind.

A **package** solves this by bundling all those files together with **metadata**: the package name, its version, a description, the list of other packages it needs, and sometimes small scripts to run before or after installation. Because the package manager records exactly which files each package installed, it can later remove them cleanly, upgrade them, and tell you which package a mystery file came from.

Think of a package as a shipping box with a packing list. The box holds the goods, and the list says what is inside, what other boxes must arrive first, and where each item goes.

## The two big families

Two package formats dominate. Debian, Ubuntu and their relatives use `.deb` packages. Fedora, Red Hat Enterprise Linux and their relatives use `.rpm` packages. Each format has a low-level tool that installs one package file (`dpkg` for `.deb`, `rpm` for `.rpm`) and a higher-level tool that talks to repositories and sorts out dependencies (`apt` and `dnf`).

The low-level tool knows how to unpack a file and record it. The high-level tool knows where to find files and in what order to install them. In day-to-day work you use the high-level tool almost every time, and the low-level one for questions such as "which package owns this file?"

Other families exist, for example `pacman` on Arch-style systems, `zypper` on SUSE-style systems and `apk` on Alpine. The ideas in this lesson carry over to them; only the command names change.

## Repositories

A **repository** (or "repo") is a server that stores packages together with an index describing them. Your distribution configures a set of repositories by default: the project's official ones, often split into parts such as core software and optional extras. Your machine keeps a local copy of each index, which is a list of every available package and version.

This explains a habit that confuses beginners. On Debian-style systems you run `apt update` first. That command does not update any software. It only refreshes your local copy of the indexes, so your machine knows what is available. The `apt upgrade` command then actually installs newer versions. Without refreshing first, you would install from a stale catalogue.

```mermaid
sequenceDiagram
    participant Y as "You"
    participant M as "Package manager"
    participant R as "Repository"
    Y->>M: "apt update"
    M->>R: "Download package index"
    R-->>M: "Index (signed)"
    Y->>M: "apt install nginx"
    M->>M: "Work out dependencies"
    M->>R: "Download needed packages"
    R-->>M: "Package files"
    M->>Y: "Installed and recorded"
```

Read the diagram top to bottom. The index comes first, then the plan, then the downloads. The decision about what to install is made locally using the index, which is why a fresh index matters. On Red Hat-style systems, `dnf` refreshes its metadata automatically when it considers it too old, so there is no separate update step in the usual workflow.

## Dependencies

Most software reuses code written by others. A web server may need a cryptography library, and that library may need a compression library. These requirements are **dependencies**. A package declares them in its metadata, and the package manager's job is **dependency resolution**: find a complete, consistent set of packages that satisfies every requirement, install them in a working order, and refuse if that is impossible.

Resolution is more than following a list. Requirements can carry version rules, such as "this library, at least that version". Two programs might need different versions of the same library, and the resolver must find one that suits both or report a conflict. This is why package managers sometimes say they cannot install something: the request would break another package.

```mermaid
flowchart TD
    A["Install webapp"] --> B["Needs libweb"]
    A --> C["Needs libssl"]
    B --> D["Needs libcompress"]
    C --> D
    D --> E["Already installed"]
    B --> F["Download and install"]
    C --> G["Download and install"]
```

The picture shows a small dependency graph. Notice that `libcompress` is needed twice but installed only once: shared libraries are the reason packages stay small. Notice too that nothing is installed until the whole graph is solved. Installing by hand with `dpkg -i` or `rpm -i` skips this step, which is why you may be told about missing dependencies and left to fix them yourself.

## Comparing apt and dnf

The same tasks have different commands in each family. This table shows the common ones side by side. Installing, removing and upgrading need administrator rights, so you put `sudo` in front. Searching and inspecting do not.

| Task | Debian-style | Red Hat-style |
|------|--------------|---------------|
| Refresh package indexes | `apt update` | `dnf makecache` (usually automatic) |
| Install a package | `apt install name` | `dnf install name` |
| Remove a package | `apt remove name` | `dnf remove name` |
| Remove, including its config files | `apt purge name` | no separate command |
| Upgrade everything | `apt upgrade` | `dnf upgrade` |
| Search by keyword | `apt search word` | `dnf search word` |
| Show package details | `apt show name` | `dnf info name` |
| List upgradable packages | `apt list --upgradable` | `dnf check-update` |
| Remove unneeded dependencies | `apt autoremove` | `dnf autoremove` |
| Which package owns a file? | `dpkg -S /path/file` | `rpm -qf /path/file` |
| List files in a package | `dpkg -L name` | `rpm -ql name` |
| List installed packages | `dpkg -l` | `rpm -qa` |
| Install a local package file | `apt install ./file.deb` | `dnf install ./file.rpm` |

You may also see `apt-get` in older tutorials and scripts. It is the older, stable command. For interactive use, `apt` is friendlier; for scripts, `apt-get` is traditionally preferred because its output format is steadier.

## Everyday tasks

A typical session on a Debian-style system looks like this. The first two commands only read, so they need no extra rights. The install and removal commands change the system, so they need `sudo` and are shown here for reading.

```bash
apt search "web server"
apt show nginx
# Needs administrator rights
sudo apt update
sudo apt install nginx
sudo apt remove nginx
```

On a Red Hat-style system the same session is `dnf search "web server"`, `dnf info nginx`, `sudo dnf install nginx` and `sudo dnf remove nginx`.

Always read the summary the tool prints before you confirm. It lists the extra packages that will be installed and, more importantly, anything that will be removed. If a short install request wants to remove dozens of packages, stop and find out why. Use `-y` (answer yes automatically) only in scripts or when you have already reviewed the plan.

On Debian-style systems, `remove` keeps your configuration files so that a reinstall restores your settings, while `purge` deletes them too. After removing a program, `autoremove` cleans up dependencies that nothing else needs.

## Verifying authenticity

Downloading software means running code written by strangers with powerful rights. How do you know the package is the one the distribution published, and was not swapped on the way? Encryption of the connection helps, but it only protects the journey. It does not prove who made the file or that the server itself is honest.

The answer is **digital signatures**. The maintainers hold a private signing key and publish the matching public key. They sign the repository index (or the packages) with the private key. Your machine holds the public key from installation. When it downloads, it checks the signature: a valid signature proves that the data was signed by the key holder and has not been altered since.

```mermaid
flowchart LR
    A["Maintainer signs index<br/>with private key"] --> B["Repository serves<br/>index and packages"]
    B --> C["Your machine downloads"]
    C --> D{"Signature matches<br/>trusted public key?"}
    D -->|"Yes"| E["Install"]
    D -->|"No"| F["Refuse"]
```

Notice where trust starts: the public keys already on your system. On Debian-style systems the signed index lists a checksum for every package, so verifying the index verifies the packages. On Red Hat-style systems, packages and repository metadata can both be signed, controlled by settings such as `gpgcheck`.

## Third-party repositories

Adding a repository means adding its owner's signing key to your trusted set. You are saying: "I trust this publisher to run code as root on my machine." That is a serious statement, so only add repositories from vendors you actually trust, and prefer instructions from the vendor's official documentation.

Be especially careful with one-line installers that pipe a download straight into a root shell. They skip every check described above. If you must use one, download the script first, read it, and only then run it.

Never turn off signature checking to make an error go away. A failed signature check is the system telling you something is wrong: a missing key, a corrupted download, or a tampered file. Fix the cause. Disabling the check removes your protection exactly when it is needed.

You can also compare a downloaded file against a published checksum using a tool such as `sha256sum`. This is useful for single files, with one condition: the checksum itself must come from a place you trust, not from the same page an attacker could have changed.

## Building from source

Sometimes a program is not in any repository, or you need an option the distribution did not enable. You can then **build from source**: download the human-readable code and compile it yourself. Many C projects follow a three-step pattern.

```bash
./configure --prefix="$HOME/.local"
make
make install
```

`configure` checks your system and prepares the build, `make` compiles, and `make install` copies the results into the prefix. Choosing a prefix inside your home directory means no administrator rights are needed and system files are never touched. Other projects use different tools, such as CMake, so always read the project's own build instructions.

The trade-off is maintenance. A package is tracked: the manager knows every file, can remove it, and delivers security fixes. A hand-built program is invisible to the package manager, so you must remember to rebuild it when a vulnerability is fixed, and you must install its build dependencies yourself. Use source builds when you have a real reason, and write down what you did.

## Keeping a system patched

Most successful attacks use flaws that already have fixes available. Updating regularly is therefore one of the most effective security habits. A routine has three parts: look, apply, verify.

First refresh the indexes and list what is pending, using `apt list --upgradable` or `dnf check-update`. Security updates deserve priority over feature updates. Second, apply the upgrades, ideally on a test machine first if the system matters. Third, check that services still work. Some updates, notably those to the kernel and core libraries, only take full effect after a restart of the affected services or of the whole machine.

Distributions offer automatic security updating, which suits personal machines and low-risk servers. On important servers many administrators prefer to schedule updates and test them first, because an unattended update can occasionally change behavior. If one package must stay at its current version, both families can "hold" or "lock" it, but a held package no longer receives fixes, so treat that as a temporary measure.

## Language package managers

Programming languages have their own managers: `pip` for Python, `npm` for JavaScript, `cargo` for Rust, `gem` for Ruby, and similar. They solve a different problem. The system manager supplies the operating system and its tools. A language manager supplies libraries for one project, often at newer or more varied versions than the distribution carries.

Mixing the two causes trouble. If `pip` overwrites a Python library that system tools rely on, the tools can break, so many distributions refuse system-wide `pip` installs by default. The clean solution is isolation: give each project its own environment.

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip --version
deactivate
```

A **virtual environment** keeps a project's libraries in its own folder. For `npm`, installs go into a `node_modules` folder in the project by default. Rule of thumb: operating system tools come from the system manager, project libraries come from the language manager inside an isolated environment. Self-contained formats such as Flatpak, Snap and container images bundle their own dependencies as another way to avoid conflicts, at the cost of more disk space.

## Common mistakes

- **Running `apt upgrade` without `apt update`.** The index is stale, so you may get old versions or errors. Refresh first, then upgrade.
- **Confirming a prompt without reading it.** The plan may remove packages you need. Read the list of removals before pressing Enter.
- **Using `pip` with administrator rights on system Python.** It can break system tools. Use a virtual environment, and never `sudo pip` for project libraries.
- **Disabling signature checks to silence an error.** You lose the protection that proves software is genuine. Fix the missing key or the broken repository instead.
- **Installing a downloaded `.deb` or `.rpm` file from an unknown source.** Package scripts run as root. Prefer official repositories, and verify files you cannot avoid.

## Quick check

1. What does `apt update` do, and what does it not do?

**Answer:** It refreshes the local index of available packages from the repositories. It does not install or upgrade any software.

2. A package needs library A, and library A needs library B. What handles this chain for you?

**Answer:** Dependency resolution in the package manager (apt or dnf) works out the full set, then downloads and installs everything in a working order.

3. Which command tells you which installed package provides `/usr/bin/curl` on a Red Hat-style system?

**Answer:** `rpm -qf /usr/bin/curl` (the Debian-style equivalent is `dpkg -S /usr/bin/curl`).

4. Why are package signatures better than relying on HTTPS alone?

**Answer:** HTTPS protects the connection, but a signature proves who produced the data and that it has not been changed, even if the server or a mirror was compromised.

5. Why use `--prefix="$HOME/.local"` when building from source?

**Answer:** It installs into your home directory, so no administrator rights are needed and system files stay untouched.

## Key takeaways

- A package bundles files and metadata, and the package manager tracks every file so it can upgrade and remove cleanly.
- Repositories hold packages and signed indexes; refresh the index before installing or upgrading.
- Dependency resolution computes a full, consistent set of packages before anything is installed.
- apt and dnf cover the same tasks with different names; use the table as a translation guide.
- Signatures, checked against keys already on your system, prove packages are genuine; adding a repository means trusting its owner.
- Build from source only when needed, install under your home directory, and remember that you now own its updates.
- Patch regularly, and keep project libraries in virtual environments instead of mixing them with system packages.
