---
title: "Routing Protocols: RIP, OSPF, and BGP"
summary: "Compare distance-vector and link-state routing, run a shortest-path calculation like OSPF does, and explain how BGP chooses paths between autonomous systems."
duration: 20
order: 11
---

# Routing Protocols: RIP, OSPF, and BGP

Static routes cannot survive a failed link, and no one can type routes into thousands of routers by hand. Routing protocols solve this by letting routers talk to each other, share what they know, and rebuild their tables when the network changes. The internet works because a handful of ideas from this lesson are applied at enormous scale.

## What you will learn

- Explain the difference between the distance-vector and link-state approaches.
- Describe convergence and how routing loops such as count to infinity arise and are prevented.
- Explain at a conceptual level how RIP works and why it suits only small networks.
- Describe how OSPF builds a link-state database and runs shortest path first, and run that calculation yourself.
- Explain what an autonomous system is and why interior and exterior routing differ.
- Describe the basics of BGP path selection and why policy matters more than speed.

## Why routers need protocols

A router sees only its own interfaces. It knows its connected networks, but it has no direct knowledge of a network three routers away. A **routing protocol** is a set of rules for routers to exchange information so each can build a table covering the whole network.

A good routing protocol must do several jobs. It must **discover** neighbours and networks. It must **choose** the best path when several exist. It must **react** when a link or router fails, by finding another path. And it must do this without creating loops or flooding the network with its own messages.

Different protocols make different trade-offs among simplicity, speed of reaction, and the size of network they can handle. Two families dominate teaching and practice. **Distance-vector** protocols share their routing tables with neighbours. **Link-state** protocols share a map of the network. A third idea, **path-vector**, is what BGP uses between organisations. We will meet all three.

## Distance-vector: routing by rumour

In a **distance-vector** protocol, each router tells its neighbours: "Here are the networks I can reach and how far away each one is." The "vector" is that list of destinations and distances. A router receiving this adds the cost of the link to that neighbour and keeps the best result for each network.

Picture asking for directions in a village. You ask each neighbour how far they are from the market. If one says "two streets" and the neighbour is one street away, you know it is about three streets via that neighbour. You never see the village map. You only know distances and which neighbour to ask, which is why this approach is sometimes called routing by rumour.

```mermaid
flowchart LR
    A["Router A<br/>knows: net1 cost 0"] -->|"advertises net1 cost 0"| B["Router B<br/>learns: net1 cost 1"]
    B -->|"advertises net1 cost 1"| C["Router C<br/>learns: net1 cost 2"]
```

Read the diagram left to right. The news about net1 spreads one hop at a time, and each router adds one. The strength of the idea is simplicity: routers need little memory and little processing. The weakness is that each router trusts what neighbours say without seeing the real topology, and that causes problems when things change.

## Convergence and routing loops

**Convergence** means that all routers have a consistent, correct view after a change. Until then, routers may disagree, and disagreement can create a **routing loop**, where packets bounce between two routers. Faster convergence means shorter disruption, so it is one of the main measures of a protocol.

Here is a classic failure with distance-vector. Router A reaches network N through the link A-N. Router B learns N from A, at cost 2. Now the A-N link fails. Before A can announce the loss, B tells A: "I can reach N at cost 2." A believes it, because it has no other route, and records N at cost 3 via B. But B's route actually goes through A. Next, B hears that A now claims cost 3, so B updates to 4, and A to 5. The distances keep climbing, the problem called **count to infinity**.

---

Protocols fight this in several ways. **Split horizon** forbids a router from advertising a route back out of the interface it learned it from. **Poison reverse** goes further and advertises that route back with an unreachable cost. A **maximum metric** defines "infinity" as a small number so that counting ends quickly. These help, but they do not eliminate every case, and that is a motivation for link-state.

## RIP at a conceptual level

The **Routing Information Protocol** (RIP) is the simplest widely known distance-vector protocol. Its metric is **hop count**: the number of routers between source and destination. Each router periodically sends its whole table to its neighbours, and the neighbours apply the rule above.

