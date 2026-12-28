---
title: "Cloud Databases and Data Services"
summary: "Choose the right managed data store for a workload, understand NoSQL families, caching, warehouses and lakes, scale reads and writes, and implement a working cache-aside pattern in Python."
duration: 15
order: 10
---

# Cloud Databases and Data Services

Almost every application is, at heart, a way of storing and retrieving data. In the cloud you rarely install a database yourself. You rent one as a service, and the provider handles much of the operating work. The hard part moves from "how do I run a database" to "which kind of database fits my data and my traffic", and that choice shapes performance, cost and how well your system grows.

## What you will learn

- Explain what a **managed database** removes from your responsibilities and what it does not
- Describe the four main **NoSQL** families and give one use for each
- Use a **cache** and implement the **cache-aside** pattern
- Distinguish a **data warehouse** from a **data lake**
- Scale **reads** with replicas and **writes** with sharding
- Pick a data store for a workload using a simple decision flow

## Managed relational databases

A **relational database** stores data in tables with rows and columns, links tables through keys, and is queried with SQL. It offers **transactions**: a group of changes that either all succeed or all fail, so a bank transfer never debits one account without crediting the other. Examples of managed relational services are Amazon RDS, Azure SQL Database and Google Cloud SQL.

"Managed" means the provider runs the database server for you. Compare running your own: you would buy hardware or a virtual machine, install the database software, apply security patches, schedule backups, set up a standby for failover, and watch disk space. A managed service takes over most of that: provisioning, patching, automated backups, point-in-time recovery, and optional standby copies in another zone that take over after a failure.

You still own the parts that depend on your application: the schema, the queries, the indexes, who may connect, and how big the instance is. A slow query stays slow no matter who patches the server.

## What managed does and does not do

It helps to draw a clear line between the provider's work and yours. The provider promises the platform, not your data design.

```mermaid
flowchart LR
    subgraph P["Provider handles"]
        A["Hardware and OS"]
        B["Patching"]
        C["Backups and failover"]
    end
    subgraph Y["You handle"]
        D["Schema and indexes"]
        E["Query performance"]
        F["Access control and cost"]
    end
```

The left box is undifferentiated work that every customer would otherwise repeat. The right box is where your decisions matter. A common misunderstanding is that a managed database cannot lose data. Backups exist, but only if you configured retention, and you must still practice restoring one. Another trade-off is control: you usually cannot log into the underlying machine or install arbitrary extensions, in exchange for not having to maintain it.

## Why NoSQL exists

Relational databases are powerful, but they are built around a fixed schema and, traditionally, a single main server. Some workloads strain that model: enormous write volumes, very flexible data shapes, extremely low-latency lookups, or highly connected data. **NoSQL** is a broad label for databases that make different trade-offs, often giving up some features (such as complex joins) to gain scale or flexibility.

NoSQL does not mean "no SQL" or "better". It means "not only relational". Each family below is shaped by one kind of question. Many cloud systems use a relational database for core records and a NoSQL store for a specialized job, an approach called **polyglot persistence**.

The cloud makes this practical, because you can add a new managed store without buying servers. The risk is the opposite: choosing a fashionable database for a problem that a plain relational one would solve more simply. Start from the shape of your data and the questions you will ask of it, not from the technology.

## Key-value and document stores

A **key-value store** is the simplest model: you save a value under a key and get it back by that key, like a giant dictionary. It is extremely fast and scales well, but you can only look things up by key. Use case: user session data, where the key is a session ID and the value is the login state. Examples include Amazon DynamoDB (which also supports document items) and Redis.

A **document store** keeps self-describing documents, often JSON, so each record can have its own fields and nested data. You can query by fields inside the document. Use case: a product catalog, where a book has an author and page count while a shirt has size and color, and forcing both into identical columns would be awkward.

```json
{
  "id": "p-1001",
  "name": "Trail Shoe",
  "sizes": [40, 41, 42],
  "attributes": { "color": "green", "waterproof": true }
}
```

One document holds the whole product, including a list and nested data, so one read returns everything a product page needs. The trade-off is that relationships across documents are harder to express than in a relational model, so data often gets duplicated deliberately. Examples include MongoDB and Azure Cosmos DB.

