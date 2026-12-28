---
title: "Cloud Storage Solutions"
summary: "Choose between object, block and file storage, reason about durability and availability with simple probability, and design tiers, lifecycle rules and backups that fit how data is actually used."
duration: 15
order: 9
---

# Cloud Storage Solutions

Every application stores something: photos, logs, database files, invoices, machine images. In the cloud, storage is a service you rent by the gigabyte instead of a disk you buy and install. That sounds simple, but providers offer several very different kinds of storage, each with its own speed, price and rules. Picking the wrong one is one of the most common and most expensive early mistakes.

## What you will learn

- Tell **object**, **block** and **file** storage apart and match each to a workload
- Explain **durability** and **availability** and calculate with simple probability why replication helps
- Use **storage tiers** and **lifecycle policies** to cut cost without losing data
- Describe **consistency** and why it matters when several readers and writers share data
- Separate **replication**, **backups** and **archives**, and say what each protects against
- Reason about **access patterns** and the cost shape of cloud storage

## Three ways to store data

Storage services differ in how you address the data. Think of three ways to keep paper documents.

**Block storage** is like a raw hard disk. The service gives you a numbered sequence of fixed-size blocks. You attach it to a virtual machine, put a file system on it, and the operating system decides what lives where. It is fast and supports small in-place edits, but it is normally attached to one machine at a time.

**File storage** is like a shared office cabinet with folders. It exposes a normal directory tree over a network protocol, so many machines can mount the same folders and read and write files with ordinary file paths and locking.

**Object storage** is like a warehouse with a ticket system. You hand over a whole item and receive a key. To get it back you present the key. There are no real folders, no editing in the middle of an item, and almost unlimited capacity. Well-known object stores include AWS S3, Azure Blob Storage and Google Cloud Storage, and each of these providers also sells block and file services.

## Comparing the three

The table compares the traits that usually decide the choice. Remember that these are general patterns; each provider has its own variants.

| Trait | Block | File | Object |
| --- | --- | --- | --- |
| Unit of data | Fixed-size block | File in a directory tree | Whole object with a key and metadata |
| Typical access | Attached to one VM as a disk | Mounted by many machines | HTTP requests over the network |
| Edit in place | Yes, small writes | Yes | No, you replace the whole object |
| Scale | Sized per volume | Large, shared | Practically unlimited |
| Best for | Databases, boot disks | Shared home folders, legacy apps | Images, backups, logs, static websites, data lakes |
| Latency | Lowest | Moderate | Higher per request |

A good rule: if a program needs a disk, use block. If several servers need the same folder, use file. If you are storing finished things that you fetch by name, use object. Most modern cloud applications put the bulk of their data in object storage because it is cheap, durable and scales without planning.

## How an object store works

An **object** is three parts: the data itself (the bytes), a **key** (its unique name inside a **bucket**), and **metadata** (content type, timestamps, custom labels). A bucket is a named container. Keys may contain slashes such as `photos/2024/cat.jpg`, but that is only part of the name; the store has no real directories, it merely lets you list keys by prefix.

Applications talk to the store through an HTTP API: PUT to create, GET to read, DELETE to remove, LIST to enumerate. Because objects are immutable in practice, "editing" means uploading a new version under the same key.

Behind the API, the service splits your object across many machines and keeps several copies in separate failure zones. You never see this. The next diagram shows what happens during one upload.

```mermaid
flowchart LR
    C["Client app"] -->|"PUT photos/cat.jpg"| API["Object store API"]
    API --> R1["Replica A<br/>zone 1"]
    API --> R2["Replica B<br/>zone 2"]
    API --> R3["Replica C<br/>zone 3"]
    R1 -.->|"repair if lost"| R2
    R2 -.->|"repair if lost"| R3
```

Read it left to right: one request enters the API, and the service writes the data to several replicas in different zones. Notice the dotted arrows. If one replica is lost, the service copies the data from a healthy replica to create a new one, restoring the original number of copies automatically.

## Durability: will the data still exist?

**Durability** is the probability that data is not lost or corrupted over a period of time. It answers: if I store this today, will it still be there next year?

