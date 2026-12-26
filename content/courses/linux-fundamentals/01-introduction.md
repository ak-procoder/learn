---
title: "Introduction to Linux"
summary: "Comprehensive foundation of Linux, its history, distributions, and core concepts for beginners"
duration: 180
order: 1
---

# Introduction to Linux

## What is Linux?

### Definition

Linux is a free and open-source Unix-like operating system kernel created by Linus Torvalds in 1991. Combined with GNU utilities, it forms a complete operating system.

### Core Characteristics

- **Open Source**: Source code is freely available and modifiable
- **Multi-user**: Multiple users can work simultaneously
- **Multitasking**: Runs multiple processes concurrently
- **Portable**: Runs on various hardware platforms
- **Secure**: Built-in security features and permissions

### Key Components

- **Kernel**: Core of the operating system
- **Shell**: Command-line interface for user interaction
- **File System**: Hierarchical structure for data organization
- **System Libraries**: Shared code for applications
- **System Utilities**: Tools for system management

### Why Learn Linux?

- **Industry Standard**: Powers most servers and supercomputers
- **Career Opportunities**: High demand for Linux skills
- **Free**: No licensing costs
- **Community Support**: Large, active community

---

## History of Linux

### The Beginning (1991)

Linus Torvalds, a Finnish computer science student, created Linux as a hobby project to develop a free Unix-like kernel for his personal computer.

### Key Milestones

- **1991**: Linux 0.01 released (10,000 lines of code)
- **1992**: Linux adopted GPL license
- **1994**: Linux 1.0 released
- **1996**: Tux the penguin becomes official mascot
- **2000s**: Enterprise adoption grows rapidly
- **Today**: Powers billions of devices worldwide

### The GNU Connection

Linux kernel combined with GNU Project tools created a complete free operating system:
- **GNU**: Utilities, compilers, libraries
- **Linux**: Kernel
- **Result**: GNU/Linux operating system

### Modern Impact

- **Servers**: 90%+ of internet servers
- **Mobile**: Android is Linux-based
- **Cloud**: AWS, Azure, Google Cloud
- **Embedded**: IoT devices, routers, smart TVs

---

## Linux Distributions

### What is a Distribution?

A Linux distribution (distro) is a complete operating system built on the Linux kernel, bundled with software packages, package manager, and installation system.

### Major Distribution Families

### Debian-based
- **Ubuntu**: User-friendly, popular for desktops and servers
- **Debian**: Stable, community-driven
- **Linux Mint**: Desktop-focused, beginner-friendly
- **Kali Linux**: Security testing and penetration testing

### Red Hat-based
- **RHEL**: Enterprise-grade commercial distribution
- **Fedora**: Cutting-edge, community version
- **CentOS**: Free enterprise alternative (now CentOS Stream)
- **Rocky Linux**: Community-driven RHEL clone

### Independent
- **Arch Linux**: Minimalist, rolling release
- **openSUSE**: Professional and community versions
- **Slackware**: Oldest surviving distribution

### Choosing a Distribution

Consider: purpose, support, package management, community, stability vs. latest features

---

## Open Source Philosophy

### Core Principles

Open source software grants users the freedom to:
- **Use**: Run the program for any purpose
- **Study**: Access and examine source code
- **Modify**: Change the software to suit needs
- **Share**: Distribute copies and modifications

### Licensing

### GPL (GNU General Public License)
- Most common for Linux software
- Requires derivative works to be open source
- "Copyleft" licensing model

### Other Common Licenses
- **MIT**: Permissive, minimal restrictions
- **Apache**: Permissive with patent protection
- **BSD**: Simple, permissive license

### Community Benefits

- **Collaboration**: Global developers contribute
- **Transparency**: Code is auditable for security
- **Innovation**: Rapid development and improvement
- **No Vendor Lock-in**: Freedom to choose and switch

### Business Models

Organizations profit through: support services, training, certification, enterprise features, cloud hosting

---

## Linux vs Other Operating Systems

### Linux vs Windows

