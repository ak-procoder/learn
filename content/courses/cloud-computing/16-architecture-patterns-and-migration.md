---
title: "Cloud Architecture Patterns and Migration"
summary: "Apply core cloud design patterns such as statelessness, queues, caching and events, choose a migration strategy for existing systems, and read a complete sample architecture."
duration: 20
order: 16
---

# Cloud Architecture Patterns and Migration

Moving to the cloud does not make a system good. A badly designed application on rented servers is still a badly designed application, only with a monthly bill. Cloud-native design uses a small set of patterns, such as keeping servers stateless, separating components with queues and expecting failure, that let systems scale and survive problems. This lesson teaches those patterns, then shows how to move an existing system to the cloud and ties everything into one capstone architecture.

## What you will learn

- Explain why we design for failure and apply retries, redundancy and graceful degradation.
- Describe stateless services and why they make scaling and recovery easy.
- Use queues and events to decouple components, and weigh microservices against a monolith.
- Place caches and content delivery networks in an architecture and explain what they do.
- Choose a migration strategy (rehost, replatform, refactor, retire or retain) with a decision flowchart.
- Discuss edge computing, multi-cloud and sustainability at a conceptual level, and read a capstone diagram.

## Designing for failure

In a small system, you can hope nothing breaks. In a large cloud system, something is always breaking: a disk fails, a network link drops, a deployment goes wrong, a dependency slows down. With thousands of components, rare events become routine. The reliable approach is therefore not to prevent every failure but to **design for failure**, so that a broken part does not break the whole.

Three techniques cover much of the ground. **Redundancy** means running more than one copy of each important component, ideally in separate availability zones, so that one failure leaves others serving. **Health checks** let a load balancer notice a dead instance and stop sending traffic to it. **Graceful degradation** means offering reduced service instead of none: if the recommendation service is down, a shop still shows products without suggestions.

A fourth technique deals with temporary faults. Many failures disappear if you simply try again, but retrying carelessly can overload a struggling service. The standard solution is **exponential backoff**: wait a little, then twice as long, then four times as long. Only retry operations that are safe to repeat.

```python
import time

attempts = {"count": 0}

def flaky_call():
    attempts["count"] += 1
    if attempts["count"] < 3:
        raise ConnectionError("temporary failure")
    return "ok"

def with_retries(func, tries=5, base_delay=0.01):
    for attempt in range(tries):
        try:
            return func()
        except ConnectionError as error:
            if attempt == tries - 1:
                raise
            delay = base_delay * 2 ** attempt
            print(f"attempt {attempt + 1} failed ({error}); retrying in {delay:.2f}s")
            time.sleep(delay)

print(with_retries(flaky_call))
```

```text
attempt 1 failed (temporary failure); retrying in 0.01s
attempt 2 failed (temporary failure); retrying in 0.02s
ok
```

---

The delay doubles each time, and the final attempt re-raises the error, because endless retrying hides real outages. Real systems also add a small random jitter so thousands of clients do not retry at the same instant.

## Stateless services

**State** is information that a program remembers between requests, such as a shopping basket or a login session. A **stateless** service keeps no such memory inside itself. Each request carries what is needed, or the service fetches it from an external store such as a database or cache.

Why does this matter? Imagine three identical web servers behind a load balancer. If each keeps its own sessions in memory, a user who logs in on server A is a stranger to server B. You would need sticky routing, and if A crashes, its users lose their sessions. If instead all three read sessions from a shared store, any server can handle any request. You can add servers when traffic grows, remove them when it falls, and replace a failed one without anyone noticing.

```mermaid
flowchart TD
    U["Users"] --> LB["Load balancer"]
    LB --> A["Web server 1"]
    LB --> B["Web server 2"]
    LB --> C["Web server 3"]
    A --> S["Shared session store"]
    B --> S
    C --> S
    A --> D[("Database")]
    B --> D
    C --> D
```

Notice that the servers are interchangeable and disposable, while the state lives in the stores at the bottom. Those stores are where you concentrate your care: replication, backups and monitoring. This split is one of the most important ideas in cloud design. It also means files uploaded by users belong in object storage, not on a server's local disk, which disappears when the instance is replaced.

## Loose coupling and queues

