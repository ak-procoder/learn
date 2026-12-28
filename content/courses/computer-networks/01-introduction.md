---
title: "Introduction to Computer Networks"
summary: "Explain what a computer network is, compare network types and models, and calculate the delay a message experiences on a link."
duration: 15
order: 1
---

# Introduction to Computer Networks

Almost everything you do on a phone or laptop depends on computers talking to each other: loading a page, sending a message, streaming a song. A **computer network** is what makes that conversation possible. This lesson gives you the vocabulary and the mental models that the rest of the course builds on.

## What you will learn

- Define a computer network and explain why networks exist.
- Tell PAN, LAN, MAN and WAN apart, and describe how the Internet connects them.
- Compare the client-server and peer-to-peer models.
- Explain the difference between circuit switching and packet switching.
- Define bandwidth, latency, throughput, jitter and packet loss, and calculate the delay of a message on a link.

## What a network is and why it exists

A **computer network** is a set of devices, called **nodes** or **hosts**, that are connected so they can exchange data. The connections can be cables, fibre-optic strands or radio waves. The devices can be laptops, phones, printers, servers, cameras or door locks.

Networks exist because sharing is more useful than isolation. Early on, a printer was expensive, so many people shared one printer over a cable instead of buying one each. Today we share much more: files, databases, an Internet connection, and the processing power of remote servers.

Three goals recur throughout this course. The first is **communication**: moving data from one place to another. The second is **resource sharing**: many users using one device or service. The third is **reliability**: if one path or machine fails, another can take over.

A useful analogy is a postal system. Letters, trucks, sorting offices and addresses together get a message from one house to another. A network does the same job for data, and each lesson in this course explains one part of that machinery.

## Network sizes: PAN, LAN, MAN and WAN

Networks are often named by how far they reach. The names are not strict rules, but they help you picture the scale.

A **PAN** (personal area network) covers a few metres around one person, such as a phone linked to wireless earbuds. A **LAN** (local area network) covers a building or a campus: your home Wi-Fi, a school's computers, an office floor. A **MAN** (metropolitan area network) spans a town or city, for example a city linking its libraries and offices. A **WAN** (wide area network) spans regions, countries or the planet, and usually uses links leased from telecommunications providers.

```mermaid
flowchart LR
    A["PAN<br/>one person"] --> B["LAN<br/>building or campus"]
    B --> C["MAN<br/>city"]
    C --> D["WAN<br/>countries and continents"]
```

Read the diagram left to right: each step covers more distance and usually involves more owners and more cost. Notice that a larger network is built from smaller ones. A WAN often links several LANs, which is why the next idea, the Internet, is described as a network of networks.

The common confusion is treating the labels as technologies. A LAN is defined by scope and ownership, not by a particular cable or protocol.

## Client-server and peer-to-peer

Once devices are connected, we must decide who plays what role. In the **client-server** model, a **server** waits for requests and provides a service, and a **client** starts requests. When your browser asks a web server for a page, the browser is the client. One server typically serves many clients.

In the **peer-to-peer** (P2P) model, every device can act as both client and server. Peers share resources directly with each other, with no single central machine required.

```mermaid
flowchart TB
    subgraph CS["Client-server"]
        c1["Client 1"] --> s["Server"]
        c2["Client 2"] --> s
        c3["Client 3"] --> s
    end
    subgraph PP["Peer-to-peer"]
        p1["Peer A"] --- p2["Peer B"]
        p2 --- p3["Peer C"]
        p3 --- p1
    end
```

The trade-offs are practical. A server makes management, security and backups easier, because the data lives in one controlled place. But the server is a bottleneck and a single point of failure. Peer-to-peer systems spread load and can survive the loss of individual peers, but they are harder to control and secure.

Real systems mix both. A video call app may use a server to help two users find each other, and then send the video directly between them.

## The Internet is a network of networks

The **Internet** is not one giant network owned by one company. It is thousands of independent networks, run by Internet service providers, universities, companies and governments, that agree to connect and exchange traffic using shared rules called **protocols**. A protocol is an agreed set of message formats and behaviours that lets devices from different makers understand each other.

At the edge are **end systems**, the hosts where users and applications live. Your home network connects to an **Internet service provider** (ISP), which connects to larger providers, which connect to each other. Each independent network is often called an **autonomous system**, and the points where they join are where traffic crosses from one owner to another.

```mermaid
flowchart LR
    home["Home LAN"] --> isp1["Local ISP"]
    isp1 --> big1["Large provider A"]
    big1 --> big2["Large provider B"]
    big2 --> isp2["Hosting company network"]
    isp2 --> web["Web server"]
```

A packet from your laptop to that web server crosses several networks, none of which owns the whole path. It works because every network follows the same addressing and forwarding rules. The word **internet** with a small "i" means any set of linked networks. The **Internet** with a capital "I" is the global one.

