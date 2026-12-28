---
title: "Network Topologies and Transmission Media"
summary: "Compare the common network topologies and transmission media, read an Ethernet frame and MAC address, and choose a sensible layout for a given network."
duration: 20
order: 2
---

# Network Topologies and Transmission Media

Before data can move, devices need a layout and a physical path to move it along. How you arrange devices and what you connect them with decides how fast, how reliable and how expensive a network will be. This lesson covers both choices, and then shows how devices on the same local network identify each other.

## What you will learn

- Distinguish physical topology from logical topology.
- Compare bus, star, ring, mesh, tree and hybrid topologies and their trade-offs.
- Compare copper, fibre and wireless media.
- Read the fields of an Ethernet frame and explain what a MAC address is.
- Explain collisions on a shared medium and how Wi-Fi shares the air.
- Choose a topology for a simple scenario.

## Physical versus logical topology

A **topology** is the pattern in which the parts of a network are connected. There are two views of it, and they do not always match.

The **physical topology** is the real layout: where the cables run, where the devices sit, which ports are plugged into which. If you could photograph the network, this is what you would see.

The **logical topology** describes how data actually flows between devices, regardless of the cabling. Two networks can have the same wiring yet behave differently. A classic example is a network where every device is cabled to a central box (a physical star), but the box simply repeats every signal to all ports, so the data behaves as if on one shared wire (a logical bus).

Why distinguish them? Because problems appear in different places. A cut cable is a physical problem. Traffic flooding every device is a logical one. When you draw a network diagram, say which view you are drawing. A physical diagram helps technicians find cables, and a logical diagram helps people understand which devices can reach which.

```mermaid
flowchart LR
    subgraph PH["Physical view"]
        hub["Central box"] --- a["PC A"]
        hub --- b["PC B"]
        hub --- c["PC C"]
    end
    subgraph LG["Logical view"]
        w["One shared wire"] --- a2["PC A"]
        w --- b2["PC B"]
        w --- c2["PC C"]
    end
```

The left side shows a star of cables. The right side shows how a repeating box behaves: one shared channel.

## Bus topology

In a **bus topology**, all devices attach to a single shared cable, the bus. A signal sent by one device travels along the cable, and every other device sees it. Each device checks whether the data is meant for it and ignores it if not. The ends of the cable carry **terminators**, which absorb the signal so that it does not reflect back and corrupt later transmissions.

The appeal is simplicity and low cable cost: one cable serves everyone. The weaknesses are serious. Only one device can transmit at a time, so more devices means more contention. A break in the main cable splits the network or takes it down. Finding a fault is difficult because every device hangs off the same line.

```mermaid
flowchart LR
    t1["Terminator"] --- n1["Node 1"] --- n2["Node 2"] --- n3["Node 3"] --- t2["Terminator"]
```

Look at the single chain: every node depends on the same cable segment. The bus is now mostly a historical design for wired local networks, but it remains a good teaching model for a shared medium. The ideas of sharing, collisions and rules for taking turns all come from it, and they come back later in this lesson.

## Star topology

In a **star topology**, every device connects by its own cable to a central device, usually a **switch**. A switch is a device that receives frames and forwards them only to the port where the destination lives. Nearly all wired office and home networks use this layout.

The star's strength is isolation. If one cable fails, only that device loses connection. Adding a device means running one cable, and faults are easy to locate because each device has its own link. With a switch in the middle, each device gets its own link, so traffic does not compete in the way it did on a bus.

The weakness is the centre. If the central switch fails, every device attached to it loses connectivity. It also needs more cable than a bus, since each device has a dedicated run to the centre.

```mermaid
flowchart TB
    sw["Switch"] --- p1["Laptop"]
    sw --- p2["Printer"]
    sw --- p3["Server"]
    sw --- p4["Access point"]
```

Notice that the switch is the single point of failure. Many designs reduce that risk by installing a spare switch or by connecting to two switches, which leads toward mesh ideas.

## Ring topology

In a **ring topology**, each device connects to exactly two neighbours, forming a closed loop. Data travels around the ring in one direction (or both, in dual-ring designs), passing from node to node until it reaches its destination, which takes a copy, or until it returns to the sender.

A ring gives orderly access. A common method is a **token**: a small special message that circulates, and only the device holding the token may transmit. Because turns are explicit, there are no collisions, and performance stays predictable under heavy load.

