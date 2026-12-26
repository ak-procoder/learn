---
title: "Linux System Architecture"
summary: "Deep dive into Linux kernel, system components, boot process, and system structure"
duration: 240
order: 2
---

# Linux System Architecture

## Introduction to Linux Architecture

### What is Linux Architecture?

Linux architecture refers to the structured organization of the Linux operating system, consisting of multiple layers that work together to provide a complete computing environment.

### Layered architecture

- **Hardware Layer**: Physical components (CPU, RAM, storage, peripherals)
- **Kernel Layer**: Core of the OS, manages hardware resources
- **System Libraries**: Interfaces for applications to communicate with kernel
- **User Space**: Applications and processes run by users

### Key design principles

- **Monolithic kernel**: All core services run in kernel space
- **Modularity**: Loadable kernel modules for extended functionality
- **Portability**: Runs on multiple hardware architectures
- **Multi-user capability**: Multiple users can work simultaneously
- **Multi-tasking**: Multiple processes execute concurrently

### Architecture benefits

- **Stability**: Clear separation between kernel and user space
- **Security**: Protected memory and privilege levels
- **Performance**: Direct hardware access for critical operations
- **Flexibility**: Customizable for various use cases

---

## The Linux Kernel Overview

### What is the kernel?

The kernel is the core component of Linux that acts as a bridge between applications and hardware, managing system resources and providing essential services.

### Kernel responsibilities

- **Process Management**: Creating, scheduling, and terminating processes
- **Memory Management**: Allocating and managing RAM
- **Device Drivers**: Interfacing with hardware devices
- **File System Management**: Organizing and accessing data on storage
- **Network Stack**: Handling network communications
- **Security**: Enforcing access control and permissions

### Monolithic kernel design

- All kernel services run in a single address space
- Components communicate directly without message passing
- Faster than microkernel due to direct function calls
- Modules can be loaded dynamically to extend functionality

### Kernel version numbering

```bash
# Check kernel version
uname -r
# Example output: 5.15.0-76-generic

# Format: MAJOR.MINOR.PATCH-BUILD-VARIANT
```

### Kernel types

- **Mainline**: Official kernel from kernel.org
- **Stable**: Bug fixes for current release
- **Long-term support (LTS)**: Extended maintenance period
- **Distribution kernels**: Modified by distros (Ubuntu, Red Hat, etc.)

---

## Kernel Space vs User Space

### Memory space separation

Linux divides virtual memory into two distinct regions to ensure system stability and security.

### Kernel space

- **Privileged mode**: CPU operates with full hardware access
- **Memory region**: Typically upper 1GB on 32-bit systems
- **Code execution**: Kernel code, device drivers, modules
- **Access level**: Ring 0 (highest privilege)
- **Protected**: User processes cannot directly access

### User space

- **Unprivileged mode**: CPU operates with restricted access
- **Memory region**: Typically lower 3GB on 32-bit systems
- **Code execution**: User applications and processes
- **Access level**: Ring 3 (lowest privilege)
- **Isolated**: Each process has its own virtual address space

### Why separation matters

- **Stability**: Crashed user process doesn't affect kernel
- **Security**: Prevents malicious code from accessing hardware
- **Memory protection**: Processes cannot interfere with each other
- **Resource management**: Kernel mediates all hardware access

### Interaction mechanism

```c
// User space code makes system call
int fd = open("/etc/passwd", O_RDONLY);

// Transitions to kernel space
// Kernel validates and executes
// Returns to user space with result
```

---

## Kernel Components Overview

### Major kernel subsystems

The Linux kernel consists of several interconnected subsystems, each responsible for specific functionality.

### Process scheduler

- Decides which process runs when
- Implements various scheduling algorithms (CFS, real-time)
- Manages CPU time allocation
- Handles process priorities and nice values

### Memory manager

- Virtual memory management
- Page allocation and deallocation
- Swap space management
- Memory mapping and protection

### Virtual File System (VFS)

- Abstraction layer for different file systems
- Provides common interface for file operations
- Supports ext4, XFS, Btrfs, FAT, NTFS, and more
- Manages inodes, dentries, and file descriptors

### Network subsystem

- Protocol stack implementation (TCP/IP)
- Socket interface
- Network device drivers
- Packet filtering and routing

### Inter-Process Communication (IPC)

- Signals, pipes, message queues
- Shared memory
- Semaphores
- Unix domain sockets

---

## Loadable Kernel Modules (LKM)

### What are kernel modules?

Loadable Kernel Modules are pieces of code that can be loaded into or unloaded from the kernel at runtime without rebooting the system.

### Module advantages