## Wide-column and graph stores

A **wide-column store** organizes data by a row key and groups of columns, and is designed to spread huge volumes across many machines with very high write rates. Rows in the same table can have different columns. Use case: storing billions of sensor readings, keyed by device and time, where you mostly write new data and read ranges. Examples include Apache Cassandra and Google Bigtable. You must design tables around the queries you will run, because flexible ad hoc queries are limited.

A **graph database** stores **nodes** (things) and **edges** (relationships between things) as first-class data. It excels when the relationships are the point. Use case: a social network asking "which friends of my friends work at the same company as me". In a relational database that needs many joins that get slower with depth; in a graph database, following edges is the core operation. Examples include Neo4j and Amazon Neptune.

Notice the pattern: each family trades generality for speed at one particular task.

## Caching layers

Reading from a database takes time and consumes its capacity. A **cache** is a small, very fast store, usually in memory, that keeps copies of frequently used data so most requests never reach the database. Managed in-memory services such as Redis and Memcached offerings are common cache choices.

Caching works because of **locality**: a small fraction of data is requested most of the time, such as a popular product page. A request that finds its data in the cache is a **hit**; one that does not is a **miss** and must fall back to the database. The fraction of hits is the **hit rate**.

The cost is **staleness**. The cache holds a copy, and the original may change. Two tools control this. A **TTL** (time to live) gives each entry an expiry time, after which it is discarded. **Invalidation** removes or updates a cache entry when the underlying data changes. There is an old saying in computing that cache invalidation is one of the hard problems, and the reason is simple: any time two copies exist, they can disagree.

## The cache-aside pattern

In **cache-aside** (also called lazy loading), the application manages the cache itself. It follows a fixed sequence on every read, shown below.

```mermaid
sequenceDiagram
    participant App
    participant Cache
    participant DB as Database
    App->>Cache: "1. Get user 1"
    Cache-->>App: "Miss"
    App->>DB: "2. Read user 1"
    DB-->>App: "Ada"
    App->>Cache: "3. Store user 1 with TTL"
    App->>Cache: "4. Next request: get user 1"
    Cache-->>App: "Hit: Ada"
```

Follow the numbers. The first request misses, so the app reads the database and then fills the cache. Later requests hit and skip the database entirely. On a write, the app updates the database and removes the cached entry, so the next read reloads fresh data. Only data that is actually requested ever enters the cache, which keeps it small.

## Cache-aside in Python

This program simulates a slow database with a short delay, a dictionary as the cache, and a TTL. It uses only the standard library.

```python
import time

DATABASE = {1: "Ada", 2: "Grace"}
cache = {}
TTL = 0.2
stats = {"hits": 0, "misses": 0}

def slow_db_read(user_id):
    time.sleep(0.05)
    return DATABASE.get(user_id)

def get_user(user_id):
    entry = cache.get(user_id)
    if entry and entry[1] > time.monotonic():
        stats["hits"] += 1
        return entry[0]
    stats["misses"] += 1
    value = slow_db_read(user_id)
    cache[user_id] = (value, time.monotonic() + TTL)
    return value

def update_user(user_id, name):
    DATABASE[user_id] = name
    cache.pop(user_id, None)
```

Now exercise it. Add these lines below the functions:

```python
print(get_user(1))
print(get_user(1))
update_user(1, "Ada L.")
print(get_user(1))
time.sleep(0.25)
print(get_user(1))
print(stats)
```

```text
Ada
Ada
Ada L.
Ada L.
{'hits': 1, 'misses': 3}
```

The second call is a hit. After the update the entry was removed, so the next call misses and loads the new name. After waiting longer than the TTL, the entry expired and caused another miss.

## Warehouses and lakes

Operational databases handle many small reads and writes for a live application. Analytics asks different questions: total sales by region over three years, which scans a lot of data. Running that on the production database would slow the application, so analysis uses separate systems.

A **data warehouse** stores cleaned, structured data in a defined schema, optimized for large analytical queries, usually in columnar form. Think of a well-organized library: data is checked and cataloged before it goes on the shelf, so questions are fast and answers are trustworthy. Examples include Amazon Redshift, Google BigQuery and Azure Synapse.

