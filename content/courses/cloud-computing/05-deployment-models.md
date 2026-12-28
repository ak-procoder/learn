---
title: "Cloud Deployment Models"
summary: "Compare public, private, community, hybrid and multi-cloud deployments, and choose the right one for a workload using data sensitivity, latency, control, regulation and cost."
duration: 20
order: 5
---

# Cloud Deployment Models

Service models such as IaaS, PaaS and SaaS describe what the provider manages for you. Deployment models answer a different question: who owns the infrastructure, who else shares it, and where does it live? Picking the wrong deployment model can lock sensitive data in the wrong place, make an application too slow for its users, or lead to a bill nobody expected. This lesson gives you a clear way to think about the choice.

## What you will learn

- Define public, private, community and hybrid clouds and say who owns and uses each.
- Explain how multi-cloud differs from hybrid cloud.
- Describe, at a conceptual level, how a private network connects to a public cloud.
- Evaluate a workload against data sensitivity, latency, control, regulation and cost.
- Use a decision flowchart and a trade-offs table to justify a recommendation.

## Two questions behind every model

A deployment model is defined by two things: who owns and operates the infrastructure, and who is allowed to use it. Everything else follows from those two answers.

Think about housing. You can rent an apartment in a large building where many tenants share the walls, the lobby and the maintenance team. You can build your own house and look after everything. You can join a housing cooperative that a group of neighbours with similar needs run together. Or you can own a house and also rent an apartment in the city when you need extra space. Each option trades money, control and effort differently.

Cloud works the same way. The five common patterns are **public cloud**, **private cloud**, **community cloud**, **hybrid cloud** and **multi-cloud**. They are not ranked from worst to best. Each one is the right answer for some workload, and many real organisations use more than one at once.

One point causes confusion early: deployment models are independent of service models. You can run IaaS in a public cloud or in a private cloud. You can run PaaS in either too. Always keep the two questions separate: what is managed for me (service model), and who shares the infrastructure (deployment model).

## Public cloud

In a **public cloud**, a provider owns large data centres and rents capacity to many unrelated customers over the internet. AWS, Microsoft Azure and Google Cloud are well-known examples. Anyone who can sign up and pay can become a customer.

The key idea is **multi-tenancy**: many customers, called tenants, share the same physical hardware. The provider uses virtualization and access controls so that one tenant cannot see another's data. You get a logical slice of a very large pool, not your own machines.

This is why the public cloud scales so well. Because thousands of customers share the pool, the provider can keep spare capacity available, and you can add or remove resources in minutes. You pay for what you use instead of buying hardware up front, which turns a large capital expense into an ongoing operating expense.

The trade-offs are real, though. You give up control over the hardware, the physical location of some details and the pace of provider changes. You depend on the provider's security and availability. You must also configure your own part correctly, because the provider secures the cloud itself while you remain responsible for how you use it. Many public cloud incidents come from customer misconfiguration, not from provider failure.

## Private cloud

A **private cloud** is cloud infrastructure used by a single organisation. The same cloud behaviours apply: self-service, pooled resources, elastic allocation and metered usage. The difference is that only one organisation's workloads run there.

A private cloud can live in the organisation's own data centre, which is often called on-premises. It can also be hosted by a provider in dedicated hardware reserved for one customer. What matters is exclusivity, not the building.

Why would anyone choose this? Control and isolation. A bank might need to decide exactly which hardware stores certain records, how it is audited, and who has physical access. A research lab might have specialised equipment that must sit next to its instruments. A private cloud lets these organisations keep cloud-style convenience while meeting strict rules.

The cost is responsibility. Someone has to buy, rack, power, cool, patch and replace the hardware, and must size capacity in advance. If you buy too little, projects wait. If you buy too much, money sits idle. Elasticity is limited by what you own.

A common beginner mistake is to assume that any virtualized server room is a private cloud. A real private cloud also offers self-service provisioning and usage tracking. Without those, you simply have virtualized servers.

## Community cloud

A **community cloud** is shared by several organisations that have common requirements, such as the same regulations, security needs or mission. The infrastructure may be owned by one member, by several members together, or by a third party. Access is limited to the community.

Picture a group of hospitals that must follow the same patient-privacy rules, or several government agencies with the same security requirements. Each could build its own private cloud, but they would duplicate cost and effort. Pooling resources into one shared platform lets them split the bill while still keeping outsiders away.

The benefit sits between public and private. You get lower cost than a private cloud because the expense is shared, and you get a more controlled audience than a public cloud because membership is restricted. Compliance controls can be designed once for everyone's shared rules.

The limits are governance and flexibility. Members must agree on policies, upgrades, funding and what happens when someone leaves. A community cloud is less common than the other models, partly because those agreements are hard to reach. You should know the term, since exams and architecture documents use it, but expect to meet public, private and hybrid designs far more often in practice.

## Hybrid cloud

A **hybrid cloud** combines two or more distinct environments, usually a private environment and a public cloud, that stay separate but are connected so workloads and data can move or interact between them.

The word that matters is connected. Using a public cloud for email and a private data centre for payroll, with no link between them, is just two separate systems. Hybrid means they cooperate, for example a web application in the public cloud reading records from a database that stays in a private data centre.