- **Dynamic loading**: Add functionality without recompilation
- **Memory efficiency**: Load only needed drivers
- **Easy development**: Test drivers without rebooting
- **Flexibility**: Enable/disable features on demand

### Common module types

- **Device drivers**: Hardware interface modules
- **File systems**: Support for different FS types
- **Network protocols**: Additional networking features
- **Security modules**: SELinux, AppArmor
- **Cryptographic modules**: Encryption algorithms

### Working with modules

```bash
# List loaded modules
lsmod

# Load a module
sudo modprobe module_name

# Remove a module
sudo modprobe -r module_name

# Get module information
modinfo module_name

# Show module parameters
systool -v -m module_name
```

### Module dependencies

- Modules can depend on other modules
- `modprobe` automatically loads dependencies
- Configuration in `/etc/modprobe.d/`
- Module files located in `/lib/modules/$(uname -r)/`

---

## Kernel Source Code Structure

### Linux kernel source tree

The kernel source code is organized into logical directories, each containing related functionality.

### Key directories

- **arch/**: Architecture-specific code (x86, ARM, etc.)
- **drivers/**: Device drivers for hardware
- **fs/**: File system implementations
- **kernel/**: Core kernel code (scheduler, signals)
- **mm/**: Memory management code
- **net/**: Networking subsystem
- **include/**: Header files
- **lib/**: Library routines and helper functions
- **init/**: Kernel initialization code
- **ipc/**: Inter-process communication

### Important subdirectories

```
drivers/
├── block/      # Block device drivers
├── char/       # Character device drivers
├── net/        # Network device drivers
├── gpu/        # Graphics drivers
├── usb/        # USB drivers
└── scsi/       # SCSI drivers
```

### Configuration files

- **Kconfig**: Menu configuration system
- **Makefile**: Build system rules
- **.config**: Current kernel configuration

### Exploring kernel source

```bash
# Download kernel source
apt-get source linux-image-$(uname -r)

# Or from kernel.org
wget https://cdn.kernel.org/pub/linux/kernel/v5.x/linux-5.15.tar.xz
```

---

## Kernel Configuration and Compilation

### Kernel configuration

Before compiling, the kernel must be configured to include desired features and drivers.

### Configuration methods

```bash
# Text-based menu interface
make menuconfig

# Graphical configuration (Qt)
make xconfig

# Older graphical interface (GTK)
make gconfig

# Use current system config
cp /boot/config-$(uname -r) .config
make oldconfig
```

### Configuration options

- **Built-in (Y)**: Compiled into kernel image
- **Module (M)**: Compiled as loadable module
- **Excluded (N)**: Not included in build

### Compilation process

```bash
# Configure kernel
make menuconfig

# Compile kernel (use all CPU cores)
make -j$(nproc)

# Compile modules
make modules

# Install modules
sudo make modules_install

# Install kernel
sudo make install

# Update bootloader
sudo update-grub
```

### Optimization flags

- **Processor type**: Optimize for specific CPU
- **Preemption model**: Desktop, server, or real-time
- **Timer frequency**: 100Hz, 250Hz, 1000Hz
- **Debug options**: Enable or disable debugging

---

## Kernel Parameters and Tuning

### Kernel parameters

Runtime parameters that control kernel behavior without recompilation.

### Viewing parameters

```bash
# View all kernel parameters
sysctl -a

# View specific parameter
sysctl kernel.hostname

# Kernel parameters via /proc
cat /proc/sys/kernel/hostname

# Boot parameters
cat /proc/cmdline
```

### Setting parameters

```bash
# Temporary (until reboot)
sudo sysctl -w net.ipv4.ip_forward=1

# Persistent configuration
sudo nano /etc/sysctl.conf
# Add: net.ipv4.ip_forward = 1

# Apply changes
sudo sysctl -p
```

### Important parameter categories

- **kernel.***: Core kernel settings (panic, threads-max)
- **vm.***: Virtual memory tuning (swappiness, dirty_ratio)
- **net.***: Network stack configuration
- **fs.***: File system limits (file-max, inode-max)

### Common tuning examples

```bash
# Increase file descriptors
fs.file-max = 2097152

# Reduce swap usage
vm.swappiness = 10

# Enable IP forwarding
net.ipv4.ip_forward = 1

# Increase network buffer sizes
net.core.rmem_max = 134217728
net.core.wmem_max = 134217728
```

---

## System Calls Introduction

### What are system calls?

System calls are the interface between user-space applications and the kernel, providing controlled access to system resources and services.

### Purpose of system calls

- **Hardware abstraction**: Uniform interface regardless of hardware
- **Security enforcement**: Validate requests and check permissions
- **Resource management**: Coordinate access to shared resources
- **Stability**: Prevent direct hardware manipulation by applications

### System call categories

- **Process control**: fork(), exec(), exit(), wait()
- **File management**: open(), read(), write(), close()
- **Device management**: ioctl(), read(), write()
- **Information maintenance**: getpid(), alarm(), time()
- **Communication**: pipe(), shmget(), mmap()
- **Protection**: chmod(), umask(), chown()

### How system calls work

```c
// User space application
int fd = open("/etc/passwd", O_RDONLY);

// 1. Invokes system call wrapper (libc)
// 2. Places syscall number in register
// 3. Triggers software interrupt (int 0x80 or syscall)
// 4. CPU switches to kernel mode
// 5. Kernel executes sys_open()
// 6. Returns result to user space
```

### System call overhead

- Context switch from user to kernel mode
- Parameter validation and copying
- Execution of kernel code
- Context switch back to user mode

---

## System Call Mechanism

### System call invocation process

When an application needs kernel services, it triggers a carefully orchestrated transition between user and kernel space.

### Step-by-step flow

1. **Application calls wrapper function** (e.g., `read()`)
2. **Wrapper loads syscall number** into CPU register
3. **Parameters placed** in designated registers
4. **Software interrupt triggered** (`int 0x80` or `syscall` instruction)
5. **CPU switches to kernel mode** and saves context
6. **Kernel dispatcher** routes to appropriate handler
7. **System call handler executes** in kernel space
8. **Result placed** in return register
9. **CPU switches back to user mode**
10. **Wrapper returns result** to application

### Register usage (x86-64)

```
System call number: %rax
Arguments (in order):
  arg1: %rdi
  arg2: %rsi
  arg3: %rdx
  arg4: %r10
  arg5: %r8
  arg6: %r9
Return value: %rax
```

### System call table

```c
// Simplified example
sys_call_table[__NR_read] = sys_read;
sys_call_table[__NR_write] = sys_write;
sys_call_table[__NR_open] = sys_open;
```

### Tracing system calls

```bash
# Trace system calls of a command
strace ls -l

# Trace specific syscalls
strace -e open,read cat file.txt

# Trace running process
strace -p <PID>
```

---

## Common System Calls

### File operations

System calls for working with files and directories.

```c
// Open file
int fd = open("/path/to/file", O_RDONLY);

// Read data
ssize_t bytes_read = read(fd, buffer, sizeof(buffer));

// Write data
ssize_t bytes_written = write(fd, data, strlen(data));

// Close file
close(fd);

// File information
struct stat st;
stat("/path/to/file", &st);

// Create directory
mkdir("/path/to/dir", 0755);
```

### Process management

```c
// Create new process
pid_t pid = fork();

if (pid == 0) {
    // Child process
    execve("/bin/ls", argv, envp);
} else {
    // Parent process
    wait(&status);
}

// Get process ID
pid_t my_pid = getpid();
pid_t parent_pid = getppid();

// Exit process
exit(0);
```

### Memory operations

```c
// Allocate memory
void *ptr = mmap(NULL, size, PROT_READ|PROT_WRITE,
                 MAP_PRIVATE|MAP_ANONYMOUS, -1, 0);

// Expand heap
void *new_brk = brk(current_brk + 4096);

// Free mapped memory
munmap(ptr, size);
```

### Signal handling

```c
// Send signal
kill(pid, SIGTERM);

// Install signal handler
signal(SIGINT, handler_function);
```

---

## Virtual System Calls and Performance

### Virtual Dynamic Shared Object (vDSO)

A mechanism to execute certain system calls entirely in user space for improved performance.

### How vDSO works

- Kernel maps small shared library into each process
- Contains implementations of frequently-used syscalls
- Executes without kernel transition overhead
- Transparent to applications

### vDSO-accelerated calls

```c
// These can avoid kernel transition
gettimeofday()  // Get current time
clock_gettime() // High-resolution time
getcpu()        // Which CPU am I on?
time()          // Get Unix timestamp
```

### Performance comparison

```
Traditional syscall:  ~50-200 CPU cycles
vDSO syscall:         ~10-30 CPU cycles
Regular function:     ~5 CPU cycles
```

### Viewing vDSO

```bash
# Check process memory map
cat /proc/self/maps | grep vdso
# Output: 7ffff7ffa000-7ffff7ffc000 r-xp [vdso]

# Examine with ldd
ldd /bin/ls
# Shows: linux-vdso.so.1
```

### Other optimization techniques

- **System call batching**: Combine multiple operations
- **Memory mapping**: Use mmap() instead of read()/write()
- **Asynchronous I/O**: io_submit(), io_getevents()
- **Direct I/O**: Bypass page cache (O_DIRECT flag)

### Minimizing syscall overhead

```c
// Instead of multiple write() calls
write(fd, data1, size1);
write(fd, data2, size2);

// Use writev() for vectored I/O
struct iovec iov[2];
iov[0].iov_base = data1;
iov[0].iov_len = size1;
iov[1].iov_base = data2;
iov[1].iov_len = size2;
writev(fd, iov, 2);
```

---

## Memory Management Overview

### Linux memory management

The memory management subsystem handles physical RAM allocation, virtual memory, paging, and swapping to provide efficient and isolated memory access.

### Key responsibilities

- **Physical memory allocation**: Managing RAM pages
- **Virtual memory**: Process address space abstraction
- **Memory mapping**: Virtual to physical translation
- **Caching**: Buffer cache and page cache
- **Swapping**: Moving data to/from disk
- **Memory protection**: Isolating process memory

### Memory hierarchy

```
CPU Registers (< 1ns)
    ↓
L1 Cache (1-2ns)
    ↓
L2 Cache (4-10ns)
    ↓
L3 Cache (20-40ns)
    ↓
Main Memory / RAM (100ns)
    ↓
SSD Storage (10-100μs)
    ↓
HDD Storage (1-10ms)
```

### Memory zones

- **ZONE_DMA**: < 16MB for legacy DMA devices
- **ZONE_NORMAL**: 16MB - 896MB (32-bit) or all (64-bit)
- **ZONE_HIGHMEM**: > 896MB (32-bit only)
- **ZONE_MOVABLE**: For memory hotplug

### Viewing memory usage

```bash
# Overall memory statistics
free -h

# Detailed memory info
cat /proc/meminfo

# Per-process memory
ps aux --sort=-rss
top -o %MEM
```

---

## Virtual Memory and Address Translation

### Virtual memory concept

Virtual memory provides each process with its own virtual address space, creating the illusion of having more memory than physically available.

### Benefits of virtual memory

- **Process isolation**: Processes can't access each other's memory
- **Memory abstraction**: Uniform address space regardless of physical RAM
- **Efficient allocation**: Share physical pages, allocate on demand
- **Memory protection**: Read/write/execute permissions per page
- **Overcommitment**: Allocate more virtual than physical memory

### Address translation

Virtual addresses are translated to physical addresses using page tables:

```
Virtual Address (64-bit)
    ↓
TLB (Translation Lookaside Buffer) - Fast cache
    ↓ (miss)
Page Table Walk
    ↓
PGD → PUD → PMD → PTE
    ↓
Physical Address
```

### Page table entries

Each entry contains:
- **Physical page number**: Where data actually resides
- **Present bit**: Page in memory or swapped out
- **Dirty bit**: Page modified since loaded
- **Accessed bit**: Page recently accessed
- **Permission bits**: Read, write, execute flags

### Memory allocation

```c
// Example: mmap system call
void *addr = mmap(NULL, size, 
                  PROT_READ | PROT_WRITE,
                  MAP_PRIVATE | MAP_ANONYMOUS,
                  -1, 0);
```

---

## Paging and Page Faults

### Paging mechanism

Linux divides memory into fixed-size pages (typically 4KB) and manages memory at the page granularity rather than byte-level.

### Page sizes

- **Standard pages**: 4KB (most common)
- **Huge pages**: 2MB (x86_64)
- **Gigantic pages**: 1GB (x86_64)
- **Transparent Huge Pages (THP)**: Automatic huge page allocation

### Page faults

A page fault occurs when a process accesses a virtual memory page not currently in physical RAM.

**Minor page fault**:
- Page in memory but not in page table
- Fast to resolve
- Common during lazy allocation

**Major page fault**:
- Page must be loaded from disk (swap or file)
- Expensive operation (disk I/O)
- Causes process to block

### Page fault handling

1. Process accesses unmapped address
2. CPU generates page fault exception
3. Kernel page fault handler invoked
4. Determine fault type (invalid, protection, not present)
5. Allocate physical page or load from disk
6. Update page tables
7. Resume process execution

### Monitoring page faults

```bash
# System-wide page fault statistics
vmstat 1

# Per-process page faults
ps -o min_flt,maj_flt,cmd -p PID

# Detailed memory events
perf stat -e page-faults command
```

---

## Swap Space and Memory Pressure

### What is swap space?

Swap is disk space used as an extension of RAM, allowing the system to move infrequently used memory pages to disk and free up physical RAM.

### Swap implementations

**Swap partition**:
- Dedicated disk partition
- Better performance
- Fixed size

**Swap file**:
- Regular file used as swap
- Flexible sizing
- Easier to resize

### Creating and managing swap

```bash
# Create swap file
sudo dd if=/dev/zero of=/swapfile bs=1G count=4
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile

# Make permanent
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# View swap usage
swapon --show
free -h

# Adjust swappiness (0-100)
sudo sysctl vm.swappiness=10

# Clear swap
sudo swapoff -a
sudo swapon -a
```

### Memory pressure

When RAM is low, kernel uses page reclaim:
- **Anonymous pages**: Swapped to disk
- **File-backed pages**: Dropped if clean, written if dirty
- **Slab cache**: Kernel data structures shrunk

### OOM Killer

Out-Of-Memory killer terminates processes when memory is critically low based on oom_score.

---

## Memory Caching and Buffers

### Linux caching philosophy

Linux aggressively uses free RAM for caching to improve performance. Cached memory is freed immediately when applications need it.

### Cache types

**Page cache**:
- Caches file data from disk
- Speeds up file I/O operations
- Read-ahead optimization
- Write-back for dirty pages

**Buffer cache**:
- Caches disk block metadata
- File system structures and inodes
- Directory information

**Slab cache**:
- Kernel object caching
- Pre-allocated data structures
- Reduces allocation overhead

### Understanding memory usage

```bash
# Detailed memory breakdown
free -h
              total    used    free   shared  buff/cache   available
Mem:           16Gi    4.5Gi   3.2Gi    500Mi        8.3Gi      10.5Gi

# Page cache statistics
cat /proc/meminfo | grep -i cache

# Drop caches (requires root)
# 1: pagecache, 2: dentries/inodes, 3: both
echo 3 | sudo tee /proc/sys/vm/drop_caches
```

### Cache effectiveness

- **Cache hit**: Data found in cache (fast)
- **Cache miss**: Data must be read from disk (slow)
- **Working set**: Frequently accessed data kept in cache

### Performance impact

Cached data can be read orders of magnitude faster:
- RAM access: ~100ns
- SSD access: ~100μs (1000x slower)
- HDD access: ~10ms (100,000x slower)

---

## Process Scheduling Introduction

### Process scheduler role

The process scheduler decides which process/thread runs on the CPU at any given moment, ensuring fair resource distribution and system responsiveness.

### Scheduling objectives

- **Fairness**: Equal CPU time for similar priority processes
- **Responsiveness**: Quick response to user interaction
- **Throughput**: Maximum work completion
- **Efficiency**: Minimize context switch overhead
- **Priority**: Honor process importance levels

### Process states

```
           fork()
             ↓
         NEW/CREATED
             ↓
         READY (Runnable)
         ↗   ↓   ↖
    RUNNING  ←---→  WAITING (Blocked)
         ↓              I/O, Event
     TERMINATED
```

- **Running**: Executing on CPU
- **Ready**: Waiting for CPU time
- **Sleeping**: Waiting for event (interruptible/uninterruptible)
- **Stopped**: Suspended by signal
- **Zombie**: Terminated but not reaped

### Viewing process states

```bash
# Process status
ps aux

# Real-time process viewer
top
htop

# Specific process state
cat /proc/PID/status | grep State
```

---

## Completely Fair Scheduler (CFS)

### What is CFS?

The Completely Fair Scheduler is Linux's default scheduler since 2.6.23, designed to provide fair CPU time to all processes based on their priority.

### CFS core concepts

**Virtual runtime (vruntime)**:
- Tracks how much CPU time a process has used
- Weighted by process priority (nice value)
- Lower vruntime = higher priority for scheduling

**Red-black tree**:
- Runnable processes organized in balanced tree
- Sorted by vruntime
- O(log n) insertion/removal
- Leftmost node = next process to run

### Scheduling decision

1. Select process with lowest vruntime
2. Run for time slice (typically 6-24ms)
3. Update vruntime based on actual runtime
4. Re-insert into red-black tree
5. Repeat

### Process priority (nice values)

```bash
# View process priorities
ps -el

# Run with lower priority (nice 10)
nice -n 10 command

# Adjust running process priority
renice -n 5 -p PID

# Requires privileges for negative nice
sudo nice -n -10 high_priority_task

# Nice range: -20 (highest) to +19 (lowest)
```

### Weight calculation

Weight = 1024 / (1.25 ^ nice_value)
- Nice -20: ~88 times more CPU than nice 0
- Nice +19: ~1/88 CPU compared to nice 0

---

## Real-Time Scheduling

### Real-time scheduling policies

Linux provides real-time scheduling policies for time-critical tasks that need guaranteed CPU access.

### Real-time policies

**SCHED_FIFO (First-In-First-Out)**:
- Highest priority scheduler
- Runs until completion or yields
- Priority levels: 1-99 (99 = highest)
- No time slicing among same priority

**SCHED_RR (Round-Robin)**:
- Similar to FIFO with time slicing
- Shares CPU among equal priority tasks
- Fixed time quantum per process
- More fair than FIFO

**SCHED_DEADLINE**:
- Earliest Deadline First (EDF) algorithm
- Specify runtime, deadline, period
- Guaranteed scheduling if schedulable
- Most sophisticated RT policy

### Setting scheduling policies

```bash
# View process scheduling info
chrt -p PID

# Run with FIFO policy (priority 50)
sudo chrt -f 50 ./realtime_app

# Run with RR policy (priority 30)
sudo chrt -r 30 ./realtime_app

# Change existing process
sudo chrt -f -p 80 PID

# View all real-time processes
ps -eo pid,cls,pri,comm | grep -E 'FF|RR'
```

### Important considerations

- Real-time processes can starve system
- Use carefully, can freeze system
- Requires CAP_SYS_NICE capability
- Test thoroughly before production use

---

## CPU Affinity and NUMA

### CPU affinity

CPU affinity allows binding processes to specific CPU cores, improving cache efficiency and reducing context switch overhead.

### Setting CPU affinity

```bash
# Run process on specific CPU cores
taskset -c 0,1,2 ./my_program

# Run on CPUs 0-3
taskset -c 0-3 ./my_program

# Set affinity for running process
taskset -cp 0,1 PID

# View current affinity
taskset -cp PID

# Using numactl
numactl --cpunodebind=0 --membind=0 ./program
```

### Benefits of CPU affinity

- **Cache locality**: Data stays in CPU cache
- **Predictable performance**: Reduces jitter
- **Interrupt handling**: Separate CPUs for I/O
- **Real-time tasks**: Dedicated cores

### NUMA (Non-Uniform Memory Access)

In multi-socket systems, memory access speed depends on CPU-memory proximity.

```bash
# View NUMA topology
numactl --hardware

# Check NUMA statistics
numastat

# Per-process NUMA info
numastat -p PID

# Bind process to NUMA node
numactl --cpunodebind=0 --membind=0 program
```

### NUMA best practices

- Keep memory and CPU on same node
- Use local memory allocation
- Consider NUMA when designing multi-threaded apps

---

## Multiprocessing and Multithreading

### Processes vs threads

**Process**:
- Independent execution unit
- Separate memory space
- Heavyweight context switches
- IPC required for communication
- Created with fork()

**Thread**:
- Lightweight execution unit within process
- Shared memory space
- Fast context switches
- Direct memory communication
- Created with pthread_create() or clone()

### Process creation

```c
#include <unistd.h>
#include <sys/types.h>

pid_t pid = fork();

if (pid == 0) {
    // Child process
    execl("/bin/ls", "ls", "-l", NULL);
} else if (pid > 0) {
    // Parent process
    wait(NULL); // Wait for child
} else {
    // Fork failed
    perror("fork");
}
```

### Thread creation

```c
#include <pthread.h>

void* thread_function(void* arg) {
    // Thread code
    return NULL;
}

pthread_t thread;
pthread_create(&thread, NULL, thread_function, NULL);
pthread_join(thread, NULL);
```

### Viewing processes and threads

```bash
# All processes
ps aux

# Process tree
pstree

# Threads of a process
ps -L -p PID

# Thread count
ps -o nlwp PID

# Detailed thread info
top -H -p PID
```

---

## Device Drivers Overview

### What are device drivers?

Device drivers are kernel modules that enable the operating system to communicate with hardware devices, abstracting hardware-specific details.

### Driver types

**Character drivers**:
- Serial data streams
- Examples: terminals, serial ports, mice, keyboards
- Read/write byte by byte
- No buffering in kernel

**Block drivers**:
- Random access to data blocks
- Examples: hard drives, SSDs, USB drives, SD cards
- Read/write in blocks (512B, 4KB)
- Buffered and cached by kernel

**Network drivers**:
- Network interfaces
- Examples: Ethernet, WiFi, Bluetooth
- Packet-based communication
- Asynchronous I/O

### Device files

Located in /dev directory, device files provide user space interface:

```bash
# List block devices
ls -l /dev/sd* /dev/nvme*

# List character devices
ls -l /dev/tty* /dev/input/*

# View device type (b=block, c=character)
ls -l /dev/sda
brw-rw---- 1 root disk 8, 0 Feb 16 /dev/sda
#  ^                    ^  ^
#  |                    |  |
# type            major_num minor_num

# Create device file (rarely needed)
sudo mknod /dev/mydevice c 250 0
```

---

## Hardware Interaction and I/O

### Hardware communication methods

Linux communicates with hardware through several mechanisms:

**Memory-mapped I/O (MMIO)**:
- Hardware registers mapped to memory addresses
- Read/write operations like normal memory
- Common in modern systems

**Port-mapped I/O (PMIO)**:
- Separate I/O address space
- Special CPU instructions (IN/OUT on x86)
- Legacy devices

**Direct Memory Access (DMA)**:
- Hardware accesses memory without CPU
- High-speed data transfers
- Reduces CPU overhead

**Interrupts**:
- Hardware signals to CPU
- Asynchronous event notification
- Efficient for sporadic events

### Interrupt handling

```bash
# View interrupt statistics
cat /proc/interrupts

# Monitor interrupt rate
watch -n1 'cat /proc/interrupts'

# Per-CPU interrupt distribution
mpstat -I SUM 1

# IRQ affinity (bind to CPUs)
echo 1 | sudo tee /proc/irq/IRQ_NUM/smp_affinity
```

### I/O scheduling

Linux provides multiple I/O schedulers for block devices:

```bash
# View current I/O scheduler
cat /sys/block/sda/queue/scheduler

# Available schedulers
# none, mq-deadline, bfq, kyber

# Change scheduler
echo mq-deadline | sudo tee /sys/block/sda/queue/scheduler
```

---

## udev and Device Management

### What is udev?

udev is the Linux device manager responsible for dynamically creating device nodes, handling hotplug events, and managing device permissions.

### udev responsibilities

- **Dynamic /dev**: Creates device files as hardware is detected
- **Persistent naming**: Consistent device names across reboots
- **Permission management**: Sets ownership and permissions
- **Event handling**: Runs scripts on device events
- **Symlink creation**: Friendly device names

### udev rules

Rules located in:
- `/lib/udev/rules.d/` - System rules
- `/etc/udev/rules.d/` - Custom rules (override system)

Example rule for USB device:
```
# /etc/udev/rules.d/99-usb-custom.rules
SUBSYSTEM=="usb", ATTR{idVendor}=="1234", ATTR{idProduct}=="5678", \
    SYMLINK+="mydevice", MODE="0666", GROUP="users"
```

### udev commands

```bash
# Monitor udev events in real-time
udevadm monitor

# Trigger udev events
sudo udevadm trigger

# Query device information
udevadm info /dev/sda

# Test rule matching
udevadm test /sys/class/net/eth0

# Reload udev rules
sudo udevadm control --reload-rules
```

### Device information

```bash
# List all block devices
lsblk

# PCI devices
lspci -v

# USB devices
lsusb -v

# Hardware info
sudo lshw
```

---

## /proc and /sys Filesystems

### Virtual filesystems

/proc and /sys are virtual filesystems providing interfaces to kernel data structures and hardware information.

### /proc filesystem

Provides process and system information:

```bash
# Process information
ls /proc/PID/
cat /proc/PID/cmdline    # Command line
cat /proc/PID/status     # Process status
cat /proc/PID/maps       # Memory mappings
cat /proc/PID/fd/        # Open file descriptors

# System information
cat /proc/cpuinfo        # CPU details
cat /proc/meminfo        # Memory statistics
cat /proc/uptime         # System uptime
cat /proc/loadavg        # Load average
cat /proc/version        # Kernel version
cat /proc/mounts         # Mounted filesystems

# Kernel parameters
cat /proc/sys/net/ipv4/ip_forward
echo 1 > /proc/sys/net/ipv4/ip_forward
```

### /sys filesystem

Unified device and driver interface:

```bash
# Block device information
ls /sys/block/sda/
cat /sys/block/sda/size
cat /sys/block/sda/queue/scheduler

# Network interfaces
ls /sys/class/net/
cat /sys/class/net/eth0/address
cat /sys/class/net/eth0/statistics/rx_bytes

# Power management
cat /sys/class/power_supply/BAT0/capacity

# CPU frequency
cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_governor
```

### Differences

- **/proc**: Process-centric, legacy sysctl interface
- **/sys**: Structured device/driver hierarchy