Two components are **tightly coupled** if one cannot work without the other responding right now. If a web server calls an email service directly and waits, a slow email service makes the web page slow, and a failed one breaks the sign-up. **Loose coupling** puts something in between so the parts depend on each other less.

The classic tool is a **message queue**. The producer places a message on the queue and moves on. One or more consumers take messages off at their own speed. The queue absorbs bursts: if a thousand orders arrive in a second, they wait their turn instead of overwhelming the workers. If a consumer crashes, the messages stay in the queue until it returns.

Most queues deliver each message **at least once**, which means a message may occasionally arrive twice. Consumers must therefore be **idempotent**, so that handling a duplicate does no harm. The sketch below uses a message ID to skip duplicates.

```python
from collections import deque

queue = deque()
processed = set()

def publish(message_id, body):
    queue.append((message_id, body))

def worker():
    while queue:
        message_id, body = queue.popleft()
        if message_id in processed:
            print(f"skip duplicate {message_id}")
            continue
        processed.add(message_id)
        print(f"processed {message_id}: {body}")

publish("order-1", "ship book")
publish("order-2", "ship pen")
publish("order-1", "ship book")
worker()
```

```text
processed order-1: ship book
processed order-2: ship pen
skip duplicate order-1
```

The cost of queues is complexity: results are no longer immediate, ordering may not be guaranteed, and you must monitor queue length. Use them when the work does not have to finish before the user gets a reply.

## Monolith or microservices

A **monolith** is one application deployed as a single unit. **Microservices** split the system into many small services, each owning one capability and often its own data, communicating over the network. Neither is universally better.

| Aspect | Monolith | Microservices |
|---|---|---|
| Starting effort | Low, one codebase | Higher, many services and pipelines |
| Deployment | All or nothing | Each service on its own |
| Scaling | Scale the whole thing | Scale only the busy service |
| Failure isolation | A bug can take down everything | A failure can be contained |
| Debugging | Simpler, one process | Harder, needs tracing |
| Team fit | Small teams | Many teams working independently |

Microservices solve organisational and scaling problems: large teams can release without coordinating, and hot spots scale separately. But they add network calls that can fail or be slow, make data consistency harder, and demand strong automation and observability. A small team that adopts them too early spends its time on plumbing.

A sensible path is to start with a **modular monolith**, one deployable application with clear internal boundaries, and extract a service only when a concrete need appears, such as a component that must scale differently or is owned by another team. The common failure is a **distributed monolith**: many services so entangled that they must all be deployed together, which keeps the costs of both styles.

## Event-driven architecture

In an **event-driven architecture**, components communicate by announcing that something happened, an **event**, instead of calling each other directly. An event such as "order placed" is published to a broker or event stream. Any interested service subscribes and reacts independently: billing charges the card, inventory reserves stock, and an email service sends a receipt.

```mermaid
flowchart LR
    A["Order service"] -->|"publishes<br/>OrderPlaced"| B["Event broker"]
    B --> C["Billing"]
    B --> D["Inventory"]
    B --> E["Email"]
    B --> F["Analytics"]
```

The order service does not know who listens. To add analytics, you add a subscriber and change nothing else. This is loose coupling taken further than a single queue, since one event can reach many consumers.

The trade-offs are real. The overall flow is spread across services, so understanding "what happens when an order is placed" needs good tracing and documentation. Events may arrive late or more than once, so consumers must be idempotent. Failures in a later step need a plan, for example an automatic compensating action that cancels an earlier step. Event-driven design also suits serverless functions, which run only when an event arrives and cost nothing while idle. Use it where independent reactions and bursty workloads matter, and keep simple request-and-response calls where a user needs an immediate answer.

## Caching and content delivery networks

A **cache** stores a copy of data in a faster or closer place so that repeated requests skip slow work. It exists because many requests ask for the same thing, and recomputing or refetching it wastes time and money.

Caches appear at several layers, as the diagram shows.

```mermaid
flowchart LR
    U["User"] --> CDN["CDN edge cache"]
    CDN --> LB["Load balancer"]
    LB --> APP["App server"]
    APP --> MC["In-memory cache"]
    MC --> DB[("Database")]
```

A **content delivery network** (CDN) keeps copies of static files, such as images, scripts and videos, on edge locations near users, so most requests never reach your servers. An **in-memory cache** sits beside the application and holds frequent query results, which protects the database from repeated identical reads. Browsers also cache files.

