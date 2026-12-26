---
title: "Linux File System"
summary: "In-depth study of file system hierarchy, file types, permissions, and file management"
duration: 300
order: 3
---

# Linux File System

## Linux File System Overview

### What is a File System?

A file system is a method of organizing and storing files on storage devices. Linux uses a hierarchical file system structure.

### Key Characteristics

- **Everything is a file**: Devices, directories, processes appear as files
- **Single root directory**: All files branch from `/` (root)
- **Case-sensitive**: `File.txt` and `file.txt` are different
- **No drive letters**: Unlike Windows (C:, D:), Linux has one unified tree

### File System Types

- **ext4**: Most common Linux file system
- **XFS**: High-performance file system
- **Btrfs**: Modern copy-on-write file system
- **FAT32/NTFS**: For compatibility with Windows
- **tmpfs**: Temporary file system in RAM

### Hierarchical Structure

```
/
├── bin/
├── etc/
├── home/
├── usr/
└── var/
```

---

## The Root Directory (/)

### The Root of Everything

The `/` (root) directory is the top-level directory in Linux. All other directories and files branch from here.

### Important Distinction

- **Root directory** `/`: Top of file system
- **Root user's home** `/root`: Home directory for root user
- **Regular user's home** `/home/username`: Home for regular users

### Visualizing the Root

```
/                    ← Root directory
├── bin/            ← Essential binaries
├── boot/           ← Boot loader files
├── dev/            ← Device files
├── etc/            ← Configuration files
├── home/           ← User home directories
├── lib/            ← System libraries
├── mnt/            ← Mount points
├── opt/            ← Optional software
├── proc/           ← Process information
├── root/           ← Root user home
├── sbin/           ← System binaries
├── tmp/            ← Temporary files
├── usr/            ← User programs
└── var/            ← Variable data
```

### Navigation

- Use `cd /` to go to root directory
- Use `ls /` to list root contents

---

## /bin and /sbin Directories

### /bin - Essential User Binaries

Contains essential command-line programs needed for basic system operations.

**Common files:**
- `ls` - List directory contents
- `cp` - Copy files
- `mv` - Move/rename files
- `rm` - Remove files
- `cat` - Display file contents
- `bash` - Bash shell
- `pwd` - Print working directory

### /sbin - System Binaries

Contains essential system administration commands, typically used by root user.

**Common files:**
- `fsck` - File system check/repair
- `ifconfig` - Network configuration
- `iptables` - Firewall configuration
- `reboot` - Reboot system
- `shutdown` - Shutdown system
- `fdisk` - Disk partitioning

### Key Differences

| /bin | /sbin |
|------|-------|
| For all users | For system admins |
| Basic commands | System commands |
| e.g., ls, cat | e.g., reboot, fdisk |

### Modern Linux Note

In many modern distributions, `/bin` and `/sbin` are symbolic links to `/usr/bin` and `/usr/sbin`.

---

## /etc - Configuration Files

### /etc - System Configuration

The `/etc` directory contains system-wide configuration files and shell scripts.

### Important Files

**User/Group Management:**
- `/etc/passwd` - User account information
- `/etc/shadow` - Encrypted passwords
- `/etc/group` - Group information

**System Configuration:**
- `/etc/hostname` - System hostname
- `/etc/hosts` - Static hostname-to-IP mappings
- `/etc/fstab` - File system mount information
- `/etc/resolv.conf` - DNS resolver configuration

**Network:**
- `/etc/network/` - Network configuration
- `/etc/ssh/` - SSH server configuration

**Services:**
- `/etc/cron.d/` - Scheduled tasks
- `/etc/init.d/` - System V init scripts
- `/etc/systemd/` - Systemd configuration

### Key Principles

- Text-based configuration (human-readable)
- Requires root privileges to modify
- Always backup before editing!
- Many files have `.conf` extension

### Example Usage

```bash
# View hostname
cat /etc/hostname

# View user accounts
cat /etc/passwd
```

---

## /home - User Home Directories

### /home - User Space

The `/home` directory contains home directories for all regular users.

### Structure

```
/home/
├── alice/
│   ├── Documents/
│   ├── Downloads/
│   ├── .bashrc
│   └── .ssh/
├── bob/
│   ├── Desktop/
│   └── Pictures/
└── charlie/
    └── Music/
```

### User Home Directory

Each user has their own directory: `/home/username`

**Special Environment Variable:**
- `$HOME` or `~` represents current user's home
- `~alice` represents alice's home directory

### What's in a Home Directory?

**Visible Directories:**
- Desktop, Documents, Downloads, Pictures, Music, Videos

**Hidden Configuration Files** (start with `.`):
- `.bashrc` - Bash configuration
- `.bash_history` - Command history
- `.ssh/` - SSH keys and config
- `.vimrc` - Vim editor config
- `.profile` - User profile settings

### Permissions

- Users have full control over their home directory
- Other users typically cannot access it
- Root can always access any home directory

### Navigation

```bash
cd ~        # Go to your home
cd          # Also goes to home (shortcut)
cd ~bob     # Go to bob's home (if permitted)
```

---

## /var - Variable Data

### /var - Variable Files

The `/var` directory contains files that are expected to grow or change during system operation.

### Key Subdirectories

**Logs:**
- `/var/log/` - System and application logs
- `/var/log/syslog` - General system log
- `/var/log/auth.log` - Authentication log
- `/var/log/apache2/` - Web server logs

**Cache:**
- `/var/cache/` - Application cache data
- `/var/cache/apt/` - Package manager cache

**Mail:**
- `/var/mail/` or `/var/spool/mail/` - User mail

**Web Server:**
- `/var/www/` - Web server content (Apache, Nginx)
- `/var/www/html/` - Default website root

**Temporary Files:**
- `/var/tmp/` - Temporary files preserved between reboots

**Packages:**
- `/var/lib/` - State information for packages
- `/var/lib/dpkg/` - Debian package database

### Why /var Matters

- **Troubleshooting**: Logs help diagnose problems
- **Monitoring**: Track system and application activity
- **Growth**: Can grow large, may need separate partition
- **Maintenance**: Regular cleanup may be needed

### Example Usage

```bash
# View recent system logs
tail -f /var/log/syslog

# Check web server logs
ls /var/log/apache2/
```

---

## /usr - User Programs

### /usr - Unix System Resources

The `/usr` directory contains user utilities and applications. Despite the name, it's not for user files.

### Major Subdirectories

**Binaries:**
- `/usr/bin/` - Most user commands and applications
- `/usr/sbin/` - Non-essential system binaries
- `/usr/local/bin/` - Locally installed software

**Libraries:**
- `/usr/lib/` - Libraries for binaries in /usr/bin and /usr/sbin
- `/usr/local/lib/` - Libraries for local software

**Documentation:**
- `/usr/share/doc/` - Documentation for installed packages
- `/usr/share/man/` - Manual pages
- `/usr/share/info/` - GNU Info documents

**Source Code:**
- `/usr/src/` - Source code (kernel sources, headers)

