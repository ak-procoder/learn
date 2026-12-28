---
title: "Introduction to Cloud Computing"
summary: "Define cloud computing precisely, recognise its five essential characteristics, and judge what it is good for and where it falls short."
duration: 15
order: 1
---

# Introduction to Cloud Computing

Almost every app you use today, from video streaming to online banking to the game on your phone, runs on computers you will never see. Those computers are rented, shared, and rearranged by software every second. Understanding how that rental model works is the starting point for everything else in this course.

## What you will learn

- Define cloud computing in a way that separates it from ordinary hosting and from "someone else's computer"
- Explain each of the five essential characteristics with a concrete example
- Describe how mainframes, virtualization, and cloud computing connect to each other
- List the real benefits and the real limits of using the cloud
- Recognise who uses the cloud and the kinds of work it suits

## What cloud computing is

**Cloud computing** is a way of using computing resources (servers, storage, databases, networking, software) that someone else owns and runs, reached over a network, and rented in small pieces only while you need them. The official definition used by standards bodies describes it as a model for convenient, on-demand network access to a shared pool of configurable resources that can be provisioned and released with minimal management effort.

Read that definition slowly. Three ideas carry the weight. First, the resources are **shared**: many customers draw from one large pool. Second, they are **configurable**: you pick the size and type you want. Third, they are **released** easily: when you stop needing something, you give it back and stop paying.

A good everyday comparison is electricity. You do not build a power plant to run a lamp. You plug in, use what you need, and receive a bill that matches your use. Cloud computing aims at the same experience for computing power, although it is more complicated than a wall socket because there are many kinds of resources to choose from.

## What cloud computing is not

The phrase "the cloud is just someone else's computer" is partly true and mostly misleading. Yes, the hardware belongs to a provider. But renting a single server from a hosting company for a month is not automatically cloud computing. The difference lies in how you get and manage the resource.

Traditional hosting usually involves a contract, a wait while a person sets things up, and a fixed size. Cloud computing replaces that with software: you ask through a web page or a program, the platform creates your resource in moments, and you can change or delete it just as quickly.

The cloud is also not magic and not one place. It is not automatically cheaper, not automatically secure, and not automatically reliable. Providers build very reliable platforms, but your own design decides whether your application survives a failure. The cloud is not a single product either. It is thousands of services run in many data centers spread across the world.

Finally, "cloud" does not mean "internet". The internet is the network that connects you to the cloud. The cloud is the computing resources at the other end.

## The five essential characteristics

A widely used definition lists five **essential characteristics**. A service that lacks one of them is, strictly speaking, not a cloud service. They are on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service.

```mermaid
flowchart TD
    C["Cloud service"] --> A["On-demand<br/>self-service"]
    C --> B["Broad network<br/>access"]
    C --> D["Resource<br/>pooling"]
    C --> E["Rapid<br/>elasticity"]
    C --> F["Measured<br/>service"]
```

The diagram shows one cloud service supported by five properties. Notice that they are not independent. Pooling makes elasticity affordable, because the provider can hand spare capacity from one customer to another. Measuring makes pay-as-you-go possible, because you cannot bill for what you cannot count. Self-service makes the whole thing fast, because no person stands between you and your resource.

The next five sections take each characteristic in turn, with an example you can picture.

## On-demand self-service

**On-demand self-service** means you can create and manage resources yourself, whenever you want, without talking to a human at the provider. You do it through a web console, a command-line tool, or code that calls the provider's **API** (application programming interface, a set of requests a program can send).

Imagine you need a database for a school project. In the old model you would file a request, wait for approval, wait for hardware, and wait for installation. In the cloud you choose a size, click create, and the database is ready in minutes. You can delete it the same afternoon.

```mermaid
sequenceDiagram
    participant U as You
    participant P as Provider API
    participant R as Resource pool
    U->>P: "Create a small database"
    P->>R: "Reserve capacity and configure it"
    R-->>P: "Ready"
    P-->>U: "Address and login details"
```

Read the diagram top to bottom. No person appears in it: your request goes to software, software finds capacity, and the answer comes back. The key word is **automated**. Because creating resources is just an API call, programs can also create them, which is why teams can build entire environments from a text file.

## Broad network access

**Broad network access** means resources are available over a network using standard methods that work on many kinds of devices, such as laptops, phones, and tablets. You do not need to be in a particular building or use special software from one vendor.