---

The hard part of caching is **invalidation**: knowing when the stored copy is out of date. The usual tool is a **time to live** (TTL), a lifetime after which the copy expires. A longer TTL means more speed but more staleness. Some data, such as account balances, should not be cached carelessly. Another risk is a **cache stampede**, where a popular entry expires and many requests hit the database at once; techniques such as staggered expiry reduce it.

Caching improves performance and lowers cost, since fewer requests reach compute and databases and less data leaves your origin. Measure the **hit rate**, the share of requests served from the cache, to check that it works.

## Migration strategies

Most organisations do not start from nothing. They have existing systems to move. Common strategies are often called the "Rs of migration". Five core ones are:

- **Rehost** ("lift and shift"): move the application to cloud virtual machines with minimal change. It is fast and low risk, but gains few cloud benefits and may cost more than expected.
- **Replatform** ("lift and reshape"): make modest changes to use managed services, such as switching to a managed database, without redesigning the application.
- **Refactor** (re-architect): redesign the application to be cloud-native, for example splitting it into services or adopting serverless. It has the highest effort and the highest potential benefit.
- **Retire**: switch off systems that nobody needs. Discovery often reveals applications with no real users, and removing them is the cheapest migration.
- **Retain**: leave a system where it is, for now, because of regulations, tight hardware dependency, recent investment or poor payoff.

Some lists add **repurchase**, replacing a custom system with a ready-made online service. The choice is made per application, not per company, and one portfolio normally uses all of these strategies. Start with an inventory: what exists, who uses it, what it depends on, and what it costs to run. Without it, you will migrate things you should have retired.

## A migration decision flowchart

Use the flowchart below for each application. It is a guide to conversation, not a formula.

```mermaid
flowchart TD
    A["Application in<br/>the inventory"] --> B{"Still needed<br/>by anyone?"}
    B -->|"No"| R1["Retire"]
    B -->|"Yes"| C{"Blocked by rules,<br/>hardware or timing?"}
    C -->|"Yes"| R2["Retain for now"]
    C -->|"No"| D{"A ready-made<br/>service replaces it?"}
    D -->|"Yes"| R3["Repurchase"]
    D -->|"No"| E{"Does it need<br/>cloud benefits like<br/>scale or agility?"}
    E -->|"Not much"| F{"Can managed<br/>services fit easily?"}
    E -->|"Yes"| R4["Refactor"]
    F -->|"Yes"| R5["Replatform"]
    F -->|"No"| R6["Rehost"]
```

Follow the questions in order. The cheapest outcomes, retire and retain, are tested first because they save the most effort. Refactoring is chosen only when the application truly needs what the cloud offers, since it costs the most. Rehost is the fallback for applications that must move but are not worth changing yet.

Migration is also a sequence, not an event. Begin with low-risk applications to build skills, migrate data carefully with a rollback plan, run old and new in parallel for a while, and measure results against the goals that justified the move. Rehosted systems can be improved gradually afterwards.

## Edge computing and multi-cloud

**Edge computing** means running computation close to where data is produced or consumed instead of in a distant region. Reasons include lower latency, less bandwidth use because data can be filtered before it travels, and continued operation when the connection to the cloud is poor. Examples are factory sensors, shops with local systems, and code that runs at CDN locations to customise responses. The edge usually complements the cloud: devices handle quick local decisions, and the cloud handles storage, heavy analysis and coordination. The costs are more places to secure, update and monitor.

---

**Multi-cloud** means using more than one cloud provider. People adopt it for legitimate reasons: to meet a customer or regulatory requirement, to use a particular strength of a provider, to reduce dependence on one vendor, or because a company acquired another that used a different provider. It is also costly. Teams must learn several platforms, tools and security models, and common-denominator designs give up provider-specific advantages. Data moving between clouds can be slow and costly.

A cautious approach is to be **multi-cloud by deliberate workload**, with each application on one provider for a clear reason, rather than spreading every system across several providers for theoretical resilience. Portability through containers, open standards and infrastructure as code keeps options open without paying the full price of running everywhere. Resilience across zones and regions within one provider covers most failure cases more simply.

## Sustainability in architecture

Data centres use electricity, and architecture choices affect how much. Providers work on efficient hardware and cleaner energy, but customers still control demand. The guiding principle is simple: do the same work with fewer resources.