The costs are that a single break can stop the whole loop unless the design includes a backup path, such as a second counter-rotating ring, and that data may pass through many nodes before arriving. Adding or removing a device can interrupt the ring.

```mermaid
flowchart LR
    r1["Node 1"] --> r2["Node 2"] --> r3["Node 3"] --> r4["Node 4"] --> r1
```

Today, plain rings are rare as everyday local network layouts. You will still meet ring ideas in some metropolitan and carrier networks, where fibre loops are used because traffic can go the other way around when one segment is cut.

## Mesh topology

In a **full mesh**, every device has a direct link to every other device. In a **partial mesh**, only some devices have multiple links. The Internet's backbone behaves like a partial mesh.

The big advantage is resilience. If one link fails, traffic can take another route. Direct links also reduce delays, since fewer devices relay data. The big disadvantage is cost and complexity, because the number of links grows quickly. For n devices, a full mesh needs n x (n - 1) / 2 links. Four devices need 6 links, ten devices need 45, and a hundred need 4,950.

```mermaid
flowchart LR
    m1["A"] --- m2["B"]
    m1 --- m3["C"]
    m1 --- m4["D"]
    m2 --- m3
    m2 --- m4
    m3 --- m4
```

Count the lines: four nodes, six links. Because of this growth, full meshes are only used for a handful of critical devices, such as core routers or data centre switches, while partial meshes provide a compromise: enough alternative paths to survive a failure without a link for every pair.

## Tree and hybrid topologies

A **tree topology** is a hierarchy. A root device connects to a few devices below it, each of which connects to more devices, and so on. It is stars joined to stars. A typical office has a core switch connected to a switch on each floor, each of which connects to the desks on that floor.

Trees scale well and are easy to organise, since each branch can match a department or area. The trade-off is that a failure high in the tree cuts off everything below it, so the upper devices need the best hardware and often a backup.

A **hybrid topology** combines two or more basic topologies. Nearly every real network is hybrid: a tree of stars, with a mesh at the core and a wireless edge.

```mermaid
flowchart TB
    core["Core switch"] --> f1["Floor 1 switch"]
    core --> f2["Floor 2 switch"]
    f1 --> d1["Desk PCs"]
    f1 --> d2["Printer"]
    f2 --> d3["Desk PCs"]
    f2 --> d4["Access point"]
```

Read it from the top: the failure of the core switch would split the whole building, but the failure of one floor switch only affects that floor. That is the typical trade-off of a hierarchy.

## Transmission media: copper

The **transmission medium** is the physical path that carries the signal. The three main families are copper, fibre and wireless.

**Copper** cables carry signals as electrical changes. The most common type in buildings is **twisted pair**, where wires come in pairs twisted around each other. The twisting cancels much of the electrical noise picked up from outside and from neighbouring pairs. Ordinary Ethernet patch cables use this design, and typical twisted-pair Ethernet runs are limited to about 100 metres per segment. Beyond that the signal weakens and becomes unreliable.

Another copper type is **coaxial cable**, with a central conductor surrounded by insulation and a shield. It was used for early bus networks and is still used for cable television and some broadband delivery.

Copper is cheap, easy to terminate and can even carry electrical power to devices, such as phones and cameras, through the same cable. Its weaknesses are limited distance and sensitivity to **electromagnetic interference**, which is unwanted electrical noise from motors, power cables and radios. Shielded cable helps, at extra cost and stiffness.

## Transmission media: fibre

**Fibre-optic cable** carries data as pulses of light inside a thin strand of glass, or sometimes plastic. Light stays inside the strand because of reflection at the boundary between the core and the layer around it, called the cladding.

There are two main types. **Multimode** fibre has a wider core and carries light along many paths at once. It is cheaper and suits shorter runs, such as within a building. **Single-mode** fibre has a very narrow core that keeps light on essentially one path, which allows much longer distances and is used between buildings, cities and across oceans.

Fibre's strengths are large capacity, long reach and immunity to electromagnetic interference, since it carries light rather than electricity. Its weaknesses are cost of equipment, more delicate handling, and the need for specialised tools to connect the ends.

