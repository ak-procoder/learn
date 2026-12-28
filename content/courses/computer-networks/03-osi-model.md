---
title: "The OSI Reference Model"
summary: "Describe the seven OSI layers, what each one does, and how data is wrapped and unwrapped as it moves between two computers."
duration: 20
order: 3
---

# The OSI Reference Model

Sending an email across the world involves cables, radio signals, addresses, error checks, encryption and application rules, all at once. No one person can hold all of that in their head at the same moment. The **OSI model** solves that by splitting the problem into seven layers, each with one clear job. It gives networking people a shared language, and you will use it every time you ask "which layer is the problem in?"

## What you will learn

- Explain why networking is organised into layers.
- Name the seven OSI layers in order and state the purpose of each.
- Give the data unit, example protocols and example devices for each layer.
- Describe encapsulation and decapsulation step by step.
- Explain the difference between peer communication and communication with neighbouring layers.

## Why layered models exist

Imagine one giant program that handles voltages, routing and web page formats, all tangled together. Changing the cable type would mean rewriting everything. A layered design prevents that.

In a **layered model**, the work is divided into levels. Each layer provides a **service** to the layer above it and uses the services of the layer below it, while hiding how it works inside. The rules a layer uses are its **protocol**, and the boundary between layers is an **interface**.

This gives three big benefits. First, **modularity**: you can replace one layer without touching the others. A web browser works the same on Wi-Fi as on a cable, because the layers beneath it hide the difference. Second, **interoperability**: vendors can build to a layer's specification and their products will fit together. Third, **easier troubleshooting and learning**: you can narrow a fault to one layer and study one problem at a time.

The cost is some overhead, since each layer adds its own information. Real protocols also do not always fit neatly, a point we return to later.

The **OSI model** (Open Systems Interconnection) is a reference model, published by standards bodies, that defines seven such layers. It describes ideas, not a specific product.

## The seven layers at a glance

From the top, the layers are 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data link and 1 Physical. A common memory aid for top to bottom is "All People Seem To Need Data Processing". Another reads bottom to top: "Please Do Not Throw Sausage Pizza Away".

| Layer | Name | Data unit | Example protocols or standards | Example devices |
|---|---|---|---|---|
| 7 | Application | Data | HTTP, DNS, SMTP | Web server, mail client |
| 6 | Presentation | Data | TLS, character encodings, JPEG | (software) |
| 5 | Session | Data | Session setup and tracking | (software) |
| 4 | Transport | Segment or datagram | TCP, UDP | Firewall (port-aware) |
| 3 | Network | Packet | IP, ICMP | Router |
| 2 | Data link | Frame | Ethernet, Wi-Fi | Switch, network card |
| 1 | Physical | Bits | Cable and radio signalling | Hub, cable, repeater |

Read the table from the bottom up to follow what happens when you send data: bits on a wire, framed into a local delivery, addressed for a journey across networks, delivered to the right program, and finally presented to the user. We now take each layer in turn.

## Layer 1: Physical

The **physical layer** moves raw **bits** (ones and zeros) across a medium. It defines the electrical, optical or radio signals, the connectors, the cable types, the voltages or light pulses, and the timing that tells the receiver where one bit ends and the next begins.

At this layer nothing knows what the bits mean. A bit is just a signal. The layer's job is only to deliver the signal faithfully from one end of a link to the other.

Typical things at layer 1 are copper cables, fibre strands, radio frequencies, connectors and ports. Devices that work purely here include **repeaters**, which regenerate a weakened signal, and **hubs**, which copy every incoming signal to all other ports without examining it.

Problems seen here are physical ones: a cable that is unplugged or damaged, a bad connector, interference, or a port that is switched off. A useful habit when troubleshooting is to check this layer first. Is the link light on? Is the cable seated? Many "network problems" turn out to be a loose connector.

## Layer 2: Data link

The **data link layer** delivers data between two devices that are directly connected on the same local network, and groups bits into **frames**. It adds the addresses used on that local link, which are MAC addresses, and a check value so that the receiver can detect damaged frames.

