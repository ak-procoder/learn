---
title: "Major Cloud Providers and Service Mapping"
summary: "Understand how the large cloud providers are organised, translate services between AWS, Azure and Google Cloud, and choose a provider with a clear, defensible process."
duration: 20
order: 13
---

# Major Cloud Providers and Service Mapping

Every team that uses the cloud eventually has to pick a provider, read documentation written in that provider's vocabulary, or explain to a colleague what "the same thing on another cloud" would be. The three largest general-purpose providers, Amazon Web Services (AWS), Microsoft Azure and Google Cloud, solve the same problems with different names and slightly different designs. If you learn the shared shape once, every provider becomes much easier to read.

## What you will learn

- Describe how large providers organise global infrastructure, from regions to availability zones to edge locations.
- Explain how accounts, subscriptions and projects group resources, billing and permissions.
- Compare the console, the command-line tool and the API as ways of controlling a cloud.
- Map common service categories to their AWS, Azure and Google Cloud equivalents, and explain why the match is never perfect.
- Use a decision flowchart and a weighted scoring matrix to evaluate and choose a provider.
- Recognise lock-in and reduce it with practical design habits.

## The shared shape of every large provider

AWS, Azure and Google Cloud look different on the surface, but they are built from the same ideas you met earlier in this course. Each one owns many data centres, pools their hardware, and rents it out through software. Each one offers the service models you already know: infrastructure (virtual machines, networks, disks), platform (managed databases, app hosting) and software-level building blocks (messaging, machine learning APIs).

Each one also follows the same basic contract. You create an identity, you attach a billing arrangement to it, you choose a location, and you request resources. The provider meters what you use and sends a bill. That shared contract is why skills transfer. If you know what a virtual network, a role or a load balancer is, you can find it on any provider within minutes.

What differs is vocabulary, defaults and how the pieces are wired together. A helpful mindset is to treat the providers like three car makers. A steering wheel, brake pedal and fuel gauge exist in all of them, but the dashboard layout and the names of the trim levels differ. This lesson teaches you to find the steering wheel quickly, wherever you sit.

## Global infrastructure: regions, zones and the edge

Providers split their physical footprint into layers. A **region** is a geographic area, such as a metropolitan area or a country, that contains several data centre sites. Inside a region, an **availability zone** (AZ) is one or more data centres with independent power, cooling and networking. Zones in a region are connected by fast, low-latency links, but a failure in one zone is designed not to take down the others. Azure and Google Cloud also use the word "zone"; the idea is the same even when a region's exact layout differs.

Beyond regions sit **edge locations**, smaller points of presence spread near users. Content delivery networks and DNS services use them to answer requests close to the person asking, which reduces latency.

```mermaid
flowchart TD
    A["Provider global network"] --> B["Region 1"]
    A --> C["Region 2"]
    B --> D["Zone A"]
    B --> E["Zone B"]
    B --> F["Zone C"]
    A --> G["Edge locations<br/>near users"]
```

Read the diagram top to bottom: one provider network, many regions, several zones per region, and a separate fringe of edge locations. When you design for resilience, you spread copies of your workload across zones. When you design for disaster recovery or for users on another continent, you use more than one region. Not every service is available in every region, so always check this before you commit to a location.

## Organising resources: accounts, subscriptions and projects

A cloud environment can contain thousands of resources. Providers give you containers to group them so that you can apply billing, permissions and policy at the right level. The names differ, and this is one of the most common sources of confusion when moving between clouds.

In AWS, the basic unit is the **account**. Many accounts can be grouped under an organisation, and policies can be attached across them. In Azure, the top-level billing and access boundary is the **subscription**. Subscriptions can be grouped under management groups, and inside a subscription you place resources in **resource groups**. In Google Cloud, the basic unit is the **project**, and projects can be arranged in folders under an organisation.

```mermaid
flowchart TD
    A["Organisation / top level"] --> B["Grouping layer<br/>folders or management groups"]
    B --> C["Billing and access boundary<br/>account, subscription or project"]
    C --> D["Resources<br/>VMs, buckets, databases"]
```