## Circuit switching

To move data across many links, a network needs a **switching** strategy. The oldest is **circuit switching**, used by traditional telephone networks. Before any data flows, the network sets up a dedicated path, called a circuit, between the two ends. That path stays reserved for the whole call.

Think of booking a private lane on a motorway for the duration of your trip. Nobody else can use it, even when you are quiet. That has two consequences. The upside is predictability: once the circuit exists, delay is steady and there is no competition for capacity. The downside is waste and rigidity: if you pause speaking, the reserved capacity sits idle. Setup also takes time, and if any link in the circuit fails, the call drops.

Circuit switching fits traffic that is steady and continuous, such as a voice call at a fixed rate. It fits poorly with computer traffic, which tends to be **bursty**: long silences followed by sudden bursts, like a page load after minutes of reading.

## Packet switching

**Packet switching** is the approach the Internet uses. The sender breaks a message into small pieces, and each piece is wrapped in a **packet** that carries a header with, among other things, the destination address. Packets are sent into the network, and each device along the way reads the header and forwards the packet toward its destination. No path is reserved.

A device that forwards a packet first receives the entire packet, then sends it onward. This is called **store-and-forward**. If packets arrive faster than a link can send them, they wait in a **queue** inside the device.

```mermaid
flowchart LR
    A["Sender"] -->|"packet 1"| R1["Router 1"]
    A -->|"packet 2"| R1
    R1 --> R2["Router 2"]
    R1 --> R3["Router 3"]
    R2 --> B["Receiver"]
    R3 --> B
```

Notice that packets from one message may take different routes and arrive out of order, so the receiver must reassemble them. The big benefit is efficient sharing: many conversations use the same links, and capacity is used only when someone actually sends data. The cost is that delay varies with queues, and packets can be dropped when queues overflow. Higher-level protocols, which later lessons cover, compensate for this.

## Bandwidth and throughput

Two words cause constant confusion: bandwidth and throughput. **Bandwidth** is the maximum rate at which a link can carry data, measured in bits per second (bit/s), with prefixes such as kilo, mega and giga. It is a property of the link, like the width of a pipe.

**Throughput** is the rate at which data is actually delivered, measured over some period. It is a property of an actual transfer, like the volume of water that really comes out of the tap. Throughput can never exceed the bandwidth of the slowest link on the path, and it is usually lower because of sharing, errors, retransmissions and the sender's own limits.

A path is only as fast as its narrowest part. If your home Wi-Fi can carry far more than your ISP connection, the ISP link limits you. That narrowest link is called the **bottleneck**.

Watch the units. Network speeds are quoted in bits per second, while file sizes are quoted in bytes. One byte is 8 bits. A link of 100 megabits per second moves at most 12.5 megabytes of data each second, before accounting for header overhead.

## Latency and its four parts

**Latency** is the time a message takes to get from one point to another. People also measure **round-trip time** (RTT), which is the time for a message to go out and a reply to return. Latency is about delay, not capacity. A fat pipe can still be slow if it is long.

The delay on each hop of a path has four components:

| Component | What it is | Depends on |
|---|---|---|
| Processing delay | Time a device spends reading the header and deciding where to send the packet | Device speed |
| Queuing delay | Time the packet waits for its turn on the outgoing link | Traffic load |
| Transmission delay | Time to push all the packet's bits onto the link | Packet size divided by bandwidth |
| Propagation delay | Time for the signal to travel along the medium | Distance divided by signal speed |

The easy mistake is mixing up the last two. Transmission delay is the time to put bits on the wire. Propagation delay is the time for a bit to travel along it. Picture a truck convoy: loading the trucks is transmission, and the drive is propagation.

Signals in cable and fibre travel at a bit under the speed of light in a vacuum, roughly two thirds of it. Distance therefore sets a hard floor on latency that no technology can remove.

## A worked latency calculation

Suppose we send one packet of 1,500 bytes across a single 2,000 km link with 100 Mbit/s bandwidth. We assume a signal speed of 200,000 km/s, and for simplicity, 0.05 ms of processing and 0.3 ms of queuing.

The packet is 1,500 x 8 = 12,000 bits. Transmission delay is 12,000 / 100,000,000 = 0.00012 s, or 0.12 ms. Propagation delay is 2,000 / 200,000 = 0.01 s, or 10 ms. Let us compute it and compare with a large file.

