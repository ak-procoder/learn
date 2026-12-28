---
title: "Modern Networking: SDN, Cloud, and IPv6"
summary: "Connect classic networking ideas to software-defined networks, cloud networks, IPv6, CDNs and zero trust, and explain the reasoning behind each."
duration: 20
order: 16
---

# Modern Networking: SDN, Cloud, and IPv6

The ideas you have learned, such as addresses, subnets, routing, switching, firewalls and encryption, have not been replaced. They have been reorganized. Today much of the network is software you configure rather than boxes you cable, and a lot of it lives in a provider's data centre. This lesson shows how the same building blocks reappear in new forms, so that unfamiliar terms feel like old friends in new clothes.

## What you will learn

- Explain the difference between the control plane and the data plane, and how SDN separates them.
- Describe how virtualization and overlay networks build virtual networks on top of physical ones.
- Map cloud networking terms to the routers, subnets and firewalls you already know.
- Explain why IPv6 exists and how networks move from IPv4 to IPv6.
- Describe what a CDN and a zero-trust approach are for.

## Control plane and data plane

Every router and switch does two different jobs. The **data plane** (or forwarding plane) moves packets: it looks at the destination, consults a table and sends the packet out of the right port. This must be extremely fast. The **control plane** decides what is in those tables: it runs routing protocols, learns the topology, and computes the best paths. This is slower and more complex thinking.

An analogy: in a postal sorting office, the workers who toss parcels into bins by postcode are the data plane. The planners who decide which bin leads to which truck route are the control plane.

In traditional networks, each device carries both planes. Every router runs its own routing software, talks to its neighbours, and makes its own decisions. That is robust, since there is no single point of control, but it makes network-wide change hard. To apply one policy across a hundred switches, you log in to each and configure it separately, and small differences creep in.

```mermaid
flowchart TD
    subgraph Traditional
        D1["Device A<br/>control + data"]
        D2["Device B<br/>control + data"]
        D3["Device C<br/>control + data"]
    end
    D1 --- D2
    D2 --- D3
```

Each box does everything for itself. Notice that decision-making is spread across all devices, which is the thing SDN changes.

## Software-defined networking

**Software-defined networking** (SDN) is an approach that separates the control plane from the data plane. A logically central **controller** holds the view of the whole network, makes decisions, and programs the forwarding devices. The devices themselves mostly just forward packets following the rules they are given.

Why do this? Having one place with a global view makes it easier to apply consistent policy, automate changes and respond quickly to events. Instead of configuring a hundred devices by hand, you describe the intent once, in software, and the controller turns it into rules for every device.

The controller talks downward to devices through a **southbound interface**, using protocols such as OpenFlow or vendor management channels. It exposes a **northbound interface**, typically an API, which lets applications and automation tools ask for network behaviour: "give these two services a path", "block that address everywhere".

```mermaid
flowchart TD
    A["Applications and automation"] -->|"northbound API"| C["Controller<br/>control plane"]
    C -->|"southbound protocol"| S1["Switch<br/>data plane"]
    C -->|"southbound protocol"| S2["Switch<br/>data plane"]
    C -->|"southbound protocol"| S3["Router<br/>data plane"]
```

Follow the arrows: intent flows down from applications through the controller to the devices. The devices keep forwarding even if the controller is briefly unreachable, because they already hold their rules, and good designs run several controllers for resilience.

## SDN trade-offs

SDN is not magic. A central controller is a powerful point of control, but it is also a valuable target and a potential bottleneck. If it is poorly protected or goes down at the wrong time, changes stop or, worse, wrong rules spread quickly. Designers therefore replicate controllers, secure the channels to them and limit who can change policy.

There is also a real benefit that is easy to miss: **automation**. When the network is configured by software, you can store the configuration in version control, review changes, test them and roll back, the same habits used for application code. This idea is often called infrastructure as code. It reduces the "configure by hand and hope" errors that cause many outages.

Many networks are hybrids. Routers still run distributed routing protocols for resilience, while a software layer handles policy, monitoring and configuration. The practical takeaway is not that every device must be replaced, but that the network increasingly has a programmable interface in addition to its command-line one.