**Shared Data:**
- `/usr/share/` - Architecture-independent data
- `/usr/share/applications/` - Desktop application entries
- `/usr/share/icons/` - Icons
- `/usr/share/fonts/` - Fonts

### /usr/local - Locally Installed Software

Software compiled from source or installed manually typically goes here:
```
/usr/local/
├── bin/
├── lib/
├── share/
└── src/
```

### Size Consideration

`/usr` is typically the largest directory, containing most programs and shared files.

---

## /tmp - Temporary Files

### /tmp - Temporary Storage

The `/tmp` directory stores temporary files created by users and applications.

### Key Characteristics

**Automatic Cleanup:**
- Files may be deleted on reboot
- System may clean old files automatically
- Not suitable for long-term storage

**Permissions:**
- World-writable (any user can write)
- Sticky bit set (users can only delete own files)
- Permission: `drwxrwxrwt` (note the `t`)

**Use Cases:**
- Temporary download files
- Application working files
- Script intermediate data
- Build artifacts

### Best Practices

**DO:**
- Use for truly temporary data
- Clean up your own temporary files
- Use unique filenames to avoid conflicts

**DON'T:**
- Store important data
- Assume files will persist
- Store sensitive data without encryption

### tmpfs - Temporary File System

Many modern systems mount `/tmp` as `tmpfs` (in RAM):
- Extremely fast
- Cleared on reboot
- Limited by available RAM
- Check with: `df -h /tmp`

### Example Usage

```bash
# Create temporary file
mktemp /tmp/myfile.XXXXXX

# Work with temp directory
cd /tmp
ls -la

# Manual cleanup
rm /tmp/myfile*
```

---

## /dev - Device Files

### /dev - Device Files

The `/dev` directory contains special files that represent hardware devices and virtual devices.

### Types of Device Files

**Block Devices** (b):
- Storage devices accessed in blocks
- `/dev/sda` - First SATA disk
- `/dev/sda1` - First partition on first disk
- `/dev/nvme0n1` - NVMe SSD

**Character Devices** (c):
- Devices accessed character by character
- `/dev/tty` - Terminal devices
- `/dev/null` - Null device (data sink)
- `/dev/random` - Random number generator

### Common Device Files

**Storage:**
- `/dev/sda`, `/dev/sdb` - SATA/SCSI disks
- `/dev/nvme0n1` - NVMe drives
- `/dev/sr0` - CD/DVD drive

**Special Files:**
- `/dev/null` - Discard all data written to it
- `/dev/zero` - Provides null bytes
- `/dev/random` - Random data generator
- `/dev/urandom` - Faster random data

**Terminal:**
- `/dev/tty` - Current terminal
- `/dev/pts/` - Pseudo-terminals

### Using /dev/null

```bash
# Discard command output
command > /dev/null 2>&1

# Discard error output only
command 2> /dev/null
```

### Device Naming Convention

- `sd*` - SCSI/SATA disks
- `nvme*` - NVMe SSDs
- `hd*` - IDE disks (legacy)
- Numbers indicate partitions: `sda1`, `sda2`

---

## /proc - Process Information

### /proc - Process and System Info

The `/proc` directory is a virtual file system providing information about running processes and system state.

### Key Characteristics

- **Virtual**: Files don't exist on disk, created on-the-fly
- **Dynamic**: Content changes with system state
- **Text-based**: Human-readable information
- **Size 0**: Files show 0 bytes but contain data

### Process Directories

Each running process has a directory: `/proc/[PID]/`

**Useful files:**
- `/proc/[PID]/cmdline` - Command that started process
- `/proc/[PID]/status` - Process status
- `/proc/[PID]/environ` - Environment variables
- `/proc/[PID]/fd/` - File descriptors

### System Information Files

**CPU & Memory:**
- `/proc/cpuinfo` - CPU information
- `/proc/meminfo` - Memory usage
- `/proc/loadavg` - System load average

**Kernel:**
- `/proc/version` - Kernel version
- `/proc/sys/` - Kernel parameters

**Network:**
- `/proc/net/dev` - Network device stats
- `/proc/net/tcp` - TCP connections

### Practical Examples

```bash
# View CPU info
cat /proc/cpuinfo

# Check memory
cat /proc/meminfo

# See process info for PID 1234
ls /proc/1234/

# View kernel version
cat /proc/version
```

### Why /proc Matters

Essential for system monitoring, debugging, and understanding system state.

---

## /boot - Boot Files

### /boot - Boot Loader Files

The `/boot` directory contains files needed to boot the system, including the kernel and boot loader.

### Important Files

**Kernel:**
- `vmlinuz-*` - Compressed Linux kernel
- `initrd.img-*` or `initramfs-*` - Initial RAM disk
- `System.map-*` - Kernel symbol table

**Boot Loader (GRUB):**
- `/boot/grub/` - GRUB configuration
- `/boot/grub/grub.cfg` - GRUB menu configuration

**EFI Systems:**
- `/boot/efi/` - EFI system partition mount point

### Why These Files Matter

**vmlinuz:**
- The actual Linux kernel
- Loaded into memory during boot
- Multiple versions for kernel upgrades

**initrd/initramfs:**
- Temporary root file system
- Loads crucial drivers before main filesystem
- Enables booting from complex setups (RAID, LVM)

**grub.cfg:**
- Boot menu configuration
- Defines available kernels
- Boot parameters

### Caution

⚠️ **Warning**: Files in `/boot` are critical for system startup. Deleting or corrupting them can make your system unbootable!

### Common Tasks

```bash
# List kernels
ls /boot/vmlinuz-*

# Check boot partition space
df -h /boot

# View GRUB config (read-only!)
cat /boot/grub/grub.cfg
```

### Boot Partition

Often on separate, small partition (~500MB-1GB) for compatibility and safety.

---

## /lib - System Libraries

### /lib - Essential Libraries

The `/lib` directory contains essential shared libraries needed by programs in `/bin` and `/sbin`.

### What are Libraries?

**Shared Libraries:**
- Reusable code shared by multiple programs
- Similar to DLLs in Windows
- Extension: `.so` (shared object)
- Example: `libc.so.6` - C standard library

### Directory Structure

**Architecture-specific:**
- `/lib/` - 32-bit libraries (on older systems)
- `/lib64/` - 64-bit libraries
- `/lib/x86_64-linux-gnu/` - Modern Debian/Ubuntu path

**Modules:**
- `/lib/modules/` - Kernel modules (drivers)
- `/lib/modules/$(uname -r)/` - Modules for current kernel

### Important Libraries

**C Library:**
- `libc.so.6` - Standard C library (glibc)
- Core functions used by almost all programs

**Dynamic Linker:**
- `ld-linux.so.2` or `ld-linux-x86-64.so.2`
- Loads shared libraries for programs

**Kernel Modules:**
- Device drivers
- File system drivers
- Network protocols

### How Programs Use Libraries

```bash
# See libraries used by a program
ldd /bin/ls

# Find library location
ldconfig -p | grep libc
```

### Modern Systems

In many distributions, `/lib` is a symbolic link to `/usr/lib` for consistency.

### Library Path

`LD_LIBRARY_PATH` environment variable specifies where system looks for libraries.

---

