---
title: "Routing Fundamentals"
summary: "Read a routing table, apply longest-prefix match, explain how ARP and TTL fit in, and trace a packet hop by hop across several networks."
duration: 15
order: 10
---

# Routing Fundamentals

Switches move frames inside one network, but the internet is millions of networks joined together. Routers are the devices that glue them, and each router answers one question thousands of times a second: "Where should this packet go next?" Understanding that single decision explains how your request reaches a server on another continent and how engineers find out why it did not.

## What you will learn

- List what a routing table contains and read each entry.
- Explain the role of the default gateway for a host.
- Apply longest-prefix match to choose between overlapping routes.
- Compare static and dynamic routing and explain how a router picks among competing sources.
- Explain how ARP, MAC addresses, and TTL work together as a packet crosses routers.
- Trace a packet hop by hop and say what changes and what stays the same at each hop.

## What a router does

A **router** connects two or more IP networks and forwards **packets** between them. A packet is the unit of data at the network layer (layer 3), and it carries a source and a destination IP address. A router has several interfaces, each in a different network, and with each interface comes an address in that network.

When a packet arrives, the router does not know the whole path to the destination. It only needs to decide the next step, called the **next hop**: the neighbouring router, or the final host, to hand the packet to. Each router makes its own local decision, and the path emerges from many small choices. This is **hop-by-hop forwarding**.

The router decides by consulting its **routing table**. Compare it to road signs. A sign at each junction does not describe your whole journey. It tells you which way to go for the next stretch toward your destination. As long as every junction's sign is right, you arrive.

## What a routing table contains

A **routing table** is a list of routes. Each route says: "To reach destinations in this network, send the packet this way." A typical entry holds a few fields.

- **Destination prefix**: a network written in CIDR form, such as `10.1.0.0/16`. It describes a range of addresses.
- **Next hop**: the IP address of the neighbouring router to forward to. For a directly connected network, there is no next hop, and the router delivers straight to the host.
- **Outgoing interface**: which port to send the packet out of.
- **Metric**: a number that expresses how good the route is, used to compare routes to the same destination.
- **Source of the route**: whether it was directly connected, configured by hand, or learned from a routing protocol.

Here is an illustrative table in a simplified, readable form. Real devices print different layouts, but the information is the same.

```text
Destination      Next hop        Interface   Source
10.1.5.0/24      (connected)     eth1        connected
10.1.0.0/16      10.1.255.1      eth2        dynamic
10.0.0.0/8       10.255.0.1      eth3        static
0.0.0.0/0        192.168.1.1     eth0        static
```

On Linux you can view your own table with `ip route`, and on macOS with `netstat -rn`. Both are read-only commands and safe to run.

## The default gateway

Most hosts do not run a full routing table. A laptop knows only two things: its own network, and one router to use for everything else. That router is the **default gateway**.

When your laptop wants to send a packet, it first compares the destination IP address with its own subnet, using its subnet mask. If the destination is in the same subnet, the laptop delivers the packet directly to that host. If not, the laptop sends the packet to the default gateway and trusts it to take over.

This is why a wrong or missing default gateway produces a very recognisable symptom. You can talk to devices in your own network, such as a printer, but you cannot reach anything beyond it. If local pings work but the internet does not, check the gateway setting early.

The default route is written `0.0.0.0/0`, a prefix of length zero that matches every address. Routers use default routes too. A small office router typically has a default route that points to its internet provider, and it does not need to know the rest of the world.

## Longest-prefix match

A destination often matches several routes. The address `10.1.5.7` is inside `10.1.5.0/24`, `10.1.0.0/16`, `10.0.0.0/8`, and the default `0.0.0.0/0` all at once. Which should the router use?

The rule is **longest-prefix match**: choose the matching route with the **longest prefix**, meaning the largest number after the slash. A longer prefix describes a smaller, more specific group of addresses, so it carries more precise knowledge.

The reason is practical. Routing tables are built so that general routes cover large areas and specific routes describe exceptions. A company might advertise `10.0.0.0/8` as a whole, but one department's `10.1.5.0/24` might live behind a different router. The specific route wins, so traffic goes where it really belongs. The default route is the least specific entry and acts as the last resort.

Using the table above, here are four worked examples.

| Destination | Matching routes | Winner | Why |
|---|---|---|---|
| `10.1.5.7` | /24, /16, /8, /0 | `10.1.5.0/24` | longest match, /24 |
| `10.1.9.9` | /16, /8, /0 | `10.1.0.0/16` | /24 does not contain `10.1.9.9` |
| `10.200.0.1` | /8, /0 | `10.0.0.0/8` | second octet 200 is outside the /16 |
| `8.8.8.8` | /0 only | `0.0.0.0/0` | nothing else matches |