RIP limits the metric to a maximum of 15 hops. A value of 16 means unreachable. That is how RIP defines infinity, so counting to infinity stops quickly, but it also means RIP cannot be used in networks more than 15 routers across. It also uses split horizon and similar protections.

RIP has two more limits. Hop count ignores link quality: a path of two slow links beats a path of three fast ones, even though the second would be faster in practice. And because it relies on periodic updates and timers, it converges slowly after failures compared with newer protocols.

So why learn RIP? It is easy to configure and easy to understand, which makes it a perfect first example. In practice, it appears in small, simple networks and labs. Larger networks use link-state protocols or BGP.

## Link-state: everyone draws the same map

In a **link-state** protocol, every router builds the same detailed map of the network and then calculates its own best paths. Each router describes its own links: "I am router R1. I connect to R2 at cost 10 and to R3 at cost 1." This description is called a **link-state advertisement**. Each advertisement is flooded to every router in the area, not just to neighbours.

When all routers have received all advertisements, each holds an identical collection called the **link-state database** (LSDB). It is a complete graph of routers and links with costs. Each router then runs a shortest-path algorithm on the graph with itself at the root, and the result becomes its routing table.

Because every router has the real map, it does not need to trust a neighbour's summary. That is why link-state avoids the count-to-infinity problem and generally converges quickly. When a link fails, the routers on each end flood a new advertisement, every router updates its database, and each reruns the calculation.

The cost is resources. Routers need more memory for the database and more CPU time for the calculation, and flooding uses bandwidth. In large networks, that is the reason for dividing the network into areas.

## OSPF: link-state in practice

**Open Shortest Path First** (OSPF) is the most common link-state protocol inside an organisation. Its name describes its method: it is open (a public standard) and it uses the shortest path first algorithm, which is Dijkstra's algorithm.

OSPF routers work in stages. First they find neighbours by exchanging small hello messages on each link. Then they synchronise their link-state databases with neighbours. Then each router runs SPF over the database and installs the best routes. After that, hello messages keep working as a heartbeat. If hellos stop, the router assumes the neighbour or the link is down, floods an update, and the cycle repeats.

OSPF uses a **cost** as its metric. Cost is usually derived from link bandwidth, so faster links are cheaper. This avoids the hop-count problem of RIP: two fast links can beat one slow link.

```mermaid
stateDiagram-v2
    [*] --> Down
    Down --> Neighbors: "hello received"
    Neighbors --> Synced: "databases exchanged"
    Synced --> Routes: "SPF run on database"
    Routes --> Synced: "link change flooded"
    Synced --> Down: "hellos stop"
```

The diagram shows the lifecycle in simplified form. Real OSPF has more states, but the core pattern is: discover, synchronise, calculate, and repeat when something changes.

## OSPF areas

A very large network would make every router hold and process a giant database, and a link flapping anywhere would trigger recalculations everywhere. OSPF controls this by dividing the network into **areas**.

Routers inside an area share complete link-state detail only with each other. Every OSPF network with several areas has a central area called the **backbone** (area 0), and every other area must connect to it. Routers that sit on the border between areas are **area border routers**. They summarise the contents of one area for the others, so a router in one area sees "this group of networks is reachable via the border router" instead of every link inside.

The result is a smaller database on each router and local failures that stay local. The price is some design planning: you must choose area boundaries carefully, and summaries hide detail, so paths chosen across areas may be slightly less optimal than a full view would give. For small networks, a single area is perfectly fine.

## Running shortest path first

We can run the same calculation OSPF uses. Our network has four routers. Costs are shown on the links, and links work the same in both directions.

```mermaid
flowchart LR
    R1["R1"] ---|"10"| R2["R2"]
    R1 ---|"1"| R3["R3"]
    R2 ---|"1"| R4["R4"]
    R3 ---|"5"| R4
```

R1 and R2 share a direct link, but it costs 10. The longer route R1, R3, R4, R2 costs 1 plus 5 plus 1, which is 7. A hop-count protocol would choose the direct link, and a cost-based one should not. The code below stores the link-state database as a dictionary and runs Dijkstra from R1. It also records the **first hop**, because a routing table needs the next hop, not the whole path.