## /mnt and /media - Mount Points

### /mnt - Temporary Mount Point

The `/mnt` directory is used for temporarily mounting file systems.

**Typical Uses:**
- Manually mounting partitions
- Network file systems (NFS)
- Testing and maintenance
- Recovery operations

**Example:**
```bash
# Mount a USB drive
sudo mount /dev/sdb1 /mnt

# Access files
ls /mnt

# Unmount when done
sudo umount /mnt
```

### /media - Removable Media

The `/media` directory is for automatically mounted removable media.

**Auto-mounted devices:**
- USB flash drives: `/media/username/USBDRIVE`
- External hard drives
- CD/DVD drives
- SD cards

**Structure:**
```
/media/
└── alice/
    ├── USB_DRIVE_1/
    ├── MyExternal/
    └── CDROM/
```

### Key Differences

| /mnt | /media |
|------|--------|
| Manual mounts | Auto-mounts |
| Admin use | User-friendly |
| Temporary | Removable devices |
| Single mount point | Per-user subdirs |

### Modern Desktop Systems

Desktop environments (GNOME, KDE) automatically mount removable media under `/media/username/`.

### Mount Commands

```bash
# View all mounts
mount

# View disk and mount status
df -h

# See what's mounted
lsblk
```

---

## /opt - Optional Software

### /opt - Optional/Add-on Software

The `/opt` directory is used for installing optional, add-on, or third-party software packages.

### Purpose

- Self-contained software packages
- Commercial applications
- Large applications with many files
- Software not provided by distribution

### Structure

Each application gets its own subdirectory:
```
/opt/
├── google/
│   └── chrome/
├── lampp/          # XAMPP web stack
├── teamviewer/
└── vscode/         # VS Code
```

### Characteristics

**Self-contained:**
- All application files in one directory
- Easy to install/uninstall
- Minimal impact on system

**Typical Contents:**
```
/opt/myapp/
├── bin/            # Executables
├── lib/            # Libraries
├── share/          # Data files
└── etc/            # Configuration
```

### Advantages

**Organization:**
- Clean separation from system files
- Easy backup/removal
- Clear ownership

**Installation:**
- Often just extract and run
- Less integration with system package manager

### Usage Pattern

Many applications create symlinks from `/usr/local/bin/` to `/opt/application/bin/` for easier command access.

### Examples

```bash
# List installed optional software
ls -l /opt/

# Check if Google Chrome is installed
ls /opt/google/chrome/

# Run application from /opt
/opt/myapp/bin/myapp
```

### Alternative

Some distributions prefer `/usr/local/` instead of `/opt/` for similar purposes.

---

## /srv - Service Data

### /srv - Service Data

The `/srv` directory contains data for services provided by the system.

### Purpose

Store data for system services:
- Web server sites
- FTP server files  
- Version control repositories
- Service-specific data

### Typical Structure

```
/srv/
├── www/            # Web server data
│   ├── site1/
│   └── site2/
├── ftp/            # FTP server data
│   ├── public/
│   └── private/
└── git/            # Git repositories
    └── project.git/
```

### Use Cases

**Web Hosting:**
```
/srv/www/example.com/
├── public_html/
├── logs/
└── config/
```

**FTP Server:**
```
/srv/ftp/
├── pub/           # Public files
└── incoming/      # Upload directory
```

**Git Server:**
```
/srv/git/
├── project1.git/
└── project2.git/
```

### Alternative Locations

Note: Many systems use other locations instead:
- Web: `/var/www/` (very common)
- FTP: `/var/ftp/`
- Repositories: `/var/lib/`

### Best Practices

**Organization:**
- Group by service type
- Separate data from configuration
- Use clear naming conventions

**Permissions:**
- Restrict access appropriately
- Set ownership to service user
- Regular backups

### When to Use /srv

Use `/srv` when:
- Hosting multiple services
- Need clear organization
- Following Filesystem Hierarchy Standard (FHS)

---

## /sys - System Information

### /sys - System Devices and Drivers

The `/sys` directory is a virtual file system (sysfs) that exports information about kernel subsystems, hardware devices, and drivers.

### Key Characteristics

- **Virtual**: Doesn't exist on disk
- **Kernel interface**: Direct kernel information
- **Hierarchical**: Organized device tree
- **Read/Write**: Can configure devices by writing to files

### Major Subdirectories

**Devices:**
- `/sys/block/` - Block devices
- `/sys/class/` - Device classes (network, input, etc.)
- `/sys/bus/` - Bus types (pci, usb)
- `/sys/devices/` - Device hierarchy

**Power Management:**
- `/sys/power/` - Power management
- `/sys/class/power_supply/` - Battery info

**Modules:**
- `/sys/module/` - Loaded kernel modules

### Practical Uses

**Check battery status:**
```bash
cat /sys/class/power_supply/BAT0/capacity
```

**Brightness control:**
```bash
# Read current brightness
cat /sys/class/backlight/*/brightness

# Set brightness (requires root)
echo 500 > /sys/class/backlight/intel_backlight/brightness
```

**Network interface info:**
```bash
# Check link status
cat /sys/class/net/eth0/operstate

# Get MAC address
cat /sys/class/net/eth0/address
```

### Compared to /proc

| /proc | /sys |
|-------|------|
| Process info | Device/driver info |
| Older interface | Modern interface |
| Mixed information | Organized hierarchy |

### Why sysfs Matters

Provides structured access to kernel and hardware information, essential for system configuration and monitoring.

---

## /run - Runtime Data

### /run - Runtime System Data

The `/run` directory contains runtime data for system processes since last boot.

### Characteristics

- **Temporary**: Cleared on reboot
- **Early boot**: Available early in boot process
- **Small**: Usually tmpfs (in RAM)
- **Variable**: Content changes as system runs

### What's Stored Here

**Process IDs (PIDs):**
- `/run/sshd.pid` - SSH daemon PID
- `/run/systemd/` - systemd runtime data

**Lock Files:**
- Prevent multiple instances of programs
- Coordinate resource access

**Socket Files:**
- Unix domain sockets
- Inter-process communication

**Device Information:**
- `/run/udev/` - udev device manager data
- `/run/blkid/` - Block device information

### Example Contents

```
/run/
├── lock/              # Lock files
├── user/              # User-specific runtime data
│   └── 1000/         # Runtime data for UID 1000
├── systemd/          # systemd runtime
├── sshd.pid          # SSH daemon PID
└── utmp              # Currently logged-in users
```

### Historical Context

Before `/run`, systems used:
- `/var/run/` - Now usually symlink to `/run`
- `/var/lock/` - Now usually symlink to `/run/lock`

Modern FHS standardized on `/run`.

### Practical Usage

```bash
# Check which user is logged in
who /run/utmp

# See SSH daemon PID
cat /run/sshd.pid

# View user runtime directory
ls /run/user/$UID/
```

### Why tmpfs?

Using tmpfs (RAM) for `/run`:
- Fast access
- Automatically cleared on boot
- Available early in boot process

---

## File Types in Linux

### Linux File Types

Linux has different file types, each identified by a character in `ls -l` output.

### Seven File Types