| Feature | Linux | Windows |
|---------|-------|---------|
| **Cost** | Free | Paid licensing |
| **Source Code** | Open source | Proprietary |
| **Security** | Generally more secure | More malware targets |
| **Customization** | Highly customizable | Limited customization |
| **Software** | Package managers | .exe installers |
| **Gaming** | Improving (Proton/Steam) | Native gaming support |

### Linux vs macOS

| Feature | Linux | macOS |
|---------|-------|-------|
| **Hardware** | Runs on any hardware | Apple hardware only |
| **Cost** | Free | Bundled with hardware |
| **Customization** | Unlimited | Limited |
| **Terminal** | Native strength | Unix-based, similar |

### Use Cases

- **Linux**: Servers, development, embedded systems, privacy-focused
- **Windows**: Gaming, enterprise software, Office suite
- **macOS**: Creative work, Apple ecosystem integration

---

## Desktop Environments

### What is a Desktop Environment?

A desktop environment (DE) is a graphical user interface that provides a complete user experience with windows, icons, panels, and applications.

### Popular Desktop Environments

### GNOME
- Modern, clean design
- Used by Ubuntu, Fedora
- Resource-intensive
- Extension support

### KDE Plasma
- Highly customizable
- Feature-rich
- Windows-like feel
- Used by Kubuntu, openSUSE

### XFCE
- Lightweight
- Traditional desktop
- Good for older hardware
- Used by Xubuntu

### Other Options
- **Cinnamon**: Linux Mint default, traditional layout
- **MATE**: GNOME 2 fork, lightweight
- **LXQt**: Ultra-lightweight Qt-based
- **i3/Sway**: Tiling window managers for power users

### Choosing a DE

Consider: system resources, workflow preferences, aesthetics, customization needs

---

## Installation Methods

### Installation Options

- ### Bare Metal Installation
  - Install Linux directly on physical hardware, replacing or dual-booting with existing OS
    - **Pros**: Full performance, complete hardware access
    - **Cons**: Permanent changes to disk, requires backup

- ### Virtual Machine
  - Run Linux inside virtualization software (VirtualBox, VMware, Hyper-V)
    - **Pros**: Safe testing, isolated environment, easy removal
    - **Cons**: Reduced performance, shared resources

- ### Live USB
  - Run Linux from USB drive without installation
    - **Pros**: No installation needed, portable, testing
    - **Cons**: Slower performance, no persistence (unless configured)

- ### WSL (Windows Subsystem for Linux)
  - Run Linux terminal and tools on Windows
    - **Pros**: No dual-boot needed, integrated with Windows
    - **Cons**: Limited GUI support, some restrictions

- ### Cloud/Remote Server
  - Access Linux on cloud providers (AWS, Azure, DigitalOcean)
    - **Pros**: Professional environment, no local setup
    - **Cons**: Requires internet, ongoing costs

---

## System Requirements

### Minimum Requirements

### Ultra-Lightweight Distributions
- **CPU**: 1 GHz single-core
- **RAM**: 512 MB
- **Storage**: 5 GB
- **Examples**: Puppy Linux, Tiny Core Linux

### Lightweight Distributions
- **CPU**: 1 GHz dual-core
- **RAM**: 1-2 GB
- **Storage**: 10 GB
- **Examples**: Lubuntu, Xubuntu, Linux Mint XFCE

### Standard Desktop Distributions
- **CPU**: 2 GHz dual-core or better
- **RAM**: 4 GB (8 GB recommended)
- **Storage**: 20-25 GB
- **Examples**: Ubuntu, Fedora, openSUSE

### Recommended Specifications

For comfortable modern usage:
- **CPU**: Intel i5/AMD Ryzen 5 or better
- **RAM**: 8-16 GB
- **Storage**: 50+ GB SSD
- **Graphics**: Integrated or dedicated GPU

### Hardware Compatibility

Linux supports vast hardware, but check:
- WiFi chipsets (some require proprietary drivers)
- Graphics cards (NVIDIA may need additional drivers)
- Fingerprint readers and special laptop features

---

## Getting Help and Documentation

### Built-in Documentation