Learners often think SDN replaces routing. It does not. The same routing decisions are needed; SDN changes where they are computed and how they are installed.

## Network virtualization and overlays

Virtualization lets one physical machine host many virtual machines or containers. Each of those needs a network. **Network virtualization** creates virtual switches and virtual links in software so those workloads can be connected, isolated and moved without touching physical cabling.

A **virtual switch** inside a host connects the virtual machines on that host to each other and to the physical network. A familiar earlier tool is the VLAN, which separates traffic on shared switches using tags. VLANs are limited in number and tied to a physical layout, which is a problem for huge shared data centres with many tenants.

---

An **overlay network** solves this by building a virtual network on top of an existing one. The **underlay** is the ordinary routed IP network. The overlay wraps the tenant's original packet inside another packet, carries it across the underlay between two endpoints, and unwraps it at the far end. This is the same tunnelling idea as in a VPN, used here to create isolated virtual networks rather than secure remote access.

```mermaid
flowchart LR
    A["VM 1<br/>tenant packet"] --> B["Host A<br/>wrap in outer packet"]
    B --> C["Underlay<br/>IP network"]
    C --> D["Host B<br/>unwrap"]
    D --> E["VM 2<br/>tenant packet"]
```

The underlay sees only outer packets between host addresses, so the two virtual machines behave as if they were on one private switch even if they are in different racks. VXLAN is a widely used overlay encapsulation of this kind.

## Cloud networking: the mapping

When you use a cloud provider such as AWS, Azure or Google Cloud, you rarely see physical devices. You see virtual objects. The names differ between providers, but the concepts line up closely with what you have already learned.

| Concept you know | Cloud equivalent |
|---|---|
| Your own private network | Virtual private cloud or virtual network (VPC, VNet) |
| An IP address range for the network | CIDR block of the VPC |
| A subnet | Subnet inside the VPC, often tied to a data centre zone |
| Router and routing table | Route tables attached to subnets |
| Default gateway to the internet | Internet gateway |
| NAT device for outbound-only access | NAT gateway |
| Firewall rules | Security groups and network access control lists |
| Site-to-site VPN or leased line | VPN gateway or dedicated connection |
| Load balancer | Managed load balancer |

Nothing in this table is new in principle. You choose an address range, divide it into subnets, decide which subnets can reach the internet, and write firewall rules. The difference is that you do all of it through an interface or code, and the provider's SDN and overlay technology makes it real underneath.

## A VPC in practice

Let us follow one typical design. You create a VPC with a private address range, for example 10.0.0.0/16, then divide it into subnets. A **public subnet** is one whose route table sends internet-bound traffic to an internet gateway, so resources there can be reached from outside if rules allow. A **private subnet** has no direct route from the internet; its outbound traffic goes through a NAT gateway placed in the public subnet.

Web servers or load balancers sit in the public subnet. Application servers and databases sit in private subnets, reachable only from inside. Notice how this applies the layered security idea from earlier lessons: the fewer things exposed, the smaller the attack surface.

```mermaid
flowchart TD
    I["Internet"] --> G["Internet gateway"]
    G --> P["Public subnet<br/>load balancer"]
    P --> A["Private subnet<br/>app servers"]
    A --> D["Private subnet<br/>database"]
    A -->|"outbound only"| N["NAT gateway"]
    N --> G
```

Read the diagram from the internet inward: only the public subnet is reachable, and inner layers are shielded. Security groups act as firewalls attached to each resource, and a typical rule is "the database accepts connections only from the application servers".

A frequent confusion: the word "private" refers to routing, not to encryption. Traffic inside a VPC is still best protected with TLS.

## Why IPv6 exists

IPv4 addresses are 32 bits long, giving 2^32 addresses, about four billion. That sounded enormous at first, but the number of devices exceeded it. Several stopgaps stretched the supply, most importantly NAT, which lets many private devices share one public address. NAT works, but it breaks the simple end-to-end idea that any device can contact any other, and it complicates some applications and troubleshooting.