**1. Regular File (`-`)**
- Normal files (text, binary, images)
- Example: `-rw-r--r-- 1 user group 1234 file.txt`

**2. Directory (`d`)**
- Folders containing files
- Example: `drwxr-xr-x 2 user group 4096 mydir`

**3. Symbolic Link (`l`)**
- Pointer to another file
- Example: `lrwxrwxrwx 1 user group 10 link -> target`

**4. Character Device (`c`)**
- Character-by-character access
- Example: `crw-rw-rw- 1 root tty 5, 0 /dev/tty`

**5. Block Device (`b`)**
- Block-based access (disks)
- Example: `brw-rw---- 1 root disk 8, 0 /dev/sda`

**6. Named Pipe (`p`)**
- FIFO (First In First Out) pipe
- Example: `prw-r--r-- 1 user group 0 mypipe`

**7. Socket (`s`)**
- Inter-process communication
- Example: `srwxr-xr-x 1 user group 0 mysocket`

### Identifying File Types

```bash
# Using ls -l (first character)
ls -l filename

# Using file command
file filename

# Using stat command
stat filename
```

### Practical Example

```bash
$ ls -l /
drwxr-xr-x  2 root root  4096 bin/
crw-rw-rw-  1 root tty   5, 0 dev/tty
lrwxrwxrwx  1 root root     7 lib -> usr/lib
-rw-r--r--  1 root root   123 file.txt
```

---

## Absolute vs Relative Paths

### Understanding Paths

A path specifies the location of a file or directory in the file system.

### Absolute Path

Starts from the root directory (`/`).

**Characteristics:**
- Always begins with `/`
- Complete path from root
- Works from anywhere
- Unambiguous

**Examples:**
```
/home/alice/Documents/file.txt
/etc/passwd
/usr/local/bin/myapp
/var/log/syslog
```

### Relative Path

Relative to current working directory.

**Characteristics:**
- Does NOT start with `/`
- Depends on current location
- Shorter, more convenient
- Uses `.` and `..`

**Examples:**
```
Documents/file.txt          # Subdirectory
../alice/file.txt           # Parent, then subdirectory
./script.sh                 # Current directory
../../etc/config            # Two levels up
```

### Special Path Symbols

- `.` - Current directory
- `..` - Parent directory
- `~` - Home directory
- `-` - Previous directory

### Practical Examples

```bash
# If current directory is /home/alice/

# Absolute path
cat /home/alice/Documents/file.txt

# Relative path  
cat Documents/file.txt

# Using ..
cat ../bob/file.txt         # Goes to /home/bob/file.txt

# Using ~
cat ~/Documents/file.txt    # Goes to home directory
```

### When to Use Which?

**Absolute:**
- Scripts and automation
- Configuration files
- When location is important

**Relative:**
- Interactive shell work
- When in same directory tree
- For convenience

---

## Hidden Files and Directories

### Hidden Files in Linux

Files and directories starting with a dot (`.`) are hidden in Linux.

### Why Hidden Files?

**Purpose:**
- Configuration files
- Application settings
- User preferences
- Avoid clutter in home directory

**Not truly "hidden":**
- Just not shown by default in `ls`
- Security through obscurity (not real security)

### Common Hidden Files

**In Home Directory:**
```
~/.bashrc              # Bash configuration
~/.bash_history        # Command history
~/.ssh/                # SSH keys and config
~/.vimrc               # Vim configuration
~/.profile             # User profile
~/.config/             # Application configs
~/.local/              # User-specific data
~/.cache/              # Application cache
```

### Viewing Hidden Files

**List with ls:**
```bash
# Show all files (including hidden)
ls -a

# Long format with hidden files
ls -la

# Show almost all (excludes . and ..)
ls -A
```

**File Managers:**
- Press `Ctrl+H` to toggle visibility
- Menu option "Show Hidden Files"

### Creating Hidden Files

```bash
# Simply start filename with a dot
touch .myfile
mkdir .mydir

# Hide existing file by renaming
mv myfile .myfile
```

### Important Notes

**Backup Caution:**
- Don't forget hidden files when backing up
- Use `cp -a` or `rsync -a` to include hidden files

**Home Directory:**
- Most user configuration is in hidden files
- Deleting `.bashrc` can affect your shell

### Practical Example

```bash
# See all files in home
ls -la ~

# Count hidden files
ls -A | wc -l

# Find all hidden files
find ~ -name ".*" -maxdepth 1
```

---

## Symbolic Links (Symlinks)

### What are Symbolic Links?

A symbolic link (symlink) is a file that points to another file or directory - like a shortcut.

### Creating Symbolic Links

```bash
# Syntax
ln -s <target> <link_name>

# Examples
ln -s /usr/share/doc docs
ln -s /var/log/syslog mylog
ln -s ~/Documents/project.txt shortcut.txt
```

### Characteristics

**Symlink properties:**
- Small file (just stores path)
- Can point to files or directories
- Can cross file systems
- Shows as `lrwxrwxrwx` in `ls -l`
- Can point to non-existent targets (broken link)

**Example output:**
```bash
$ ls -l
lrwxrwxrwx 1 user group 15 Jan 10 mylink -> /etc/passwd
```

### Symbolic vs Hard Links

| Symbolic Link | Hard Link |
|---------------|-----------|
| Separate file | Same inode |
| Can cross filesystems | Same filesystem only |
| Can link directories | Files only |
| Breaks if target deleted | Remains valid |
| Shows target in ls -l | Looks like regular file |

### Use Cases

**System organization:**
```bash
# /lib often links to /usr/lib
/lib -> /usr/lib

# Python version management
/usr/bin/python -> /usr/bin/python3.10
```

**User convenience:**
```bash
# Quick access to deep directory
ln -s /var/www/html/mysite ~/mysite

# Access files in multiple locations
ln -s ~/Documents/important ~/Desktop/important
```

### Managing Symlinks

```bash
# Check if file is symlink
ls -l filename

# See target of symlink
readlink filename

# Remove symlink (not target!)
rm linkname

# Find broken symlinks
find -L . -type l
```

### Common Pitfall

```bash
# WRONG: Removes target file!
rm -rf $(readlink mylink)

# RIGHT: Removes only the link
rm mylink
```

---

## Hard Links

### What are Hard Links?

A hard link is an additional name for an existing file. Both names point to the same data on disk.

### Understanding Inodes

**Inode:**
- Data structure storing file information
- Every file has an inode number
- Inode stores: permissions, owner, timestamps, data location
- Filename is just a link to an inode

### Creating Hard Links

```bash
# Syntax
ln <target> <link_name>

# Example
ln original.txt hardlink.txt
```

After creating a hard link:
- Both files have the same inode number
- Same file content
- Same permissions
- Deleting one doesn't affect the other

### Verifying Hard Links

```bash
# Check inode numbers
ls -li

# Output example:
# 12345 -rw-r--r-- 2 user group 100 original.txt
# 12345 -rw-r--r-- 2 user group 100 hardlink.txt
# Same inode (12345), link count is 2
```

### Characteristics

**Hard Link Properties:**
- Must be on same file system
- Cannot link directories (except by root, rarely)
- Increases link count
- All links are equal (no "original")