### Man Pages (Manual Pages)
```bash
man command_name
man ls
man mkdir
```

### Info Pages
```bash
info command_name
```

### Help Option
```bash
command_name --help
ls --help
```

### Documentation Directories
```bash
/usr/share/doc/
/usr/share/man/
```

### Online Resources

### Official Documentation
- Distribution-specific docs (Ubuntu, Fedora, Arch Wiki)
- Project websites and wikis

### Community Forums
- StackOverflow
- Unix & Linux Stack Exchange
- Distribution forums (Ubuntu Forums, Fedora Discussion)

### Learning Platforms
- Linux Journey
- The Linux Documentation Project
- DigitalOcean Tutorials

### Getting Community Help

- Be specific about your problem
- Include error messages
- Mention your distribution and version
- Show what you've tried
- Be patient and respectful

---

## The Linux Philosophy

### Unix Philosophy Principles

Linux inherits and follows the Unix philosophy:

### 1. Do One Thing Well
Programs should have a single, well-defined purpose and excel at it.

### 2. Everything is a File
Devices, processes, and system resources are represented as files for uniform access.

### 3. Small, Modular Tools
Small programs that can be combined to accomplish complex tasks.

### 4. Text-based Configuration
Configuration files are plain text, making them easy to read, edit, and version control.

### 5. Chain Programs Together
Use pipes and redirection to connect programs:
```bash
cat file.txt | grep "error" | wc -l
```

### Design Principles

- **Portability**: Run across different hardware
- **Reliability**: Stable, well-tested code
- **Simplicity**: Clear, maintainable design
- **Modularity**: Independent, replaceable components

### Cultural Values

- **RTFM**: Read The Friendly Manual
- **KISS**: Keep It Simple, Stupid
- **Automation**: Script repetitive tasks
- **Sharing**: Contribute back to community

---

## Command Line Interface Basics

### What is the Command Line?

A text-based interface where users type commands to interact with the operating system, also called:
- **Terminal**: The application window
- **Shell**: The command interpreter (bash, zsh, fish)
- **Console**: Physical or virtual text interface

### Why Use the Command Line?

### Advantages
- **Efficiency**: Faster than GUI for many tasks
- **Automation**: Scripts for repetitive tasks
- **Remote Access**: SSH to manage servers
- **Power**: Access to all system capabilities
- **Resource-light**: Works on minimal systems

### Common Misconceptions
- Not just for "hackers" or experts
- Modern and actively developed
- Tab completion and history help usability
- GUIs often just wrap CLI commands

### Basic Terminal Anatomy

```
username@hostname:~$ command arguments
```

