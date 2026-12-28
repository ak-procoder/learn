---
title: "Virtualization Technologies"
summary: "Explain how hypervisors let one physical machine run many isolated virtual machines, and describe how CPU, memory, storage and network are virtualized."
duration: 20
order: 7
---

# Virtualization Technologies

Cloud computing depends on a trick: one physical server can behave like many separate computers, each belonging to a different customer. That trick is called virtualization. It is the reason you can rent a computer for an hour, start it in a minute and delete it afterwards, and it is the foundation under almost every service in the cloud.

## What you will learn

- Define virtualization and explain why clouds rely on it.
- Compare type 1 and type 2 hypervisors using diagrams.
- Describe how CPU, memory, storage and network resources are virtualized.
- Explain overcommitment, snapshots and live migration at a conceptual level.
- Distinguish images from templates and weigh the benefits and overheads of virtual machines.

## What virtualization is

**Virtualization** means creating a software version of something physical, so that many software versions can share one real resource while each behaves as if it had the resource to itself. In cloud computing the most important case is the **virtual machine** (VM): a complete computer, with processor, memory, disk and network card, that exists only as software.

Why do we need it? Before virtualization, a company usually dedicated one physical server to one job. Servers were bought for the busiest moment, so most of the time they used only a small fraction of their power. Hardware, electricity and floor space were wasted.

Virtualization fixes this by letting several jobs share a server safely. It is like dividing a large house into separate apartments. The building is shared, but each household has its own door and lock, and cannot wander into the others.

For a cloud provider, this is also what makes the business model work. Customers can be given isolated slices of large machines, created in moments and billed by use. Without virtualization, every new customer would mean wiring up a new physical server.

## The hypervisor

The software that creates and runs virtual machines is called a **hypervisor**, or virtual machine monitor. The hypervisor sits between the physical hardware and the VMs. It has three main jobs.

First, it **allocates resources**: it decides how much processor time, memory and storage each VM receives. Second, it provides **isolation**: one VM cannot read another's memory or disturb it, even if the first is faulty or hostile. Third, it **presents virtual hardware**: each VM sees a standard set of devices, such as a disk and a network card, even though the real hardware underneath may be different.

The operating system inside a VM is called the **guest**, and the machine that hosts the VMs is called the **host**. The guest believes it is running on a real computer. It runs normally and does not need to be rewritten.

An important detail is that most guest instructions run directly on the real processor at full speed. The hypervisor steps in only for sensitive actions, such as touching hardware devices, and handles them on the guest's behalf. This is the main reason virtual machines are fast enough for production use.

## Type 1 hypervisors

A **type 1 hypervisor**, also called a bare-metal hypervisor, runs directly on the physical hardware with no ordinary operating system underneath. It is itself a specialised, minimal system whose only purpose is running VMs.

```mermaid
flowchart TD
    A["Physical hardware<br/>(CPU, RAM, disk, network)"] --> B["Type 1 hypervisor"]
    B --> C["VM 1<br/>Guest OS + apps"]
    B --> D["VM 2<br/>Guest OS + apps"]
    B --> E["VM 3<br/>Guest OS + apps"]
```

The diagram shows layers from the bottom up. The hypervisor is the first software layer on the hardware, and every VM sits directly on top of it. Notice that there is no extra operating system between them, so there is less code in the path and less to go wrong or to attack.

This design is typical for data centres and public clouds, where performance, density and security matter. Well-known examples include VMware ESXi, Microsoft Hyper-V and the Xen hypervisor. The Linux kernel also has a built-in virtualization feature called KVM, which turns a Linux host into a type 1 style hypervisor. Because KVM lives inside a general-purpose kernel, people sometimes debate how to classify it, but in practice it is used the same way as a bare-metal hypervisor.

Public cloud providers run customised hypervisors of their own, and their exact internals are not something you need to know. What you need to know is that your instance is a VM on a type 1 style layer.

## Type 2 hypervisors

A **type 2 hypervisor**, or hosted hypervisor, runs as an ordinary application on top of a normal operating system such as Windows, macOS or Linux.