**Link Count:**
- Number in `ls -l` output (after permissions)
- Shows how many names point to this inode
- File deleted only when link count reaches 0

### Use Cases

**Backup without duplicating:**
```bash
# Creates reference, not copy
ln /var/data/file.txt /backup/file.txt
# Uses same disk space, not double
```

**File system snapshots:**
- Copy-on-write file systems use hard links
- Incremental backups

### Hard Links vs Symbolic Links

```bash
# Hard link
ln file.txt hardlink.txt

# Symbolic link
ln -s file.txt symlink.txt

# Delete original
rm file.txt

# Result:
# hardlink.txt - still works (same data)
# symlink.txt - broken (dangling link)
```

### Finding Hard Links

```bash
# Find all hard links to a file
find / -inum <inode_number> 2>/dev/null

# Example:
# If file has inode 12345
find / -inum 12345
```

### Limitation

Hard links don't work across different:
- Partitions
- File systems
- Devices

Use symbolic links for these cases.

---

## File System Hierarchy Standard (FHS)

### What is FHS?

The Filesystem Hierarchy Standard (FHS) defines the directory structure and directory contents in Unix-like operating systems.

### Why FHS Matters

**Benefits:**
- **Consistency**: Similar layout across distributions
- **Predictability**: Know where to find things
- **Interoperability**: Software knows standard locations
- **Documentation**: Standard reference for everyone

### FHS Key Principles

**Separation of Concerns:**
1. **Shareable vs. Unshareable**
   - Shareable: Can be shared between systems (`/usr`, `/opt`)
   - Unshareable: System-specific (`/etc`, `/var/log`)

2. **Static vs. Variable**
   - Static: Doesn't change except by admin (`/bin`, `/lib`)
   - Variable: Changes during operation (`/var`, `/tmp`)

### FHS Directory Categories

**Root Hierarchy:**
```
/            # Primary hierarchy root
/bin         # Essential user commands
/boot        # Boot loader files
/dev         # Device files
/etc         # Host-specific system config
/home        # User home directories
/lib         # Essential shared libraries
/media       # Removable media mount points
/mnt         # Temporary mount points
/opt         # Add-on application packages
/proc        # Process information (virtual)
/root        # Root user home directory
/run         # Runtime data
/sbin        # Essential system binaries
/srv         # Service data
/sys         # System information (virtual)
/tmp         # Temporary files
/usr         # Secondary hierarchy (user programs)
/var         # Variable data
```

### /usr Hierarchy

**Secondary hierarchy for user programs:**
```
/usr/bin         # Non-essential user commands
/usr/include     # Standard include files
/usr/lib         # Libraries for /usr/bin
/usr/local       # Local hierarchy (third-level)
/usr/sbin        # Non-essential system binaries
/usr/share       # Architecture-independent data
/usr/src         # Source code
```

### /var Hierarchy

**Variable data:**
```
/var/cache       # Application cache data
/var/lib         # Variable state information
/var/local       # Variable data for /usr/local
/var/lock        # Lock files
/var/log         # Log files
/var/mail        # User mailboxes
/var/opt         # Variable data for /opt
/var/run         # Runtime data (often link to /run)
/var/spool       # Queued data (print, mail)
/var/tmp         # Temporary files preserved between reboots
```

### Compliance

**Most distributions follow FHS:**
- Debian/Ubuntu
- Red Hat/Fedora/CentOS
- SUSE/openSUSE

**Some variations:**
- Modern systems: `/bin` → `/usr/bin`
- Systemd: `/var/run` → `/run`

### Version

Current FHS version: 3.0 (June 2015)

Maintained by the Linux Foundation.

---

## File System Navigation Commands

### Essential Navigation Commands

Master these commands to move efficiently through the Linux file system.

### pwd - Print Working Directory

Shows your current location in the file system.

```bash
pwd
# Output: /home/alice/Documents
```

**Options:**
- `pwd -P` - Show physical path (resolve symlinks)
- `pwd -L` - Show logical path (default)

### cd - Change Directory

Move to different directories.

**Basic usage:**
```bash
cd /etc                  # Go to /etc
cd Documents             # Go to Documents (relative)
cd /home/alice/Music     # Absolute path
```

**Special shortcuts:**
```bash
cd                       # Go to home directory
cd ~                     # Also goes to home
cd -                     # Go to previous directory
cd ..                    # Go up one level
cd ../..                 # Go up two levels
cd ~username             # Go to another user's home
```

**Practical examples:**
```bash
# Navigate then go back
cd /var/log
cd -                     # Returns to previous location

# Go home from anywhere
cd ~

# Complex navigation
cd ../../etc/apache2     # Up two levels, then to /etc/apache2
```

### ls - List Directory Contents

Display files and directories.

**Common options:**
```bash
ls                       # List current directory
ls -l                    # Long format (detailed)
ls -a                    # Show all (including hidden)
ls -la                   # Long format + hidden
ls -lh                   # Human-readable sizes
ls -lt                   # Sort by modification time
ls -ltr                  # Reverse time sort (oldest first)
ls -R                    # Recursive listing
ls /etc                  # List specific directory
```

**Understanding ls -l output:**
```
-rw-r--r-- 1 alice users 1234 Jan 15 10:30 file.txt
│          │ │     │     │    │            │
│          │ │     │     │    │            └─ Filename
│          │ │     │     │    └─ Modification date/time
│          │ │     │     └─ Size in bytes
│          │ │     └─ Group
│          │ └─ Owner
│          └─ Number of hard links
└─ Permissions
```

### Combining Commands

```bash
# List and navigate
ls /etc && cd /etc

# Check where you are
pwd && ls -la

# Navigate and list
cd /var/log && ls -lh *.log
```

### Pro Tips

**Tab completion:**
- Press Tab to autocomplete paths
- Double Tab to see options

**History:**
- Use ↑/↓ arrows for command history
- `!$` - Last argument of previous command

---

## Finding Files - locate and find

### locate - Fast File Search

Uses a pre-built database to quickly find files by name.

**Basic usage:**
```bash
# Find files containing 'nginx'
locate nginx

# Case-insensitive search
locate -i readme

# Limit results
locate -n 10 config

# Count matches only
locate -c passwd
```

**Update the database:**
```bash
# Refresh locate database (requires root)
sudo updatedb

# Database stored in /var/lib/mlocate/
```

**Advantages:**
- Very fast
- Searches entire system

**Limitations:**
- Database may be outdated
- Shows files you can't access
- Only searches by filename

### find - Powerful File Search

Real-time search with many options.

**Basic syntax:**
```bash
find [path] [expression]
```

**Search by name:**
```bash
# Find file by exact name
find /home -name "file.txt"

# Case-insensitive
find /home -iname "readme*"

# Find all .txt files
find . -name "*.txt"

# Exclude certain names
find . -name "*.txt" ! -name "temp*"
```

**Search by type:**
```bash
# Find only files
find /var -type f

# Find only directories
find . -type d

# Find symbolic links
find . -type l
```