Several habits help, and they usually save money as well. Right-size and remove idle resources, since an unused machine still draws power. Use autoscaling and serverless so capacity follows demand. Cache and compress data to reduce processing and transfer. Choose efficient data formats and delete data that is no longer needed, since storage grows without limit unless someone prunes it. Schedule flexible batch jobs for times or regions when the provider reports lower-carbon electricity, where such information is published.

Region choice can matter too, because the energy mix differs by location, although latency and data rules usually constrain it. Provider sustainability reports and tools exist, but check how their numbers are calculated before relying on them.

Treat sustainability as one more design requirement next to cost, performance and security. It rarely conflicts with the others, because waste is expensive in every dimension.

## Capstone: a sample architecture

The diagram below combines the patterns from this lesson into one hypothetical online shop. It is a sketch, not a template to copy exactly.

```mermaid
flowchart TD
    U["Users"] --> CDN["CDN"]
    CDN --> LB["Load balancer"]
    LB --> W["Stateless web tier<br/>autoscaled across zones"]
    W --> C["In-memory cache"]
    W --> DB[("Relational database<br/>replicated across zones")]
    W --> Q["Order queue"]
    Q --> F["Worker functions"]
    F --> DB
    F --> E["Event broker"]
    E --> N["Email service"]
    E --> A["Analytics"]
    W --> O[("Object storage<br/>images and uploads")]
```

Trace a request. Users reach a CDN, which answers static files itself and passes the rest to a load balancer. The stateless web tier, spread across zones, checks the cache before touching the relational database, and stores uploads in object storage. When an order arrives, the web tier places it on a queue and replies quickly. Worker functions process orders at their own pace, write results to the database, and publish events that the email and analytics services consume.

Check each pattern in the picture: redundancy through zones, statelessness in the web tier, loose coupling through the queue, events for fan-out, and caching at two layers. Supporting it all would be infrastructure as code, a deployment pipeline, tagged resources and the observability practices from earlier lessons.

## Common mistakes

- **Lifting and shifting and expecting cloud benefits.** Rehosting alone brings little elasticity or savings. Plan follow-up improvements, or choose replatform or refactor where the benefit justifies it.
- **Storing state on individual servers.** Sessions and uploads on a local disk disappear when an instance is replaced. Use shared stores and object storage.
- **Adopting microservices too early.** Small teams end up managing plumbing instead of features. Start with a modular monolith and split on evidence.
- **Retrying without limits or idempotence.** Endless retries overload services, and repeated messages can duplicate work. Use backoff, a retry limit and idempotent handlers.
- **Caching without an invalidation plan.** Stale data causes confusing bugs. Set sensible TTLs, avoid caching sensitive or rapidly changing data, and measure hit rate.

## Quick check

1. Why is a stateless web tier easier to scale than a stateful one?

**Answer:** Any instance can handle any request because state lives in shared stores, so instances can be added, removed or replaced freely without losing user data.

2. What problem does a queue solve between a web server and a worker?

**Answer:** It decouples them: the web server can reply immediately, bursts are absorbed, and messages wait safely if a worker is down.

3. Which migration strategy would you use for an application that nobody uses any more?

**Answer:** Retire it. Switching it off removes the cost of running and migrating it.

4. What is cache invalidation, and what is a common tool for it?

**Answer:** It is deciding when a cached copy is out of date. A time to live (TTL) that expires the entry after a set period is a common tool.

5. Why might a team choose to work with one cloud provider instead of several?

**Answer:** Multi-cloud adds skills, tooling and data-movement costs. A single provider with multiple zones and regions meets most resilience needs more simply.

## Key takeaways

- Design for failure with redundancy across zones, health checks, graceful degradation and retries with exponential backoff.
- Keep services stateless and put state in shared databases, caches and object storage, so servers become interchangeable.
- Queues and events decouple components, but consumers must be idempotent because messages can be delivered more than once.
- Prefer a modular monolith to start, and split into microservices only when scaling or team ownership demands it.
- Caches and CDNs improve speed and cost, provided you plan invalidation and track hit rate.
- Choose migration strategies per application: retire and retain first, then repurchase, replatform, rehost or refactor.
- Edge computing, multi-cloud and sustainability are design trade-offs to apply deliberately, not goals in themselves.
