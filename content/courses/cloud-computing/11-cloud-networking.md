---
title: "Cloud Networking"
summary: "Design and read a virtual network in the cloud: carve a VPC into public and private subnets, route and filter traffic, balance load, and use DNS, CDNs and private links, all mapped to basic networking you already know."
duration: 15
order: 11
---

# Cloud Networking

Servers are only useful if the right traffic can reach them and the wrong traffic cannot. In your home or school, a physical router, switches and a firewall do that job. In the cloud there are no cables to plug in, yet the same ideas apply: addresses, routes, gateways and firewalls. They have simply become software you configure. If you understand basic networking, you already understand most of cloud networking, just with new names.

## What you will learn

- Explain a **virtual private cloud (VPC)** and divide it into **subnets** using CIDR ranges
- Describe how **route tables**, **internet gateways** and **NAT gateways** decide which subnets are public or private
- Compare **security groups** and **network ACLs**
- Distinguish layer 4 and layer 7 **load balancers**
- Explain how **DNS** and **CDNs** send users to the right place quickly
- Describe **peering** and private connectivity at a concept level

## The virtual private cloud

A **virtual private cloud (VPC)** is your own isolated, private network inside a provider's data centers. Other customers share the same physical hardware, but their traffic cannot reach yours unless you allow it. AWS and Google Cloud call it a VPC, and Azure calls it a virtual network (VNet).

Compare it with a home network. Your home has one private address range handed out by the router, and the outside world sees only the router. A VPC is the same idea, but you choose the range yourself. You pick a block of private IP addresses, written in **CIDR notation** such as `10.0.0.0/16`. The number after the slash says how many leading bits are fixed, so a `/16` leaves 16 bits free, giving 2^16 = 65,536 addresses. A smaller prefix means a larger network.

Choose the range carefully. If you later want to connect two networks, their ranges must not overlap, and changing a VPC's range after it is full of resources is painful. Use the standard private ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) and plan for growth.

## Subnets

A **subnet** is a slice of the VPC's address range, usually tied to one availability zone (one data center group inside a region). You split the VPC so that different kinds of machines can be treated differently, just as a school separates the office network from the student lab network.

Python's standard library can do the CIDR arithmetic for you, which is a good way to check your plan.

```python
import ipaddress

vpc = ipaddress.ip_network("10.0.0.0/16")
print(vpc.num_addresses)

subnets = list(vpc.subnets(new_prefix=24))[:3]
for s in subnets:
    print(s, s.num_addresses)

ip = ipaddress.ip_address("10.0.1.25")
print(ip in subnets[1], ip in subnets[2])
```

```text
65536
10.0.0.0/24 256
10.0.1.0/24 256
10.0.2.0/24 256
True False
```

The `/16` network splits into many `/24` subnets of 256 addresses each, and the address `10.0.1.25` belongs to the second one. Providers reserve a few addresses in every subnet for their own use, so a real subnet has slightly fewer usable addresses than the math suggests.

## Route tables

A **route table** is a list of rules that says where to send traffic for each destination range. It is the same idea as the routing table on any router: match the most specific destination and forward to the next hop.

Every subnet is associated with a route table. A typical table has two rules. The first, the **local route**, says "traffic for the VPC's own range stays inside the VPC", which is what lets your subnets talk to each other. The second is a **default route**, written `0.0.0.0/0`, meaning "everything else", which points to a gateway such as the internet gateway.

The route table is what actually decides whether a subnet is public or private, as the next sections show. Notice an important consequence: routes decide where packets can go, but they do not decide whether they are allowed. A route can exist and traffic can still be blocked by a firewall. When something cannot connect, check the route first, then the firewalls.

## Internet and NAT gateways

An **internet gateway** connects the VPC to the public internet. It is horizontally scaled and managed by the provider; you do not run it. A subnet is called a **public subnet** when its route table sends `0.0.0.0/0` to the internet gateway and its instances have public IP addresses. They can be reached from outside, and can reach out.

A **private subnet** has no route to the internet gateway. Its machines cannot be reached directly from the internet, which is exactly what you want for databases and internal services.

But private machines often need to go out, for example to download security updates. A **NAT gateway** solves this. It sits in a public subnet, and private subnets send their default route to it. It replaces the private source address with its own public one, remembers the connection, and returns replies. This is the same NAT your home router performs. Because it only tracks connections that started from inside, outsiders cannot start a connection to the private machine.

## Security groups

A **security group** is a virtual firewall attached to an instance or network interface. It lists rules that say which traffic is allowed in (inbound) and out (outbound) by protocol, port and source.

Three properties define it in the common model, with the usual caveat that each provider has its own wording. First, rules are **allow-only**: there is no explicit deny, and anything not allowed is dropped. Second, it is **stateful**: if a request is allowed in, the reply is automatically allowed out, without a matching rule. Third, rules can refer to other security groups instead of IP addresses. For example, "the database group allows port 5432 only from the app group" stays correct even as app servers come and go.

Compare it with a host firewall on your laptop, such as one that allows an incoming connection to a web server on port 443. You would not write a separate rule for the response packets, because the firewall tracks the connection. Security groups behave the same way, and they are your main day-to-day control.

## Network ACLs

A **network ACL** (access control list) is a second, coarser firewall that applies at the subnet boundary, to everything entering or leaving the subnet. In the common model it is **stateless**: it does not remember connections, so you must write rules for both the request and the reply, including the temporary high-numbered ports used for return traffic. It supports both allow and **deny** rules, evaluated in numbered order.

| Feature | Security group | Network ACL |
| --- | --- | --- |
| Applies to | Instance or network interface | Whole subnet |
| State | Stateful | Stateless |
| Rule types | Allow only | Allow and deny |
| Evaluation | All rules together | In order, first match wins |
| Typical use | Main, fine-grained control | Broad guardrail or blocking a bad range |

