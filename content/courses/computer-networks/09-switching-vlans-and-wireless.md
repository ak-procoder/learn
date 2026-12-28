---
title: "Switching, VLANs, and Wireless Networks"
summary: "Explain how a switch learns and forwards frames, why loops are dangerous, how VLANs split one physical network into many, and how Wi-Fi and its security work."
duration: 20
order: 9
---

# Switching, VLANs, and Wireless Networks

Almost every device you use reaches the network through a switch or a wireless access point before any router gets involved. These devices decide how frames move inside a single local network, and a mistake there can bring a whole building offline. In this lesson we look at how switches make forwarding decisions, how networks are divided into virtual segments, and how Wi-Fi carries the same frames through the air.

## What you will learn

- Describe how a switch builds and uses its MAC address table to forward frames.
- Explain why Ethernet loops cause broadcast storms and what spanning tree does about them.
- Describe how VLANs, trunk links, and an inter-VLAN router fit together in a design.
- Explain how a device finds, joins, and talks through a Wi-Fi access point.
- Explain why channel choice and interference affect wireless speed.
- Describe, at a conceptual level, how wireless networks protect traffic.

## What a switch does

A **switch** connects devices in the same local network and moves **frames** between them. A frame is the unit of data at the data link layer (layer 2 of the OSI model). Every frame carries a source and a destination **MAC address**, a hardware address that identifies a network interface on the local segment.

An older device called a hub simply repeated every signal out of every port. That wasted bandwidth and let any device overhear everything. A switch is smarter. It looks at the destination MAC address of each frame and sends the frame only toward the port where that device lives.

Think of a hub as a person shouting in an open-plan office, and a switch as a receptionist who walks each note to the right desk. The receptionist needs to know who sits where. That knowledge is the switch's MAC address table, which we build next.

## Learning the MAC address table

A switch is not configured with a list of devices. It **learns** them. Each time a frame arrives, the switch reads the source MAC address and records it, together with the port it arrived on, in its **MAC address table** (also called a CAM table or forwarding table).

Suppose laptop A, with MAC address `AA`, sits on port 1. When A sends any frame, the switch writes "AA is reachable on port 1". After a few frames from each device, the table is full of useful entries.

Entries expire. If a MAC address is not heard from for a while, the switch removes it, so the table stays accurate when devices move or unplug. This aging also explains a common surprise: after you move a cable to another port, the network may work immediately, because the first frame from the device updates the entry.

| MAC address | Port | Learned from |
|---|---|---|
| `AA` | 1 | frame sent by laptop A |
| `BB` | 2 | frame sent by printer B |
| `CC` | 3 | frame sent by server C |

Notice that the switch learns from the **source** address and forwards by the **destination** address. Mixing those two up is a classic exam mistake.

## Forward, filter, or flood

For each incoming frame the switch makes one of three decisions. If the destination MAC is in the table on a different port, it **forwards** the frame out of that one port. If the destination is on the same port the frame arrived on, it **filters** (drops) the frame, because the destination already received it. If the destination is unknown, or is the broadcast address, it **floods** the frame out of every port except the one it arrived on.

```mermaid
flowchart TD
    A["Frame arrives on a port"] --> B["Learn: record source MAC and port"]
    B --> C{"Destination is broadcast<br/>or unknown?"}
    C -->|"yes"| D["Flood out all other ports"]
    C -->|"no"| E{"Destination port same<br/>as arrival port?"}
    E -->|"yes"| F["Filter: drop the frame"]
    E -->|"no"| G["Forward out the one matching port"]
```

Read the diagram from the top. Learning always happens first, so even a flooded frame teaches the switch something. Flooding is not a failure. It is how the first conversation between two devices works, and it stops mattering as soon as the reply comes back and teaches the switch where the other device is.

## Collision domains and broadcast domains

Two terms describe how far trouble can spread. A **collision domain** is the set of devices whose transmissions can interfere with each other on shared media. Each switch port is its own collision domain, and modern full-duplex links do not collide at all. That is one of the main improvements of switches over hubs.