```python
size_bits = 1500 * 8
bandwidth = 100e6        # bits per second
distance_m = 2_000_000   # 2,000 km
speed = 2e8              # metres per second in the medium
processing = 0.00005     # seconds
queuing = 0.0003         # seconds

transmission = size_bits / bandwidth
propagation = distance_m / speed
total = processing + queuing + transmission + propagation
print(f"transmission: {transmission * 1000:.2f} ms")
print(f"propagation:  {propagation * 1000:.2f} ms")
print(f"one-way total: {total * 1000:.2f} ms")

file_bits = 10 * 1_000_000 * 8   # a 10 MB file
print(f"10 MB file transmission: {file_bits / bandwidth:.2f} s")
```

```text
transmission: 0.12 ms
propagation:  10.00 ms
one-way total: 10.47 ms
10 MB file transmission: 0.80 s
```

For the small packet, propagation dominates: faster bandwidth would barely help. For the 10 MB file, transmission time of 0.8 s dwarfs the 10 ms of travel, so more bandwidth helps a lot. This is why latency matters for chat and games, while bandwidth matters for big downloads.

## Jitter and packet loss

**Jitter** is the variation in latency from one packet to the next. If packets arrive after 20 ms, 22 ms, 80 ms and 21 ms, the average may look fine but the delay is uneven. Jitter comes mostly from changing queue lengths, since packets sent in sequence may meet different amounts of traffic.

Jitter hurts real-time applications. A voice call needs packets to arrive at regular intervals so that speech sounds natural. Applications fight jitter with a **buffer**: they hold packets briefly and play them out at a steady pace, trading a little extra delay for smoothness.

**Packet loss** happens when packets never arrive. Common causes are full queues in routers, which drop new arrivals, and corrupted packets that fail error checks, which is more common on radio links. Loss is normal on the Internet, not a sign that something is broken, as long as it is low.

How loss is handled depends on the application. A file transfer must be complete, so the missing packets are sent again, which adds delay. A live video call usually prefers to skip a lost packet than to wait. Later lessons on TCP and UDP show these two strategies.

## A brief history in plain words

Early computers were huge, rare and used one at a time. People wanted to reach them from far away, so the first networks linked terminals to a central machine over telephone lines. Those lines were circuit-switched, which wasted capacity on bursty computer traffic.

Researchers then developed packet switching: chop data into small pieces and let them share links. A key motivation was resilience. If a link or node failed, packets could be routed around the damage, so a network need not depend on any one path.

Several separate networks were built, and they could not talk to each other because each used its own rules. The answer was a common set of protocols that sits above the individual network technologies and lets them interconnect. That set became TCP/IP, which we study in a later lesson, and the connected result became the Internet.

Meanwhile, local networks grew up in offices and universities, and Ethernet became the dominant wired standard. Wireless LANs followed, and then mobile networks. Each step reused the same layered ideas, which is why the models in this course still apply.

## Common mistakes

- **Confusing bandwidth with speed.** Bandwidth is capacity, and latency is delay. A satellite-style long link can have high bandwidth and high latency. State which one you mean.
- **Mixing bits and bytes.** Link rates use bits per second and file sizes use bytes. Multiply bytes by 8 before dividing by the link rate.
- **Treating the Internet as one network.** It is many independently owned networks joined by shared protocols, so no single party controls the whole path.
- **Mixing transmission and propagation delay.** One depends on size and bandwidth, the other on distance. Adding bandwidth does not shorten propagation.
- **Assuming packet loss always means a fault.** Some loss is a normal side effect of sharing links, and protocols are designed to cope with it.

## Quick check

1. Name one advantage and one disadvantage of the client-server model compared with peer-to-peer.

**Answer:** An advantage is central control, which simplifies management, security and backups. A disadvantage is that the server is a bottleneck and a single point of failure.

2. Why is packet switching usually a better fit than circuit switching for web browsing?

**Answer:** Web traffic is bursty. Packet switching uses link capacity only while data is being sent and lets many users share links, whereas a circuit would sit reserved but idle during pauses.

3. A 4,000-bit packet is sent on a 2 Mbit/s link. What is the transmission delay?

**Answer:** 4,000 / 2,000,000 = 0.002 s, which is 2 ms.

4. A link has very high bandwidth but a 150 ms round-trip time. Will a small request feel fast? Why?

**Answer:** Not necessarily. For a small request, delay is dominated by propagation and queuing, not by bandwidth, so the 150 ms round trip is what you notice.

## Key takeaways

- A network connects nodes so they can communicate, share resources and tolerate failures.
- PAN, LAN, MAN and WAN describe scope, and larger networks are built by linking smaller ones.
- Client-server centralises services, while peer-to-peer lets every node share; real systems often mix both.
- The Internet is a network of independently run networks that cooperate through shared protocols.
- Packet switching shares links efficiently for bursty traffic, at the cost of variable delay and possible loss.
- Bandwidth is capacity, throughput is what you actually get, and latency is delay made of processing, queuing, transmission and propagation parts.
- Jitter is variation in delay, and packet loss is normal in small amounts; applications handle them differently.