A concrete example is a shared document editor. You can open the same document in a browser on a school computer, then continue on a phone on the bus. The document does not live on either device. It lives in the provider's data center, and every device just reaches it over the network using ordinary web standards.

This characteristic has a flip side that learners often overlook: if the network is slow or down, the service is slow or down for you, even if the provider is perfectly healthy. Broad access also means broad exposure. A resource reachable from your phone is, unless protected, reachable from anywhere. That is why access control gets so much attention in later lessons.

## Resource pooling

**Resource pooling** means the provider combines its computing resources into a large shared pool and assigns slices of it to many customers, called **tenants**. This arrangement is called **multi-tenancy**. Customers generally do not know, or choose, exactly which physical machine their slice lives on.

Think of an apartment building. The building has one roof, one set of pipes, and one electrical connection to the street, but each household has a private, locked home. Tenants share the infrastructure and stay isolated from each other. In the cloud, software called a **hypervisor** (which you will meet again in the virtualization material) plays the role of the walls.

Why does pooling exist? Because individual customers have uneven demand. A shop is busy at lunchtime, a school system is busy in the morning, a video service is busy in the evening. When thousands of such patterns share one pool, the peaks happen at different times and the pool stays busy. That efficiency is what makes low prices possible.

## Rapid elasticity

**Rapid elasticity** means capacity can grow and shrink quickly, often automatically, to match demand. To you the supply looks nearly unlimited, and you pay only for what you currently hold.

Picture an online ticket shop. On an ordinary day it needs two servers. When a popular event goes on sale, traffic jumps and it needs twenty. An hour later it needs two again. With owned hardware, the shop must buy twenty servers and let eighteen sit idle most of the year. With elasticity, it adds eighteen during the rush and releases them afterwards.

```mermaid
flowchart LR
    A["Traffic rises"] --> B["Monitor notices load"]
    B --> C["Add servers"]
    C --> D["Traffic falls"]
    D --> E["Remove servers"]
    E --> A
```

The diagram is a loop: the system watches load, adds capacity when needed, and removes it when load drops. People often confuse **scaling up** (making one server bigger) with **scaling out** (adding more servers). Elasticity most often refers to scaling out, because adding and removing identical servers is easier to automate than resizing one.

## Measured service

**Measured service** means the platform automatically tracks how much of each resource you use, and uses that data for billing, limits, and reports. Usage is counted in units that fit the resource: hours of server time, gigabytes of storage, number of requests, amount of data transferred.

A helpful comparison is a phone plan billed by data used. The company counts, you see the counts, and the bill follows them. In the cloud, the same counting lets you see which project, team, or feature costs the most.

Measurement matters for more than billing. Providers use it to enforce limits and to share capacity fairly. You can use it to spot problems: a sudden jump in usage can mean a bug, a runaway job, or an attacker using your account. Many teams set alerts on spending for exactly that reason.

The common confusion is thinking that measured means cheap. Measured means visible. A resource you forget to turn off is still measured, and still billed.

## How we got here

Cloud computing grew out of problems with earlier ways of sharing computers. Understanding the sequence explains why the cloud looks the way it does.

```mermaid
flowchart LR
    A["Mainframes:<br/>one big shared machine"] --> B["Personal and server<br/>computers: one app per box"]
    B --> C["Virtualization:<br/>many virtual machines per box"]
    C --> D["Automation and APIs:<br/>self-service pools"]
    D --> E["Cloud computing"]
```

Read the diagram from left to right. Early **mainframes** were huge, expensive machines. Because they cost so much, many users took turns sharing one. Later, cheaper servers let every organisation own its machines, but a common habit was one application per server, which left most machines mostly idle and wasted money and space.

**Virtualization** fixed that waste. It lets software divide one physical machine into several isolated **virtual machines**, each behaving like a complete computer. Now sharing was possible again, but safely and flexibly.

The last step was automation. Once machines were virtual, they were just software, so providers could expose them through APIs, measure them, and rent them by the minute. Cloud computing is, in a sense, the sharing idea of the mainframe era returned at global scale, with self-service added.

## Benefits of the cloud

The benefits follow directly from the five characteristics.