This layer also decides who may use a shared medium and when, which is the job of media access control, the method for taking turns discussed in the previous lesson. Ethernet and Wi-Fi are layer 2 technologies (with a layer 1 part each).

The key device here is the **switch**. A switch reads the destination MAC address of each frame and forwards it only out of the port where that destination is known to be, instead of copying it everywhere. Network interface cards also work at this layer.

Notice the scope: layer 2 addresses work only within one local link. A frame from your laptop to a distant server carries the MAC of the next device on your network, not the server's, and a new frame is built at each hop. Layer 2 protects a single hop, not the whole journey.

## Layer 3: Network

The **network layer** moves data between different networks, from the source host to the destination host, possibly across many links. It provides **logical addresses**, which in the Internet are IP addresses, and it does **routing**: choosing the path across networks.

The data unit is the **packet**. Each packet carries source and destination IP addresses. A **router** reads the destination address, consults its routing table, and forwards the packet to the next router that is closer to the destination.

Unlike MAC addresses, IP addresses are structured so that they indicate which network a host belongs to. That structure is what lets routers make forwarding decisions without knowing every device in the world.

Layer 3 is **best effort**. It tries to deliver each packet, but it does not promise delivery, ordering or freedom from duplicates. If a router's queue is full, the packet may simply be dropped. Reliability, if needed, is added at the next layer up.

Protocols here include IP (Internet Protocol) and ICMP, which carries error and diagnostic messages, such as those used by the ping tool. Routers are the typical device, and so are layer 3 switches, which combine switching and routing.

## Layer 4: Transport

The **transport layer** provides communication between programs, called **processes**, on two hosts. The network layer gets a packet to the right computer, but a computer runs many programs at once. The transport layer uses **port numbers** to say which program should receive the data. An IP address plus a port identifies one conversation endpoint.

Two main protocols exist. **TCP** (Transmission Control Protocol) is reliable. It sets up a connection first, numbers the data, acknowledges receipt, retransmits lost pieces, delivers data in order and controls the sending rate to avoid overwhelming the receiver or the network. Its data unit is the **segment**. **UDP** (User Datagram Protocol) is a simple, connectionless service that sends independent **datagrams** with no guarantee of delivery or order. It is faster to start and has less overhead, which suits real-time traffic and small queries.

Which to choose depends on the application. A file download must be complete, so it uses TCP. A live voice call would rather skip a lost moment than wait, so it often uses UDP.

The transport layer also **segments** large data into pieces that fit the network and reassembles them at the receiver. Firewalls that filter on port numbers work at this layer.

## Layer 5: Session

The **session layer** manages the conversation between two applications: opening it, keeping it organised and closing it. A session is a longer-running dialogue that may include many exchanges. The layer can provide **checkpoints** so that a long transfer can resume from the last checkpoint after an interruption, and it controls whose turn it is to speak.

Think of a phone call, where the session is the call as a whole: it begins when someone answers, continues while you talk, and ends when you hang up. The individual sentences are the data exchanged within it.

Here is a point that confuses many learners. In the Internet's protocol suite there is no separate session layer. The functions are handled inside applications or by protocols that straddle layers. So when an exercise asks you which layer manages sessions, the answer is layer 5, but when you inspect real traffic, you will not find a "session header" in the same way as you find an IP header.

Examples that people associate with session-layer ideas include remote procedure call mechanisms and the session handling inside some application protocols. Treat the layer mainly as a way of naming the job of dialogue management.

## Layer 6: Presentation

The **presentation layer** makes sure that data sent by one application can be understood by another. Different systems may represent text, numbers and images differently, so this layer translates between a common network format and the local format. It has three typical jobs.

The first is **translation and encoding**: converting between character encodings, or between data formats. The second is **compression**, which shrinks data so it travels faster. The third is **encryption and decryption**, which keeps data private. TLS, the protocol behind secure web browsing, is often placed at this layer in OSI discussions.

Here is a concrete example. If your computer stores text in one encoding and a remote system expects another, a presentation function converts it so that letters do not turn into garbage symbols. Image formats and media compression schemes are similarly associated with this layer.