The diagram shows the common pattern: an organisation at the top, an optional grouping layer, a boundary that owns resources, and the resources themselves. A practical habit is to use separate boundaries for development, testing and production. A mistake in a test environment then cannot delete production data, and each environment gets its own cost report.

## Three ways in: console, CLI and API

You can control any major cloud in three ways. The **console** is the web interface. It is good for exploring, learning and quick inspections, but clicking is hard to repeat and hard to review. The **command-line interface (CLI)** is a program you run in a terminal. AWS uses `aws`, Azure uses `az` and Google Cloud uses `gcloud`. The CLI is scriptable, so you can save a command and run it again. The **API** is the underlying set of web endpoints. The console and the CLI are both clients of it.

```mermaid
sequenceDiagram
    participant U as "You"
    participant C as "Console or CLI"
    participant A as "Provider API"
    participant S as "Cloud service"
    U->>C: "Request: list my storage buckets"
    C->>A: "Authenticated HTTPS call"
    A->>S: "Check permissions, run action"
    S-->>A: "Result"
    A-->>C: "JSON response"
    C-->>U: "Readable output"
```

Notice that every request is authenticated and every request goes through the same API. That is why a permission that blocks you in the console blocks the CLI too. The following read-only commands show who you are signed in as on each provider. They change nothing.

```bash
aws sts get-caller-identity
az account show
gcloud config list
```

Beginners often stay in the console forever. Professionals move to the CLI and then to infrastructure as code, because repeatable steps are safer than remembered clicks.

## Mapping services across providers: compute, containers and serverless

A **service mapping** lists services that fill the same role on different clouds. We keep it at the level of well-known categories. The first group covers running code.

| Category | AWS | Azure | Google Cloud |
|---|---|---|---|
| Virtual machines | Amazon EC2 | Azure Virtual Machines | Compute Engine |
| Managed Kubernetes | Amazon EKS | Azure Kubernetes Service (AKS) | Google Kubernetes Engine (GKE) |
| Serverless containers | AWS Fargate | Azure Container Apps | Cloud Run |
| Functions as a service | AWS Lambda | Azure Functions | Cloud Functions |

Virtual machines give you the most control and the most responsibility: you choose the operating system and patch it. Managed Kubernetes runs the control plane of a container cluster for you, while you still decide how many worker nodes exist and what runs on them. Serverless container services go a step further by hiding the servers entirely, so you hand over a container image and the platform runs and scales it. Functions as a service run small pieces of code in response to events, and you pay for execution rather than for idle servers.

The row labels are the important part. When you read about "a function triggered by a file upload", you can now locate the matching feature on any cloud.

## Mapping services across providers: data, networking, identity and monitoring

The second group covers where data lives, how traffic moves, who is allowed in, and how you watch it all.

| Category | AWS | Azure | Google Cloud |
|---|---|---|---|
| Object storage | Amazon S3 | Azure Blob Storage | Cloud Storage |
| Relational database | Amazon RDS | Azure SQL Database | Cloud SQL |
| NoSQL database | Amazon DynamoDB | Azure Cosmos DB | Firestore and Bigtable |
| Virtual network | Amazon VPC | Azure Virtual Network | VPC network |
| Load balancing | Elastic Load Balancing | Azure Load Balancer | Cloud Load Balancing |
| DNS | Amazon Route 53 | Azure DNS | Cloud DNS |
| Identity and access | AWS IAM | Microsoft Entra ID and Azure RBAC | Cloud IAM |
| Monitoring and logs | Amazon CloudWatch | Azure Monitor | Cloud Monitoring and Cloud Logging |

Object storage holds files as objects in buckets or containers, reached through web APIs. Relational services run familiar SQL engines with backups and patching handled for you. NoSQL services trade the rigid table model for flexible data shapes and easy horizontal scaling. Virtual networks give you private address space, subnets and firewall rules. Identity services decide who or what may perform which action. Monitoring services collect metrics and logs so that you can see what your system is doing.

This table is a starting point for search terms, not a promise of equivalence. The next section explains why.

## Why a mapping is never one-to-one

