---
title: "Regions, Availability Zones, and Resilience"
summary: "Explain how cloud geography is organised into regions and availability zones, and design a resilient application using redundancy, RTO and RPO targets."
duration: 20
order: 6
---

# Regions, Availability Zones, and Resilience

Every cloud service ultimately runs on physical machines in buildings, and buildings suffer power cuts, floods, fires and network failures. Cloud providers organise their data centres into a geographic structure so that you can survive those events. If you understand that structure, you can design applications that keep working when part of the infrastructure fails, and you can decide how much protection is worth paying for.

## What you will learn

- Describe what a region and an availability zone are and how they differ.
- Explain why geography matters for latency, law and failure domains.
- Distinguish high availability, fault tolerance and disaster recovery.
- Calculate and interpret RTO and RPO using worked examples.
- Compare active-active and active-passive redundancy and read a multi-zone architecture diagram.

## Why geography matters

Cloud computing feels location-free, but your data and programs always sit somewhere real. Three practical concerns make that location important.

The first is **latency**, the time a message needs to travel. Signals in fibre travel fast but not instantly, and every router adds a little delay. A user in Brazil talking to a server on another continent will wait noticeably longer than one talking to a server nearby. For web pages, games and video calls, that wait matters.

The second is **law and policy**. Some countries and industries restrict where certain data may be stored or processed. Choosing a location is often a compliance decision, not just a technical one.

The third is **failure domains**. A failure domain is a group of components that can fail together because they share something: a power supply, a network switch, a building, a city's electricity grid. The smaller your failure domain, the less damage one fault does. The key design skill in this lesson is to spread your application across several failure domains so one event cannot take it all down.

Cloud geography is built around exactly these three concerns.

## Regions

A **region** is a geographic area where a provider runs a cluster of data centres. Examples might be a region in western Europe or one on the east coast of a country. Providers name and number their regions differently, but the idea is the same everywhere.

Regions are deliberately independent. Each one has its own power, networking and control services. A serious failure in one region is designed not to spread to others. They are also far enough apart to be separate from a natural disaster that affects a whole area.

When you create most resources, you pick a region. That choice has consequences. Resources in one region usually are not automatically copied to another, so choosing a region is also choosing where your data lives. Prices, available services and delay to your users can differ between regions.

You should usually choose a region by checking, in order: legal requirements for the data, distance to most of your users, whether the services you need are offered there, and cost. Putting everything in the cheapest region is a trap if your customers are far away.

## Availability zones

Inside a region, providers offer several **availability zones**, often shortened to AZs or just zones. A zone is one or more data centres with its own independent power, cooling and network connections. Zones in the same region are separate buildings, but close enough that fast, low-latency links connect them.

Why this arrangement? It gives you a middle level of protection. A single data centre can fail because of a power fault or a fire. If your application runs in two or three zones, the other zones keep going. Because the zones are near each other, they can talk quickly, which means the application can keep its copies in step without painful delay.

Different providers use slightly different words and details, so check the documentation of the one you use. As a rule, though, remember this: **a zone protects you from a data-centre-level failure, and a region protects you from a wider failure.**

---

One practical point: your zone names are often mapped differently for each customer account, so "zone A" in your account may not be the same building as "zone A" in someone else's. Never assume a name is a shared physical location.

```mermaid
flowchart TD
    A["Provider"] --> B["Region 1"]
    A --> C["Region 2"]
    B --> D["Zone A"]
    B --> E["Zone B"]
    B --> F["Zone C"]
    C --> G["Zone A"]
    C --> H["Zone B"]
```

The diagram shows the hierarchy: a provider has regions, and each region has zones. Notice that the zones of Region 1 are separate from the zones of Region 2. A fault in Zone A is contained there, while a fault affecting the whole of Region 1 would leave Region 2 untouched.

## A multi-zone application

Let us design a typical web application that survives the loss of a zone. The idea is simple: run the same components in several zones, put a traffic distributor in front, and make sure data is available in more than one place.

