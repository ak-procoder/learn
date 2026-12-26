---
title: "Command Line Essentials"
summary: "Comprehensive guide to bash shell, essential commands, text processing, and command-line utilities"
duration: 300
order: 4
---

# Command Line Essentials

## Introduction to the Command Line

### What is the Command Line?

The command line (or terminal) is a text-based interface for interacting with your Linux system.

### Why Use Command Line?

**Advantages:**
- **Powerful**: Access all system features
- **Efficient**: Faster than GUI for many tasks
- **Scriptable**: Automate repetitive tasks
- **Remote**: Work on servers without GUI
- **Precise**: Exact control over operations

### Terminal vs Shell

**Terminal:**
- Application that provides text interface
- Examples: GNOME Terminal, Konsole, xterm

**Shell:**
- Program that interprets commands
- Examples: bash, zsh, fish
- bash is the default on most Linux systems

### Opening the Terminal

**Keyboard shortcut:**
- `Ctrl + Alt + T` (most distributions)
- `Ctrl + `backtick (in some terminals)

**From menu:**
- Applications → System Tools → Terminal
- Search for "Terminal"

### Your First Commands

```bash
# Print working directory
pwd

# List files
ls

# Print something
echo "Hello, Linux!"

# Get help
man ls
```

---

## Command Structure and Syntax

### Basic Command Structure

```bash
command [options] [arguments]
```

**Components:**
- **command**: The program to run
- **options**: Modify command behavior (optional)
- **arguments**: What the command acts on (optional)

### Examples

```bash
# Command only
ls

# Command with argument
ls /home

# Command with option
ls -l

# Command with option and argument
ls -l /home

# Multiple options
ls -la /home

# Long format options
ls --all --human-readable
```

### Option Formats

**Short options:**
- Single dash `-` followed by single letter
- Can be combined: `-la` = `-l -a`
- Example: `ls -l`, `rm -rf`

**Long options:**
- Double dash `--` followed by word
- Cannot be combined
- Example: `ls --all`, `grep --ignore-case`

### Arguments

**Single argument:**
```bash
cat file.txt
```

**Multiple arguments:**
```bash
cp file1.txt file2.txt /backup/
```

**Wildcards:**
```bash
rm *.txt
ls file?.txt
```

### Getting Help

```bash
# Manual page
man command

# Built-in help
command --help

# Short description
whatis command

# Search man pages
apropos keyword
```

---

## The Bash Shell

### What is Bash?

Bash (Bourne Again Shell) is the default command-line interpreter on most Linux distributions.

### Shell Prompt

The prompt shows information and waits for input:

```bash
user@hostname:~$
```

Components:
- `user` - Current username
- `hostname` - Computer name
- `~` - Current directory (~ means home)
- `$` - Regular user (`#` for root)

### Environment Variables

**Common variables:**
```bash
# View variable
echo $HOME        # Your home directory
echo $USER        # Your username
echo $PATH        # Command search paths
echo $SHELL       # Current shell

# Set variable
MYVAR="Hello"
echo $MYVAR

# Export for subprocesses
export MYVAR="Hello"
```

### PATH Variable

Directories where shell looks for commands:

```bash
# View PATH
echo $PATH
# Output: /usr/local/bin:/usr/bin:/bin

# Add to PATH temporarily
export PATH=$PATH:/new/directory

# Add permanently (in ~/.bashrc)
echo 'export PATH=$PATH:/new/directory' >> ~/.bashrc
```

### Shell Configuration Files

**Login shells:**
- `/etc/profile` - System-wide
- `~/.bash_profile` - User-specific
- `~/.profile` - Alternative

**Interactive shells:**
- `/etc/bash.bashrc` - System-wide
- `~/.bashrc` - User-specific (most common)

### Useful Bash Features

**Tab completion:**
- Press Tab to autocomplete
- Double Tab to see options

**Command history:**
- ↑/↓ arrows to navigate history
- `history` - View command history
- `!n` - Run command number n
- `!!` - Run last command

**Keyboard shortcuts:**
- `Ctrl+C` - Cancel current command
- `Ctrl+D` - Exit shell
- `Ctrl+L` - Clear screen
- `Ctrl+A` - Move to line start
- `Ctrl+E` - Move to line end

---

## Viewing File Contents - cat

### cat - Concatenate and Display Files

Display file contents or combine multiple files.

### Basic Usage

```bash
# Display file
cat file.txt

# Display multiple files
cat file1.txt file2.txt

# Display with line numbers
cat -n file.txt

# Display non-printing characters
cat -A file.txt
```

### Common Options

**Line numbers:**
```bash
cat -n file.txt        # Number all lines
cat -b file.txt        # Number non-blank lines
```

**Show special characters:**
```bash
cat -A file.txt        # Show all
cat -v file.txt        # Show non-printing
cat -e file.txt        # Show line ends with $
cat -t file.txt        # Show tabs as ^I
```

### Combining Files