A **data lake** stores raw data in its original form, such as logs, images and files, usually in object storage, and applies structure only when you read it. Think of a reservoir: everything flows in cheaply, and you decide later how to use it. It is flexible, but without care it can become a **data swamp** of undocumented files. Many teams use both: raw data lands in the lake, and curated subsets flow into the warehouse.

## Scaling reads versus writes

When one database server is not enough, first find out whether reads or writes are the bottleneck, because the cures differ.

For read-heavy workloads, add **read replicas**: copies of the database that receive changes from the main one (the **primary**) and serve read queries. The application sends writes to the primary and spreads reads across replicas. Replicas typically lag slightly behind the primary, which is the consistency trade-off from the storage lesson.

Replicas do not help with writes, because every write must still reach the primary. For that you use **sharding**: splitting the data across several independent databases, each holding a slice, chosen by a **shard key**. For example, users with IDs 1 to 1,000,000 go to shard A and the rest to shard B, or users are assigned by a hash of their ID. Each shard handles only its share of the writes.

Sharding is powerful but adds complexity. Queries across shards are hard, and a poor shard key can overload one shard (a **hot shard**). Use caching and replicas first.

## Choosing a data store

There is no single best database, but a few questions narrow the choice quickly. The flowchart is a starting point, not a law.

```mermaid
flowchart TD
    A["What is the data and access pattern?"] --> B{"Transactions and joins<br/>across tables?"}
    B -->|"Yes"| R["Managed relational"]
    B -->|"No"| C{"Lookup by key only,<br/>very low latency?"}
    C -->|"Yes"| K["Key-value or cache"]
    C -->|"No"| D{"Relationships are<br/>the main query?"}
    D -->|"Yes"| G["Graph"]
    D -->|"No"| E{"Analytics over large<br/>historical data?"}
    E -->|"Yes"| W["Warehouse or lake"]
    E -->|"No"| F["Document or wide-column"]
```

Read from the top. Needing transactions and joins points to relational, which is also the safe default. Pure key lookups suggest key-value. Relationship-heavy questions suggest graph, and large historical analysis suggests a warehouse or lake. Everything else usually lands on document or wide-column stores, chosen by data shape and write volume. Real systems often combine several of these.

## Common mistakes

- **Choosing NoSQL by fashion.** If your data is structured and you need joins and transactions, a managed relational database is simpler and safer.
- **Assuming managed means hands-off.** You still own schema design, indexes, access control, sizing and restore testing.
- **Caching without an expiry or invalidation plan.** Stale data surprises users. Set a TTL and invalidate on writes.
- **Scaling writes with read replicas.** Replicas only serve reads. Writes need a larger primary or sharding.
- **Running analytics on the production database.** Heavy queries slow the live app. Use a warehouse or a replica.

## Quick check

1. Name two tasks a managed relational database handles for you and two it does not.

**Answer:** It handles patching and backups or failover. You still handle schema design and query tuning, or access control.

2. Which NoSQL family fits storing social connections, and why?

**Answer:** A graph database, because following relationships is its core operation and avoids deep joins.

3. In cache-aside, what happens on a cache miss?

**Answer:** The app reads from the database, stores the result in the cache with a TTL, and returns it.

4. How do a data warehouse and a data lake differ?

**Answer:** A warehouse holds cleaned, structured data for fast analytics; a lake holds raw data and applies structure when read.

5. Which technique helps a write-heavy workload outgrow one server?

**Answer:** Sharding, which splits data across independent databases by a shard key.

## Key takeaways

- Managed databases remove infrastructure chores but not design responsibility.
- Relational databases are the sensible default when you need transactions and joins.
- NoSQL families (key-value, document, wide-column, graph) each trade generality for strength at one task.
- Caches speed up reads using locality, and cost you staleness that TTLs and invalidation manage.
- Cache-aside loads data on demand and removes entries when the source changes.
- Warehouses serve structured analytics; lakes keep raw data cheaply for later use.
- Replicas scale reads, sharding scales writes, and each adds complexity, so use the simplest tool that works.