---

## Boot Process - BIOS to Kernel

### Linux boot sequence

The boot process involves several stages from power-on to running system.

### Boot stages overview

```
Power On
    ↓
BIOS/UEFI (Firmware)
    ↓
Bootloader (GRUB2)
    ↓
Kernel Loading
    ↓
initramfs
    ↓
Init System (systemd)
    ↓
User Space
```

### Stage 1: BIOS/UEFI

**BIOS (Legacy)**:
- Power-On Self Test (POST)
- Initialize hardware
- Load MBR (Master Boot Record) from disk
- Execute bootloader from MBR (512 bytes)

**UEFI (Modern)**:
- More features than BIOS
- Secure Boot capability
- Loads bootloader from EFI System Partition (ESP)
- Supports larger disks (GPT)

### Stage 2: Bootloader (GRUB2)

GRUB (GRand Unified Bootloader) responsibilities:
- Display boot menu
- Load kernel image into memory
- Pass boot parameters to kernel
- Load initial RAM disk (initramfs/initrd)

```bash
# View GRUB configuration
cat /boot/grub/grub.cfg

# Edit GRUB defaults
sudo nano /etc/default/grub
sudo update-grub

# Common boot parameters
quiet splash acpi=off nomodeset
```

---

## Boot Process - Kernel and initramfs