As with the session layer, the real Internet does not have a distinct presentation layer. These functions usually live inside the application or a library it calls. TLS, for example, is a separate protocol that sits between the application and the transport layer, and people argue about whether it is layer 5, 6 or 4.5. The honest answer is that it does not fit the model neatly.

## Layer 7: Application

The **application layer** is the layer closest to the user. It provides the network services that programs use, and defines the rules those programs follow to talk to each other. Note that it is not the application itself. A web browser is a program. HTTP is the application layer protocol the browser uses.

Common application layer protocols include HTTP and its secure form for the web, DNS for turning names into addresses, SMTP, IMAP and POP3 for email, FTP and SFTP for file transfer, and SSH for remote login.

Each defines the messages that may be sent, their format, and what each side should do. For instance, a web request is a short text-like message naming a resource, and the reply contains a status and the content.

The application layer has the most variety, since new applications can define new protocols without any change to the layers below. This is a direct benefit of layering. A new chat tool needs no new cables or routers, only agreement between its own clients and servers.

Firewalls and proxies that inspect the content of requests, for example to block certain web addresses, are working at the application layer.

## Encapsulation and decapsulation

When you send data, it moves down the layers on the sender, and each layer adds its own control information. This is **encapsulation**. At the receiver the data moves up, and each layer removes the information that its peer added. This is **decapsulation**.

Take the application data, such as a web request. The transport layer adds a **header** with port numbers and other control fields, forming a segment. The network layer adds a header with IP addresses, forming a packet. The data link layer adds a header with MAC addresses, and usually a **trailer** with a check value, forming a frame. The physical layer then sends the frame as bits.

The data that a layer wraps is called its **payload**. For layer 3, the payload is the whole segment. For layer 2, the payload is the whole packet. Each layer treats what it receives from above as opaque, and it does not look inside.

At the receiver, layer 1 delivers bits, layer 2 checks the frame and strips its header and trailer, layer 3 reads and strips the IP header, layer 4 strips the transport header and hands the data to the correct program, and finally the application reads its message.

## Encapsulation in a diagram

The following diagram shows two hosts. Data travels down the left stack, across the medium, and up the right stack.

```mermaid
flowchart LR
    subgraph S["Sender"]
        s7["7 Application: data"] --> s4["4 Transport: adds port header"]
        s4 --> s3["3 Network: adds IP header"]
        s3 --> s2["2 Data link: adds MAC header and trailer"]
        s2 --> s1["1 Physical: bits"]
    end
    subgraph R["Receiver"]
        r1["1 Physical: bits"] --> r2["2 Data link: removes MAC header and trailer"]
        r2 --> r3["3 Network: removes IP header"]
        r3 --> r4["4 Transport: removes port header"]
        r4 --> r7["7 Application: data"]
    end
    s1 -->|"cable or radio"| r1
```

The layers 5 and 6 are left out to keep the picture small, since in practice their work is usually done inside the application. Follow the arrows: the packet grows going down and shrinks going up, like putting a letter inside an envelope, then inside a larger parcel, and the receiver opening the parcels in reverse order. This short program shows the same nesting with labelled brackets.

```python
layers = [
    ("Application", "H7"),
    ("Transport", "H4"),
    ("Network", "H3"),
    ("Data link", "H2"),
]

data = "Hello"
print("Sender: encapsulation")
for name, header in layers:
    data = f"[{header}|{data}]"
    print(f"  after {name:<11} -> {data}")
data = data + "[T2]"
print("  after trailer     ->", data)

print("Receiver: decapsulation")
data = data.removesuffix("[T2]")
for name, header in reversed(layers):
    prefix = f"[{header}|"
    assert data.startswith(prefix) and data.endswith("]")
    data = data[len(prefix):-1]
    print(f"  {name:<11} removes {header} -> {data}")
```

```text
Sender: encapsulation
  after Application -> [H7|Hello]
  after Transport   -> [H4|[H7|Hello]]
  after Network     -> [H3|[H4|[H7|Hello]]]
  after Data link   -> [H2|[H3|[H4|[H7|Hello]]]]
  after trailer     -> [H2|[H3|[H4|[H7|Hello]]]][T2]
Receiver: decapsulation
  Data link   removes H2 -> [H3|[H4|[H7|Hello]]]
  Network     removes H3 -> [H4|[H7|Hello]]
  Transport   removes H4 -> [H7|Hello]
  Application removes H7 -> Hello
```