**Search by size:**
```bash
# Files larger than 100MB
find . -type f -size +100M

# Files smaller than 1KB
find . -type f -size -1k

# Files exactly 512 bytes
find . -type f -size 512c
```

**Search by time:**
```bash
# Modified in last 7 days
find . -mtime -7

# Modified more than 30 days ago
find . -mtime +30

# Accessed in last 24 hours
find . -atime -1

# Changed in last hour
find . -cmin -60
```

**Search by permissions:**
```bash
# Find files with 777 permissions
find . -perm 777

# Find SUID files
find / -perm -4000

# Find world-writable files
find . -perm -002
```

**Search by owner:**
```bash
# Files owned by alice
find /home -user alice

# Files owned by group developers
find /var -group developers
```

**Execute commands on results:**
```bash
# Delete all .tmp files
find . -name "*.tmp" -delete

# Show detailed info
find . -name "*.log" -exec ls -lh {} \;

# Copy files
find . -name "*.conf" -exec cp {} /backup/ \;

# Confirm before action
find . -name "*.bak" -ok rm {} \;
```

**Combining conditions:**
```bash
# AND condition (both must match)
find . -name "*.txt" -size +1M

# OR condition
find . -name "*.txt" -o -name "*.pdf"

# Complex: .log files > 10MB, modified in last week
find /var/log -name "*.log" -size +10M -mtime -7
```

### locate vs find

| locate | find |
|--------|------|
| Very fast | Slower |
| Database-based | Real-time search |
| Name only | Many search criteria |
| May be outdated | Always current |
| Entire system | Specific path |

---

## File Globbing and Wildcards

### What is Globbing?

Glob patterns (wildcards) allow you to match multiple filenames using special characters.

### Basic Wildcards

**Asterisk (`*`)** - Matches zero or more characters:
```bash
ls *.txt                 # All .txt files
ls file*                 # Files starting with "file"
ls *report*              # Files containing "report"
rm *.tmp                 # Remove all .tmp files
```

**Question Mark (`?`)** - Matches exactly one character:
```bash
ls file?.txt             # file1.txt, fileA.txt, but not file10.txt
ls ???.txt               # Files with 3-char names
ls report-?.pdf          # report-1.pdf, report-A.pdf
```

**Square Brackets (`[]`)** - Matches any one character inside brackets:
```bash
ls file[123].txt         # file1.txt, file2.txt, file3.txt
ls [A-Z]*.txt            # Files starting with uppercase letter
ls file[0-9].txt         # file0.txt through file9.txt
ls [!a-z]*               # Files NOT starting with lowercase
```

### Advanced Patterns

**Character Classes:**
```bash
ls [[:digit:]]*          # Files starting with digit
ls [[:alpha:]]*          # Files starting with letter
ls [[:alnum:]]*          # Files starting with letter or digit
ls *[[:upper:]].txt      # Files ending with uppercase before .txt
```

**Brace Expansion (`{}`):**
```bash
touch file{1..5}.txt     # Creates file1.txt through file5.txt
cp file.txt{,.bak}       # Copies file.txt to file.txt.bak
mkdir -p project/{src,bin,doc}  # Create multiple directories
mv *.{jpg,png} images/   # Move all jpg and png files
```

### Practical Examples

**Backup files:**
```bash
cp *.conf{,.backup}      # Add .backup to all .conf files
```

**Select specific files:**
```bash
ls report-202[3-4]-*.pdf # Reports from 2023 or 2024
ls chapter-[01][0-9].md  # chapter-00.md through chapter-19.md
```

**Exclude patterns:**
```bash
shopt -s extglob         # Enable extended globbing
ls !(*.txt)              # Everything except .txt files
rm !(important*)         # Remove all except files starting with "important"
```

**Range operations:**
```bash
rm temp{1..100}.log      # Remove temp1.log through temp100.log
mkdir week{01..52}       # Create week01 through week52
echo {A..Z}              # Print A through Z
```

### Hidden Files

**Important note:**
- `*` does NOT match hidden files (starting with `.`)
- Use `.*` to match hidden files
- Be careful: `rm .*` includes `.` and `..`!

```bash
ls -d .*                 # List hidden files (includes . and ..)
ls -d .[!.]*             # List hidden files (excludes . and ..)
ls -A                    # List all including hidden (safer)
```

### Case Sensitivity

**By default, globbing is case-sensitive:**
```bash
ls *.TXT                 # Only matches uppercase .TXT
ls *.txt                 # Only matches lowercase .txt
```

**Case-insensitive globbing:**
```bash
shopt -s nocaseglob      # Enable case-insensitive matching
ls *.txt                 # Matches .txt, .TXT, .Txt, etc.
shopt -u nocaseglob      # Disable
```

### Common Pitfalls

**Unquoted globs expand:**
```bash
# WRONG: if no matches, passes literal string
rm *.tmp

# SAFE: check first
ls *.tmp && rm *.tmp

# SAFER: use find
find . -name "*.tmp" -delete
```

**Spacing matters:**
```bash
ls * .txt                # Space = two arguments: * and .txt
ls *.txt                 # One pattern: all .txt files
```

---

## Working with Disk Space

### df - Disk Free Space

Shows disk space usage for file systems.

**Basic usage:**
```bash
# Show disk usage
df

# Human-readable format
df -h

# Show file system type
df -T

# Show inodes instead of blocks
df -i
```

**Example output:**
```bash
$ df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        50G   20G   28G  42% /
/dev/sda2       100G   75G   20G  79% /home
tmpfs           4.0G  1.2M  4.0G   1% /run
```

**Useful options:**
```bash
# Specific filesystem
df -h /home

# Exclude certain types
df -h -x tmpfs -x devtmpfs

# Total only
df -h --total
```

### du - Disk Usage

Shows space used by files and directories.

**Basic usage:**
```bash
# Current directory size
du -sh .

# All files in directory
du -ah

# Subdirectory sizes
du -h --max-depth=1

# Sort by size
du -h | sort -hr
```

**Common examples:**
```bash
# Find largest directories
du -h /home | sort -hr | head -10

# Size of specific directory
du -sh /var/log

# Include only specific file types
du -ch **/*.log

# Exclude certain files
du -h --exclude="*.tmp"
```

**Understanding output:**
```bash
$ du -sh *
4.0K    file.txt
120M    videos/
2.5G    projects/
800K    documents/
```

### Finding Large Files

**Combine find and du:**
```bash
# Files larger than 100MB
find . -type f -size +100M -exec du -h {} \; | sort -hr

# Top 10 largest files
find . -type f -exec du -h {} \; | sort -hr | head -10

# Large files modified recently
find . -type f -size +50M -mtime -30 -exec ls -lh {} \;
```

**Using du efficiently:**
```bash
# Find large directories
du -h --max-depth=2 / 2>/dev/null | sort -hr | head -20

# Specific directory analysis
du -ah /var | sort -hr | head -20
```

### ncdu - Interactive Disk Usage

If available, `ncdu` provides interactive navigation:

```bash
# Install on Debian/Ubuntu
sudo apt install ncdu

# Use ncdu
ncdu /home

# Navigate with arrow keys
# Press 'd' to delete
# Press 'q' to quit
```