Simple probability shows why replication works. Suppose, purely as an illustration, that one disk has a 1 in 100 chance of losing your data in a year. With a single copy, you lose data 1 time in 100. With two independent copies, you lose it only if both fail: 0.01 x 0.01 = 0.0001, or 1 in 10,000. With three copies: 0.01 x 0.01 x 0.01, or 1 in a million.

Each extra independent copy multiplies the loss chance by another small fraction. That is why object stores quote durability with many nines. Real services also repair lost copies quickly, which shrinks the window in which a second failure can hurt. The key word is **independent**: copies in the same rack can fail together from one power fault, so providers spread replicas across zones.

## Availability: can I reach it right now?

**Availability** is the fraction of time the service answers your requests correctly. Data can be perfectly durable and still unavailable: imagine a vault that is intact but whose door is jammed for an hour.

Availability is usually written as a percentage of time. A service that is up 99.9% of the time is down about 0.1% of the time, which over a 30-day month is 0.001 x 30 x 24 x 60 = 43.2 minutes. Each extra nine cuts allowed downtime by a factor of ten.

The two ideas pull in different directions in design. Durability is about not losing bytes, so you add copies. Availability is about answering now, so you add redundancy in the request path. When components are chained one after another, their availabilities multiply: two parts at 99.9% each give 0.999 x 0.999, about 99.8%. Chains get less available, not more, which is why simple designs with fewer dependencies are easier to keep available.

## Calculating it in code

The tiny program below turns the reasoning above into numbers. It is pure Python and runs anywhere.

```python
def loss_probability(p_one, copies):
    """Chance that every independent copy is lost."""
    return round(p_one ** copies, 12)

def chain_availability(parts):
    """Availability of components that must all work."""
    result = 1.0
    for a in parts:
        result *= a
    return result

for n in (1, 2, 3):
    print(n, "copies ->", loss_probability(0.01, n))
print("chain:", round(chain_availability([0.999, 0.999]), 6))
```

```text
1 copies -> 0.01
2 copies -> 0.0001
3 copies -> 1e-06
chain: 0.998001
```

The first loop confirms the multiplication rule. The last line shows why a request that passes through two 99.9% components is less available than either one alone.

## Storage tiers and cost

Cloud providers rarely charge one flat rate. They offer **storage tiers**, which trade storage price against access price and speed. The general pattern is the same across providers, though names differ.

A **hot** tier is for data you touch often. Storage costs more per gigabyte, but reading is cheap and fast. A **cool** or infrequent-access tier stores data for less but charges more each time you read it, and may add a minimum storage period. An **archive** tier is the cheapest to keep and the most expensive and slowest to read; getting data back can take minutes or hours.

The reason is physical and economic. Data that is rarely read can sit on cheaper, slower, denser media, so the provider passes the saving on, and discourages frequent reads with higher retrieval charges.

Cost has a shape with several parts: the amount stored, the number of requests, the data retrieved, and data transferred out of the provider's network. Beginners watch only the first. A tiny file read millions of times, or a huge dataset downloaded daily, can cost more than the storage itself. Always look up the current price list rather than assuming.

## Lifecycle policies

Nobody wants to move millions of objects between tiers by hand. A **lifecycle policy** is a rule attached to a bucket that automatically transitions or deletes objects based on age or other conditions.

A typical policy reads like a timeline of the data's life. New log files are hot because engineers read them while debugging. After a month they are rarely read, so they move to a cool tier. After a year they are only kept for records, so they move to archive. After seven years, say, a retention rule deletes them.

```mermaid
timeline
    title "Life of a log file"
    Day 0 : "Written to hot tier"
    Day 30 : "Moved to cool tier"
    Day 365 : "Moved to archive tier"
    Year 7 : "Deleted by policy"
```

The timeline shows data cooling over time as its access pattern changes. The skill is knowing the **access pattern**: how often, by whom and how quickly data is read. Moving data that is still read often to a cold tier saves little and costs a lot in retrieval fees. Study real access logs before choosing the day counts.

## Consistency: who sees which version?

When data is copied to several places, a reader might hit a copy that has not yet received the latest write. **Consistency** describes what readers are guaranteed to see.