Why do organisations end up here? Seldom by pure design. Often they already own data centres and cannot move everything at once. Sometimes regulations require certain data to stay in a controlled place while the public-facing parts scale freely elsewhere.

One well-known hybrid pattern is **cloud bursting**. The application normally runs on private capacity. When demand spikes beyond what that capacity handles, extra copies start in the public cloud, then shut down when demand falls. You pay for extra capacity only while you use it.

Hybrid brings the benefits of both worlds and the complexity of both. You now manage two environments, two sets of tools and the connection between them. Teams often underestimate that last part.

## How hybrid environments connect

A hybrid design only works if the environments can talk safely. At a conceptual level, there are three layers to get right: the network path, identity, and naming.

For the network path, there are two main options. A **site-to-site VPN** (virtual private network) creates an encrypted tunnel across the public internet. It is quick to set up and inexpensive, but performance depends on the internet's conditions. A **dedicated private link** is a physical connection ordered through a provider or carrier that does not cross the public internet. It usually offers steadier speed and delay but takes longer to arrange and costs more. Cloud vendors sell their own versions of both.

```mermaid
flowchart LR
    A["Private data centre<br/>(databases, legacy apps)"] --- B["Encrypted VPN tunnel<br/>over the internet"]
    A --- C["Dedicated private link"]
    B --- D["Public cloud network<br/>(web tier, analytics)"]
    C --- D
    E["Shared identity system"] -.-> A
    E -.-> D
```

Read the diagram from left to right. The private data centre and the public cloud network are separate places. Either connection type, or both together for backup, links them. Notice the identity box at the bottom: if people need separate passwords on each side, security weakens and support costs rise, so organisations usually link their identity systems too.

---

The third layer, naming, means that internal names such as the address of a database must resolve correctly on both sides. Addresses must also not overlap. If both networks use the same private address range, traffic cannot be routed between them, which is a classic early mistake.

## Multi-cloud

**Multi-cloud** means using services from two or more public cloud providers. For example, an organisation might run its main application on one provider and its analytics on another.

Multi-cloud and hybrid are different ideas. Hybrid mixes private and public environments. Multi-cloud mixes several public providers. An organisation can be both: a private data centre linked to two public clouds.

There are good reasons to do it. A team may want the best service for a specific job, since providers differ in strengths. A company that acquires another business may inherit a different provider. Some organisations want to reduce **vendor lock-in**, which is the difficulty of leaving a provider once your systems depend on its unique features. Others want a second provider as protection against a provider-wide outage.

---

The costs are less obvious. Each provider has its own console, security model, names for similar services and billing. Your team needs skills in each. Data moving between providers can add charges and delay. To keep portability, you may have to avoid each provider's most powerful managed services, which means giving up some of the benefits you moved to cloud for.

So multi-cloud is a deliberate choice with a clear reason, not an automatic safety measure. Adding a second provider without a plan often adds complexity and cost without adding resilience.

## Factor one: data sensitivity and regulation

Choosing a model starts with a structured look at the workload. Five factors matter most. The first two are tightly related: how sensitive the data is, and what the law and your contracts require.

Classify the data first. Public marketing content, internal documents, customer personal data and payment or health records need different protection. The more damaging a leak would be, the more careful you must be about who shares the infrastructure and where the data lives.

---

Regulation adds hard rules. Some laws and industry standards say where certain data may be stored, who may access it, and what audit evidence you must keep. This is called **data residency** or **data sovereignty** when it concerns the physical or legal location of data. We will not list specific laws here because they differ by country and change over time. Your habit should be to ask the compliance or legal team early, before design starts.

Importantly, regulation rarely says "you must use a private cloud." Public providers offer controls, certifications and regional placement that satisfy many requirements. Rules usually constrain how and where data is handled, so check what is required rather than assuming. If a requirement truly demands dedicated hardware or in-house operation, that pushes the decision towards private or hybrid.

## Factors two to four: latency, control and cost

The next three factors balance performance, ownership and money.

**Latency** is the delay between a request and a response. Physical distance and network hops add delay. If an application serves users in one city, placing it in a far-away region hurts them. If a factory machine needs a response within a few milliseconds, the computer may have to sit in the same building, which favours private or on-premises capacity for that part of the system. Latency also matters between your own components: a web tier in the public cloud calling a database in a private data centre across a link pays that delay on every query.

---

**Control** is how much you can decide about hardware, software versions, network layout, maintenance windows and physical access. More control usually means more responsibility. Ask whether you truly need that control or just like having it.

**Cost** has two shapes. Public cloud has low entry cost and charges by use, which suits uncertain or varying demand. Private cloud has a high entry cost but can be economical when demand is large, steady and predictable, because owned hardware does not charge per hour. Remember hidden costs too: staff time, data transfer between environments, and the price of migrating later.

## A decision flowchart

The following flowchart turns the factors into a starting recommendation. It is a thinking aid, not a law, because real decisions involve more detail.