```bash
# Concatenate files into new file
cat file1.txt file2.txt > combined.txt

# Append to existing file
cat file3.txt >> combined.txt

# Concatenate with separator
cat file1.txt <(echo "---") file2.txt
```

### Creating Files

```bash
# Create file with content
cat > newfile.txt
Type content here
Press Ctrl+D to save

# Here document
cat > config.txt << EOF
Setting1=value1
Setting2=value2

---

## Viewing Files - less and more

### less - View Files Page by Page

Interactive file viewer, better than `more`.

### Basic Usage

```bash
# View file
less file.txt

# View command output
command | less
```

### Navigation in less

**Moving:**
- `Space` or `f` - Forward one page
- `b` - Backward one page
- `Down arrow` or `Enter` - Forward one line
- `Up arrow` - Backward one line
- `g` - Go to beginning
- `G` - Go to end

**Searching:**
- `/pattern` - Search forward
- `?pattern` - Search backward
- `n` - Next match
- `N` - Previous match

**Other:**
- `q` - Quit
- `h` - Help
- `=` - Show file info

### Useful Options

```bash
# Show line numbers
less -N file.txt

# Don't clear screen on exit
less -X file.txt

# Ignore case in searches
less -i file.txt

# Combine options
less -NiX file.txt
```

### more - Simpler Pager

Older pager, less feature-rich than `less`.

```bash
# View file
more file.txt

# Space - next page
# Enter - next line
# q - quit
```

### When to Use Each

- **less**: Interactive viewing, large files, searching
- **cat**: Quick viewing, small files, piping
- **more**: Basic paging (use less instead)

**Remember**: "less is more than more"

---

## head and tail Commands

### head - View File Beginning

Display the first lines of a file.

### Basic Usage

```bash
# First 10 lines (default)
head file.txt

# First 5 lines
head -n 5 file.txt
head -5 file.txt

# First 20 bytes
head -c 20 file.txt

# Multiple files
head file1.txt file2.txt
```

### tail - View File End

Display the last lines of a file.

### Basic Usage

```bash
# Last 10 lines (default)
tail file.txt

# Last 20 lines
tail -n 20 file.txt
tail -20 file.txt

# Last 50 bytes
tail -c 50 file.txt
```

### Following Files (tail -f)

Monitor files in real-time (great for logs):

```bash
# Follow file (watch for new lines)
tail -f /var/log/syslog

# Follow with line count
tail -n 50 -f /var/log/syslog