```mermaid
flowchart TD
    A["Physical hardware"] --> B["Host operating system<br/>(Windows, macOS or Linux)"]
    B --> C["Type 2 hypervisor<br/>(an application)"]
    C --> D["VM 1<br/>Guest OS + apps"]
    C --> E["VM 2<br/>Guest OS + apps"]
    B --> F["Other normal apps<br/>(browser, editor)"]
```

Compare this with the first diagram. There is an extra layer: the host operating system. The hypervisor is just one program among others, such as your browser, and every request from a VM must pass through the host OS on its way to the hardware.

This is convenient for desktops and learning. You can install VirtualBox or VMware Workstation, create a Linux VM on your laptop to practise commands, and delete it when finished, all while still using your normal programs. The cost is extra overhead and a larger attack surface, because the host OS must be trusted too.

| Feature | Type 1 (bare metal) | Type 2 (hosted) |
|---|---|---|
| Runs on | Hardware directly | A host operating system |
| Typical use | Servers, data centres, clouds | Desktops, testing, learning |
| Performance | Higher, less overhead | Lower, extra layer |
| Management | Centralised tools | Simple desktop tools |

A common confusion is thinking that type 1 is simply "better". Each is right for its setting.

## CPU virtualization

How can several VMs share one processor? The hypervisor schedules them, much as an operating system schedules programs. Each VM is given one or more **virtual CPUs** (vCPUs), and the hypervisor assigns time on the real cores to each vCPU in turn. A vCPU is a share of processing time, not a physical chip, so a VM with four vCPUs does not automatically own four physical cores.

The harder part is handling sensitive instructions. An operating system expects to control hardware directly. In a VM, it must not, otherwise one guest could interfere with another. Early solutions used software tricks to intercept and rewrite these instructions, which was slow.

---

Modern processors include **hardware-assisted virtualization**, with special modes designed for hypervisors. Intel calls its version VT-x and AMD calls its version AMD-V. With this support, the guest runs normally on the processor, and the hardware automatically hands control to the hypervisor only when a sensitive action occurs. The hypervisor handles the event, then returns control to the guest.

On Linux, you can check whether the processor advertises these features. The vmx flag is Intel and svm is AMD. If you run this inside a VM, the count may be zero unless nested virtualization is enabled.

```bash
grep -c -E 'vmx|svm' /proc/cpuinfo
```

A number greater than zero means at least one logical processor reports hardware virtualization support. This file exists on Linux but not on macOS.

## Memory virtualization

A guest operating system believes it owns a block of physical memory starting at address zero. In reality, this "guest physical" memory is just a region of the host's real memory, and different VMs' regions sit in different places.

So there are layers of addressing. A program in the guest uses a virtual address. The guest OS translates it to a guest-physical address. The hypervisor then translates that to a **host-physical** address, which is where the data actually sits in the RAM chips. Two translations happen where there used to be one.

Doing this in software for every memory access would be slow, so processors provide hardware support for the second translation, often called nested or extended page tables. With it, the hardware walks both levels automatically.

---

The hypervisor can also manage memory cleverly. With **ballooning**, a small driver inside the guest asks its operating system to claim memory, which makes the guest free pages elsewhere, and the hypervisor can then reclaim those pages for other VMs. With **page sharing**, identical pages in several VMs, such as the same operating system code, can be stored once. These techniques allow a host to support more VM memory than it would otherwise, but they depend on conditions and can reduce performance when memory runs short.

Isolation remains the key promise: the translation tables ensure a guest can only reach memory that was assigned to it.

## Storage virtualization

A VM needs a disk, but it does not get a whole physical drive. Instead the hypervisor presents a **virtual disk**, which is usually stored as a file or a volume on the host's storage, or on a network storage system. The guest sees an ordinary disk and formats it with its own file system.

This has big practical benefits. Because a disk is just data, it can be copied, backed up, resized or attached to a different VM. The storage can be spread across many physical drives or servers, so the guest need not care where the bytes actually live.

---

Two provisioning styles show the main trade-off. With **thick provisioning**, the full size is reserved at creation: a 100 GB virtual disk immediately takes 100 GB. Space is guaranteed, and performance is predictable. With **thin provisioning**, space is taken only as the guest actually writes data, so the same 100 GB disk may use only 8 GB at first. This saves capacity, but if many thin disks all grow, the shared storage can run out unexpectedly.