- **username**: Current user
- **hostname**: Computer name
- **~**: Current directory (home)
- **$**: Regular user prompt (# for root)
- **command**: Program to run
- **arguments**: Options and parameters

---

## Linux Directory Structure

### Filesystem Hierarchy Standard (FHS)

Linux uses a hierarchical directory structure starting from root (/)

### Top-Level Directories

### Essential Directories
- **/**: Root directory, top of the hierarchy
- **/bin**: Essential user command binaries
- **/boot**: Boot loader files, kernel
- **/etc**: System configuration files
- **/home**: User home directories
- **/root**: Root user's home directory

### System Directories
- **/dev**: Device files (hardware representations)
- **/proc**: Process and kernel information
- **/sys**: System and device information
- **/tmp**: Temporary files (cleared on reboot)

### Program Directories
- **/usr**: User programs and data (largest directory)
- **/usr/bin**: User commands
- **/usr/lib**: Libraries for programs
- **/usr/share**: Shared data (documentation, icons)
- **/opt**: Optional/third-party software

### Variable Data
- **/var**: Variable data (logs, caches, databases)
- **/var/log**: System and application logs

### Key Concepts

Everything starts from / (no drive letters like C: or D:)

---

## Root vs Regular Users

### User Types

### Regular User
- Limited permissions
- Can only modify own files
- Cannot install system-wide software
- Cannot change system settings
- Prompt: `$`

### Root (Superuser)
- Complete system control
- Can modify any file
- Can install/remove any software
- Can access all processes
- Prompt: `#`
- **Dangerous**: One wrong command can break system

### Security Model

Linux uses a strict permission system:
- Every file has an owner
- Every process runs as a user
- Users can only affect their own resources
- Root can override all permissions

### Gaining Root Privileges

### sudo (Recommended)
```bash
sudo command_name
```
- Runs single command as root
- Requires user password
- Logged for auditing
- User must be in sudo/wheel group

### su (Switch User)
```bash
su -
```
- Switches to root account
- Requires root password
- Opens root shell (dangerous)

### Best Practices

- Don't run as root normally
- Use sudo for administrative tasks
- Disable root login on servers
- Grant sudo access carefully

---

## File Permissions Introduction

### Permission Model

Every file and directory has three types of permissions for three categories of users.

### Permission Types

- **r (read)**: View file contents or list directory
- **w (write)**: Modify file or add/remove files in directory
- **x (execute)**: Run file as program or enter directory

### User Categories

- **Owner (u)**: The user who owns the file
- **Group (g)**: Users in the file's group
- **Others (o)**: Everyone else

### Reading Permissions

```bash
ls -l file.txt
-rw-r--r-- 1 user group 1234 Jan 15 10:30 file.txt
```

Breaking down: `-rw-r--r--`
- First `-`: File type (- = regular file, d = directory)
- `rw-`: Owner can read and write
- `r--`: Group can only read
- `r--`: Others can only read

### Common Permission Patterns

- **644** (`rw-r--r--`): Regular files (owner writes, others read)
- **755** (`rwxr-xr-x`): Executable files, directories
- **700** (`rwx------`): Private files (owner only)
- **777** (`rwxrwxrwx`): Everyone can do everything (dangerous!)

---

## Package Management Concept

### What is a Package?

A package is a compressed archive containing:
- Program files and binaries
- Configuration files
- Documentation
- Metadata (dependencies, version, description)
- Installation/removal scripts

### Package Manager Benefits

### Centralized Management
- Install, update, remove software from one tool
- No hunting for downloads on websites
- Verified, tested software

### Dependency Resolution
- Automatically installs required libraries
- Prevents conflicts between versions
- Maintains system consistency

### Security
- Packages signed by maintainers
- Security updates distributed quickly
- Centralized vulnerability tracking

### Major Package Systems

### Debian-based (apt/dpkg)
- Used by: Ubuntu, Debian, Mint
- Format: .deb files
- Commands: `apt install`, `apt update`, `apt upgrade`

### Red Hat-based (yum/dnf/rpm)
- Used by: RHEL, Fedora, CentOS
- Format: .rpm files
- Commands: `dnf install`, `dnf update`

### Other Systems
- **Arch**: pacman
- **openSUSE**: zypper
- **Alpine**: apk

---

## Process Management Basics

### What is a Process?

A process is a running instance of a program with:
- Unique Process ID (PID)
- Allocated memory
- System resources (CPU time, file handles)
- Owner (user who started it)

### Process States

- **Running**: Currently executing on CPU
- **Sleeping**: Waiting for event (I/O, timer)
- **Stopped**: Suspended (Ctrl+Z)
- **Zombie**: Finished but not cleaned up

### Viewing Processes

### ps (Process Status)
```bash
ps aux          # All processes, detailed
ps -ef          # All processes, different format
ps -u username  # Processes for specific user
```

### top (Interactive Monitor)
```bash
top
```
- Real-time process viewer
- Shows CPU and memory usage
- Interactive commands (k=kill, r=renice)

### htop (Enhanced top)
```bash
htop
```
- Colored, user-friendly interface
- Mouse support
- Tree view of processes

### Process Control

- **Foreground**: Process occupies terminal
- **Background**: Process runs independently (append `&`)
- **Jobs**: Manage background processes in current shell

---

## Text Editors Overview

### Why Text Editors Matter

In Linux, everything is configured through text files, so mastering a text editor is essential.

### Editor Categories

### GUI Editors (Graphical)
- **gedit**: GNOME default, simple
- **Kate/KWrite**: KDE editors
- **VS Code**: Modern, feature-rich, popular with developers
- **Sublime Text**: Fast, polished
- **Atom**: Hackable, now discontinued

### Terminal Editors (CLI)

#### nano
- Beginner-friendly
- Shows commands at bottom
- Quick edits
```bash
nano filename
```

#### vim/vi
- Powerful, modal editor
- Steep learning curve
- Ubiquitous (on every Linux system)
- Highly efficient once learned
```bash
vim filename
```

#### emacs
- Extremely powerful and extensible
- Operating system, not just editor
- Keyboard-driven
- Large feature set

### Choosing an Editor

- **New users**: Start with nano or GUI editor
- **System admin**: Learn vim basics (always available remotely)
- **Developer**: VS Code or vim with plugins
- **Power user**: vim or emacs for maximum efficiency

---

## Linux in the Real World

### Enterprise Usage

### Servers
- **Web Servers**: Apache, Nginx power most websites
- **Database Servers**: MySQL, PostgreSQL, MongoDB
- **Application Servers**: Java, Python, Node.js apps
- **Cloud Infrastructure**: AWS, Google Cloud, Azure

### Supercomputers
- 100% of top 500 supercomputers run Linux
- Scientific computing, weather modeling, research

### Embedded Systems
- **Routers/Switches**: Network equipment
- **Smart TVs**: Samsung, LG use Linux
- **Automotive**: Tesla, many car infotainment systems
- **IoT Devices**: Smart home devices, industrial sensors

### Consumer Products

### Mobile
- **Android**: Most popular mobile OS (Linux kernel)
- Over 2.5 billion active devices

### Gaming
- **Steam Deck**: Handheld gaming PC runs Linux
- **PlayStation**: Uses FreeBSD kernel
- **Proton**: Compatibility layer for Windows games

### Development

- **Docker/Kubernetes**: Container orchestration
- **DevOps**: CI/CD pipelines, automation
- **Web Development**: Node.js, Python, Ruby servers
- **Version Control**: Git development platform

---

## Linux Security Model

### Security by Design

Linux inherits Unix's security-first architecture:

### Multi-User Isolation
- Each user has separate space
- Processes run with user's permissions
- Users can't access others' data without permission

### Privilege Separation
- Regular users have limited access
- Administrative tasks require elevation (sudo)
- Principle of least privilege

### File Permissions
- Granular control (owner, group, others)
- Execute permission prevents accidental code execution
- No concept of "file extension determines behavior"

### Security Features

### SELinux / AppArmor
- Mandatory Access Control (MAC)
- Confines programs to specific resources
- Additional layer beyond traditional permissions

### Firewall
- **iptables/nftables**: Kernel-level packet filtering
- **ufw**: User-friendly firewall interface
- **firewalld**: Dynamic firewall management

### SSH (Secure Shell)
- Encrypted remote access
- Key-based authentication
- Industry standard for server management

### Security Best Practices

- Keep system updated
- Use strong passwords
- Disable root SSH login
- Run only necessary services
- Regular backups
- Monitor logs for suspicious activity

---

## The Linux Kernel

### What is the Kernel?

The kernel is the core of the operating system that manages:
- Hardware resources (CPU, memory, devices)
- Process scheduling
- Memory management
- Device drivers
- System calls

### Kernel Architecture

### Monolithic Design
- All core services in kernel space
- Device drivers run in kernel
- Fast performance
- One crash can affect whole system

### Key Components

#### Process Scheduler
- Decides which processes run when
- Manages CPU time allocation
- Supports multi-core scheduling

#### Memory Manager
- Virtual memory management
- Page cache for file system
- Swap management

#### Device Drivers
- Interface between hardware and software
- Block devices (disks)
- Character devices (keyboards, mice)
- Network devices

#### File Systems
- VFS (Virtual File System) layer
- Supports: ext4, XFS, Btrfs, NFS, etc.

#### Networking Stack
- TCP/IP implementation
- Socket interface
- Netfilter (firewall)

### Kernel Versions

Format: `major.minor.patch`
- Example: 6.5.7
- LTS (Long Term Support) versions for stability
- Mainline for latest features

---

## System Boot Process

### Boot Sequence Overview

Understanding how Linux starts helps troubleshoot boot issues.

### Boot Stages

### 1. BIOS/UEFI
- Power-on self-test (POST)
- Initialize hardware
- Load boot loader from disk

### 2. Boot Loader (GRUB)
- GRUB (Grand Unified Bootloader) is most common
- Displays boot menu
- Loads Linux kernel into memory
- Passes kernel parameters

### 3. Kernel Initialization
- Decompresses itself
- Initializes hardware
- Mounts initial RAM filesystem (initramfs)
- Starts init system

### 4. Init System (systemd)
- First process (PID 1)
- Starts system services
- Mounts filesystems
- Configures network
- Reaches target state (multi-user, graphical)

### 5. Login
- Display manager (graphical) or getty (text)
- User authentication
- Start user session

### Boot Targets/Runlevels

- **multi-user.target**: Text mode, full system
- **graphical.target**: GUI desktop
- **rescue.target**: Single-user maintenance mode
- **emergency.target**: Minimal emergency shell

---

## System Services and Daemons

### What are Daemons?

Daemons are background processes that run continuously, providing services without user interaction.

### Common Characteristics
- Start at boot
- Run in background
- Often end with 'd' (sshd, httpd, systemd)
- No controlling terminal
- Respond to events or requests

### Service Management (systemd)

### Managing Services
```bash
# Start a service
systemctl start service_name

# Stop a service
systemctl stop service_name

# Restart a service
systemctl restart service_name

# Enable at boot
systemctl enable service_name

# Disable at boot
systemctl disable service_name

# Check status
systemctl status service_name
```

### Viewing Services
```bash
# List all services
systemctl list-units --type=service

# List enabled services
systemctl list-unit-files --type=service --state=enabled

# View logs
journalctl -u service_name
```

### Common System Daemons

- **sshd**: Secure Shell daemon
- **cron**: Scheduled task daemon
- **systemd-networkd**: Network configuration
- **rsyslog**: System logging
- **dbus**: Inter-process communication

---

## Logging and Troubleshooting

### System Logging

Linux maintains detailed logs for troubleshooting and monitoring.

### Log Locations

### Traditional Logs (/var/log/)
- **/var/log/syslog**: Main system log (Debian/Ubuntu)
- **/var/log/messages**: Main system log (RHEL/CentOS)
- **/var/log/auth.log**: Authentication attempts
- **/var/log/kern.log**: Kernel messages
- **/var/log/dmesg**: Boot and hardware messages
- **/var/log/apache2/**: Web server logs
- **/var/log/nginx/**: Nginx logs

### systemd Journal
Modern systems use journalctl:
```bash
# View all logs
journalctl

# Follow logs in real-time
journalctl -f

# Logs since boot
journalctl -b

# Logs for specific service
journalctl -u sshd

# Logs from last hour
journalctl --since "1 hour ago"

# Priority filtering
journalctl -p err
```

### Basic Troubleshooting Steps

1. **Check logs** for error messages
2. **Verify service status**: `systemctl status`
3. **Check disk space**: `df -h`
4. **Check memory**: `free -h`
5. **Review recent changes**: What was installed/configured?
6. **Search online**: Include distribution and error message

---

## Networking Basics

### Network Configuration

Linux provides various tools for network management.

### Viewing Network Information

### IP Address
```bash
# Modern command
ip addr show
ip a

# Older command (still common)
ifconfig
```

### Network Interfaces
- **lo**: Loopback (127.0.0.1)
- **eth0/ens33**: Ethernet
- **wlan0/wlp3s0**: WiFi

### Routing Table
```bash
ip route show
route -n
```

### DNS Configuration
```bash
# View DNS servers
cat /etc/resolv.conf

# Test DNS resolution
nslookup example.com
dig example.com
```

### Network Testing

### Connectivity
```bash
# Test reachability
ping google.com
ping -c 4 8.8.8.8

# Trace route
traceroute google.com
mtr google.com  # Better traceroute
```

### Port Testing
```bash
# Check open ports
netstat -tulpn
ss -tulpn

# Test specific port
telnet example.com 80
nc -zv example.com 80
```

### Network Managers

- **NetworkManager**: Desktop and laptop default
- **systemd-networkd**: Server and minimal systems
- **netplan**: Ubuntu configuration abstraction

---

## Remote Access with SSH

### SSH (Secure Shell)

SSH provides encrypted remote access to Linux systems over the network.

### Basic SSH Usage

### Connecting to Remote System
```bash
# Basic connection
ssh username@hostname

# Connect to specific port
ssh -p 2222 username@hostname

# Run single command remotely
ssh username@hostname "ls -la"
```

### SSH Keys (Recommended)

#### Generate Key Pair
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

#### Copy Public Key to Server
```bash
ssh-copy-id username@hostname
```

#### Connect Without Password
```bash
ssh username@hostname
# No password needed!
```

### SSH Configuration

### Client Config (~/.ssh/config)
```
Host myserver
    HostName 192.168.1.100
    User admin
    Port 22
    IdentityFile ~/.ssh/id_ed25519
```

Then connect simply:
```bash
ssh myserver
```

### Server Config (/etc/ssh/sshd_config)
Security settings:
- Disable root login: `PermitRootLogin no`
- Disable password auth: `PasswordAuthentication no`
- Change default port: `Port 2222`

### File Transfer with SCP/SFTP

```bash
# Copy file to remote
scp file.txt username@hostname:/path/

# Copy from remote
scp username@hostname:/path/file.txt .

# Interactive file transfer
sftp username@hostname
```

---

## Essential Linux Commands

### File Operations

### Navigation
```bash
pwd                 # Print working directory
cd /path/to/dir     # Change directory
cd ..               # Parent directory
cd ~                # Home directory
cd -                # Previous directory
```

### Listing Files
```bash
ls                  # List files
ls -l               # Long format with details
ls -la              # Include hidden files
ls -lh              # Human-readable sizes
```

### File Manipulation
```bash
touch file.txt      # Create empty file
cp source dest      # Copy file
cp -r dir1 dir2     # Copy directory recursively
mv old new          # Move/rename file
rm file.txt         # Remove file
rm -r directory     # Remove directory recursively
rm -rf dir          # Force remove (dangerous!)
```

### Directory Operations
```bash
mkdir directory     # Create directory
mkdir -p a/b/c      # Create nested directories
rmdir directory     # Remove empty directory
```

### File Viewing

```bash
cat file.txt        # Display entire file
less file.txt       # Page through file
head file.txt       # First 10 lines
head -n 20 file.txt # First 20 lines
tail file.txt       # Last 10 lines
tail -f log.txt     # Follow file (real-time)
```

### Searching

```bash
grep "pattern" file.txt         # Search in file
grep -r "pattern" directory/    # Search recursively
find /path -name "*.txt"        # Find files by name
locate filename                 # Fast file search (needs database)
```

---

## Working with Archives

### Archive and Compression

Linux uses tar for archiving and various tools for compression.

### tar (Tape Archive)

### Creating Archives
```bash
# Create tar archive
tar -cvf archive.tar directory/

# Create compressed tar.gz (gzip)
tar -czvf archive.tar.gz directory/

# Create compressed tar.bz2 (bzip2, better compression)
tar -cjvf archive.tar.bz2 directory/

# Create tar.xz (best compression)
tar -cJvf archive.tar.xz directory/
```

### Extracting Archives
```bash
# Extract tar
tar -xvf archive.tar

# Extract tar.gz
tar -xzvf archive.tar.gz

# Extract to specific directory
tar -xzvf archive.tar.gz -C /path/to/dir

# List contents without extracting
tar -tzvf archive.tar.gz
```

### tar Options Explained
- **c**: Create archive
- **x**: Extract archive
- **t**: List contents
- **v**: Verbose output
- **f**: File (specify filename)
- **z**: gzip compression
- **j**: bzip2 compression
- **J**: xz compression

### Other Compression Tools

```bash
# gzip
gzip file.txt       # Creates file.txt.gz
gunzip file.txt.gz  # Extracts file.txt

# zip/unzip
zip archive.zip files*
unzip archive.zip
```

---

## Environment Variables

### What are Environment Variables?

Environment variables are dynamic values that affect running processes and programs.

### Viewing Variables

```bash
# View all environment variables
env
printenv

# View specific variable
echo $HOME
echo $PATH
printenv HOME
```

### Common Environment Variables

- **$HOME**: User's home directory
- **$USER**: Current username
- **$PATH**: Directories to search for commands
- **$SHELL**: Current shell program
- **$PWD**: Current working directory
- **$LANG**: System language/locale
- **$EDITOR**: Default text editor
- **$TERM**: Terminal type

### Setting Variables

### Temporary (Current Session)
```bash
# Set variable
MYVAR="Hello World"
echo $MYVAR

# Export for child processes
export MYVAR="Hello World"
```

### Permanent (Shell Configuration)

Add to `~/.bashrc` or `~/.bash_profile`:
```bash
export EDITOR=vim
export PATH="$HOME/bin:$PATH"
```

Then reload:
```bash
source ~/.bashrc
```

### PATH Variable

The most important variable - defines where to find commands:
```bash
# View current PATH
echo $PATH

# Add directory to PATH
export PATH="$HOME/scripts:$PATH"
```

Directories are separated by colons (:)
System searches left to right

---

## Getting System Information

### Hardware Information

### CPU
```bash
lscpu                    # CPU details
cat /proc/cpuinfo        # Detailed CPU info
nproc                    # Number of cores
```

### Memory
```bash
free -h                  # RAM usage (human-readable)
cat /proc/meminfo        # Detailed memory info
vmstat                   # Virtual memory statistics
```

### Disk
```bash
lsblk                    # List block devices
df -h                    # Disk space by filesystem
du -sh directory/        # Directory size
sudo fdisk -l            # Partition information
```

### Hardware Devices
```bash
lspci                    # PCI devices
lsusb                    # USB devices
lshw                     # Detailed hardware list
```

### System Information

### Distribution/Version
```bash
cat /etc/os-release      # Distribution info
uname -a                 # Kernel and system info
uname -r                 # Kernel version
hostnamectl              # System hostname and details
```

### Uptime and Load
```bash
uptime                   # System uptime and load
w                        # Who is logged in
last                     # Login history
```

### Date and Time
```bash
date                     # Current date/time
timedatectl              # Time, timezone, NTP status
cal                      # Calendar
```

### Performance Monitoring

```bash
top                      # Real-time process monitor
htop                     # Enhanced interactive monitor
iotop                    # Disk I/O monitor
nethogs                  # Network bandwidth per process
```

---

## Next Steps in Your Linux Journey

### What You've Learned

You now understand:
- Linux history, philosophy, and distributions
- Basic command-line navigation
- File system structure
- User permissions and security
- Package management concepts
- Process management basics
- System services and logging
- Networking fundamentals
- Remote access with SSH

### Continuing Your Learning

### Practice Environments
- Run Linux as your daily driver
- Set up virtual machines for experimentation
- Get a VPS (DigitalOcean, Linode, AWS) for real server experience
- Contribute to open-source projects

### Upcoming Topics in This Course

1. **Linux Architecture**: Deep dive into kernel and system components
2. **File System**: Master file operations and permissions
3. **Command Line**: Advanced bash techniques and utilities
4. **User Management**: Comprehensive user and group administration
5. **Package Management**: In-depth package system mastery
6. **Shell Scripting**: Automation with bash scripts
7. **System Administration**: Manage services, monitoring, maintenance

### Resources to Explore

- Linux Documentation Project (tldp.org)
- ArchWiki (even for non-Arch users)
- Unix & Linux Stack Exchange
- Linux Academy / A Cloud Guru
- Practice with CTF challenges (OverTheWire Bandit)

### Remember

- Don't be afraid to break things (in VMs!)
- Read error messages carefully
- Man pages are your friend
- The community is helpful
- Practice makes perfect

**Ready for the deep dive? Let's continue!**