A common misunderstanding is that fibre is faster in the sense of lower delay. Light travels slower in glass than in a vacuum, so fibre is not magically quicker per kilometre than copper. Its advantage is capacity and distance, not a faster signal.

## Transmission media: wireless

**Wireless** media carry data as radio waves through the air. No cable is needed, so devices can move, and installation is simple in places where running cable is hard.

The costs are inherent. The air is a **shared medium**: all devices in range on the same frequency compete for the same space. Signals weaken with distance and are blocked or reflected by walls, metal and water. Other devices, such as microwave ovens and neighbouring networks, can interfere. Radio can also be overheard by anyone in range, so wireless networks must use encryption.

| Medium | Strengths | Weaknesses | Typical use |
|---|---|---|---|
| Copper twisted pair | Cheap, easy, can carry power | About 100 m per segment, picks up noise | Desks to a nearby switch |
| Fibre | High capacity, long reach, no electrical interference | Costly gear, delicate handling | Backbones, long links |
| Wireless | Mobility, no cable | Shared, variable quality, can be overheard | Phones, laptops, sensors |

Real networks combine them: fibre for the backbone, copper to desks, and wireless at the edge.

## Ethernet frames and MAC addresses

Within a local network, the dominant technology is **Ethernet**. Data on an Ethernet link travels in units called **frames**. Each frame carries the data plus the information needed to deliver it on this one network.

Every network interface has a **MAC address** (media access control address), a 48-bit identifier written as six pairs of hexadecimal digits, for example 00:1A:2B:3C:4D:5E. It is usually assigned by the manufacturer. The first three bytes identify the manufacturer, and the rest identify the specific interface. The address is meaningful only on the local network. It identifies a device on a link, not its place in the wider Internet.

```mermaid
flowchart LR
    f1["Destination MAC<br/>6 bytes"] --> f2["Source MAC<br/>6 bytes"] --> f3["Type<br/>2 bytes"] --> f4["Payload<br/>46 to 1500 bytes"] --> f5["Check value<br/>4 bytes"]
```

The destination comes first so a device can decide quickly whether a frame is for it. The type field says what kind of data is inside, for example an IP packet. The payload is the data being carried. The final check value lets the receiver detect damage; a frame that fails the check is discarded. A special destination of all ones, FF:FF:FF:FF:FF:FF, is the **broadcast** address, meaning every device on the local network.

## Reading a MAC address

The lowest bit of the first byte says whether the address is for one device (**unicast**) or a group (**multicast**, which includes broadcast). The next bit says whether the address was assigned by the manufacturer (globally unique) or set by software (locally administered). This small program decodes those bits.

```python
def describe(mac: str) -> None:
    octets = [int(part, 16) for part in mac.split(":")]
    first = octets[0]
    print(mac)
    print("  group:", "multicast/broadcast" if first & 1 else "unicast")
    print("  scope:", "locally administered" if first & 2 else "globally unique")
    print("  vendor prefix:", ":".join(f"{o:02X}" for o in octets[:3]))

describe("00:1A:2B:3C:4D:5E")
describe("01:00:5E:00:00:FB")
describe("02:00:00:AA:BB:CC")
```

```text
00:1A:2B:3C:4D:5E
  group: unicast
  scope: globally unique
  vendor prefix: 00:1A:2B
01:00:5E:00:00:FB
  group: multicast/broadcast
  scope: globally unique
  vendor prefix: 01:00:5E
02:00:00:AA:BB:CC
  group: unicast
  scope: locally administered
  vendor prefix: 02:00:00
```

The "vendor prefix" label only makes sense for globally unique unicast addresses; for the others the first bytes are a convention or a made-up value. Many operating systems randomise MAC addresses on Wi-Fi for privacy, using locally administered addresses.

## Collisions on a shared medium

When many devices share one channel, two may transmit at the same moment. Their signals overlap and neither can be understood. This is a **collision**. The region of a network where a collision can happen is a **collision domain**.

Early shared Ethernet handled this with a method called **CSMA/CD** (carrier sense multiple access with collision detection). A device listens before sending (carrier sense). If the channel is quiet, it sends while continuing to listen. If it detects a collision, it stops, sends a brief jam signal so that everyone knows, then waits a random time before trying again. The randomness matters: if both waited the same time they would collide again.

Think of a room where people speak without a chairperson. You wait for a pause, start talking, and if you notice someone else started too, you both stop and try again after different delays.