Two services in the same row usually share a purpose but differ in details. Defaults differ: one provider's virtual network may span a whole region by default while another's is scoped differently. Vocabulary differs: what one cloud calls a "role" another may call a "role assignment" at a specific scope. Limits, supported database engines, consistency options and integrations also differ, and they change over time, so you must read the current documentation before relying on a detail.

Some rows hide larger differences. "NoSQL" covers key-value stores, document databases and wide-column stores. Two services in that row may have very different query models, so moving data between them is a redesign, not a copy. Identity is another deep difference. Each provider has its own model of users, groups, roles and policies, and a security design cannot be pasted from one to another.

The practical lesson is to use the mapping to orient yourself, then verify. Ask three questions of any "equivalent": does it solve the same problem, does it behave the same under failure, and does my application depend on a feature unique to one side? A table is a map of the coast, not a survey of the terrain.

## Evaluating a provider: the criteria that matter

Choosing a provider is an engineering and business decision, not a popularity contest. Start from your needs and ask which provider meets them. Useful criteria are listed below.

- **Fit for your workload.** Does the provider offer the managed services you would otherwise have to build, such as the database engine, container platform or analytics tool you need?
- **Location.** Are there regions near your users, and do they meet laws about where data may be stored?
- **Compliance and security.** Does the provider publish certifications and tools that your industry requires?
- **Existing skills and tools.** A team already fluent in one ecosystem ships faster there. Existing identity systems and licences can also matter.
- **Support and documentation.** How good are the learning materials, and what support plans exist?
- **Cost model.** Not price lists, but how clearly you can predict and control spending.
- **Exit options.** How hard would it be to leave?

---

Weigh these against each other, because no provider wins on every criterion. A small team with a standard web application may care most about simplicity and documentation. A regulated company may rank compliance and data location first. Writing the criteria down before looking at any provider prevents the loudest opinion in the room from deciding for you.

## A decision flowchart

The flowchart below turns the criteria into a sequence of questions. It is a thinking aid, not a rule, so adjust it to your situation.

```mermaid
flowchart TD
    A["Start: list requirements"] --> B{"Rules about<br/>data location or<br/>compliance?"}
    B -->|"Yes"| C["Shortlist providers with<br/>suitable regions and certifications"]
    B -->|"No"| D["Consider all providers"]
    C --> E{"Does the team already<br/>have strong skills<br/>or contracts?"}
    D --> E
    E -->|"Yes"| F["Favour that ecosystem"]
    E -->|"No"| G["Compare managed services<br/>for your workload"]
    F --> H["Run a small pilot"]
    G --> H
    H --> I{"Pilot meets needs<br/>and cost is predictable?"}
    I -->|"Yes"| J["Choose and document why"]
    I -->|"No"| K["Revisit shortlist"]
    K --> E
```

Follow the arrows from the start. Hard constraints come first because they remove options cheaply. Skills and contracts come next, since they affect speed and cost of adoption. The pilot is the most important step: a small, real workload teaches you more than any comparison page. The loop back at the end reminds you that choosing is iterative. Documenting the reason also helps later, when someone asks why the decision was made.

## A weighted scoring matrix you can run

When several people disagree, a **weighted decision matrix** makes the trade-offs explicit. You give each criterion a weight showing its importance, score each option, and multiply. The scores below are invented for the demonstration and say nothing about any real provider.

```python
weights = {"fit": 5, "location": 3, "skills": 4, "support": 2, "exit": 2}

scores = {
    "Option A": {"fit": 4, "location": 5, "skills": 2, "support": 4, "exit": 3},
    "Option B": {"fit": 3, "location": 4, "skills": 5, "support": 3, "exit": 3},
    "Option C": {"fit": 5, "location": 3, "skills": 3, "support": 3, "exit": 4},
}

def total(option):
    return sum(weights[c] * scores[option][c] for c in weights)

ranked = sorted(scores, key=total, reverse=True)
for name in ranked:
    print(f"{name}: {total(name)}")
```

```text
Option C: 60
Option B: 59
Option A: 57
```

The totals are close, which is realistic and informative: it tells you the decision is not clear-cut and that a pilot should break the tie. Try changing the weight of "skills" and watch the ranking move. The matrix does not give you the truth. It gives you a structured way to argue about what you value.