A **broadcast domain** is the set of devices that receive a broadcast frame sent by any one of them. A switch does not split a broadcast domain. A broadcast, such as an ARP request asking "who has this IP address?", is flooded to every port, so every device on the switch hears it.

Routers split broadcast domains, because they do not forward broadcasts. This matters for scale. A flat network with thousands of devices drowns in broadcast noise, and every device wastes effort processing frames meant for none of them. The tools in this lesson, VLANs and routing between them, are how we keep broadcast domains small.

## Loops and broadcast storms

Network designers want redundancy: two links between switches so one can fail. But a physical loop in an Ethernet network is dangerous. Ethernet frames have no hop counter that eventually kills them. Unlike an IP packet, a frame circles forever.

Imagine three switches wired in a triangle. A broadcast frame enters switch 1, which floods it to switches 2 and 3. Switch 2 floods it onward to switch 3, and switch 3 floods it to switch 2 and switch 1, and so on around the ring. Each round creates more copies, because every flood fans out.

```mermaid
flowchart LR
    S1["Switch 1"] --- S2["Switch 2"]
    S2 --- S3["Switch 3"]
    S3 --- S1
    PC["Laptop"] --- S1
```

This is a **broadcast storm**. Links fill with copies of the same frames, switch processors overload, and real traffic cannot get through. A loop also confuses MAC tables, because the same source address appears to arrive on different ports in quick succession. A single mistaken cable can take down an entire network segment within seconds.

## Spanning tree: loops without the storm

The **Spanning Tree Protocol** (STP) lets you build redundant links without suffering loops. The idea is simple. The switches talk to each other, elect one of themselves as the **root bridge**, and then compute a loop-free tree of active links that reaches every switch. Redundant links are put into a **blocking** state: they stay physically connected but carry no normal traffic.

If an active link fails, the switches notice and unblock a backup link, rebuilding the tree. Redundancy is preserved, and loops are impossible while the tree is intact.

Spanning tree is a concept every network engineer should understand, but you rarely tune it on a first day. Remember three points. It elects a root and builds a tree. It blocks redundant paths instead of removing them. After a failure it needs a short period to converge, during which traffic may pause. Later improvements speed that up, but the principle stays the same.

## VLANs: many networks on one switch

A **VLAN** (virtual local area network) divides one physical switch, or a group of switches, into several separate logical networks. Each VLAN is its own broadcast domain, identified by a number called a VLAN ID.

Why do this? Imagine one office floor with staff computers, guest laptops, security cameras, and printers all plugged into the same switches. On a flat network, a guest laptop could hear broadcasts from the finance team, and a problem in one group affects everybody. With VLANs, you assign each port to a VLAN. Staff ports go in VLAN 10, guests in VLAN 20, cameras in VLAN 30. The switch only forwards frames between ports in the same VLAN, so the groups cannot see each other at layer 2.

The benefits are smaller broadcast domains, better security through separation, and flexibility. You can move a person between groups by changing a port setting rather than rewiring. The cost is added design complexity: you must document which VLAN is which and decide how they will communicate, if at all.

## Trunk links and VLAN tags

What happens when VLAN 10 spans two switches on different floors? You could run one cable per VLAN, but that wastes ports. Instead we use a **trunk** link, a single connection that carries the frames of many VLANs.

To keep the VLANs apart on the shared cable, the sending switch adds a small **VLAN tag** to each frame. The standard for this is called IEEE 802.1Q. The tag contains the VLAN ID. The receiving switch reads the tag, removes it, and delivers the frame only to ports in that VLAN.

```mermaid
flowchart LR
    A1["PC in VLAN 10"] --- SW1["Switch 1"]
    B1["PC in VLAN 20"] --- SW1
    SW1 ===|"trunk: tagged frames<br/>for VLAN 10 and 20"| SW2["Switch 2"]
    SW2 --- A2["PC in VLAN 10"]
    SW2 --- B2["PC in VLAN 20"]
```