Cloud providers expose storage in several forms, such as block volumes that behave like disks, which you will study in the storage lessons. They are all built on this idea of presenting a virtual device that hides the physical arrangement behind it.

## Network virtualization

VMs also need networking. The hypervisor gives each VM a **virtual network interface card** (vNIC), and connects the vNICs to a **virtual switch**, which is software that forwards traffic like a physical switch. Two VMs on the same host and the same virtual switch can talk without the traffic ever leaving the machine. The virtual switch can also connect them to the host's physical network card to reach the outside world.

On larger scales, providers need many customers to have their own private networks even though they all use the same physical cables. Techniques such as **VLANs** and **overlay networks** wrap each customer's packets with a label identifying the virtual network they belong to. The physical network carries the wrapped packets, and the receiving end removes the label. As a result, two customers can both use the same private address range, such as 10.0.0.0/16, without ever seeing each other's traffic.

This is the basis of the **virtual private cloud** (VPC) idea. You define subnets, routes and firewall rules in software, and the platform makes them real over shared hardware. Because it is just software, you can change your network layout in seconds, which would be impossible with physical cabling.

## Overcommitment

**Overcommitment** means promising VMs more resources in total than the host physically has. For example, a host with 32 physical cores might run VMs whose vCPUs add up to 96.

Why is that allowed? Because VMs rarely use all their resources at once. Most servers sit idle much of the time. If the VMs peak at different moments, the host can serve them all, and the provider earns more from the same hardware, which keeps prices lower.

---

The idea is like an airline selling more tickets than seats because some passengers do not show up. It works well when the statistics are on your side.

The risk is **contention**: if many VMs become busy simultaneously, they compete for the same cores, and everyone slows down. A VM waiting for processor time is often described as having "steal time" in some Linux tools. Memory is more dangerous to overcommit than CPU. A busy CPU only slows things down, while a shortage of memory can force the host to push data to disk, which slows things down dramatically, or even stop VMs.

Providers handle this differently. Some classes of cloud instances guarantee dedicated resources and do not overcommit them, while cheaper ones may allow sharing. When your workload needs steady performance, choose an instance type that promises it.

## Snapshots

A **snapshot** captures the state of a VM's disk, and sometimes its memory, at one moment, so you can return to that state later. It is a restore point.

How is it done without copying everything? Most systems use **copy-on-write**. When you take a snapshot, the original data is frozen and left untouched. New writes go into a separate change file. Reading combines the two: changed blocks come from the change file, and unchanged blocks come from the frozen original. Taking a snapshot is therefore nearly instant and initially takes little space.

```mermaid
flowchart LR
    A["Base disk<br/>(frozen at snapshot)"] --> B["Change file<br/>(new writes only)"]
    B --> C["VM sees the combined disk"]
    A --> C
```

The picture shows that the VM always sees a merged view, but only the change file grows. Reverting means discarding the change file, which returns the disk to the frozen state.

Snapshots are useful before risky steps such as upgrades. However, they are not full backups. They usually live on the same storage as the original, so a storage failure loses both. A long chain of snapshots can also slow disk access and consume space as the change files grow. Use snapshots for short-term safety, and use proper backups for long-term protection.

## Live migration

**Live migration** moves a running VM from one physical host to another with little or no noticeable interruption. Providers use it to repair or update a host without disturbing customers, and to rebalance load.

How can a running machine move? Its memory is constantly changing. The usual approach, called pre-copy, works in rounds. The hypervisor copies all memory to the destination while the VM keeps running. Pages that changed during that copy are marked as dirty, and the hypervisor copies those again. This repeats, with fewer and fewer dirty pages each time.

```mermaid
sequenceDiagram
    participant S as Source host
    participant D as Destination host
    S->>D: Copy all memory pages (VM still running)
    S->>D: Copy pages changed meanwhile
    S->>D: Repeat until the remainder is small
    S->>S: Pause VM very briefly
    S->>D: Send final pages and CPU state
    D->>D: Resume VM
    Note over S,D: Users see at most a short pause
```

Read the sequence from top to bottom. The VM keeps working during the early rounds. The only real interruption is the short pause near the end, when the last changes and the processor state are transferred.