```mermaid
flowchart TD
    A["Start: a workload"] --> B{"Must data stay in<br/>an environment you control?"}
    B -->|"Yes, strictly"| C{"Do other parts of the system<br/>benefit from elastic scale?"}
    B -->|"No"| D{"Is demand steady, large<br/>and predictable?"}
    C -->|"Yes"| E["Hybrid cloud"]
    C -->|"No"| F["Private cloud"]
    D -->|"Yes, and you have<br/>staff to run it"| G{"Do you need extra<br/>capacity at peaks?"}
    D -->|"No or uncertain"| H["Public cloud"]
    G -->|"Yes"| E
    G -->|"No"| F
```

Start at the top. The first question asks about hard constraints, because a hard constraint outweighs convenience. If data must stay in a controlled environment but you still want elastic scale for other components, the answer is hybrid. If not, the answer is private.

If there is no strict constraint, the second question looks at demand. Steady, large demand with skilled staff may justify owning capacity. Varying or uncertain demand points to public cloud, where you pay for what you use. Notice that the flowchart never mentions multi-cloud or community cloud. Those are added for specific reasons, such as a shared regulated community or a deliberate wish to use two providers, and they refine the result rather than replace it.

## Trade-offs at a glance

This table summarises how the models compare. Treat words such as "high" and "low" as general tendencies, since real deployments vary.

| Aspect | Public | Private | Community | Hybrid | Multi-cloud |
|---|---|---|---|---|---|
| Who owns infrastructure | Provider | One organisation or its host | Members or a third party | Mixed | Several providers |
| Who shares it | Many tenants | Single organisation | Members only | Depends on part | Depends on provider |
| Up-front cost | Low | High | Medium | Medium to high | Low to medium |
| Elasticity | Very high | Limited by owned capacity | Limited | High on public side | High |
| Control | Lower | Highest | Medium | Mixed | Lower per provider |
| Operational effort | Lower | Highest | Shared | High | High |
| Typical reason | Speed, variable demand | Strict control | Shared rules and costs | Gradual migration, regulated data | Best-fit services, reduced lock-in |

Read the table by column. Public is cheapest to start and easiest to scale, but offers the least control. Private is the opposite. Hybrid and multi-cloud both buy flexibility by accepting extra complexity. The most important row for beginners is operational effort: control is never free, and someone must do the work.

## A hypothetical worked example

Consider a hypothetical online clinic. It has a public website and a mobile app, and it stores patient records.

The website and app have unpredictable traffic, with peaks when a health topic is in the news. That favours public cloud for elastic scaling. The patient records are highly sensitive, and the clinic's rules say they must stay in a specific controlled location with detailed audit logs. That pushes the record database towards a private environment.

The result is a hybrid design. The web and app servers run in a public cloud and scale automatically. They reach the records through an authenticated service over a private link to the clinic's own environment. Because every page that shows a record needs that call, the team measures latency early and places the public cloud region close to the private data centre.

They also decide not to use a second public provider, since they have no reason to, and a small team cannot easily maintain skills on three platforms. Notice the method: they separated the workload into parts, judged each against the five factors, then connected the parts. That approach scales to larger systems.

## Common mistakes

- **Assuming private means secure and public means insecure.** Security depends on configuration, skills and process. A well-run public cloud can be safer than a neglected private one. Judge the controls, not the label.
- **Treating multi-cloud as free insurance.** A second provider adds skills, cost and complexity. Use it for a stated reason, and test that failover actually works.
- **Ignoring the network between environments.** In hybrid designs, link delay, bandwidth, data transfer charges and overlapping address ranges often cause the problems. Plan them first.
- **Deciding once for the whole organisation.** Different workloads have different needs. Evaluate each workload separately.
- **Forgetting the exit plan.** Before committing, ask how you would move your data and applications out, and how long that would take.

## Quick check

1. What two questions define a deployment model?

   **Answer:** Who owns and operates the infrastructure, and who is allowed to use it.

2. How does hybrid cloud differ from multi-cloud?

   **Answer:** Hybrid connects different kinds of environments, usually private and public. Multi-cloud uses two or more public cloud providers. A design can be both.

3. A workload has strict data-location rules but also needs large elastic scale for a public-facing part. Which model fits, and why?

   **Answer:** Hybrid. Sensitive data stays in a controlled environment while the scalable part runs in a public cloud, linked by a secure connection.

4. Name two ways to connect a private data centre to a public cloud and one difference between them.

   **Answer:** A site-to-site VPN and a dedicated private link. The VPN runs encrypted over the internet and is quick and cheap to set up. The dedicated link avoids the public internet and usually gives steadier performance but takes longer and costs more.

## Key takeaways

- Deployment models describe ownership and sharing, and are separate from service models.
- Public cloud offers multi-tenant scale and low entry cost, private cloud offers control and exclusivity, and community cloud shares a controlled platform among similar organisations.
- Hybrid cloud means connected private and public environments, and cloud bursting is one common pattern for it.
- Multi-cloud uses several public providers, and it needs a clear reason because it adds complexity.
- Choose by evaluating data sensitivity, regulation, latency, control and cost for each workload.
- Hybrid connectivity depends on the network path, shared identity and consistent naming without overlapping addresses.
- Control and responsibility come together: more of one means more of the other.