**IPv6** was designed to fix the shortage properly. Addresses are 128 bits long, giving 2^128 addresses, a number so large that running out is not a practical concern. Addresses are written as eight groups of four hexadecimal digits separated by colons, and long runs of zeros can be shortened once with a double colon.

Python's `ipaddress` module makes this easy to explore. The prefix 2001:db8 is reserved for documentation, like the example ranges you saw earlier.

```python
import ipaddress

addr = ipaddress.ip_address("2001:db8:0:0:0:0:0:1")
print(addr)
print(addr.exploded)
print(2**32, 2**128)

net = ipaddress.ip_network("2001:db8:abcd::/48")
print(net.num_addresses == 2**80)
print(2 ** (64 - net.prefixlen))
print(ipaddress.ip_address("2001:db8:abcd:1::5") in net)
```

```text
2001:db8::1
2001:0db8:0000:0000:0000:0000:0000:0001
4294967296 340282366920938463463374607431768211456
True
65536
True
```

The first two lines show the short and full forms of one address. A /48 holds 65,536 subnets of size /64, which is the usual size of a single IPv6 subnet.

## What else IPv6 changes

Bigger addresses are the headline, but IPv6 also simplifies several things. The base header has a fixed, simpler layout, so routers process it efficiently. Routers do not fragment packets in transit; the sending host handles sizing. There is no broadcast; where IPv4 broadcasts, IPv6 uses multicast to reach only interested devices.

Address assignment is easier too. With **SLAAC** (stateless address autoconfiguration), a device learns the network prefix from a router announcement and builds its own address, so a DHCP server is not required, though one can still be used. A single interface commonly has several IPv6 addresses at once, such as a link-local address for local communication and a global address for the internet.

Because there is so much address space, every device can have a globally unique address, restoring end-to-end reachability. That does not mean every device is open to the world. A firewall still decides what is allowed in. Do not mistake "no NAT" for "no protection"; NAT was never meant to be a security feature.

Finally, the address version does not provide encryption. Protection still comes from protocols like TLS and VPNs.

## Moving from IPv4 to IPv6

IPv4 and IPv6 are not directly compatible: a device speaking only IPv4 cannot talk to one speaking only IPv6. Since the whole internet could not switch at once, networks use transition mechanisms and run both for a long time.

**Dual stack** is the simplest: devices and networks run IPv4 and IPv6 at the same time, and use whichever works for each destination. **Tunnelling** carries one protocol inside the other, for example IPv6 packets wrapped in IPv4 across a part of the network that does not yet support IPv6. **Translation** converts between the two at a gateway, which lets IPv6-only networks reach IPv4-only services.

```mermaid
flowchart LR
    A["Dual-stack client"] -->|"IPv6"| B["IPv6 server"]
    A -->|"IPv4"| C["IPv4-only server"]
    D["IPv6-only client"] --> E["Translator"]
    E --> C
```

The client at the top picks the protocol the destination supports. The client at the bottom has only IPv6 and relies on a translator to reach an old server.

Transition is slow because it involves everyone: applications, devices, firewalls, monitoring tools and staff skills. As a learner, practise reading both address types and remember that firewall rules and DNS records must be written for both. DNS uses AAAA records, called quad-A, for IPv6 addresses.

## Content delivery networks

Distance costs time. A packet cannot travel faster than light in the cable, so a server on another continent adds noticeable latency, and each page needs many round trips. A **content delivery network** (CDN) reduces this by placing copies of content on many servers, called **edge servers** or points of presence, near users.

When you request a file, DNS or routing directs you to a nearby edge server. If it already holds a copy, it answers immediately. This is a **cache hit**. If not, it fetches the file from the **origin** server, stores it and serves it, a **cache miss**. How long copies are kept is controlled by caching headers set by the origin.

A CDN helps in three ways. It lowers latency by shortening the path. It reduces the load on the origin, since most requests never reach it. And it absorbs traffic surges and many attacks by spreading them over many locations.

```mermaid
sequenceDiagram
    participant U as "User"
    participant E as "Edge server"
    participant O as "Origin"
    U->>E: "Request file"
    E->>O: "Miss: fetch file"
    O-->>E: "File + cache rules"
    E-->>U: "File"
    U->>E: "Request again"
    E-->>U: "Hit: served from cache"
```