## Free tiers: a concept, not a number

Most large providers offer some form of **free tier**: a way to try services without paying, usually through a trial credit, a small always-free allowance on selected services, or a limited-time offer. The details change, so always read the provider's current terms rather than trusting a blog post.

The purpose is to let you learn and prototype at low risk. Treat free tiers as a classroom, not a hosting plan. Allowances are measured per service, so one unusual workload can leave the free zone while others stay inside it. Resources that you forget about, such as a running virtual machine or a large disk, can continue to consume allowance or money after you stop paying attention.

Good habits make free tiers safe. Create a budget alert on day one. Tag or name every experiment so you can find it. Delete what you no longer need when you finish each session. When you clean up, remember that deleting a virtual machine does not always delete attached disks, public IP addresses or snapshots; check each category. These habits cost nothing and prevent most surprise bills, which is a theme we return to in the next lesson on cost management.

## Avoiding lock-in

**Vendor lock-in** means that moving away from a provider would be so costly or slow that you effectively cannot. It is not a flaw in itself. Managed services save real effort, and using them deeply is often the right choice. The danger is lock-in you did not choose consciously.

Lock-in comes from several sources: proprietary data formats and APIs, deeply integrated identity and networking, data gravity (large datasets are slow and sometimes expensive to move), and your team's accumulated knowledge. Because each cloud's NoSQL database has its own query model, rewriting data access code is often the biggest cost of leaving.

You can reduce lock-in without avoiding managed services entirely:

- Prefer open standards and engines, such as standard SQL databases, containers and Kubernetes.
- Describe your infrastructure in code with a tool that supports several providers.
- Put provider-specific calls behind a small interface in your own code, so only one module changes if you switch.
- Keep backups or exports in a portable format.
- Decide on purpose where you accept lock-in, and write down why.

Complete portability has its own cost, since sticking to the lowest common denominator can mean building things the provider would have run for you. The goal is informed trade-offs, not purity.

## Common mistakes

- **Assuming a service mapping is exact.** Two "equivalent" services may differ in defaults, limits and behaviour. Verify the details in current documentation before migrating a design.
- **Choosing by reputation alone.** A provider that suits another company may not suit your workload, skills or data rules. Write criteria first, then compare.
- **Using one account for everything.** Mixing development and production in one boundary makes mistakes expensive and cost reports muddy. Separate environments.
- **Treating free tiers as unlimited.** Allowances are specific and can run out or expire. Set a budget alert and clean up after experiments.
- **Ignoring region constraints.** Not all services exist in all regions, and data location rules may apply. Check both before building.

## Quick check

1. What is the difference between a region and an availability zone?

**Answer:** A region is a geographic area containing several data centre sites. An availability zone is an isolated location inside a region with independent power and networking, so spreading across zones protects against a single-site failure.

2. Which unit in AWS, Azure and Google Cloud respectively is the basic boundary for resources and billing?

**Answer:** An account in AWS, a subscription in Azure and a project in Google Cloud.

3. Why is the CLI usually better than the console for repeated tasks?

**Answer:** A CLI command can be saved, reviewed and rerun exactly, while console clicks are manual and hard to repeat or audit.

4. Name the object storage service on each of the three clouds.

**Answer:** Amazon S3, Azure Blob Storage and Google Cloud Storage.

5. Name two practical ways to reduce lock-in.

**Answer:** Use open standards such as containers and standard SQL engines, and keep provider-specific code behind an interface in your own application. Infrastructure as code and portable backups also help.

## Key takeaways

- Large providers share the same core ideas: regions, zones, metered resources and layered services.
- Accounts, subscriptions and projects are the boundaries for billing and permissions; use separate ones for separate environments.
- The console, CLI and API all reach the same underlying API, and repeatable CLI or code beats manual clicking.
- A service mapping orients you by category, but equivalent services differ in defaults, limits and behaviour, so verify before relying on one.
- Choose a provider by writing requirements first, applying hard constraints, comparing with a scoring matrix and confirming with a pilot.
- Free tiers are for learning; protect yourself with budgets, tags and cleanup.
- Lock-in is a trade-off to manage consciously, not something to fear or ignore.