```mermaid
flowchart TD
    U["Users"] --> LB["Load balancer<br/>(spans all zones)"]
    LB --> W1["Web server<br/>Zone A"]
    LB --> W2["Web server<br/>Zone B"]
    LB --> W3["Web server<br/>Zone C"]
    W1 --> DBP["Primary database<br/>Zone A"]
    W2 --> DBP
    W3 --> DBP
    DBP -->|"replicates"| DBS["Standby database<br/>Zone B"]
```

Read from top to bottom. Users reach one entry point, the **load balancer**, which spreads requests across healthy web servers and stops sending to any server that fails its health checks. Each zone holds a web server. If Zone C disappears, the load balancer sees that its server stops answering and sends everything to A and B.

The weak spot is the database. Web servers are easy to duplicate because they hold no unique data. A database is different: it holds the truth. Here a standby copy in Zone B keeps up through replication. If Zone A fails, the standby can be promoted to primary. Notice that without the standby, three zones of web servers would still leave a single point of failure.

## High availability

**High availability** (HA) means designing a system so that it stays accessible and working for as large a fraction of time as you can reasonably achieve, by removing single points of failure. The aim is to keep downtime short and rare, not to make it impossible.

Availability is usually expressed as a percentage of time the service works. The arithmetic is simple. A 30-day month has 43,200 minutes. An availability of 99.9 percent allows 0.1 percent downtime, which is 43.2 minutes per month. An availability of 99.99 percent allows only 4.32 minutes. Each extra nine cuts the allowed downtime tenfold, and each one is harder and more expensive to reach.

---

Redundancy helps in a mathematical way. Suppose one server works 99 percent of the time, so it fails 1 percent of the time. Two independent servers fail together only 0.01 times 0.01, or 0.0001, so at least one is working 99.99 percent of the time. The word independent is crucial. If both servers sit on the same power supply, they are not independent, and the calculation breaks. That is exactly why we spread them across zones.

The opposite effect also exists. When a request needs several components in a chain, all of them must work, so you multiply their availabilities, and the total is lower than any one part. A chain of parts is only as reliable as the combination, not the best part.

## Fault tolerance

**Fault tolerance** is a stricter idea. A fault-tolerant system continues to operate correctly, with no interruption visible to users, even while a component is failing. HA accepts a brief gap while the system detects a failure and switches over. Fault tolerance tries to make even that gap disappear.

An analogy: an aircraft with several engines can keep flying when one stops, and passengers may notice nothing. That is fault tolerance. A building with a backup generator that starts a few seconds after a power cut is closer to high availability, since the lights flicker first.

How can software be fault tolerant? By doing the work in more than one place at the same time and agreeing on the answer, so that no single copy is needed. This usually requires extra hardware, more complex software and tighter coordination, so it costs more and can slow things down.

Most business applications do not need true fault tolerance. A web shop that loses a few seconds while a failed server is replaced is usually fine. Systems where an interruption could endanger lives or cause huge losses are the places where the extra cost is justified. Be careful with the words: many people say "fault tolerant" when they really mean "highly available."

## Disaster recovery

**Disaster recovery** (DR) is the plan and tooling for getting back to normal after a major event that high availability cannot absorb, such as the loss of an entire region, a destructive software bug, data corruption, or a malicious attack that wipes data.

Notice the difference in scale and approach. HA handles common, small failures automatically and quickly. DR handles rare, large failures, and it often involves people following a procedure. Replication alone is not DR, because replication copies mistakes too: if someone deletes a table, the deletion is copied to the standby within moments. DR needs independent backups that go back in time, kept somewhere a single event cannot reach.

| Concept | Handles | Typical speed | Example |
|---|---|---|---|
| High availability | Small, common failures | Seconds to minutes, automatic | A server fails and the load balancer routes around it |
| Fault tolerance | Component failure with no visible gap | No interruption | Two copies process each request in step |
| Disaster recovery | Rare, large events | Minutes to days | Rebuilding service in another region from backups |

The three work together. A well-designed system uses HA for everyday problems and DR for catastrophes, and adds fault tolerance only where it is truly required.

## RTO and RPO

Two numbers turn vague wishes such as "we need good protection" into engineering targets.