Live migration usually requires that both hosts can reach the same storage and network, or that the disk is copied too. A VM that changes memory extremely quickly can be hard to migrate, since the dirty pages never shrink.

## Images and templates

Creating a VM from nothing, installing an operating system and software by hand, would be slow and inconsistent. Instead, clouds use images and templates.

An **image** is a stored copy of a disk, containing an operating system and sometimes software, from which new VMs can be started. Providers publish ready-made images for common operating systems, and you can build your own. Starting a VM from an image gives a clean, repeatable result each time.

A **template** is a broader preset that describes a VM: its image, its size, its settings, and sometimes its network configuration. Terminology varies by platform, and some platforms use the words almost interchangeably, so check the documentation of the tool you use. The useful idea is the same: define once, create many.

---

This matters for **consistency** and speed. If every server comes from the same image, you avoid "it works on that server but not this one" problems. Updating means building a new image and replacing servers, rather than hand-editing each one. Teams that bake their applications into images can launch a fully configured server in about the time the VM takes to start.

Images should not contain secrets, such as passwords or private keys. Copies of an image can spread widely, so inject secrets when the VM starts instead.

## Benefits and overheads

Virtualization brings clear advantages.

- **Efficiency:** many workloads share hardware, raising utilisation.
- **Isolation:** a crash or compromise in one VM is contained.
- **Flexibility:** VMs start, stop, resize, copy and move in software.
- **Consistency:** images make environments repeatable.
- **Speed of provisioning:** minutes instead of weeks to obtain a server.

It also has costs. A hypervisor consumes some processor and memory, and each VM runs a full guest operating system, so every VM carries its own kernel, services and patching duties. That makes VMs heavier than the containers in the next lesson, with slower startup and more memory use per workload.

Virtualized devices can add some performance penalty compared with direct hardware, especially for input and output, although modern hardware support keeps this modest for most work. Sharing a host also brings the **noisy neighbour** problem, where another tenant's heavy use affects your performance. Finally, the hypervisor becomes a high-value target: a flaw that lets code escape a VM would be serious, which is why providers invest heavily in hardening it.

Overall, the benefits are large enough that virtualization remains the default foundation of the cloud.

## Common mistakes

- **Equating a vCPU with a physical core.** A vCPU is a share of processor time. Check what your instance type guarantees.
- **Using snapshots as backups.** They depend on the original storage and can degrade performance. Keep real backups elsewhere.
- **Overcommitting memory carelessly.** Memory shortages cause severe slowdowns. Be more conservative with memory than with CPU.
- **Baking secrets into images.** Anyone with the image can read them. Provide secrets at launch time.
- **Assuming a VM is a secure wall against everything.** Isolation is strong but not perfect. Patch guests and hosts, and limit what each VM can reach.

## Quick check

1. What is the difference between a type 1 and a type 2 hypervisor?

   **Answer:** A type 1 hypervisor runs directly on the hardware and is used in data centres. A type 2 hypervisor runs as an application on a host operating system and is used on desktops.

2. Why can a host run VMs whose vCPUs add up to more than its physical cores?

   **Answer:** Through overcommitment. VMs rarely all use their full share at the same time, so the host can serve them by sharing time. The risk is contention when many become busy together.

3. Why is a snapshot not the same as a backup?

   **Answer:** It normally relies on the original storage, so a storage failure can lose both, and it is meant for short-term rollback rather than long-term protection.

4. How does live migration keep a VM running while it moves?

   **Answer:** It copies memory in rounds while the VM runs, re-copies pages that changed, then pauses the VM very briefly to send the last changes and resumes it on the destination.

## Key takeaways

- Virtualization lets many isolated virtual machines share one physical host, which improves utilisation and speeds up provisioning.
- A hypervisor allocates resources, isolates VMs and presents virtual hardware.
- Type 1 hypervisors run on bare metal for servers and clouds, and type 2 hypervisors run on a host OS for desktops and learning.
- CPU, memory, storage and network are each virtualized, with hardware support keeping most work close to native speed.
- Overcommitment raises efficiency but creates contention risk, especially for memory.
- Snapshots use copy-on-write for quick restore points, and live migration moves running VMs with a very short pause.
- Images and templates make servers repeatable, and the main costs of VMs are overhead from a full guest OS and noisy neighbours.