```python
import heapq
# Link-state database: router -> {neighbor: link cost}
lsdb = {"R1": {"R2": 10, "R3": 1}, "R2": {"R1": 10, "R4": 1},
        "R3": {"R1": 1, "R4": 5}, "R4": {"R2": 1, "R3": 5}}
def spf(graph, source):
    dist = {source: 0}
    first_hop = {source: None}
    queue = [(0, source)]
    while queue:
        d, node = heapq.heappop(queue)
        if d > dist[node]:
            continue
        for nbr, cost in graph[node].items():
            nd = d + cost
            if nbr not in dist or nd < dist[nbr]:
                dist[nbr] = nd
                first_hop[nbr] = nbr if node == source else first_hop[node]
                heapq.heappush(queue, (nd, nbr))
    return dist, first_hop
dist, hop = spf(lsdb, "R1")
for router in sorted(dist):
    print(router, "cost", dist[router], "next hop", hop[router])
```

```text
R1 cost 0 next hop None
R2 cost 7 next hop R3
R3 cost 1 next hop R3
R4 cost 6 next hop R3
```

## How the algorithm works

The code uses a priority queue to always examine the closest unvisited router next. Starting at R1 with distance 0, it looks at R1's neighbours. R2 is reachable at cost 10, and R3 at cost 1. It stores both and pops the cheapest, R3.

From R3, it can reach R4 at 1 plus 5, which is 6. That is new information, so it is recorded. Now the queue holds R2 at 10 and R4 at 6, so R4 is next. From R4 the algorithm finds R2 at 6 plus 1, which is 7. That is better than 10, so the entry for R2 is replaced. Finally the queue empties and every router has its shortest cost.

Look at the output. R2 is reached at cost 7 through next hop R3, not through the directly connected R2 link. That is what the routing table on R1 would contain. Notice that the router only needed the **first hop**. Each later router makes its own decision, which fits hop-by-hop forwarding from the previous lesson.

An important property follows: every router runs the same algorithm on the same database, so the individual decisions fit together consistently, and loops do not form once databases agree.

## Autonomous systems and interior versus exterior routing

The internet is not one network under one owner. It is a collection of independently run networks, each called an **autonomous system** (AS). An AS is a set of networks and routers under a single administrative control that presents a common routing policy to the world. Internet service providers, universities, large companies, and cloud providers each operate one or more. Each AS is identified by an **AS number**.

Inside an AS, the operator controls every router and wants the best technical path. Protocols used there are **interior gateway protocols** (IGPs), and RIP and OSPF are examples. Between ASes, the situation is different. Organisations are competitors, customers, and partners. They do not want to expose their internal maps, and they care about business rules: who may carry whose traffic, and at what cost. Protocols used between ASes are **exterior gateway protocols**, and the one used between networks on the internet is BGP.

```mermaid
flowchart LR
    subgraph AS1["AS A: uses OSPF inside"]
        A1["R"] --- A2["R"]
    end
    subgraph AS2["AS B: uses OSPF inside"]
        B1["R"] --- B2["R"]
    end
    A2 ---|"BGP"| B1
```

The two ASes run their own interior protocol internally and talk BGP only across the border.

## BGP basics

The **Border Gateway Protocol** (BGP) exchanges reachability between autonomous systems. Each router that speaks BGP is configured with explicit neighbours, called peers, and the connection runs over TCP, which gives reliable delivery without BGP needing its own retransmission.

BGP is a **path-vector** protocol. It is like distance-vector, but each advertisement includes the full list of AS numbers that the route has passed through, called the **AS path**. A router announces: "I can reach 203.0.113.0/24, and the path is AS 64500, then AS 64501." The path serves two purposes. It is a loop detector: if a router sees its own AS number in a received path, it discards the route, so loops are avoided. It is also a rough measure of distance, counted in ASes.

BGP does not try to find the fastest path. It carries routes and lets each operator apply **policy** to decide which to prefer and which to announce to whom. A provider may carry traffic for paying customers but not for free for others. That is why BGP has many configurable attributes, and why its decisions reflect agreements, not only geography. BGP also converges slowly compared with an IGP, because it favours stability at a global scale.

