---
title: "Network Devices"
summary: "Identify what hubs, switches, routers, firewalls, load balancers, access points and modems do, explain how switches and routers forward traffic, and pick a sensible set of devices for a small office."
duration: 15
order: 8
---

# Network Devices

A network is not just cables and addresses. Dedicated boxes sit in the middle, each with one job: connect devices, separate networks, filter traffic, spread work out or bridge wireless to wired. Knowing which device does what, and at which layer of the OSI model it works, lets you read a network diagram and predict where a problem must be.

## What you will learn

- Name the common network devices and the OSI layer each one works at
- Explain collision domains and broadcast domains and which devices split them
- Describe how a switch learns MAC addresses and decides where to send a frame
- Describe how a router chooses a path using its routing table
- Tell a firewall, a load balancer, an access point and a modem apart
- Choose a simple, sensible set of devices for a small office

## Devices and the layers they use

A device works at a layer if it reads and acts on that layer's headers. The higher the layer, the more the device understands, but the more work it does for each packet.

At layer 1 (physical) a device deals only with signals and bits. At layer 2 (data link) it reads **MAC addresses**, the hardware addresses used inside one local network. At layer 3 (network) it reads IP addresses. Layers 4 and above bring in ports and application data.

```mermaid
flowchart TD
    L1["Layer 1: Physical<br/>hub, modem, repeater"]
    L2["Layer 2: Data link<br/>switch, access point, bridge"]
    L3["Layer 3: Network<br/>router, layer 3 switch"]
    L4["Layers 4 to 7<br/>firewall, load balancer"]
    L1 --> L2 --> L3 --> L4
```

This is a rough guide. Real products often blend functions: a typical home "router" is really a router, a small switch, a wireless access point, a firewall and a DHCP server in one case. When we say a device works "at" a layer, we mean the main layer it makes decisions with.

## Hubs

A **hub** is the simplest device. It is a multi-port repeater: whatever bits arrive on one port are copied out of every other port. It does not look at addresses at all, so it works at layer 1.

Hubs created two problems. First, privacy: every device on the hub sees every frame. Second, performance: all devices share a single channel, so if two transmit at once their signals collide and both must retry. The set of devices that can collide with each other is a **collision domain**, and a hub puts every connected device into one big collision domain.

Hubs are essentially obsolete because switches cost little more and do the same job far better. They remain valuable as a teaching tool: a hub shows what a network looks like when nothing is smart. When you meet a description of "shared Ethernet" in a textbook, a hub is the picture to hold in your head.

## Switches

A **switch** also connects local devices, but it reads the destination MAC address of each **frame** (the layer 2 unit of data) and sends it only toward the port where that device lives. It works at layer 2.

This changes both problems of the hub. Each switch port is its own collision domain, and modern full-duplex links let a device send and receive at the same time, so collisions effectively disappear. Several pairs of devices can also talk simultaneously, because the switch builds separate paths instead of one shared channel.

What a switch does not do is separate **broadcasts**. A broadcast frame is addressed to everyone on the local network, and a switch must deliver it out of every port (within the same VLAN, described below). All the ports of a basic switch therefore share one **broadcast domain**.

Switches can also add **VLANs** (virtual LANs), which divide one physical switch into several logical networks. Devices in different VLANs cannot reach each other at layer 2, and need a router to cross between them.

## How a switch learns

A switch is not configured with a list of devices. It builds a **MAC address table** by watching traffic, and that table maps each MAC address to a port. The method has three rules:

1. **Learn:** when a frame arrives, record its source MAC address against the arrival port.
2. **Forward:** if the destination MAC is in the table, send the frame out of that one port only.
3. **Flood:** if the destination is unknown, or is a broadcast, send the frame out of every port except the one it arrived on.

```mermaid
sequenceDiagram
    participant A as "Host A (port 1)"
    participant SW as "Switch"
    participant B as "Host B (port 2)"
    participant C as "Host C (port 3)"
    A->>SW: "Frame to B (unknown)"
    Note over SW: "Learn: A is on port 1"
    SW->>B: "Flood"
    SW->>C: "Flood"
    B->>SW: "Reply to A"
    Note over SW: "Learn: B is on port 2"
    SW->>A: "Forward to port 1 only"
    A->>SW: "Next frame to B"
    SW->>B: "Forward to port 2 only"
```