### Stage 3: Kernel initialization

After bootloader loads kernel into memory:

1. **Decompress kernel**: Kernel is compressed (bzImage)
2. **CPU initialization**: Set up CPU mode, memory
3. **Memory setup**: Initialize memory management
4. **Interrupt handlers**: Set up interrupt descriptor table
5. **Device detection**: Probe for hardware
6. **Mount root**: Temporary root filesystem

### Kernel boot messages

```bash
# View kernel boot messages
dmesg | less

# Boot log since last boot
journalctl -b

# Kernel ring buffer
cat /proc/kmsg

# Boot time
systemd-analyze

# Critical path analysis
systemd-analyze critical-chain
```

### Stage 4: initramfs

Initial RAM filesystem provides:
- **Minimal root filesystem**: Temporary environment
- **Essential drivers**: Storage, filesystem modules
- **Device detection**: Find root partition
- **Root mounting**: Mount actual root filesystem
- **Pivot root**: Switch to real root

```bash
# List initramfs contents
lsinitramfs /boot/initrd.img-$(uname -r)

# Rebuild initramfs
sudo update-initramfs -u

# Create new initramfs
sudo mkinitramfs -o /boot/initrd.img-$(uname -r)
```

### Kernel command line

```bash
# View boot parameters
cat /proc/cmdline

# Example parameters
# root=/dev/sda1 ro quiet splash
```