### Checking Inodes

**What are inodes?**
- Data structures representing files
- Limited number per filesystem
- Can run out even with disk space available

```bash
# Check inode usage
df -i

# Find directories with many files
find / -xdev -printf '%h\n' | sort | uniq -c | sort -k 1 -n
```

### Quick Disk Space Checks

```bash
# Is disk full?
df -h | grep -E '(9[0-9]|100)%'

# Where's the space going?
du -h --max-depth=1 / 2>/dev/null | sort -hr | head

# Clean up package cache (Debian/Ubuntu)
sudo apt clean

# Remove old logs
sudo journalctl --vacuum-time=7d
```

### Monitoring Fill Rate

```bash
# Watch disk space over time
watch -n 60 df -h

# Alert if over 90%
df -h | awk '$5+0 > 90 {print $0}'
```

---

## File System Mounting

### What is Mounting?

Mounting attaches a file system to a directory in the Linux directory tree, making its contents accessible.

### mount Command

Display and manage mounted file systems.

**View all mounts:**
```bash
# Show all mounted filesystems
mount

# Show in list format
mount -l

# Show specific type
mount -t ext4

# Show human-readable
df -h
```

**Mount a filesystem:**
```bash
# Basic syntax
mount [options] <device> <mount_point>

# Example: mount USB drive
sudo mount /dev/sdb1 /mnt/usb

# Mount with filesystem type
sudo mount -t vfat /dev/sdb1 /mnt/usb

# Mount with options
sudo mount -o ro /dev/sdb1 /mnt/usb  # read-only
```

### Common Mount Options

**Permission options:**
```bash
ro              # Read-only
rw              # Read-write (default)
noexec          # Prevent execution of binaries
nosuid          # Ignore SUID/SGID bits
nodev           # Don't interpret character/block devices
```

**Other options:**
```bash
auto            # Can be mounted with mount -a
noauto          # Won't be mounted with mount -a
user            # Allow ordinary user to mount
defaults        # rw,suid,dev,exec,auto,nouser,async
```

**Example usage:**
```bash
# Mount read-only
sudo mount -o ro /dev/sdb1 /mnt/backup

# Mount with multiple options
sudo mount -o noexec,nosuid,nodev /dev/sdb1 /mnt/untrusted
```

### umount - Unmount Filesystems

```bash
# Unmount by mount point
sudo umount /mnt/usb

# Unmount by device
sudo umount /dev/sdb1

# Force unmount (use carefully!)
sudo umount -f /mnt/usb

# Lazy unmount (detach now, cleanup when possible)
sudo umount -l /mnt/usb
```

**Can't unmount? Check usage:**
```bash
# See what's using the mountpoint
lsof /mnt/usb

# Or use fuser
fuser -m /mnt/usb

# Kill processes using it
fuser -km /mnt/usb
```

### /etc/fstab - Automatic Mounting

Configuration file for filesystems to mount at boot.

**Format:**
```
<device> <mount_point> <type> <options> <dump> <pass>
```

**Example /etc/fstab:**
```
# <device>      <mount>      <type>  <options>       <dump> <pass>
/dev/sda1       /            ext4    defaults        0      1
/dev/sda2       /home        ext4    defaults        0      2
/dev/sdb1       /mnt/data    ext4    defaults        0      0
UUID=xxxx       /mnt/backup  ext4    defaults        0      0
```

**Field meanings:**
- **device**: Device name or UUID
- **mount_point**: Where to mount
- **type**: Filesystem type (ext4, vfat, ntfs, etc.)
- **options**: Mount options (defaults, ro, noexec, etc.)
- **dump**: Backup utility dump (0=no, 1=yes)
- **pass**: fsck order (0=skip, 1=first, 2=after root)

**Test fstab changes:**
```bash
# Mount everything in fstab
sudo mount -a

# Check for errors without mounting
sudo mount -a --fake
```

### findmnt - Modern Mount Viewer

```bash
# Tree view of mounts
findmnt

# List specific mountpoint
findmnt /home

# Show by source device
findmnt /dev/sda1

# JSON output
findmnt --json
```

### UUID vs Device Names

**Problem with /dev/sdX:**
- Names can change between reboots
- Adding/removing drives changes names

**Solution: Use UUID:**
```bash
# Find UUID
sudo blkid /dev/sda1

# Use in fstab
UUID=abc123-def456  /mnt/data  ext4  defaults  0  0
```

### Common Mounting Scenarios

**Mount ISO file:**
```bash
sudo mount -o loop disk.iso /mnt/iso
```

**Mount network share (NFS):**
```bash
sudo mount -t nfs server:/share /mnt/nfs
```

**Mount Windows share (CIFS):**
```bash
sudo mount -t cifs //server/share /mnt/windows -o username=user
```

**Remount with different options:**
```bash
# Remount as read-only
sudo mount -o remount,ro /mount/point
```

---

## File System Maintenance

### fsck - File System Check

Checks and repairs file system errors. Similar to Windows' CHKDSK.

**Important:**
⚠️ **NEVER run fsck on mounted filesystem!** Can cause severe data corruption.

**Basic usage:**
```bash
# Check file system (unmount first!)
sudo umount /dev/sda1
sudo fsck /dev/sda1

# Automatic repair
sudo fsck -y /dev/sda1

# Check without fixing
sudo fsck -n /dev/sda1

# Force check even if appears clean
sudo fsck -f /dev/sda1

# Verbose output
sudo fsck -V /dev/sda1
```

**For root filesystem:**
- Schedule check on next reboot:
```bash
sudo touch /forcefsck
sudo reboot
```

- Or use shutdown:
```bash
sudo shutdown -F -r now
```

### Checking Disk Health

**SMART data (for hard drives):**
```bash
# Install smartmontools
sudo apt install smartmontools

# Check disk health
sudo smartctl -H /dev/sda

# Detailed SMART info
sudo smartctl -a /dev/sda

# Run short test
sudo smartctl -t short /dev/sda
```

**Check for bad blocks:**
```bash
# Non-destructive read-only test
sudo badblocks -sv /dev/sda1

# Non-destructive read-write test (safer)
sudo badblocks -nsv /dev/sda1

# Destructive write test (ERASES all data!)
sudo badblocks -wsv /dev/sda1
```

### Disk Performance Testing

**Read speed:**
```bash
# Test disk read speed
sudo hdparm -tT /dev/sda

# Example output:
# Timing cached reads:   12 MB in  2.00 seconds = 6.00 MB/sec
# Timing buffered disk reads: 100 MB in 3.00 seconds = 33.33 MB/sec
```

**Using dd for benchmarks:**
```bash
# Write test (1GB file)
dd if=/dev/zero of=testfile bs=1M count=1024 oflag=direct

# Read test
dd if=testfile of=/dev/null bs=1M count=1024 iflag=direct
```

### File System Optimization