Collisions grow worse as more devices join, since more devices means more attempts. Modern wired Ethernet avoids the problem. Switches give each device its own link, and **full-duplex** links let a device send and receive at the same time, so collisions do not occur on switched links.

## How Wi-Fi shares the air

Wi-Fi is a shared medium, so it needs a method of taking turns, but it cannot simply copy Ethernet. A radio usually cannot listen for a collision while it is transmitting its own signal, because its own transmission drowns out others. So Wi-Fi tries to avoid collisions rather than detect them. The method is **CSMA/CA** (collision avoidance).

A device first listens to see whether the channel is idle. If it is busy, the device waits. When the channel becomes idle, the device waits an additional random delay before sending, which makes it unlikely that two waiting devices start together. After the frame is sent, the receiver replies with a short **acknowledgement**. If the sender does not receive one, it assumes the frame was lost, perhaps because of a collision or interference, and retries after a longer random wait.

```mermaid
sequenceDiagram
    participant L as "Laptop"
    participant AP as "Access point"
    L->>L: "Listen: is the channel idle?"
    L->>L: "Wait a random delay"
    L->>AP: "Data frame"
    AP-->>L: "Acknowledgement"
```

Read the sequence from top to bottom: listening and a random wait come before sending, and the acknowledgement is how the sender learns it worked. Because of this waiting and acknowledging, and because everyone nearby shares the channel, Wi-Fi throughput drops as more devices become active at once.

## Choosing a topology

No topology is best in the abstract. Choose by asking what matters most: cost, reliability, growth, or performance.

For a home or small office, a **star** with a switch and a wireless access point is the natural answer: cheap, simple, and one broken cable affects one device. For a building with several floors, use a **tree** of stars, putting better hardware at the top. For a small set of critical devices, such as links between data centres, add **redundant links**, building a partial mesh so that a failure does not cut service. Where cabling is impractical or devices move, add **wireless** at the edge.

Also consider the medium for each link. Use twisted pair for short runs to desks, fibre for runs longer than copper can handle or between buildings, and wireless where mobility is needed.

A practical method: list the devices, mark which must never lose connectivity, estimate growth, and then add redundancy only where a failure would be costly. Redundancy everywhere is expensive. Redundancy nowhere makes every failure an outage.

## Common mistakes

- **Mixing up physical and logical topology.** A star-wired network can behave like a bus. Always state which view you describe.
- **Assuming a star has no single point of failure.** The central switch is one. Plan a spare or a second path for important networks.
- **Thinking MAC addresses work across the Internet.** They matter only on the local link. Other addressing is used between networks.
- **Believing fibre signals travel faster than copper.** Fibre wins on capacity, distance and noise immunity, not on speed of travel.
- **Expecting collisions on modern switched Ethernet.** They belong to shared media such as old hubs and buses. Wi-Fi is the shared medium most people use now, and it uses avoidance.

## Quick check

1. How many links does a full mesh of 8 devices need?

**Answer:** 8 x 7 / 2 = 28 links.

2. Why do twisted-pair cables have their wires twisted?

**Answer:** Twisting cancels much of the electrical interference picked up from outside sources and neighbouring pairs, so the signal stays cleaner.

3. What is the purpose of the random wait in CSMA/CD and CSMA/CA?

**Answer:** It makes it unlikely that two devices that were both waiting will start sending at the same instant again, so repeated collisions are avoided.

4. Which part of an Ethernet frame is used to detect damage, and what happens when a frame fails the check?

**Answer:** The final check value. A frame that fails it is discarded by the receiver.

## Key takeaways

- Physical topology is the real cabling, while logical topology is how data flows; the two can differ.
- Bus, star, ring, mesh, tree and hybrid each trade cost against resilience and performance, and real networks are hybrids.
- Stars with switches dominate wired local networks, but the central device is a single point of failure unless duplicated.
- Copper is cheap and convenient, fibre gives capacity and distance, and wireless gives mobility at the price of sharing the air.
- An Ethernet frame holds destination and source MAC addresses, a type, a payload and a check value.
- A MAC address identifies an interface on the local link only.
- Shared media need rules for taking turns: CSMA/CD detects collisions, while Wi-Fi uses CSMA/CA to avoid them and relies on acknowledgements.