**RTO**, the Recovery Time Objective, is the longest time the business can accept between the failure and the service working again. It limits downtime. If the RTO is one hour, the plan must restore service within an hour.

**RPO**, the Recovery Point Objective, is the largest amount of data loss, measured as time, the business can accept. It looks backwards from the failure to the last good copy of the data. If the RPO is 15 minutes, you can lose at most 15 minutes of recent changes.

A way to remember them: RTO is about the clock after the disaster, and RPO is about the clock before it.

```mermaid
flowchart LR
    A["Last good copy<br/>of data"] -->|"data at risk = RPO"| B["Disaster<br/>happens"]
    B -->|"downtime = RTO"| C["Service<br/>restored"]
```

Read the diagram from left to right. The gap between the last copy and the disaster is the data you would lose, and your backup or replication frequency sets it. The gap between the disaster and recovery is the downtime, and your recovery process sets it. They are separate dials: you can have a tiny RPO with a long RTO, or the reverse.

## Worked examples of RTO and RPO

Consider a small business that takes a full backup of its database every night at 02:00. A disaster strikes at 17:00. The most recent backup is 15 hours old, so up to 15 hours of orders could be lost. That setup has an RPO of about 15 hours in the worst case, and strictly speaking, nearly 24 hours just before the next backup. If the business said it can lose at most one hour of orders, the design fails the target and must change, for example by also saving a continuous log of changes every minute.

---

Now suppose the recovery plan says: spend 30 minutes noticing and deciding, 90 minutes provisioning new servers by hand, and 60 minutes restoring and testing. Total downtime is 30 + 90 + 60 = 180 minutes, or three hours. If the stated RTO is one hour, the plan misses it. Improving the RTO could mean automating provisioning with scripts, which might cut 90 minutes to 15.

A second example: a payments service replicates every transaction to a standby in another zone within about two seconds, and failover is automatic in about three minutes. Its achievable RPO is roughly two seconds, and its RTO is roughly three minutes. That is far stronger protection than the nightly backup, and it costs more, because a second environment runs all the time.

The lesson: set RTO and RPO from the business's needs, then pick the cheapest design that meets them.

## Replication: synchronous and asynchronous

Your RPO depends mostly on how data is copied. There are two basic modes.

In **synchronous replication**, a write is confirmed to the user only after it is safely stored in both places. If the primary fails right after, the copy already has everything, so the RPO is effectively zero. The price is delay: every write waits for the second location to answer. This is practical between nearby zones with fast links, and less so between far-apart regions, where the added delay on every write is large.

---

In **asynchronous replication**, the primary confirms the write immediately and sends the copy to the second location in the background. Writes stay fast, but the copy lags slightly behind. If the primary dies, the most recent changes that had not yet been sent are lost. The size of the lag is your RPO.

Think of two clerks. In the synchronous case, the first clerk will not give you a receipt until the second clerk has also filed the paper. In the asynchronous case, you get your receipt at once and the paper is carried over a moment later.

Choosing between them is a direct trade-off between speed, distance and potential data loss. Many designs use synchronous copies across zones within a region and asynchronous copies to another region.

## Active-active and active-passive

Redundancy can be arranged in two main patterns, depending on whether the spare capacity does useful work.

In **active-passive**, one site handles all traffic, the active one. A second site, the passive one, stands ready and receives copies of the data. When the active site fails, traffic is switched to the passive site. It is simpler to reason about and often cheaper, because the standby can be small or even switched off until needed. The disadvantage is failover time and the risk that the standby, which rarely handles real traffic, has hidden problems.

---

In **active-active**, both sites serve traffic at the same time. If one fails, the other simply carries on with all the load. Recovery can be almost instant, and capacity is not wasted. The challenge is data. If both sites accept writes, two users might change the same record in different places, so the system needs rules to resolve conflicts. Each site must also be able to handle the entire load alone, or a failure causes overload.

```mermaid
flowchart LR
    subgraph AP["Active-passive"]
        direction TB
        U1["Traffic"] --> A1["Site 1<br/>active"]
        A1 -.->|"replicates"| P1["Site 2<br/>standby"]
    end
    subgraph AA["Active-active"]
        direction TB
        U2["Traffic"] --> A2["Site 1<br/>active"]
        U2 --> A3["Site 2<br/>active"]
    end
```