**ext4 tuning:**
```bash
# View filesystem parameters
sudo tune2fs -l /dev/sda1

# Set maximum mount count before fsck
sudo tune2fs -c 30 /dev/sda1

# Set filesystem label
sudo tune2fs -L "MyData" /dev/sda1

# Enable/disable journaling
sudo tune2fs -O ^has_journal /dev/sda1  # disable
sudo tune2fs -O has_journal /dev/sda1   # enable

# Set reserved blocks percentage
sudo tune2fs -m 1 /dev/sda1  # 1% (default is 5%)
```

### Monitoring File System

**iostat - I/O statistics:**
```bash
# Install sysstat package
sudo apt install sysstat

# Show I/O stats
iostat

# Continuous monitoring (every 2 seconds)
iostat -x 2

# Specific device
iostat -x /dev/sda 2
```

**iotop - I/O by process:**
```bash
# Install iotop
sudo apt install iotop

# Run iotop
sudo iotop

# Show only active processes
sudo iotop -o
```

### Cleanup and Maintenance

**Remove old kernels (Ubuntu/Debian):**
```bash
# List installed kernels
dpkg --list | grep linux-image

# Remove old kernels (keeps current and one previous)
sudo apt autoremove --purge
```

**Clean package cache:**
```bash
# Debian/Ubuntu
sudo apt clean
sudo apt autoclean

# Red Hat/CentOS
sudo yum clean all

# Check cache size
du -sh /var/cache/apt
```

**Clean old logs:**
```bash
# Using journalctl
sudo journalctl --vacuum-time=7d  # Keep only 7 days
sudo journalctl --vacuum-size=100M  # Keep max 100MB

# Manually clean log files
sudo find /var/log -type f -name "*.log" -mtime +30 -delete
```

**Find and remove duplicate files:**
```bash
# Install fdupes
sudo apt install fdupes

# Find duplicates
fdupes -r /home/user

# Delete duplicates (interactive)
fdupes -rd /home/user
```

### Scheduled Maintenance

**Create maintenance script:**
```bash
#!/bin/bash
# /usr/local/bin/disk-maintenance.sh

# Clean package cache
apt clean

# Remove old logs
journalctl --vacuum-time=30d

# Update locate database
updatedb

# Check disk usage
df -h | mail -s "Disk Usage Report" admin@example.com
```

**Schedule with cron:**
```bash
# Edit root crontab
sudo crontab -e

# Run weekly on Sunday at 2 AM
0 2 * * 0 /usr/local/bin/disk-maintenance.sh
```

---

## File System Best Practices

### Organization Best Practices

**Keep home directory organized:**
```bash
~/
├── Documents/
│   ├── Work/
│   ├── Personal/
│   └── Projects/
├── Downloads/
├── Pictures/
├── Scripts/
└── bin/          # Personal executables
```

**Use descriptive names:**
- Good: `project_report_2024.pdf`
- Bad: `doc1.pdf`, `untitled.pdf`

**Follow naming conventions:**
- Avoid spaces (use `_` or `-`)
- Use lowercase for consistency
- Be descriptive but concise
- Use dates in ISO format: `YYYY-MM-DD`

### Security Best Practices

**Protect sensitive data:**
```bash
# Restrict permissions on private files
chmod 600 ~/.ssh/id_rsa
chmod 700 ~/.ssh

# Don't leave sensitive data in /tmp
# Use secure deletion when needed
shred -u sensitive_file.txt
```

**Regular backups:**
```bash
# Create backup directory structure
/backup/
├── daily/
├── weekly/
└── monthly/

# Use rsync for backups
rsync -av --delete /home/user/ /backup/daily/
```

**Mount external drives safely:**
```bash
# Mount with restrictive options
sudo mount -o noexec,nosuid,nodev /dev/sdb1 /mnt/external
```

### Performance Best Practices

**Use appropriate file systems:**
- **ext4**: General purpose, reliable
- **XFS**: Large files, high performance
- **Btrfs**: Snapshots, compression
- **F2FS**: Flash storage (SSD, SD cards)

**Partition strategy:**
```
/boot       500MB      # Boot files
/           20-50GB    # System files
/home       Remaining  # User data
swap        1-2× RAM   # Swap space
```

**Separate partitions benefits:**
- Root full doesn't affect /home
- Easier to reinstall OS
- Different filesystem types
- Better security (mount options)

**SSD optimization:**
```bash
# Enable TRIM in fstab
UUID=xxx / ext4 defaults,noatime,discard 0 1

# Or run fstrim weekly
sudo fstrim -av

# Add to cron
echo "0 2 * * 0 /sbin/fstrim -av" | sudo tee -a /etc/crontab
```

### Maintenance Best Practices

**Regular monitoring:**
```bash
# Weekly disk space check
df -h | grep -E '(9[0-9]|100)%'

# Monitor inode usage
df -i | grep -E '(9[0-9]|100)%'

# Check SMART status monthly
sudo smartctl -H /dev/sda
```

**Log rotation:**
```bash
# Ensure logrotate is configured
ls /etc/logrotate.d/

# Manual log rotation if needed
sudo logrotate -f /etc/logrotate.conf
```

**Cleanup schedule:**
- **Daily**: Empty trash, clean /tmp
- **Weekly**: Package cache, old logs
- **Monthly**: Old kernels, unused packages
- **Quarterly**: Deep storage analysis

### Backup Best Practices

**3-2-1 Rule:**
- **3** copies of data
- **2** different media types
- **1** off-site backup

**Automation:**
```bash
#!/bin/bash
# Automated backup script

BACKUP_DIR="/backup/$(date +%Y-%m-%d)"
mkdir -p "$BACKUP_DIR"

# Backup important directories
rsync -av /home/user/Documents/ "$BACKUP_DIR/Documents/"
rsync -av /etc/ "$BACKUP_DIR/etc/"

# Create archive
tar -czf "$BACKUP_DIR.tar.gz" "$BACKUP_DIR"
rm -rf "$BACKUP_DIR"

# Keep only last 7 backups
find /backup -name "*.tar.gz" -mtime +7 -delete
```

### Documentation Practices

**Document your setup:**
```bash
# Keep notes in home directory
~/SETUP.md
~/README.md

# Document mount points
cat /etc/fstab > ~/fstab.backup.txt

# List installed packages
dpkg --get-selections > ~/installed-packages.txt

# Save partition layout
sudo fdisk -l > ~/partition-layout.txt
```

### Recovery Preparation

**Bootable rescue USB:**
- Keep updated rescue/live USB
- Test it periodically
- Include important tools

**Emergency contacts file:**
```bash
# ~/RECOVERY.md
# Important paths and commands for emergencies
# Backup location: /backup
# Important data: /home/user/Documents
# Config files: /etc
# Restore command: rsync -av /backup/latest/ /home/user/
```

**Test recovery procedures:**
- Practice restoring from backup
- Test booting from rescue media
- Verify backup integrity regularly

### Final Tips

1. **Never work as root** unless necessary
2. **Test commands** on non-critical data first
3. **Keep backups** of important files before major changes
4. **Read man pages** when unsure: `man command`
5. **Use version control** (git) for important files
6. **Document changes** you make to system
7. **Stay updated** with system and security patches
8. **Monitor disk health** proactively
9. **Clean regularly** to prevent disk full issues
10. **Learn from mistakes** and improve procedures