---

## systemd - System and Service Manager

### What is systemd?

systemd is the modern init system and service manager for Linux, responsible for bootstrapping user space and managing system services.

### systemd responsibilities

- **Process 1 (init)**: First user space process
- **Service management**: Start, stop, restart services
- **Dependency resolution**: Manage service dependencies
- **Parallel startup**: Speed up boot process
- **Socket activation**: On-demand service starting
- **Device management**: Integrate with udev
- **Logging**: Centralized logging (journald)

### systemd concepts

**Units**: Configuration objects
- **Service units** (.service): Daemons and processes
- **Target units** (.target): Groups of units
- **Mount units** (.mount): Filesystem mounts
- **Socket units** (.socket): IPC sockets
- **Timer units** (.timer): Scheduled tasks

**Targets**: System states
- `multi-user.target`: Multi-user text mode
- `graphical.target`: Graphical interface
- `rescue.target`: Single-user recovery mode
- `emergency.target`: Minimal emergency mode

### Basic systemd commands

```bash
# Service management
systemctl start service_name
systemctl stop service_name
systemctl restart service_name
systemctl status service_name

# Enable/disable services
systemctl enable service_name   # Start at boot
systemctl disable service_name

# List units
systemctl list-units
systemctl list-unit-files
```

---

## System Initialization and Services

### systemd boot targets

Boot targets define system states and dependencies:

```bash
# View default target
systemctl get-default

# Set default target
sudo systemctl set-default multi-user.target
sudo systemctl set-default graphical.target

# Switch to target
sudo systemctl isolate rescue.target

# List active target
systemctl list-units --type=target
```

### Service unit files

Located in:
- `/lib/systemd/system/` - System packages
- `/etc/systemd/system/` - Local customizations

Example service file:
```ini
[Unit]
Description=My Application
After=network.target

[Service]
Type=simple
User=myuser
ExecStart=/usr/bin/myapp
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

### Creating custom service

```bash
# Create service file
sudo nano /etc/systemd/system/myapp.service

# Reload systemd
sudo systemctl daemon-reload

# Enable and start
sudo systemctl enable myapp
sudo systemctl start myapp

# Check status
systemctl status myapp

# View logs
journalctl -u myapp -f
```

### System analysis

```bash
# Boot time analysis
systemd-analyze
systemd-analyze blame
systemd-analyze critical-chain

# List failed services
systemctl --failed

# Dependency tree
systemctl list-dependencies
```