## Longest-prefix match in code

Seeing the rule as a small program makes it concrete. This script keeps the routes as a list, finds every route that contains the destination, and picks the one with the largest prefix length. It uses only Python's standard `ipaddress` module.

```python
import ipaddress

routes = [
    ("0.0.0.0/0", "192.168.1.1"),
    ("10.0.0.0/8", "10.255.0.1"),
    ("10.1.0.0/16", "10.1.255.1"),
    ("10.1.5.0/24", "10.1.5.254"),
]

def lookup(dest):
    addr = ipaddress.ip_address(dest)
    matches = [(ipaddress.ip_network(p), nh) for p, nh in routes
               if addr in ipaddress.ip_network(p)]
    best = max(matches, key=lambda m: m[0].prefixlen)
    return best[0], best[1]

for d in ["10.1.5.7", "10.1.9.9", "10.200.0.1", "8.8.8.8"]:
    net, nh = lookup(d)
    print(f"{d:<11} -> {str(net):<12} via {nh}")
```

```text
10.1.5.7    -> 10.1.5.0/24  via 10.1.5.254
10.1.9.9    -> 10.1.0.0/16  via 10.1.255.1
10.200.0.1  -> 10.0.0.0/8   via 10.255.0.1
8.8.8.8     -> 0.0.0.0/0    via 192.168.1.1
```

The output matches the table. Real routers do not loop over every route like this. They use special data structures and hardware so that lookups take a fixed, tiny amount of time, but the decision they reach is the same.

## Static and dynamic routing

Routes get into a table in three ways. **Connected** routes appear automatically when an interface has an address. **Static routes** are typed in by an administrator. **Dynamic routes** are learned from other routers using a **routing protocol**, which we study in the next lesson.

Static routing is simple, predictable, and uses no bandwidth for route exchange. It suits small networks and stub sites with one way out, such as the default route toward a provider. Its weakness is that it cannot adapt. If a link fails, a static route keeps pointing into the failure until a person edits it. It also scales badly, since every change must be made by hand on every router.

Dynamic routing lets routers share what they know. When a link goes down, neighbours notice, tell one another, and the routers recompute their tables. That adaptation is essential in large networks with redundant links. The cost is extra configuration, extra processing, and a new category of faults, such as routes that are advertised wrongly. Most real networks combine both: dynamic routing inside, with a few static routes where simplicity wins.

## Metrics and administrative preference

Sometimes two sources offer a route to the same prefix. A router needs rules to pick one, and there are two levels.

The first is **administrative preference**, called administrative distance on some vendors' equipment. It ranks how much the router trusts each source of routes. A directly connected network is trusted most, a static route next, and routes from different dynamic protocols are ranked below that in an order the vendor defines. The router compares sources first and keeps only the route from the most trusted source.

The second level is the **metric**. When the same protocol offers several paths to a prefix, the metric decides. Depending on the protocol it might be a hop count, a cost based on link speed, or something else. Lower is better. Metrics from different protocols are not comparable, which is exactly why administrative preference exists.

```mermaid
flowchart TD
    A["Packet destination"] --> B["Find all routes that match"]
    B --> C["Longest prefix wins"]
    C --> D{"Several routes with<br/>the same prefix?"}
    D -->|"yes"| E["Prefer most trusted source"]
    E --> F["Then prefer lowest metric"]
    D -->|"no"| G["Use that route"]
    F --> G
```

Read the diagram top to bottom. Prefix length is checked first, always. Only when routes tie on prefix length do trust and metric come into play. A common mistake is to assume a cheaper metric can override a more specific prefix. It cannot.

## ARP: from IP address to MAC address

A routing table gives a next-hop **IP** address, but the frame that carries the packet across an Ethernet link needs a destination **MAC** address. The **Address Resolution Protocol** (ARP) bridges the gap for IPv4.

When a host or router needs the MAC address for an IP address on its local network, it broadcasts an ARP request: "Who has 192.168.1.1? Tell me." The owner replies directly with its MAC address. The asker stores the answer in an **ARP cache** for a while, so it does not need to ask for every packet.

ARP only works inside one broadcast domain. You never ARP for a far-away destination. You ARP for the next hop, the gateway, which is always on your own subnet. This is one of the most important facts in routing: **ARP resolves only the next hop, never the final destination.**

Because ARP replies are not authenticated, an attacker on the same network can send false ones. We will return to that attack, called ARP spoofing, in the security lesson.

## TTL: stopping packets that wander

Routing tables can be wrong, and a mistake can send a packet in circles. Without protection, such a packet would circulate forever and clog the network. The IP header therefore contains a **Time To Live** (TTL) field, a counter set by the sender.