The most common reason to use a network ACL is to explicitly block a range of addresses, since security groups cannot deny. A frequent source of confusion is a stateless ACL silently dropping replies because only the inbound rule was written. When both are in place, traffic must pass both.

## Load balancers

A **load balancer** accepts incoming traffic at one address and spreads it across several servers. It improves capacity, and it improves availability, because it runs **health checks** and stops sending traffic to a server that fails.

The layers refer to the OSI model you may know from networking. A **layer 4 load balancer** works at the transport level (TCP or UDP). It sees addresses and ports but not the contents, so it is very fast and works with any protocol. A **layer 7 load balancer** works at the application level, usually HTTP. It reads the request, so it can route by URL path or host name, send `/api` to one group and `/images` to another, terminate HTTPS, and add or modify headers. It does more work per request.

```mermaid
flowchart LR
    U["Users"] --> LB["Layer 7 load balancer"]
    LB -->|"/api"| A["API servers"]
    LB -->|"/web"| W["Web servers"]
    LB -.->|"health checks"| A
    LB -.->|"health checks"| W
```

Read the solid arrows as content-based routing and the dotted arrows as health probes. The users see one address, while the load balancer decides the destination for each request. Pick layer 4 for raw speed or non-HTTP traffic, and layer 7 when you need smart routing.

## DNS and CDNs

**DNS** (Domain Name System) turns names such as `shop.example.com` into IP addresses. Cloud providers offer managed DNS services, with records you already know: **A** (name to IPv4), **AAAA** (IPv6), **CNAME** (alias to another name), and others. In the cloud you usually point a name at a load balancer's own DNS name rather than a fixed IP, because the load balancer's addresses can change. Some DNS services can also answer differently based on health or location, sending users to the nearest healthy region.

A **CDN** (content delivery network) is a worldwide set of **edge** servers that cache copies of your content close to users. Distance adds delay because signals travel at a finite speed, so serving an image from a nearby edge is faster than crossing an ocean to your origin server. The first request for an item is a miss and fetches it from the origin. Later requests nearby are hits. You control how long edges keep content with cache headers, similar to the TTL idea in caching.

CDNs mostly help with static content such as images and scripts, and also absorb traffic spikes.

## Private connectivity and peering

Sometimes two private networks must talk without crossing the public internet. **VPC peering** connects two VPCs directly so that their private addresses can reach each other. Peering needs non-overlapping CIDR ranges, which is why planning ranges early matters. It is also generally **non-transitive**: if A peers with B and B peers with C, A cannot automatically reach C. Many networks therefore use a central **transit hub** that connects many VPCs.

To connect a company office or data center to a VPC, there are two common choices. A **site-to-site VPN** builds an encrypted tunnel over the public internet, which is quick to set up. A **dedicated connection** is a private physical link from your site to the provider, which offers steadier performance at higher cost and setup time. Providers also offer **private endpoints**, which let your VPC reach a managed service such as a storage bucket using private addresses, so that traffic never goes over the public internet.

## A three-tier VPC

Putting it together, a classic design has a web tier, an application tier and a data tier, each in its own subnet with its own firewall rules.

```mermaid
flowchart TD
    Net["Internet"] --> IGW["Internet gateway"]
    IGW --> ALB["Load balancer<br/>public subnet"]
    ALB --> APP["App servers<br/>private subnet"]
    APP --> DB["Database<br/>private data subnet"]
    APP -->|"outbound only"| NAT["NAT gateway<br/>public subnet"]
    NAT --> IGW
```

Trace a request downward. Users reach the load balancer through the internet gateway. The load balancer, the only public component, forwards to application servers in a private subnet. Those servers talk to a database in an even more restricted subnet whose security group accepts connections only from the app tier. When the app servers need updates, they go out through the NAT gateway. Each layer exposes only what the layer above needs, so a compromise of one tier does not hand an attacker everything. This is **defense in depth**.

## Common mistakes

- **Overlapping CIDR ranges.** You will not be able to peer or connect networks later. Plan ranges across all networks at the start.
- **Putting databases in public subnets.** Keep data stores private and let only the app tier reach them.
- **Opening `0.0.0.0/0` on SSH or database ports.** Restrict to specific sources, or use a bastion or a managed access service.
- **Forgetting the stateless ACL return rules.** If connections hang, check that replies are allowed in both directions.
- **Hard-coding IP addresses.** Load balancer and service addresses change. Use DNS names.

## Quick check

1. What makes a subnet public?

**Answer:** Its route table sends the default route (`0.0.0.0/0`) to an internet gateway, and its instances have public addresses.

2. Why can't a security group deny a specific address?

**Answer:** Security groups are allow-only; use a network ACL if you need an explicit deny.

3. When choose a layer 7 load balancer over layer 4?

**Answer:** When you need to route by URL path or host name, terminate HTTPS or inspect requests.

4. What does a NAT gateway let private servers do?

**Answer:** Start outbound connections to the internet while remaining unreachable for connections started from outside.

5. How many addresses does a /24 contain?

**Answer:** 2^8 = 256.

## Key takeaways

- A VPC is a private network you define with a CIDR range, and you divide it into subnets.
- Route tables decide where packets can go; whether a subnet is public depends on a route to an internet gateway.
- NAT gateways give private subnets outbound-only internet access.
- Security groups are stateful, allow-only and attached to instances; network ACLs are stateless, ordered and applied to subnets.
- Layer 4 balancers are fast and protocol-agnostic; layer 7 balancers route on request contents.
- DNS names and CDNs hide changing addresses and shorten the distance to users.
- Peering, VPNs and private endpoints connect networks privately, and non-overlapping ranges make them possible.