Notice that C sees only the first frame, never the later ones. Entries are given an **aging timer** and are removed if a device stays silent, which keeps the table accurate when cables are moved. If the table is full or an entry is missing, the switch simply floods, so it fails safe rather than dropping traffic.

## Routers

A **router** connects different networks and forwards packets between them using IP addresses, so it works at layer 3. Every interface of a router sits on a different network and has its own address in that network. A router does not forward broadcasts, so each interface is its own broadcast domain. That is the key difference from a switch.

Your device uses the router as its **default gateway**. When the destination is on another network, the device sends the frame to the router's MAC address, but keeps the final destination's IP address in the packet. The router then makes the next decision.

Routers also commonly perform NAT, run DHCP, and apply rules about which traffic may pass. A home internet router usually joins just two networks: your private home network and your provider's network. Larger routers in providers and companies may connect dozens of networks and exchange route information with each other using routing protocols.

| Property | Switch | Router |
|----------|--------|--------|
| Layer | 2 (frames, MAC addresses) | 3 (packets, IP addresses) |
| Connects | Devices within one network | Different networks |
| Broadcasts | Forwards them | Stops them |
| Table | MAC address table, learned | Routing table, configured or learned from protocols |

## How a router forwards a packet

For each packet, a router performs the same routine. It reads the destination IP address, searches its **routing table** for the best matching route, and sends the packet to the **next hop**, the next router or the final host on a directly connected network. The rule for "best" is **longest prefix match**: when several routes match, the most specific one (the longest prefix) wins.

Suppose a router has these routes:

```text
Destination      Next hop
10.1.5.0/24      R3
10.1.0.0/16      R2
0.0.0.0/0        ISP    (default route)
```

A packet for 10.1.5.9 matches both the /24 and the /16, and the /24 is more specific, so it goes to R3. A packet for 10.1.9.9 matches only the /16 and goes to R2. A packet for 8.8.8.8 matches nothing but the **default route**, 0.0.0.0/0, which matches everything, so it goes to the ISP.

```mermaid
flowchart LR
    A["Packet arrives"] --> B["Read destination IP"]
    B --> C["Longest prefix match<br/>in routing table"]
    C --> D["Lower TTL by one"]
    D --> E["Rebuild the frame header<br/>for the next hop"]
    E --> F["Send out the chosen interface"]
```

The router lowers the packet's **TTL** (time to live) by one at every hop and discards the packet when it reaches zero, which prevents packets from circling forever in a routing loop. It also builds a fresh layer 2 header for each hop. The source and destination IP addresses stay the same from end to end (apart from NAT), but the MAC addresses change at every router.

## Firewalls

A **firewall** allows or blocks traffic according to rules. The earliest and simplest kind filters packets by addresses, protocols and ports. A **stateful** firewall goes further: it tracks connections, so it can allow replies to something an inside host started, while blocking unsolicited connections from outside.

Some firewalls also inspect application-level content, such as which website or program is in use, and so work up to layer 7. Firewalls exist as dedicated appliances, as a feature inside a router, and as software on a single computer.

A good rule set is built on **default deny**: block everything and then allow only what is needed. The opposite, allowing everything and blocking known bad items, is hard to keep complete.

Firewalls are commonly placed at the boundary between a trusted network and an untrusted one. Think of the building reception desk: it checks who comes in, and it also remembers whom you invited so your guests are admitted. A firewall does not make a network safe alone. It cannot stop a user from running a malicious file that arrived through a rule it allows.

## Load balancers

A **load balancer** spreads incoming requests across several servers so that no single one is overloaded and so that the service stays up when one server fails. It presents one address to clients and forwards each request to a healthy server behind it.

There are two common styles. A **layer 4 load balancer** decides using IP addresses and ports only, which is fast and simple. A **layer 7 load balancer** reads the application data, for example the HTTP path or headers, and can send `/images` to one group of servers and `/api` to another.

```mermaid
flowchart LR
    U["Users"] --> LB["Load balancer"]
    LB --> S1["Server 1"]
    LB --> S2["Server 2"]
    LB --> S3["Server 3"]
```

The load balancer regularly checks each server's health and stops sending traffic to one that fails. Cloud platforms such as AWS, Azure and Google Cloud all offer load balancers as managed services. The trade-off is that the balancer itself becomes a possible single point of failure, so important services run balancers in pairs.

## Access points and modems