In the left box, all traffic reaches one site, and a dotted line shows data flowing to the idle standby. In the right box, traffic splits across both. Notice what is missing on the right: there is no standby waiting, which is why failover is smooth but data coordination is harder.

## Disaster recovery strategies

Providers and architects often describe a ladder of DR strategies, from cheap and slow to expensive and fast. Different names are used in different documents, but the ideas are consistent.

**Backup and restore** keeps only copies of data in another region. In a disaster you build the environment again and restore the data. It is the cheapest and has the longest RTO and an RPO equal to the backup interval.

**Pilot light** keeps a minimal core running elsewhere, usually the database with replicated data, while the application servers are switched off. In a disaster you start the rest and scale up. Like a pilot light on a stove, the flame is small but can ignite the full system.

**Warm standby** runs a reduced-size working copy of the whole system all the time. Failover means scaling it up and redirecting traffic.

**Multi-site active-active** runs the full system in several regions at once. It has the best RTO and RPO and the highest cost and complexity.

Moving down the ladder, you spend more to shrink both numbers. Most organisations choose different rungs for different applications: a customer-facing store might deserve warm standby, while an internal reporting tool is fine with backup and restore.

## Practising resilience

A design on paper is not resilience. Real resilience needs verification.

Test your failover regularly. A standby that has never been used often fails the first time, because of missing permissions, stale configuration or untested scripts. Many teams run planned exercises where they deliberately turn off a zone or a server and watch what happens, so that weaknesses appear on a calm day rather than during a real emergency.

Check your hidden dependencies too. A zone-redundant application can still fail if all its zones depend on a single identity service, a single DNS provider or a single configuration store. Draw the full chain of what a request needs, and ask of each link: is there a second copy in a different failure domain?

Finally, keep backups restorable. A backup you have never restored is a hope, not a backup. Schedule restore tests, check that they meet your RTO, and keep at least one copy away from the systems an attacker or a bug could reach.

## Common mistakes

- **Putting everything in one zone.** A single-zone design has a single failure domain. Spread critical components across at least two zones.
- **Treating replication as backup.** Replication copies deletions and corruption instantly. Keep separate, versioned backups.
- **Confusing HA with DR.** Zone redundancy does not protect you from a region-wide event or a destructive mistake. Plan for both.
- **Setting RTO and RPO without testing.** Targets on paper mean nothing until you have practised recovery and timed it.
- **Forgetting capacity after failover.** If two zones share the load and one fails, the other must absorb all of it. Size the remaining zones accordingly.

## Quick check

1. What is the difference between a region and an availability zone?

   **Answer:** A region is a geographic area with independent infrastructure. An availability zone is one or more data centres inside a region with independent power and networking. Zones protect against data-centre failures, regions against wider ones.

2. A system has a nightly backup at 02:00 and fails at 17:00. What is the worst-case data loss for that failure, and which objective does this relate to?

   **Answer:** Up to 15 hours of data, which relates to the RPO.

3. A recovery plan takes 20 minutes to detect a problem, 40 minutes to rebuild servers and 30 minutes to restore data. Total downtime and which objective?

   **Answer:** 90 minutes, which is the achieved recovery time compared against the RTO.

4. Why is active-active harder to build than active-passive?

   **Answer:** Both sites accept writes, so the system must keep data consistent and resolve conflicts, and each site must be able to carry the full load alone.

## Key takeaways

- Geography matters because of latency, legal requirements and failure domains.
- A region is an independent geographic area, and availability zones are separate data centres within it.
- Spread web servers, and especially data, across zones behind a load balancer to remove single points of failure.
- High availability limits everyday downtime, fault tolerance hides failures entirely, and disaster recovery restores service after rare large events.
- RTO is the acceptable downtime and RPO is the acceptable data loss measured in time, and they are separate design targets.
- Synchronous replication gives near-zero data loss but adds delay, while asynchronous replication is faster but can lose recent writes.
- Active-active shortens recovery but complicates data, active-passive is simpler, and recovery plans only count once they are tested.