With **strong consistency**, after a write succeeds, every later read returns that new value. This is easy to reason about, but coordination between replicas takes work. With **eventual consistency**, replicas converge on the same value if no more writes arrive, but for a short time some readers may see old data. It is usually faster and scales further.

Here is a concrete case. You upload a new profile photo, and your page reloads immediately. Under eventual consistency the reload might briefly show the old photo. Nothing is broken; the replicas are catching up.

Many providers offer strong consistency for basic object reads and writes, but behavior differs across services and across operations such as listing. The safe habit is to read the documentation for the exact operations you use and design so that a short delay would not cause errors, for example by not assuming a freshly written key appears instantly in a list.

## Replication, backups and archives

These three words sound similar but protect against different things.

**Replication** keeps live copies of data, in other zones or regions, for durability and fast failover. Its weakness: it copies mistakes too. If you delete a file or a bug overwrites it, the deletion replicates everywhere within moments.

A **backup** is a separate, point-in-time copy kept so you can restore an earlier state. It protects against human error, corruption and ransomware. A backup stored in the same account with the same permissions as the original is weak protection; keep copies isolated, and test restores.

An **archive** is long-term storage of data you must keep but rarely use, often for legal or historical reasons. It optimizes for low cost and long retention, not for fast recovery.

```mermaid
flowchart TD
    D["Your data"] --> RP["Replication<br/>guards against hardware failure"]
    D --> BK["Backup<br/>guards against mistakes and attacks"]
    D --> AR["Archive<br/>keeps records cheaply for years"]
```

Each branch answers a different question. A sound plan usually uses all three, and a feature called **versioning**, which keeps older versions of an object, adds a lightweight safety net against accidental overwrites.

## Choosing storage for real workloads

Work through a hypothetical photo-sharing app to see the choices together.

User-uploaded photos are finished, read-by-name items, so they go in object storage with a lifecycle rule that moves old, rarely viewed photos to a cooler tier. The app's database files need fast small edits on a disk attached to one server, so that data sits on block storage. A team of video editors who share project folders from several workstations needs a shared directory tree, so they use file storage. Nightly database backups go to a separate bucket in another account or region, and compliance records move to an archive tier.

Notice that one product uses all three kinds. The decision is rarely "which one is best" and usually "which one for this data". Ask four questions each time: how is it accessed, how often, how fast must it be, and how long must it be kept.

## Common mistakes

- **Treating replication as a backup.** A deletion or corruption replicates instantly. Keep isolated, versioned backups and practice restoring them.
- **Ignoring retrieval and transfer fees.** Cheap archive storage can be costly to read. Estimate request, retrieval and outbound transfer costs before moving data.
- **Using object storage like a disk.** Objects cannot be edited in place, and every request has network latency. Use block storage for databases and frequent small writes.
- **Making buckets public by accident.** Default to private and grant access deliberately; review permissions regularly.
- **Setting lifecycle rules without studying access.** Moving hot data to a cold tier causes slow reads and surprising bills. Analyze access logs first.

## Quick check

1. Which storage type would you attach to a single virtual machine to hold a database?

**Answer:** Block storage, because databases need fast, small, in-place writes on a disk-like device.

2. If one copy has a 1 in 100 yearly loss chance, what is the chance of losing three independent copies?

**Answer:** 0.01 x 0.01 x 0.01 = 1 in 1,000,000.

3. Why is replication not a substitute for backups?

**Answer:** Replication copies deletions and corruption to every replica immediately, while a backup preserves an earlier point in time.

4. What does a lifecycle policy do?

**Answer:** It automatically moves objects between tiers or deletes them based on rules such as age.

5. What can an eventually consistent store show right after an update?

**Answer:** An older version of the data for a short time, until replicas converge.

## Key takeaways

- Block storage is a disk, file storage is a shared folder tree, and object storage is a key-addressed warehouse for whole items.
- Durability is about not losing data; availability is about being reachable now. They are different goals.
- Independent copies multiply down the chance of loss, but copies must fail separately to help.
- Tiers trade low storage price for higher access price and slower reads, so match the tier to the access pattern.
- Lifecycle policies automate moving and deleting data as it ages.
- Replication, backups and archives solve different problems, and a good design uses each deliberately.
- Cost includes storage, requests, retrieval and transfer, not just gigabytes stored.