An **access point (AP)** connects wireless devices to a wired network. It converts between Wi-Fi radio frames and wired Ethernet frames, so it works mainly at layer 2. It is like a switch for radio: devices that share one radio channel take turns, which is why a crowded Wi-Fi network slows down. An AP is a bridge to an existing network and does not route on its own. Home "Wi-Fi routers" contain an AP alongside a router.

A **modem** (modulator-demodulator) converts between the signals used on a provider's line and the Ethernet your devices understand. The line might be a cable-television coax, a telephone line or a fiber link, and each needs a device that matches it. Fiber services use a similar adapter, often called an ONT. A modem works at layer 1, because it changes how bits are carried on the wire without reading addresses.

A frequent confusion: the modem connects you to the provider, and the router shares that connection among your devices. Many provider boxes combine both, which is why the two get mixed up.

## Choosing devices for a small office

Imagine a hypothetical office of fifteen people with a few printers and a guest Wi-Fi network. The principle is to give each function a clear device and to keep guests apart from staff.

```mermaid
flowchart TD
    ISP["Internet provider"] --> M["Modem or ONT"]
    M --> FW["Router with firewall"]
    FW --> SW["Switch"]
    SW --> PC["Desktops and printers"]
    SW --> AP["Access point"]
    AP --> W["Staff Wi-Fi and guest Wi-Fi"]
```

Reading from the top: the provider's line enters a modem or ONT, a router with a built-in firewall provides NAT, DHCP and filtering, a switch fans out wired connections, and an access point serves wireless users.

Practical advice:

- Give the switch more ports than you need today, so you can add devices without buying again.
- Put guest Wi-Fi on a separate network or VLAN, so visitors cannot reach printers and file servers.
- Place access points centrally, not at the edge, and use several for large floor areas.
- Use wired links for fixed equipment such as desktops and printers, since cables are faster and steadier than radio.
- Keep the firmware of the router and the access points up to date.

A load balancer is rarely needed in a small office. It matters when you run the same service on several servers.

## Common mistakes

- **Calling every box a router.** A switch forwards frames within a network. A router connects networks. Mixing them up leads to wrong troubleshooting.
- **Assuming a switch stops broadcasts.** Broadcasts cross a switch. Only a router (or a VLAN boundary) divides broadcast domains.
- **Plugging a switch into itself.** A cable loop between two ports of the same network can make frames circulate endlessly. Switches use a protocol called Spanning Tree to block loops, but you should not rely on it by accident.
- **Treating a firewall as complete protection.** It enforces rules about traffic, but it does not protect against users who run harmful programs or against weak passwords.
- **Putting guests on the staff network.** Without separation, a visitor's device can talk directly to internal machines.

## Quick check

1. Which device creates a separate collision domain for every port?

**Answer:** A switch. A hub puts all ports in one collision domain.

2. A switch receives a frame whose destination MAC address is not in its table. What does it do?

**Answer:** It floods the frame out of every port except the one it arrived on, and it learns the source address from the frame.

3. A router has routes for 192.168.0.0/16 and 192.168.4.0/24. Which one is used for 192.168.4.20?

**Answer:** The /24 route, because it is the longest and most specific matching prefix.

4. What changes in a packet as it crosses a router, and what stays the same?

**Answer:** The layer 2 header changes (new source and destination MAC addresses) and the TTL drops by one. The source and destination IP addresses stay the same, apart from NAT.

5. What is the difference between a modem and a router?

**Answer:** A modem converts the provider's line signal into Ethernet, working at layer 1. A router connects separate networks using IP addresses and shares the connection among your devices.

## Key takeaways

- A device's layer is the deepest header it reads: hubs and modems use layer 1, switches and access points layer 2, routers layer 3, firewalls and load balancers layers 4 to 7.
- A hub repeats bits to every port, so all its devices share one collision domain.
- A switch learns source MAC addresses, forwards to known ports, floods unknown or broadcast frames, and gives each port its own collision domain.
- Routers separate broadcast domains and forward packets by longest prefix match, lowering the TTL and rewriting the layer 2 header at every hop.
- Firewalls enforce traffic rules, ideally with default deny, and load balancers spread requests over healthy servers.
- An access point bridges Wi-Fi to the wired network, and a modem connects the building to the provider.
- A small office needs a modem or ONT, a router with firewall, a switch and access points, with guest traffic kept separate.