Ports facing ordinary devices are **access ports**. They belong to one VLAN, and the device never sees a tag. The thick line in the diagram is the trunk. Both ends must agree on the trunk and on which VLANs are allowed, or traffic silently disappears. Many "VLAN does not work" problems are really a VLAN missing from one end of a trunk.

## Inter-VLAN routing

VLANs are separate broadcast domains, and each one normally uses its own IP subnet. A device in VLAN 10 cannot reach a device in VLAN 20 by switching alone, because a switch never moves frames between VLANs. To connect them, you need a layer 3 device that routes.

There are two common designs. In **router on a stick**, one router interface connects to a trunk port and is divided into virtual sub-interfaces, one per VLAN. Each sub-interface acts as the default gateway for its VLAN. A **layer 3 switch** does the same job inside the switch hardware using virtual interfaces for each VLAN, which is faster and typical in larger buildings.

Packets travelling from VLAN 10 to VLAN 20 go up to the gateway, get routed, and come back down the other VLAN. This is a useful control point. Because all inter-VLAN traffic passes through a router, you can apply rules there, such as allowing guests to reach the internet but not the staff VLAN.

## How Wi-Fi carries frames through the air

**Wi-Fi** is a family of wireless LAN technologies that sends Ethernet-like frames using radio waves instead of cables. The device that connects wireless clients to the wired network is an **access point** (AP). At home, the box from your internet provider usually combines an access point, a switch, and a router.

An AP broadcasts a network name called the **SSID** (service set identifier). Several APs can share the same SSID so that you can walk through a building while staying on one network. Each AP also has its own hardware identifier, so the client can tell them apart.

Radio is a **shared medium**. Only one device can usefully transmit on a channel in range at a time, and everyone nearby shares it. Because a wireless device cannot reliably detect collisions while transmitting, Wi-Fi uses a polite scheme: listen first, wait a random short time, transmit, and expect an acknowledgment for each frame. If no acknowledgment returns, the sender tries again. That overhead is one reason real Wi-Fi throughput is much lower than the advertised radio rate.

## Joining a network: association

Before data flows, a client must find and join an AP. The client can listen for the AP's periodic announcements, called beacons, or it can send a probe asking nearby APs to respond. Then it goes through authentication and **association**, which registers the client with a particular AP.

```mermaid
sequenceDiagram
    participant C as Client
    participant AP as Access point
    AP->>C: Beacon (SSID, supported rates)
    C->>AP: Authentication request
    AP->>C: Authentication response
    C->>AP: Association request
    AP->>C: Association response
    Note over C,AP: Security handshake sets up encryption keys
    C->>AP: DHCP request (over the wireless link)
```

Notice that association only gives you a link to the AP. You still need an IP address, so the client then uses DHCP, as on a wired network. When the AP is attached to a switch port in a VLAN, the wireless client lands in that VLAN. Many designs give each SSID its own VLAN, for example one for staff and one for guests.

Roaming works by the client deciding to reassociate with a stronger AP as you move. The client decides, not the network, which is why some devices cling to a distant AP.

## Channels, bands, and interference

Wi-Fi uses slices of the radio spectrum called **bands**. The two long-standing consumer bands trade range for capacity. The lower-frequency band travels farther and passes through walls better, but it has fewer clear channels and is crowded. The higher-frequency band offers more channels and more speed, but its signal weakens faster with distance and obstacles.

Each band is divided into **channels**. Two APs on the same or overlapping channels within range must share airtime, even if they belong to different networks. In the lower band, channels overlap heavily, so in many regions only three of them (1, 6, and 11) avoid overlapping with each other.

**Interference** is any signal that disturbs the one you want. It comes from neighbouring Wi-Fi networks, but also from microwave ovens, cordless phones, and Bluetooth devices. Interference lowers the signal quality, so devices fall back to slower, more robust transmission rates and retry more often. Good design places APs so that neighbours use different channels, keeps them in good coverage, and avoids putting every device on the crowded band.

## Securing wireless traffic