**Speed.** Resources appear in minutes, so you can try an idea this afternoon instead of next quarter. **Cost shape.** You trade a large upfront purchase for small ongoing charges, which lowers the cost of starting. **Elasticity.** You can handle spikes without owning peak capacity. **Reach.** Providers run data centers in many regions, so you can place your application near your users. **Reliability tools.** Providers offer building blocks such as backups and copies in multiple locations, which are hard for a small team to build alone. **Focus.** Someone else replaces failed disks and upgrades power systems, so you can spend time on your own product.

Notice the careful wording: the cloud gives you tools and options. It does not deliver these benefits automatically. A single server in a single location is still a single point of failure, whether it is in your office or in a provider's data center. You must choose to use the reliability tools.

## Real limits of the cloud

Honest engineering means knowing where a tool hurts.

**Cost surprises.** Pay-as-you-go cuts both ways. A steady, predictable, heavy workload can cost more to rent than to own. Forgotten resources and heavy data transfer quietly grow a bill. **Dependence.** You rely on the provider's availability and on your network. **Lock-in.** Services that are convenient may be hard to move elsewhere later. **Control and compliance.** Some laws and contracts require data to stay in a particular country or under strict rules, which limits where and how you can use shared infrastructure. **Latency.** Data takes time to travel, so an application that must react within a few milliseconds may need to run close to where the action is. **Skills.** The cloud replaces some skills with others. You still need to understand networking, security, and cost control.

None of these makes the cloud a bad choice. They make it a choice with trade-offs, which later lessons examine in detail.

## Who uses the cloud and for what

Almost every kind of organisation uses the cloud, for different reasons.

| Who | Typical use | Why the cloud fits |
|---|---|---|
| Start-ups | Run a first product | No upfront hardware, easy growth |
| Schools and universities | Online learning, research computing | Burst capacity for peak times |
| Online shops | Websites, payments, recommendations | Elastic capacity for sales rushes |
| Media services | Storing and streaming video | Huge storage, delivery near viewers |
| Hospitals and banks | Records, analytics, backups | Strong tools, but strict rules to follow |
| Scientists and data teams | Large calculations, machine learning | Rent many machines for a short job |
| Individuals | Email, photos, documents | Access from any device |

The pattern is that the cloud is strongest where demand varies, where speed of starting matters, or where a team is too small to run its own data center. As a learner you will probably use it for hosting projects, storing files, and running experiments without owning anything.

## Common mistakes

- **Treating the cloud as automatically cheap.** Estimate usage first and set spending alerts. Delete resources you no longer need.
- **Assuming the provider secures everything.** Providers secure their platform; you secure what you put on it. The next lesson covers the exact split.
- **Confusing the internet with the cloud.** The internet is the network. The cloud is the rented resources reached through it.
- **Calling any hosted server "cloud".** If it lacks self-service, pooling, elasticity, or measurement, it is ordinary hosting.
- **Ignoring failure design.** Running everything in one place means one failure stops everything. Use the provider's options for spreading across locations.

## Quick check

1. Which characteristic lets a team create a server without contacting the provider's staff?

**Answer:** On-demand self-service. Requests go to software through a console or API and are fulfilled automatically.

2. Why does resource pooling lower prices?

**Answer:** Customers' demand peaks occur at different times, so a shared pool stays busy instead of leaving dedicated machines idle. Higher use means lower cost per customer.

3. A shop doubles its servers for a sale and removes them afterwards. Which characteristic is this?

**Answer:** Rapid elasticity, specifically scaling out and back in.

4. What step turned virtualization into cloud computing?

**Answer:** Automation. Once machines were software, providers exposed them through APIs, measured use, and rented them in small pieces.

5. Name two real limits of the cloud.

**Answer:** Any two of: cost surprises, dependence on the provider and network, lock-in, compliance rules, latency, skills needed.

## Key takeaways

- Cloud computing is the on-demand use of shared, configurable, rented resources over a network.
- The five essential characteristics are on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service.
- Pooling and multi-tenancy make the cloud efficient; hypervisors keep tenants isolated.
- Virtualization plus automation turned shared computing into self-service rental.
- Benefits are speed, flexible cost, elasticity, reach, and reliability tools, but you must use those tools on purpose.
- Real limits include cost surprises, lock-in, latency, compliance, and dependence on the provider and network.
- The cloud suits varying demand, fast starts, and small teams; steady heavy workloads need careful cost comparison.