Each router that forwards the packet **decrements TTL by one**. If TTL reaches zero, the router drops the packet instead of forwarding it, and usually sends back an error message called ICMP Time Exceeded to the source. The name is historical. TTL no longer measures seconds. It really counts hops.

This design has a useful side effect. The `traceroute` command (called `tracert` on Windows) sends probes with TTL 1, then 2, then 3, and so on. Each router in turn drops a probe and reports back, so you learn the routers along the path. Remember this when diagnosing: a star where a hop should be may only mean that router does not answer, not that traffic stops there.

## Following one packet hop by hop

Let us follow a packet from laptop A to server S through two routers. A is on one network, S is on another, and routers R1 and R2 sit between them. A sends the packet to its default gateway, R1.

```mermaid
sequenceDiagram
    participant A as Laptop A
    participant R1 as Router R1
    participant R2 as Router R2
    participant S as Server S
    A->>R1: ARP request for gateway, reply gives R1 MAC
    A->>R1: Frame to R1 MAC, packet A to S, TTL 64
    R1->>R2: Frame to R2 MAC, packet A to S, TTL 63
    R2->>S: Frame to S MAC, packet A to S, TTL 62
    S->>R2: Reply packet S to A
```

The starting TTL of 64 is only an example, because the initial value depends on the sending system. Read the arrows and notice two things. First, the **IP addresses never change**: the packet always says "from A to S". Second, the **MAC addresses change at every hop**. At each link the frame is addressed to the next device on that link only.

At each router the sequence is the same. Receive the frame, check that it is addressed to this router's MAC, remove the frame, decrement TTL, look up the destination in the routing table, find the next hop, resolve its MAC with ARP if needed, and build a new frame for the next link.

## Why this matters when troubleshooting

This model turns vague problems into specific questions. Can the host reach its default gateway? If not, look at layer 2, the IP settings, or the switch. Does the gateway have a route for the destination? If the router sends the packet out the wrong interface, check the longest match. Does the return path exist? Packets need a route back as well, and a very common fault is that the request arrives but the reply has no route home.

Forwarding is **asymmetric** in this way. The forward path and the return path are computed independently, and they may differ. A ping that fails could be failing on the way out or on the way back, and the symptom looks the same.

A good habit is to work from the host outward. Check the local IP and mask, then the gateway, then a destination beyond it, and use `traceroute` to see where progress stops. Each step eliminates one part of the model you just learned.

## Common mistakes

- **Choosing the route with the best metric instead of the longest prefix.** Prefix length is compared first. Metric only breaks ties between routes of equal prefix length and equal trust.
- **Believing ARP finds the remote server's MAC address.** ARP only resolves addresses on your own subnet, which means the next hop. The destination MAC is never the far-away server.
- **Thinking IP addresses change at each hop.** They stay the same (apart from address translation, which is a separate topic). The MAC addresses change on every link.
- **Forgetting the return route.** A packet can reach its destination and the reply can still vanish if the destination or an intermediate router has no route back.
- **Relying on static routes in changing networks.** A static route does not react to failures. Use dynamic routing where links can fail and alternatives exist.

## Quick check

1. A router has routes for `172.16.0.0/16` and `172.16.4.0/24`. Which one is used for `172.16.4.9`, and why?

   **Answer:** The `/24` route, because both match and the longer prefix is more specific.

2. A host can ping its printer but not any internet address. What should you check first?

   **Answer:** The default gateway setting (and that the gateway is reachable), because local traffic does not need a gateway but remote traffic does.

3. When laptop A sends a packet to a server on another network, whose MAC address is in the first frame's destination field?

   **Answer:** The MAC address of the default gateway, found using ARP. Only the next hop's MAC is used.

4. What does TTL protect against, and how does it work?

   **Answer:** It protects against packets circulating forever in a routing loop. Each router decrements it by one and drops the packet when it reaches zero.

5. A static route and a dynamic route both exist for the same prefix. How does the router choose?

   **Answer:** It compares administrative preference first, which ranks the trust in each source. Metrics are only compared between routes from the same source.

## Key takeaways

- A routing table maps destination prefixes to a next hop and interface, and records where each route came from.
- Hosts use a default gateway for anything outside their own subnet. Routers use a default route as a last resort.
- Longest-prefix match picks the most specific matching route before anything else is considered.
- Static routes are simple but do not adapt, while dynamic routes adapt through a routing protocol at the cost of complexity.
- Administrative preference ranks route sources, and the metric ranks paths from the same source.
- ARP resolves the next hop's MAC address on the local link, and IP addresses stay constant across hops while MAC addresses change.
- TTL is decremented at every router so that looping packets eventually die, which is also how traceroute discovers a path.