A wired network needs physical access to a cable. A wireless network broadcasts into the street, so anyone in range can capture the radio signal. Wireless security therefore has three goals: control who may join, hide the content of traffic from eavesdroppers, and prevent tampering.

Modern wireless security does this with **encryption** that depends on a secret. In a home or small office, the secret is a shared passphrase. The client and AP run a handshake that mixes the passphrase with random values and produces fresh session keys that are unique to each device and each connection. So even if two people know the same passphrase, a careless observer cannot simply read the other person's traffic from the start of a connection.

In larger organisations, each user signs in with their own account instead of a shared password. A central authentication server checks the credentials, which means you can revoke one person without changing everyone's password. An open network with no encryption protects nothing, and anything not otherwise encrypted, such as plain web traffic, can be read. Always prefer the strongest mode your devices support, and avoid legacy modes that are known to be breakable.

## Wireless threats and good habits

A few attack ideas are worth knowing. An **evil twin** is a rogue AP that copies the name of a real network so that users connect to it and the attacker can watch or alter their traffic. **Passphrase guessing** works when the shared secret is short or common: an attacker records the handshake and tries guesses offline. **Deauthentication tricks** try to force clients to disconnect so they can be lured to a fake AP.

Defences follow from the mechanisms. Use long, random passphrases for shared networks. Use per-user sign-in for organisations. Put guests on a separate SSID and VLAN so they cannot reach internal devices. Use HTTPS and VPNs on untrusted networks because they add encryption that does not depend on the Wi-Fi at all. Keep AP firmware updated and turn off features you do not use.

## Common mistakes

- **Confusing source and destination in the MAC table.** The switch learns from the source address and forwards using the destination address. Trace one frame in each direction to keep it straight.
- **Thinking a switch separates broadcast domains.** It does not, unless VLANs are configured. Only routers, or VLANs, make a broadcast stay local.
- **Expecting VLANs to talk without a router.** Different VLANs need layer 3 routing between them. If two VLANs cannot communicate, check the gateway before blaming the switch.
- **Forgetting the VLAN on the trunk.** A VLAN exists on both switches but is not allowed across the trunk, so devices at the far end cannot reach anything.
- **Choosing channels randomly in Wi-Fi.** Overlapping channels cause constant retries. Check which channels neighbours use and pick one that does not overlap.

## Quick check

1. A switch receives a frame whose destination MAC address is not in its table. What does it do?

   **Answer:** It floods the frame out of every port except the one it arrived on. It still learns the source address from the frame.

2. Why does a loop between switches cause a broadcast storm, and what prevents it?

   **Answer:** Ethernet frames have no hop limit, so flooded broadcasts circle forever and multiply. Spanning tree elects a root, builds a loop-free tree, and blocks redundant links.

3. Two PCs are in different VLANs on the same switch. What is required for them to exchange traffic?

   **Answer:** A layer 3 device, either a router on a stick or a layer 3 switch, must route between the VLAN subnets.

4. What does a trunk link do that an access port does not?

   **Answer:** A trunk carries frames from many VLANs over one link by adding VLAN tags. An access port belongs to one VLAN and sends untagged frames to an ordinary device.

5. Why can two neighbouring Wi-Fi networks slow each other down even though they have different names?

   **Answer:** If they use the same or overlapping channels, they share the same airtime, so each must wait for the other.

## Key takeaways

- A switch learns source MAC addresses and forwards by destination, flooding when the destination is unknown or a broadcast.
- Switches shrink collision domains but not broadcast domains. Routers and VLANs split broadcast domains.
- Ethernet frames have no hop limit, so physical loops cause broadcast storms. Spanning tree builds a loop-free tree and blocks redundant links.
- VLANs create separate logical networks on shared hardware, and trunks carry many VLANs using tags.
- Inter-VLAN traffic must pass through a layer 3 device, which is also a natural place to enforce policy.
- Wi-Fi shares radio airtime, so channel choice and interference directly affect speed and reliability.
- Wireless security relies on encryption with per-session keys and on strong, well-managed credentials. Treat untrusted Wi-Fi as hostile.