The first request pays for a trip to the origin; later ones are served nearby. CDNs work best for content that many people share and that changes rarely. Personalized or fast-changing responses are harder to cache, and stale content after an update is the classic problem, solved by expiry times or explicit purging.

## Zero-trust networking

Traditional security resembled a castle with a moat: a strong perimeter firewall, and trust for anything inside. This weakens when staff work from anywhere, applications run in the cloud, and an attacker who gets one device inside can move freely.

**Zero trust** is a model built on the principle "never trust, always verify". Being on the internal network does not grant access. Instead, each request is evaluated using who is asking, the health of their device, what they are asking for and the context, and the access granted is the minimum needed, known as **least privilege**.

In practice this means strong authentication, often with multiple factors, for every user and service. It means encrypting traffic everywhere, including inside the network, and dividing the network into small segments, called **microsegmentation**, so a breach in one place cannot spread. And it means continuous logging and monitoring, linking back to the previous lesson.

Zero trust is a way of thinking and a set of practices rather than a single product. It does not remove firewalls or VPNs; it changes the assumption behind them. A common misunderstanding is that it means trusting nobody at all. It means trust is earned per request and is never granted merely because of network location.

## Where networking is heading

Without predicting specifics, several directions are clear. Networks are increasingly defined by software and managed through APIs and automation, so knowing scripting and version control is part of networking skill. More applications run in clouds and at the edge, so the boundary between the "network" and the "platform" blurs. Security is moving closer to each workload and identity rather than sitting only at a perimeter.

The fundamentals remain constant. Packets still need addresses, routes still need to be computed, congestion still has to be managed, and messages still need to be protected. Whatever the label on the technology, you can ask the same questions: where is the control plane, what is the data plane, how are addresses allocated, how are paths chosen, what is encrypted, and how will I observe and troubleshoot it?

That is why this course followed the layers: a solid grasp of the basics lets you learn any new technology quickly by finding its place in the model.

## Common mistakes

- **Thinking SDN replaces routing.** SDN moves where decisions are made and installed; paths still have to be computed.
- **Assuming a private subnet is encrypted or secure by itself.** Private means no direct internet route. Still apply firewall rules and TLS.
- **Believing IPv6 is secure because it has no NAT, or insecure for the same reason.** NAT is not a firewall. Use proper firewall rules for both protocols.
- **Forgetting IPv6 in firewall rules and DNS.** Rules and records written only for IPv4 leave gaps. Check both.
- **Treating a CDN as a fix for every performance problem.** It helps shared, cacheable content; slow databases or personalized pages need other solutions.

## Quick check

1. What is the difference between the control plane and the data plane?

   **Answer:** The control plane decides how traffic should flow, such as computing routes, while the data plane carries out forwarding of each packet using those decisions.

2. In a cloud VPC, what makes a subnet "public"?

   **Answer:** Its route table sends internet-bound traffic to an internet gateway, so resources there can be reached from the internet if rules allow.

3. Name two IPv4-to-IPv6 transition techniques and say what each does.

   **Answer:** Dual stack runs both protocols at once. Tunnelling carries one protocol inside the other. Translation converts between them at a gateway.

4. What does zero trust assume about a device on the internal network?

   **Answer:** Nothing automatically. Each request is verified using identity and context, and access is limited to what is needed.

## Key takeaways

- The data plane forwards packets; the control plane decides where they go. SDN centralizes control logic and programs devices through interfaces.
- Overlay networks tunnel virtual networks across a physical underlay, enabling isolated tenants without new cabling.
- Cloud networking reuses familiar ideas: address ranges, subnets, route tables, gateways and firewall rules, created through software.
- IPv6 provides 128-bit addresses to remove the address shortage and the need for NAT; transition relies on dual stack, tunnelling and translation.
- A CDN places cached copies near users to cut latency and origin load.
- Zero trust verifies every request and grants least privilege instead of trusting network location.
- The fundamentals of addressing, routing, security and observation stay the same as technology changes.