## BGP path selection

When a BGP router hears several routes for the same prefix, it applies a sequence of tie-breakers. The exact order varies by implementation, but the common core is shared.

1. Prefer the route with the highest **local preference**, a value the operator sets to express policy. For example, prefer routes learned from a customer over routes learned from a paid provider.
2. Prefer the route with the **shortest AS path**.
3. Prefer routes learned from external peers over routes learned inside the AS, and then prefer the closest exit by interior cost.
4. Use final tie-breakers, such as the lowest router identifier, to make the choice deterministic.

The key idea is that policy comes first and path length second. An operator can choose a longer AS path because it is cheaper or contractually preferred. Because BGP trusts what neighbours announce, a mistaken or malicious announcement can attract traffic that belongs elsewhere. Filtering announcements and validating them are important operational practices, and they are why BGP mistakes sometimes affect large parts of the internet.

## Putting it together

A typical organisation uses several mechanisms together. Hosts use a default gateway. Inside the company, an IGP such as OSPF keeps every internal router aware of every internal network and reroutes around failures. At the edge, a few static routes or BGP sessions connect to providers. The provider networks use their own IGP inside and BGP between each other.

| Property | RIP | OSPF | BGP |
|---|---|---|---|
| Family | distance-vector | link-state | path-vector |
| Used | inside an AS | inside an AS | between ASes |
| Metric | hop count | link cost | policy and AS path |
| Convergence | slow | fast | deliberately slow and stable |
| Best for | small, simple networks | medium and large organisations | the internet edge |

When designing or reading a network, first ask which layer of routing you are looking at: host default route, interior routing, or exterior routing. Most confusion disappears once you know which one is involved.

## Common mistakes

- **Treating hop count as quality.** RIP counts routers, not speed. A short path over slow links can be worse than a longer path over fast ones.
- **Assuming link-state routers only know their neighbours.** Every router in an OSPF area holds the full map. That is the reason it converges quickly and why it needs more memory.
- **Thinking BGP finds the fastest route.** It follows policy first and AS path length second. The chosen path may not be the quickest.
- **Using one protocol for everything.** Interior and exterior routing solve different problems. Running BGP internally for a small network adds complexity, and RIP cannot express the policy an internet edge needs.
- **Forgetting the first hop in shortest path results.** A path such as R1, R3, R4, R2 is not what goes in the routing table. The table holds only the next hop toward each destination.

## Quick check

1. What does a distance-vector router share with its neighbours, and what does it not know?

   **Answer:** It shares its list of destinations and distances. It does not know the full topology, only distances and which neighbour to use.

2. Why is count to infinity a problem, and name one way protocols limit it.

   **Answer:** Routers keep raising each other's metric for an unreachable network while packets loop. Split horizon, poison reverse, and a small maximum metric (RIP's 16) limit it.

3. In OSPF, what is the link-state database and what is done with it?

   **Answer:** It is the identical map of routers and link costs held by every router in the area. Each router runs shortest path first on it to build its routing table.

4. In the R1 example, why is the path to R2 via R3 chosen over the direct link?

   **Answer:** The direct link costs 10, but R1 to R3 to R4 to R2 costs 1 plus 5 plus 1, which is 7, so the lower cost wins.

5. Why do ASes use BGP between them instead of OSPF?

   **Answer:** Between organisations, policy and control matter more than the shortest path. BGP carries AS paths, hides internal maps, and lets each operator apply policy.

## Key takeaways

- Routing protocols let routers discover networks, pick paths, and react to failures automatically.
- Distance-vector routers share distances with neighbours, while link-state routers flood a map and compute paths themselves.
- Convergence is the time to a consistent view after a change, and loops such as count to infinity happen while views disagree.
- RIP uses hop count with a small limit, making it simple but suitable only for small networks.
- OSPF builds a link-state database, runs shortest path first on it, and uses areas to keep large networks manageable.
- An autonomous system is a network under one administrative control. Interior protocols run inside it and BGP runs between them.
- BGP carries AS paths and chooses routes by policy first, with path length as a common tie-breaker.