## Peer communication versus neighbour communication

Two kinds of conversation happen in a layered model, and mixing them up is a classic source of confusion.

**Vertical communication** happens between **neighbouring layers** on the same machine. The transport layer hands a segment to the network layer below it through an interface. The two layers are on one computer, and they pass data directly, as a function call might.

**Horizontal communication** happens between **peer layers** on different machines. The transport layer on the sender talks to the transport layer on the receiver using the transport protocol. The headers it adds are written for its peer. Layer 4 on the sender and layer 4 on the receiver exchange sequence numbers and acknowledgements, as though they had a direct line.

The twist is that peers never actually have a direct line, except at the physical layer. Their messages are carried down through the lower layers, across the medium, and up again. The peer conversation is virtual, made possible by encapsulation.

```mermaid
flowchart TB
    subgraph H1["Host A"]
        a4["Transport"] --> a3["Network"]
    end
    subgraph H2["Host B"]
        b3["Network"] --> b4["Transport"]
    end
    a3 -->|"real path"| b3
    a4 -.->|"virtual peer conversation"| b4
```

The solid line is the real route of the data. The dotted line is the logical conversation that the transport layers believe they are having.

## Where OSI fits and where it does not

The OSI model is a teaching and troubleshooting tool. Its layer numbers are used in everyday speech. People talk about a "layer 2 switch", a "layer 3 problem", or a "layer 7 firewall" and everyone knows what is meant.

It is also useful as a systematic troubleshooting path. Start at layer 1 and move up: is the link up, are frames flowing, do the addresses and routes work, is the transport connection established, and is the application behaving? Working through the layers in order prevents you from guessing.

But real protocol suites do not follow the model exactly. Some protocols span layers, and the session and presentation functions are often folded into applications. The protocol suite that runs the Internet is organised more simply, and the next lesson covers it. Learn OSI for its vocabulary and its way of thinking, and do not expect every protocol to slot neatly into one box.

## Common mistakes

- **Thinking the layers are separate programs.** Layers are a way to divide responsibilities. Several may be implemented in one piece of software or hardware.
- **Mixing up addresses by layer.** MAC addresses belong to layer 2 and work on one link. IP addresses belong to layer 3 and identify hosts across networks. Port numbers belong to layer 4.
- **Assuming every protocol fits one layer.** TLS and some tunnelling protocols straddle layers. Use the model for vocabulary rather than as a strict law.
- **Reading the layer numbers backwards.** Layer 1 is the physical layer at the bottom, and layer 7 is the application layer at the top. When troubleshooting, start at layer 1.
- **Believing peers talk directly.** Peer layers communicate virtually through encapsulation across all the layers below them.

## Quick check

1. Which layer is responsible for routing packets between networks, and which device is its typical example?

**Answer:** The network layer (layer 3). The typical device is a router.

2. What are the data units at layers 4, 3 and 2?

**Answer:** Segment (TCP) or datagram (UDP) at layer 4, packet at layer 3 and frame at layer 2.

3. What does a layer 2 switch use to decide where to forward a frame?

**Answer:** The destination MAC address in the frame header.

4. Explain encapsulation in one or two sentences.

**Answer:** As data moves down the layers on the sender, each layer wraps what it receives from above in its own header (and sometimes trailer). The receiver reverses the process, with each layer removing the header added by its peer.

## Key takeaways

- Layering divides a big problem into smaller ones, so that each layer can change without breaking the others.
- The seven layers from top to bottom are Application, Presentation, Session, Transport, Network, Data link and Physical.
- Each layer has its own data unit: data, segment or datagram, packet, frame and bits.
- Layer 2 addresses (MAC) work on one link, layer 3 addresses (IP) work across networks, and layer 4 ports select a program.
- Encapsulation adds headers on the way down, and decapsulation removes them on the way up.
- Peer layers converse virtually, while neighbouring layers on one machine pass data through interfaces.
- OSI is a reference model for vocabulary and troubleshooting, and real protocols do not always fit it exactly.