# Follow multiple files
tail -f /var/log/*.log
```

Press `Ctrl+C` to stop following.

### Practical Examples

```bash
# First 100 lines of log
head -100 /var/log/syslog

# Last 50 lines of log
tail -50 /var/log/syslog

# Watch live log
tail -f /var/log/apache2/access.log

# Show last 20 lines, then follow
tail -20 -f app.log

# Skip first 10 lines, show rest
tail -n +11 file.txt
```

### Combining head and tail

```bash
# Lines 11-20 (skip 10, show next 10)
tail -n +11 file.txt | head -10

# Middle section of large file
head -100 file.txt | tail -50
```

---

## File Operations - touch, mkdir, rm

### touch - Create or Update Files

```bash
# Create empty file
touch newfile.txt

# Create multiple files
touch file1.txt file2.txt file3.txt

# Update timestamp
touch existing.txt
```

### mkdir - Create Directories

```bash
# Create directory
mkdir mydir

# Create multiple directories
mkdir dir1 dir2 dir3

# Create parent directories
mkdir -p path/to/deep/directory

# Set permissions while creating
mkdir -m 755 mydir
```

### rm - Remove Files/Directories

**Caution**: Deleted files cannot be recovered!

```bash
# Remove file
rm file.txt

# Remove multiple files
rm file1.txt file2.txt

# Interactive mode (confirm each)
rm -i file.txt

# Remove directory and contents
rm -r directory/

# Force remove (no confirmation)
rm -f file.txt

# Combine recursive + force
rm -rf directory/

# Remove empty directory only
rmdir emptydir
```

### Safe Practices

```bash
# ALWAYS check before removing
ls directory/
rm -r directory/

# Use -i for important files
rm -i *.txt

# Never use rm -rf / (destroys system!)
```

---

## Copying and Moving - cp, mv

### cp - Copy Files

```bash
# Copy file
cp source.txt destination.txt

# Copy to directory
cp file.txt /backup/

# Copy multiple files
cp file1.txt file2.txt /backup/

# Copy directory recursively
cp -r sourcedir/ destdir/

# Preserve attributes (permissions, timestamps)
cp -p file.txt backup.txt

# Copy with confirmation
cp -i file.txt existing.txt

# Verbose output
cp -v file.txt /backup/
```

### mv - Move/Rename Files

```bash
# Rename file
mv oldname.txt newname.txt

# Move file
mv file.txt /new/location/

# Move multiple files
mv file1.txt file2.txt /destination/

# Move directory
mv olddir/ newdir/

# Confirm before overwriting
mv -i source.txt dest.txt

# Don't overwrite existing
mv -n files* /destination/
```

### Practical Examples

```bash
# Backup file before editing
cp important.txt important.txt.bak

# Copy with date
cp file.txt file.txt.$(date +%Y%m%d)

# Move all .txt files
mv *.txt documents/

# Rename with pattern
for file in *.jpeg; do mv "$file" "${file%.jpeg}.jpg"; done
```

---

## grep - Pattern Searching

### grep - Search Text Patterns

Search for patterns in files or output.

### Basic Usage

```bash
# Search for pattern in file
grep "pattern" file.txt

# Search in multiple files
grep "error" *.log

# Search recursively in directory
grep -r "TODO" project/

# Case-insensitive search
grep -i "error" log.txt
```

### Common Options

```bash
# Show line numbers
grep -n "pattern" file.txt

# Count matches
grep -c "error" log.txt

# Invert match (lines NOT containing pattern)
grep -v "debug" log.txt

# Show only matching part
grep -o "error.*" log.txt

# Show context (before/after lines)
grep -A 3 "error" log.txt  # 3 lines after
grep -B 2 "error" log.txt  # 2 lines before
grep -C 5 "error" log.txt  # 5 lines before and after
```

### Regular Expressions

```bash
# Beginning of line
grep "^Error" log.txt

# End of line
grep "failed$" log.txt

# Any character
grep "er.or" file.txt

# Multiple characters
grep "err*" file.txt

# Character range
grep "[0-9]" file.txt

# Extended regex
grep -E "error|warning|critical" log.txt
```

### Practical Examples

```bash
# Find IP addresses
grep -E "[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}" log.txt

# Find emails
grep -E "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" file.txt

# Find errors in logs
grep -i "error\|fail\|critical" /var/log/syslog

# Search code for function
grep -rn "function myFunc" src/
```

---

## Text Processing - sed and awk

### sed - Stream Editor

Perform text transformations.

### Basic sed Usage

```bash
# Substitute first occurrence
sed 's/old/new/' file.txt

# Substitute all occurrences
sed 's/old/new/g' file.txt

# Edit file in-place
sed -i 's/old/new/g' file.txt

# Edit with backup
sed -i.bak 's/old/new/g' file.txt
```

### sed Examples

```bash
# Delete lines containing pattern
sed '/pattern/d' file.txt

# Delete lines 2-5
sed '2,5d' file.txt

# Print only matching lines
sed -n '/pattern/p' file.txt

# Replace only on specific line
sed '3s/old/new/' file.txt

# Multiple operations
sed -e 's/foo/bar/g' -e 's/hello/hi/g' file.txt
```

### awk - Pattern Scanning

Powerful text processing language.

### Basic awk Usage

```bash
# Print specific columns
awk '{print $1}' file.txt      # First column
awk '{print $1, $3}' file.txt  # First and third

# With field separator
awk -F: '{print $1}' /etc/passwd

# Print lines matching pattern
awk '/pattern/' file.txt

# Combination
awk '/error/ {print $1, $4}' log.txt
```

### awk Examples

```bash
# Sum column
awk '{sum += $1} END {print sum}' numbers.txt

# Calculate average
awk '{sum+=$1; count++} END {print sum/count}' data.txt

# Print if column value matches
awk '$3 > 100' file.txt

# Format output
awk '{printf "Name: %s, Age: %d\n", $1, $2}' file.txt

# Count lines
awk 'END {print NR}' file.txt
```

---

## sort and uniq Commands

Sort and remove duplicate lines from files.

### sort - Sort Lines

```bash
# Sort file alphabetically
sort file.txt

# Sort numerically
sort -n numbers.txt

# Sort in reverse
sort -r file.txt

# Sort by column (field)
sort -k 2 file.txt

# Sort and remove duplicates
sort -u file.txt

# Ignore case
sort -f file.txt
```

### uniq - Remove Duplicates

**Note**: uniq only removes adjacent duplicates. Sort first!

```bash
# Remove adjacent duplicates  
uniq file.txt

# Count occurrences
uniq -c file.txt

# Show only duplicates
uniq -d file.txt

# Show only unique lines
uniq -u file.txt
```

### Practical Examples

```bash
# Sort and remove duplicates
sort file.txt | uniq

# Count word frequency
tr ' ' '\n' < file.txt | sort | uniq -c | sort -rn

# Find duplicate IPs in log
awk '{print $1}' access.log | sort | uniq -d
```

---

## cut and paste Commands

Extract and merge columns from files.

### cut - Extract Columns

```bash
# Extract characters 1-10
cut -c 1-10 file.txt

# Extract fields (default delimiter: TAB)
cut -f 1,3 file.txt

# Custom delimiter
cut -d ',' -f 2 file.csv

# Extract from position to end
cut -c 5- file.txt

# Multiple ranges
cut -d ':' -f 1,3-5 /etc/passwd
```

### paste - Merge Files

```bash
# Merge files side by side
paste file1.txt file2.txt

# Custom delimiter
paste -d ',' file1.txt file2.txt

# Serial mode (one file after another)
paste -s file.txt
```

### Examples

```bash
# Extract usernames from /etc/passwd
cut -d: -f1 /etc/passwd

# Combine columns from two files
paste -d ',' names.txt ages.txt
```

---

## find Command - Advanced

Advanced file finding techniques.

### Find by Multiple Criteria

```bash
# .txt files larger than 1MB
find . -name "*.txt" -size +1M

# Modified in last 7 days, owned by user
find /home -mtime -7 -user alice

# Files with specific permissions
find . -type f -perm 644

# Executable files
find /usr/bin -type f -executable
```

### Execute Actions on Results

```bash
# Delete found files
find . -name "*.tmp" -delete

# Execute command on each file
find . -name "*.log" -exec gzip {} \;

# Confirm before executing
find . -name "*.bak" -ok rm {} \;

# Use with xargs (more efficient)
find . -name "*.txt" | xargs wc -l
```

### Complex Searches

```bash
# OR condition
find . \( -name "*.txt" -o -name "*.md" \)

# AND with NOT
find . -name "*.log" ! -path "*/archive/*"

# By inode number
find . -inum 12345
```

---

## Compression - tar and gzip

Archiving and compressing files.

### tar - Archive Files

```bash
# Create archive
tar -cvf archive.tar directory/

# Extract archive
tar -xvf archive.tar

# List contents
tar -tvf archive.tar

# Create compressed (.tar.gz)
tar -czvf archive.tar.gz directory/

# Extract compressed
tar -xzvf archive.tar.gz

# Extract to specific directory
tar -xzvf archive.tar.gz -C /destination/
```

### gzip / gunzip - Compress Files

```bash
# Compress file (replaces original)
gzip file.txt           # Creates file.txt.gz

# Decompress
gunzip file.txt.gz

# Keep original
gzip -c file.txt > file.txt.gz

# Compress recursively
gzip -r directory/

# View compressed without extracting
zcat file.txt.gz
zless file.txt.gz
```

### Common Tasks

```bash
# Backup directory
tar -czvf backup-$(date +%Y%m%d).tar.gz ~/Documents/

# Extract single file
tar -xzvf archive.tar.gz path/to/file

# Compress multiple directories
tar -czvf backup.tar.gz dir1/ dir2/ dir3/
```

---

## zip and unzip Commands

Working with ZIP archives.

### zip - Create ZIP Archives

```bash
# Create zip file
zip archive.zip file1.txt file2.txt

# Zip directory recursively
zip -r archive.zip directory/

# Add to existing archive
zip -u archive.zip newfile.txt

# Encrypt with password
zip -e secure.zip sensitive.txt

# Compression level (0-9)
zip -9 archive.zip file.txt      # Maximum compression

# Exclude files
zip -r archive.zip dir/ -x "*.tmp"
```

### unzip - Extract ZIP Files

```bash
# Extract all files
unzip archive.zip

# Extract to directory
unzip archive.zip -d /destination/

# List contents without extracting
unzip -l archive.zip

# Extract specific file
unzip archive.zip path/to/file.txt

# Overwrite without prompting
unzip -o archive.zip

# Extract quietly
unzip -q archive.zip
```

### Practical Examples

```bash
# Backup logs to zip
zip -r logs-backup.zip /var/log/

# Extract with timestamp preservation
unzip -X archive.zip

# Test zip integrity
unzip -t archive.zip
```

---

## Process Viewing - ps

View and manage running processes.

### ps - Process Status

```bash
# Show your processes
ps

# Show all processes
ps aux

# Show process tree
ps auxf

# Show by user
ps aux | grep username

# Custom format
ps -eo pid,user,cmd,%mem,%cpu --sort=-%mem

# Show threads
ps -eLf
```

### Understanding ps aux Output

```
USER  PID %CPU %MEM    VSZ   RSS TTY STAT START TIME COMMAND
root    1  0.0  0.1 225680  9156 ?   Ss   00:00 0:01 /sbin/init
```

**Columns:**
- USER - Process owner
- PID - Process ID
- %CPU - CPU usage
- %MEM - Memory usage
- VSZ - Virtual memory size
- RSS - Resident set size (actual RAM)
- TTY - Terminal
- STAT - State (R=running, S=sleeping, Z=zombie)
- START - Start time
- TIME - CPU time used
- COMMAND - Command name

### Useful ps Commands

```bash
# Top memory consumers
ps aux --sort=-%mem | head

# Top CPU consumers
ps aux --sort=-%cpu | head

# Find specific process
ps aux | grep nginx

# Process by PID
ps -p 1234 -o pid,user,cmd
```

---

## Process Monitoring - top and htop

Interactive process monitoring.

### top - Process Monitor

```bash
# Launch top
top

# Refresh every 2 seconds
top -d 2

# Show specific user's processes
top -u username

# Batch mode (for logging)
top -b -n 1
```

### top Interactive Commands

**While running:**
- `q` - Quit
- `k` - Kill process (enter PID)
- `r` - Renice (change priority)
- `M` - Sort by memory
- `P` - Sort by CPU
- `1` - Show individual CPUs
- `h` - Help
- `spacespace` - Refresh now

### htop - Better top

More user-friendly alternative (install separately):

```bash
# Install htop
sudo apt install htop

# Run htop
htop
```

**htop features:**
- Mouse support
- Color-coded
- Easy kill/renice
- Tree view (F5)
- Filter (F4)
- Search (F3)

### Practical Monitoring

```bash
# Watch specific process
top -p 1234

# Save top output to file
top -b -n 10 > top-log.txt

# Monitor every 1 second
top -d 1
```

---

## Process Management - kill

Terminate and signal processes.

### kill - Send Signals to Processes

```bash
# Terminate process (SIGTERM)
kill 1234

# Force kill (SIGKILL)
kill -9 1234
kill -KILL 1234

# Reload configuration (SIGHUP)
kill -HUP 1234

# List available signals
kill -l
```

### Common Signals

| Signal | Number | Meaning |
|--------|--------|---------|
| SIGHUP | 1 | Hangup, reload config |
| SIGINT | 2 | Interrupt (Ctrl+C) |
| SIGKILL | 9 | Force kill (cannot be caught) |
| SIGTERM | 15 | Terminate gracefully (default) |
| SIGSTOP | 19 | Stop (pause) process |
| SIGCONT | 18 | Continue stopped process |

### killall - Kill by Name

```bash
# Kill all processes by name
killall firefox

# Force kill by name
killall -9 nginx

# Interactive mode
killall -i process_name
```

### pkill - Advanced Process Killing

```bash
# Kill by pattern
pkill -f "python.*script.py"

# Kill by user
pkill -u username

# Kill by terminal
pkill -t pts/0

# Combine criteria
pkill -u bob -f firefox
```

### Practical Examples

```bash
# Kill frozen application
killall -9 frozen_app

# Gracefully restart service
kill -HUP $(cat /var/run/nginx.pid)

# Kill all user processes
pkill -u username
```

---

## System Information - uname and hostname

Display system information.

### uname - System Information

```bash
# Kernel name
uname

# All information
uname -a

# Kernel release
uname -r

# Kernel version
uname -v

# Machine hardware name
uname -m

# Processor type
uname -p

# Operating system
uname -o

# Hostname
uname -n
```

### hostname - Get/Set Hostname

```bash
# Display hostname
hostname

# Display FQDN (Fully Qualified Domain Name)
hostname -f

# Display IP address
hostname -I

# Set hostname (temporary)
sudo hostname newhostname

# Set permanently (Ubuntu/Debian)
sudo hostnamectl set-hostname newhostname
```

### hostnamectl - Modern Hostname Management

```bash
# Show all hostname info
hostnamectl

# Set hostname
sudo hostnamectl set-hostname server01

# Set pretty hostname
sudo hostnamectl set-hostname "My Web Server" --pretty
```

### System Information Files

```bash
# OS release information
cat /etc/os-release

# OS version
cat /etc/issue

# System info
cat /proc/version

# CPU information
cat /proc/cpuinfo

# Memory information
cat /proc/meminfo
```

---

## System Status - uptime and free

Check system uptime and memory .

### uptime - System Uptime

```bash
# Show uptime and load average
uptime

# Pretty format
uptime -p

# Since when system is up
uptime -s
```

**Output explanation:**
```
14:30:25 up 5 days, 3:45, 2 users, load average: 0.15, 0.20, 0.18
```

- Current time: 14:30:25
- Uptime: 5 days, 3 hours, 45 minutes
- Logged in users: 2
- Load average: 1, 5, 15 minute averages

### free - Memory Usage

```bash
# Show memory in megabytes
free -m

# Human-readable format
free -h

# Show total
free -h --total

# Continuous updates
free -h -s 2       # Every 2 seconds

# Wide output
free -w
```

**Output columns:**
```
              total        used        free      shared  buff/cache   available
Mem:           7.7G        2.1G        3.2G        186M        2.4G        5.1G
Swap:          2.0G          0B        2.0G
```

- **total**: Total installed
- **used**: Used by processes
- **free**: Completely unused
- **shared**: Shared memory
- **buff/cache**: Cache and buffers
- **available**: Available for new processes

### Disk Space

```bash
# Disk usage (human-readable)
df -h

# Disk usage of directory
du -sh /var/log

# Show only specific filesystem
df -h /home
```

---

## Network Commands - ping

Test network connectivity.

### ping - Test Network Connection

```bash
# Ping host
ping google.com

# Limit number of packets
ping -c 4 google.com

# Ping interval (seconds)
ping -i 2 google.com

# Flood ping (requires root) 
sudo ping -f google.com

# Set packet size
ping -s 1000 google.com

# IPv4 only
ping -4 google.com

# IPv6 only
ping -6 google.com
```

### Understanding ping Output

```
64 bytes from 142.250.185.46: icmp_seq=1 ttl=117 time=15.3 ms
```

- **bytes**: Packet size
- **from**: Responding IP
- **icmp_seq**: Sequence number
- **ttl**: Time To Live (hops remaining)
- **time**: Round-trip time (latency)

### Troubleshooting with ping

**Test sequence:**
```bash
# Test localhost
ping 127.0.0.1

# Test default gateway
ping $(ip route | grep default | awk '{print $3}')

# Test external IP
ping 8.8.8.8

# Test DNS
ping google.com
```

### traceroute - Trace Network Path

```bash
# Trace route to host
traceroute google.com

# Use ICMP instead of UDP
traceroute -I google.com

# Don't resolve hostnames
traceroute -n google.com
```

---

## Network Commands - netstat and ss

View network connections.

### netstat - Network Statistics (deprecated)

```bash
# Show all connections
netstat -a

# TCP connections only
netstat -t

# UDP connections only
netstat -u

# Listening ports
netstat -l

# Show PID and program
netstat -p

# Show numerical addresses
netstat -n

# Common combination
netstat -tuln        # TCP/UDP listening, numerical
```

### ss - Socket Statistics (modern replacement)

```bash
# Show all sockets
ss -a

# TCP sockets
ss -t

# Listening sockets
ss -l

# Established connections
ss -o state established

# Show process using socket
ss -p

# Comprehensive view
ss -tulpn
```

### Practical Examples

```bash
# Find process on port 80
ss -tulpn | grep :80

# Show all listening ports
ss -tuln

# Count connections by state
ss -s

# Watch connections in real-time
watch -n 1 'ss -tuln'
```

---

## Network Commands - ip and curl

Network configuration and web requests.

### ip - Network Configuration

```bash
# Show all interfaces
ip addr
ip addr show

# Show specific interface
ip addr show eth0

# Show routing table
ip route

# Show ARP cache
ip neigh

# Add IP address
sudo ip addr add 192.168.1.100/24 dev eth0

# Delete IP address
sudo ip addr del 192.168.1.100/24 dev eth0

# Bring interface up/down
sudo ip link set eth0 up
sudo ip link set eth0 down
```

### curl - Transfer Data

```bash
# Download file
curl -O https://example.com/file.txt

# Save with custom name
curl -o myfile.txt https://example.com/file.txt

# Follow redirects
curl -L https://example.com

# Show headers only
curl -I https://example.com

# POST data
curl -X POST -d "param=value" https://api.example.com

# Include headers in output
curl -i https://example.com

# Silent mode (no progress)
curl -s https://example.com

# Basic authentication
curl -u username:password https://example.com
```

### wget - File Downloader

```bash
# Download file
wget https://example.com/file.txt

# Resume interrupted download
wget -c https://example.com/largefile.iso

# Download recursively
wget -r https://example.com

# Background download
wget -b https://example.com/file.txt

# Limit speed
wget --limit-rate=100k https://example.com/file.txt
```

---

## Text Editors - nano

Simple text editor for beginners.

### nano - User-Friendly Editor

```bash
# Open file
nano file.txt

# Open at specific line
nano +25 file.txt

# Open read-only
nano -v file.txt

# Create backup when saving
nano -B file.txt
```

### nano Basic Commands

**Shown at bottom of screen** (^ = Ctrl):

- `Ctrl+O` - Save (Write Out)
- `Ctrl+X` - Exit
- `Ctrl+G` - Help
- `Ctrl+K` - Cut line
- `Ctrl+U` - Paste (Uncut)
- `Ctrl+W` - Search
- `Ctrl+C` - Show position
- `Ctrl+T` - Spell check
- `Alt+U` - Undo
- `Alt+E` - Redo

### Navigation

- Arrow keys - Move cursor
- `Ctrl+A` - Beginning of line
- `Ctrl+E` - End of line
- `Ctrl+Y` - Page up
- `Ctrl+V` - Page down
- `Alt+\` - Top of file
- `Alt+/` - End of file

### Editing

```bash
# Cut and paste
Ctrl+K  # Cut current line
Ctrl+U  # Paste

# Search and replace
Ctrl+W  # Search
Alt+W   # Search next
Ctrl+\  # Replace

# Select text
Alt+A   # Start selection
Move cursor to extend
Ctrl+K  # Cut selection
```

### Saving in nano

1. `Ctrl+O` (Write Out)
2. Confirm or change filename
3. Press Enter
4. `Ctrl+X` to exit

**Save as different file:**
1. `Ctrl+O`
2. Type new filename
3. Press Enter
```

---

## Text Editors - vim Basics

Powerful modal text editor.

### vim - Vi Improved

```bash
# Open file
vim file.txt

# Open at specific line
vim +25 file.txt

# Open multiple files
vim file1.txt file2.txt

# Open read-only
vim -R file.txt
```

### vim Modes

**Normal mode** - Navigate and execute commands (default)
**Insert mode** - Type text (press `i`, `a`, `o`)
**Visual mode** - Select text (press `v`)
**Command mode** - Enter commands (press `:`)

### Basic vim Commands

**Entering insert mode:**
- `i` - Insert before cursor
- `a` - Insert after cursor
- `o` - New line below
- `O` - New line above
- `I` - Insert at line start
- `A` - Insert at line end

**Exiting insert mode:**
- `Esc` - Return to normal mode

**Saving and quitting:**
- `:w` - Save
- `:q` - Quit
- `:wq` or `:x` - Save and quit
- `:q!` - Quit without saving

### Navigation in Normal Mode

- `h` - Left
- `j` - Down
- `k` - Up
- `l` - Right
- `w` - Next word
- `b` - Previous word
- `0` - Line start
- `$` - Line end
- `gg` - File start
- `G` - File end

### Editing Commands

- `x` - Delete character
- `dd` - Delete line
- `yy` - Copy (yank) line
- `p` - Paste after cursor
- `u` - Undo
- `Ctrl+r` - Redo
- `/pattern` - Search forward
- `n` - Next search result

**Remember**: Press `Esc` to return to normal mode!

---

## Command History

Managing command history in bash.

### Command History

Bash saves commands you've entered.

```bash
# View history
history

# View last 20 commands
history 20

# Search history
history | grep keyword

# Show history with timestamps (if enabled)
HISTTIMEFORMAT="%d/%m/%y %T " history
```

### History File

Commands stored in `~/.bash_history`

```bash
# View history file
cat ~/.bash_history

# Clear history
history -c

# Delete specific entry
history -d 123

# Append current session to history file
history -a
```

### History Navigation

**During typing:**
- `↑` / `Ctrl+P` - Previous command
- `↓` / `Ctrl+N` - Next command
- `Ctrl+R` - Reverse search
- `Ctrl+G` - Cancel search

### History Expansion

```bash
# Run last command
!!

# Run command number 123
!123

# Run last command starting with 'git'
!git

# Run last command containing 'file'
!?file

# Last argument of previous command
!$
Alt+.

# All arguments of previous command
!*
```

### Configuration

**In ~/.bashrc:**
```bash
# History size
HISTSIZE=10000
HISTFILESIZE=20000

# Don't save duplicates
HISTCONTROL=ignoredups

# Ignore specific commands
HISTIGNORE="ls:ps:history"

# Append instead of overwrite
shopt -s histappend
```

### Practical Tips

```bash
# Re-run and edit previous command
sudo !!         # Run last command with sudo

# Fix typo in previous command
^typo^correction^

# Search and run
Ctrl+R          # Then type search term
```

---

## Aliases and Functions

Create shortcuts for commands.

### Aliases - Command Shortcuts

```bash
# Create alias (temporary)
alias ll='ls -la'
alias gs='git status'

# List all aliases
alias

# Remove alias
unalias ll

# Make alias permanent (add to ~/.bashrc)
echo "alias ll='ls -la'" >> ~/.bashrc
source ~/.bashrc
```

### Common Useful Aliases

```bash
# Safety aliases
alias rm='rm -i'
alias cp='cp -i'
alias mv='mv -i'

# Shortcuts
alias c='clear'
alias h='history'
alias ..='cd ..'
alias ...='cd ../..'

# ls variations
alias ll='ls -alF'
alias la='ls -A'
alias l='ls -CF'

# System
alias update='sudo apt update && sudo apt upgrade'
alias ports='netstat -tulanp'

# Git shortcuts
alias gs='git status'
alias ga='git add'
alias gc='git commit'
alias gp='git push'
```

### Shell Functions

More powerful than aliases:

```bash
# Define function
mcd() {
    mkdir -p "$1"
    cd "$1"
}

# Function with multiple commands
extract() {
    if [ -f "$1" ]; then
        case "$1" in
            *.tar.bz2)   tar xjf "$1"   ;;
            *.tar.gz)    tar xzf "$1"   ;;
            *.bz2)       bunzip2 "$1"   ;;
            *.gz)        gunzip "$1"    ;;
            *.zip)       unzip "$1"     ;;
            *)           echo "Unknown format" ;;
        esac
    fi
}

# Add to ~/.bashrc for permanence
```

### Practical Functions

```bash
# Backup file
bu() {
    cp "$1" "$1.backup-$(date +%Y%m%d)"
}

# Find and grep
fgrep() {
    find . -type f -exec grep -l "$1" {} \;
}

# Quick note
note() {
    echo "$(date): $*" >> ~/notes.txt
}
```

---

## Input/Output Redirection

Redirect command input and output.

### Standard Streams

- **stdin (0)**: Standard input (keyboard)
- **stdout (1)**: Standard output (screen)
- **stderr (2)**: Standard error (screen)

### Output Redirection

```bash
# Redirect stdout to file (overwrite)
command > file.txt

# Redirect stdout to file (append)
command >> file.txt

# Redirect stderr to file
command 2> error.log

# Redirect both stdout and stderr
command > output.txt 2>&1
command &> output.txt        # Shortcut

# Redirect to nowhere (discard)
command > /dev/null
command 2> /dev/null
command &> /dev/null
```

### Input Redirection

```bash
# Read from file
command < input.txt

# Here document
cat <<EOF
Multiple lines
of text
EOF

# Here string
grep "pattern" <<< "text to search"
```

### Pipes

Connect output of one command to input of another:

```bash
# Basic pipe
ls -l | less

# Multiple pipes
cat file.txt | grep "error" | wc -l

# With tee (write to file AND stdout)
command | tee output.txt

# Append with tee
command | tee -a log.txt
```

### Practical Examples

```bash
# Save and view simultaneously
make 2>&1 | tee build.log

# Separate error and output
command 1> output.log 2> error.log

# Background job with output to file
long_command > output.txt 2>&1 &

# Count lines containing pattern
grep "ERROR" log.txt | wc -l

# Sort unique IPs from log
awk '{print $1}' access.log | sort | uniq
```

---

## Command Chaining and Substitution

Combine and nest commands.

### Command Chaining

**Semicolon (;)** - Run commands sequentially:
```bash
cd /tmp ; ls ; pwd
```

**AND (&&)** - Run next only if previous succeeds:
```bash
mkdir newdir && cd newdir && touch file.txt
```

**OR (||)** - Run next only if previous fails:
```bash
command || echo "Command failed"
```

**Combine && and ||:**
```bash
make && echo "Success" || echo "Failed"
```

### Command Grouping

**Subshell ( )** - Run in subprocess:
```bash
(cd /tmp && ls)     # Returns to original directory after
pwd                 # Still in original directory
```

**Group { }** - Run in current shell:
```bash
{ cd /tmp && ls; }  # Stays in /tmp
pwd                 # Now in /tmp
```

### Command Substitution

**Backticks or $( )** - Use command output as input:

```bash
# Modern syntax (preferred)
echo "Today is $(date)"
files=$(ls *.txt)

# Old syntax (backticks)
echo "Today is `date`"
files=`ls *.txt`
```

### Practical Examples

```bash
# Create dated backup
cp file.txt file-$(date +%Y%m%d).txt

# Count files
echo "Found $(ls -1 | wc -l) files"

# Install if missing
command -v htop &> /dev/null || sudo apt install htop

# Nested substitution
grep "error" $(find . -name "*.log")

# Process substitution
diff <(ls dir1) <(ls dir2)

# Multiple commands with status check
cd /var/log && grep ERROR *.log > /tmp/errors.txt &&     echo "Found $(wc -l < /tmp/errors.txt) errors"
```

---

## Command Line Tips and Tricks

Productivity boosters for the command line.

### Keyboard Shortcuts

**Navigation:**
- `Ctrl+A` - Beginning of line
- `Ctrl+E` - End of line
- `Ctrl+B` - Back one character
- `Ctrl+F` - Forward one character
- `Alt+B` - Back one word
- `Alt+F` - Forward one word

**Editing:**
- `Ctrl+U` - Cut to line start
- `Ctrl+K` - Cut to line end
- `Ctrl+W` - Cut previous word
- `Ctrl+Y` - Paste (yank)
- `Ctrl+L` - Clear screen
- `Ctrl+C` - Cancel command
- `Ctrl+D` - Exit shell

**History:**
- `Ctrl+R` - Reverse search
- `Ctrl+P` / `↑` - Previous command
- `Ctrl+N` / `↓` - Next command

### Command Line Tricks

```bash
# Use !! for last command
sudo !!                  # Run last command with sudo

# Use !$ for last argument
mkdir /path/to/dir
cd !$                    # cd /path/to/dir

# Quick backup
cp file.txt{,.bak}       # Creates file.txt.bak

# Range expansion
mkdir test{1..5}         # Creates test1 to test5
touch file{a..e}.txt     # Creates filea.txt to filee.txt

# Multiple extensions
cp file.{txt,md,pdf} /backup/

# Quick rename
mv filename.{old,new}
```

### Auto-Completion

- `Tab` - Complete filename/command
- `Tab Tab` - Show all possibilities
- `Alt+?` - List possible completions
- `Alt+*` - Insert all completions

### Quick Directory Navigation

```bash
cd -             # Go to previous directory
pushd /path      # Push onto directory stack
popd             # Pop from directory stack
dirs             # Show directory stack

# Create bookmark function
bookmark() {
    export $1=$(pwd)
}
go() {
    cd ${!1}
}
# Usage: bookmark work, then: go work
```

### Useful One-Liners

```bash
# Find large files
find / -type f -size +100M 2>/dev/null

# Show directory sizes
du -sh */ | sort -hr

# Monitor file changes
watch -n 1 'ls -lh file.txt'

# Quick HTTP server
python3 -m http.server 8000

# Generate random password
openssl rand -base64 12

# Check which binary is executed
type -a python
```

### Best Practices

1. Always use quotes around variables: `"$VAR"`
2. Use `shellcheck` to validate scripts
3. Test destructive commands with `echo` first
4. Use `#` for comments
5. Make scripts executable: `chmod +x script.sh`
6. Start scripts with shebang: `#!/bin/bash`
7. Enable error handling: `set -e` (exit on error)
8. Practice in safe environments first!
