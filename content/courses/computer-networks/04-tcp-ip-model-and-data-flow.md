---
title: "The TCP/IP Model and Data Flow"
summary: "Map the TCP/IP layers to the OSI model and trace a single web request from browser to server, naming the header each layer adds."
duration: 20
order: 4
---

# The TCP/IP Model and Data Flow

The OSI model is a useful map, but the Internet was not built from it. The Internet runs on a simpler set of protocols called TCP/IP, and its own four-layer model describes how they fit together. In this lesson you follow one web request from a browser all the way to a server and back, so that the layers stop being abstract and become a sequence of concrete steps.

## What you will learn

- Name the layers of the TCP/IP model and map them to the OSI layers.
- Describe what DNS, TCP and HTTP each contribute to a web request.
- State which header each layer adds, and which addresses appear in each.
- Explain what changes and what stays the same as a packet crosses routers.
- Compare the OSI and TCP/IP models and explain why the Internet uses TCP/IP.

## The TCP/IP model

**TCP/IP** is the family of protocols that the Internet uses, named after two of its most important members: the Transmission Control Protocol (TCP) and the Internet Protocol (IP). The **TCP/IP model** describes that family as a stack of layers. Like OSI, it is layered, so each layer serves the one above and uses the one below. Unlike OSI, it was written to describe protocols that already worked, rather than being designed first.

A guiding idea is simplicity in the middle. The Internet Protocol does one modest thing, forwarding packets on a best-effort basis, and it runs over almost any kind of link. Everything fancier is added at the edges, in the hosts. This keeps routers fast and easy to build, and it lets new applications appear without changing the network core.

The model is often drawn with four layers, and sometimes five when the bottom is split in two. We use the four-layer form and note the five-layer variant where it matters. In every version, the names describe the same jobs, so the exact count is a matter of presentation.

## The four layers

From the top, the **Application** layer holds the protocols that programs use, such as HTTP, DNS and SMTP. The **Transport** layer provides end-to-end delivery between processes using ports, with TCP for reliable streams and UDP for simple datagrams. The **Internet** layer (sometimes called the network layer) moves packets between hosts across networks using IP addresses, and routers work here. The **Link** layer (also called network access) delivers data across one physical network, covering Ethernet, Wi-Fi and the hardware that sends bits.

```mermaid
flowchart TB
    A["Application<br/>HTTP, DNS, SMTP"] --> T["Transport<br/>TCP, UDP"]
    T --> I["Internet<br/>IP, ICMP"]
    I --> L["Link<br/>Ethernet, Wi-Fi"]
```

Read the stack from the top: each layer hands its output to the one below, exactly as in OSI. The data unit at the transport layer is a segment (TCP) or datagram (UDP). At the Internet layer it is a packet, and at the link layer it is a frame.

Some textbooks split the link layer into a **Data link** layer and a **Physical** layer, producing a five-layer model. That variant is convenient because it keeps the frame and the raw bits distinct.

## Mapping TCP/IP to OSI

The two models describe the same activity at different levels of detail. The TCP/IP application layer covers what OSI divides into three: application, presentation and session. The transport layers match, and the TCP/IP Internet layer matches OSI's network layer. The TCP/IP link layer covers OSI's data link and physical layers.

```mermaid
flowchart LR
    subgraph O["OSI"]
        o7["7 Application"]
        o6["6 Presentation"]
        o5["5 Session"]
        o4["4 Transport"]
        o3["3 Network"]
        o2["2 Data link"]
        o1["1 Physical"]
    end
    subgraph TP["TCP/IP"]
        t4["Application"]
        t3["Transport"]
        t2["Internet"]
        t1["Link"]
    end
    o7 --- t4
    o4 --- t3
    o3 --- t2
    o2 --- t1
```

The diagram shows only the direct lines for clarity: layers 7, 6 and 5 together correspond to the single Application box, and layers 2 and 1 together correspond to Link. When someone says "layer 3", they use the OSI numbering even when discussing TCP/IP protocols. That is why a router is called a layer 3 device and a TCP port filter a layer 4 feature, whatever model is on the whiteboard.

## One web request: the scenario

Let us follow what happens when you type a web address into a browser, press Enter, and a page appears. We will keep the example simple. Your laptop is on a home network, the website is on a distant server, and a few routers sit in between.

The browser knows the **name** of the site, such as www.example.com, but networks deliver by **address**. So before anything else, the laptop needs the server's IP address. Then it must open a reliable connection to that server. Only after that can the browser send its actual request, and wait for the reply.

So the journey has four stages. First, a **DNS lookup** turns the name into an IP address. Second, a **TCP connection** is established with a three-way handshake. Third, for a secure site, a **TLS handshake** sets up encryption. Fourth, the **HTTP request and response** carry the page.

Each stage uses the same layered machinery, with every message wrapped in transport, Internet and link headers. We will look at the stages in order, and then at what the headers contain.

## Stage 1: finding the address with DNS

The **Domain Name System** (DNS) is a distributed directory that maps names to IP addresses. Your computer asks a **DNS resolver**, usually run by your network or ISP, for the address of the name. The resolver may already know it from an earlier query, which it keeps in a **cache**, or it asks other DNS servers on your behalf and returns the answer.

DNS queries are normally small, so they are typically sent with **UDP** to port 53 on the resolver. UDP suits this job: there is no connection to set up, and the whole exchange is one question and one answer. If no answer comes, the client simply asks again.

Notice what this stage already shows about layering. DNS is an application layer protocol. It relies on UDP at the transport layer, IP at the Internet layer, and Ethernet or Wi-Fi at the link layer. The same stack carries every conversation.

The reply contains an IP address for the server. A single name can map to several addresses, and the client may try them in turn. For the rest of this lesson, assume the browser received one address.

## Stage 2: the TCP handshake

With the server's address known, the browser asks the operating system to open a TCP connection to that address on port 443 for secure web traffic, or port 80 for plain web traffic. Ports are the well-known numbers that tell the server which service is wanted.

TCP opens a connection with a **three-way handshake**. The client sends a **SYN** segment, saying it wants to connect and proposing a starting sequence number. The server replies with **SYN-ACK**, which acknowledges the client's request and proposes its own starting number. The client answers with an **ACK**. Now both sides know the other is alive and agree on the numbering.

The handshake exists because the Internet layer below gives no promises. Before sending valuable data, each side wants proof that the other is reachable and ready. The sequence numbers then let TCP detect missing or reordered segments later.

You will notice that the connection costs one round trip before any web data moves. That is one reason distance matters, and why long-lived connections are reused when possible.

For the client, the operating system picks a temporary source port, often called an **ephemeral port**, so that replies can be matched to the right program.

## Stage 3 and 4: TLS and the HTTP request

For a secure site, the next step is a **TLS handshake** inside the open TCP connection. The two sides agree on encryption settings, the server proves its identity with a certificate, and they derive shared keys. From then on, application data is encrypted. A later lesson covers TLS in detail. For now, note that it sits between the application and the transport layers.

Then the browser sends an **HTTP request**. It is a structured message made of a request line, headers and sometimes a body. A minimal request looks like this:

```text
GET /index.html HTTP/1.1
Host: www.example.com
Accept: text/html
```

The first line names the method (GET means fetch), the resource path and the protocol version. The **Host** header says which website is wanted, which lets one server address host many sites. HTTP knows nothing about IP addresses, ports or frames. It simply produces a message and hands it down to TCP.

The server answers with a **status line**, headers and a body. A status such as 200 means success, and 404 means the resource was not found. The body holds the HTML, which may in turn cause the browser to request images, scripts and styles, each using the same machinery.

## The headers added at each layer

When the browser's request goes down the stack, each layer wraps it. The result is nested like parcels inside parcels.

At the application layer, the HTTP request is the data. The transport layer adds a **TCP header** holding the source port, destination port, sequence and acknowledgement numbers, flags such as SYN and ACK, a window size for flow control, and a checksum. A TCP header is at least 20 bytes.

The Internet layer adds an **IP header** holding the source IP address, the destination IP address, a **TTL** (time to live) counter, a protocol field saying that a TCP segment is inside, and a header checksum. An IPv4 header is at least 20 bytes.

The link layer adds an **Ethernet header** with destination and source MAC addresses and a type field, plus a trailer with a check value. The destination MAC is not the server's. It is the MAC of the next device on the local network, normally your router, which is the **default gateway**.

```mermaid
flowchart LR
    f1["Ethernet header<br/>MAC addresses"] --> f2["IP header<br/>IP addresses, TTL"]
    f2 --> f3["TCP header<br/>ports, sequence numbers"]
    f3 --> f4["HTTP message<br/>GET and headers"]
    f4 --> f5["Ethernet trailer<br/>check value"]
```

Read the diagram from the outside in: the frame is the outermost wrapper, and the HTTP message is the innermost content.

## How the laptop finds the next hop

To build the Ethernet header, the laptop needs the MAC address of its gateway. Its IP is known from configuration, but the MAC is not automatically known. The laptop first checks whether the destination IP is on its own network. The server is not, so the packet must go to the gateway.

The laptop uses **ARP** (Address Resolution Protocol), which is a local broadcast question: "who has this IP address? Tell me your MAC." The gateway replies with its MAC address, and the laptop stores the answer in an ARP cache for later use. ARP sits between the Internet and link layers, translating a local IP address into a MAC.

This explains a common point of confusion. The packet carries two kinds of destination information. The IP destination says where the packet is finally going. The MAC destination says only who gets the frame on this hop. The first stays the same across the journey, whereas the second is replaced at every hop.

If the laptop could not reach its gateway, nothing leaves the local network, which is why a wrong gateway setting breaks all Internet access while local access still works.

## Crossing the routers

The frame reaches the home router. The router removes the Ethernet header and trailer, which have done their job, and examines the IP header. It looks up the destination address in its routing table and picks the next hop. It then lowers the TTL by one, builds a fresh Ethernet frame addressed to the next router and sends it.

```mermaid
sequenceDiagram
    participant B as "Browser"
    participant D as "DNS resolver"
    participant S as "Web server"
    B->>D: "DNS query (UDP, port 53)"
    D-->>B: "Answer: server IP address"
    B->>S: "SYN (via routers)"
    S-->>B: "SYN-ACK"
    B->>S: "ACK"
    B->>S: "HTTP GET request (TCP)"
    S-->>B: "HTTP 200 response and page"
    Note over B,S: "Routers forward every packet: new frame, TTL minus 1"
```

Follow the sequence from top to bottom. The routers do not appear as endpoints of any conversation. They only forward. At each router, the **MAC addresses change** and the **TTL goes down**, while the **IP addresses stay the same** and the TCP and HTTP data are untouched. If the TTL reaches zero, the router discards the packet, which stops packets circulating forever in a routing loop.

One exception to the unchanged IP addresses is **NAT** (network address translation). A home router commonly rewrites the private source address of your laptop to its own public address on the way out and reverses it on the way back.

## The response, and closing the connection

The server's reply travels back through the same stack in reverse. The server's HTTP software produces the response, TCP wraps it with its own header (source port 443 and destination port equal to the browser's ephemeral port), IP addresses are swapped, and a link header is added for each hop. The return path may use different routers from the outgoing path, because routing is decided packet by packet.

TCP gives the receiving side several services here. It acknowledges data, and if a segment is lost, the sender retransmits it. It reorders segments that arrive out of order, so the browser sees an ordered stream of bytes. The browser never has to deal with packets, only with the finished page.

When both sides finish, the connection is closed with a short exchange of **FIN** and ACK segments. Many modern browsers keep the connection open for a while so that several requests can reuse it and skip the handshake.

## Try it on your own computer

You can see the layers working together in a small, safe experiment. This program starts a tiny web server on your own computer and requests a page from it.

```python
import socket, threading
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-Length", "5")
        self.end_headers()
        self.wfile.write(b"hello")
    def log_message(self, *args):
        pass

server = HTTPServer(("127.0.0.1", 0), Handler)  # port 0: the OS picks a free port
threading.Thread(target=server.serve_forever, daemon=True).start()
host, port = server.server_address

with socket.create_connection((host, port)) as sock:
    local_host, local_port = sock.getsockname()
    print("same IP address on both ends:", local_host == host)
    print("different port numbers:", local_port != port)
    sock.sendall(b"GET / HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n")
    reply = b"".join(iter(lambda: sock.recv(4096), b""))
print(reply.decode().splitlines()[0])
server.shutdown()
```

```text
same IP address on both ends: True
different port numbers: True
HTTP/1.1 200 OK
```

Both ends use the same loopback IP address but different ports, which shows the port role: the pair of addresses and ports identifies the conversation. The socket library performed the TCP handshake and the lower layers for us. We wrote only the HTTP text.

## OSI and TCP/IP compared

The two models answer different needs. OSI is a detailed reference for teaching and for discussing functions, and TCP/IP is the practical description of protocols in use.

| Aspect | OSI model | TCP/IP model |
|---|---|---|
| Number of layers | 7 | 4 (or 5 in some books) |
| Origin | Designed as a general reference first | Described protocols that already existed |
| Upper layers | Application, presentation and session are separate | One application layer covers all three |
| Lower layers | Data link and physical are separate | One link layer (or two in the five-layer form) |
| Transport | Connection-oriented and connectionless services | TCP and UDP |
| Use today | Vocabulary, teaching, troubleshooting | The protocols the Internet really uses |

Neither model is the "correct" one. They describe the same traffic at different resolutions. In practice, people use OSI layer numbers as shorthand and TCP/IP protocols as the real thing. A sensible approach is to learn the seven layers for vocabulary, and the four layers for how real software is organised.

## Why the Internet runs on TCP/IP

Several properties explain why TCP/IP won out as the base of the Internet.

**It is open.** The specifications are public, so anyone can implement them without permission. This let many vendors and operating systems join in, and interoperability followed.

**It works over anything.** IP asks very little of the link below, so it runs over Ethernet, Wi-Fi, fibre, mobile networks and more. New link technologies are added without changing the layers above. That is the interconnection idea from the first lesson in practice.

**It keeps the network simple and puts smarts at the edge.** Routers only forward packets. Reliability, ordering and security are provided by the end hosts when an application needs them. This is sometimes called the **end-to-end principle**. Because routers carry no knowledge of individual applications, new applications can be created at the edges without anyone's permission.

**It is resilient and scalable.** Routing is decided hop by hop, so traffic can go around failures, and hierarchical addressing keeps routing tables manageable.

**It was already working.** Real implementations existed and spread, which gave it a head start over designs that existed mostly as documents.

## Common mistakes

- **Treating TCP/IP and OSI as competitors with the same layers.** They describe the same system at different resolutions. Map them, and use each where it helps.
- **Thinking MAC and IP destinations both stay constant.** The IP destination stays the same end to end (apart from NAT). The MAC addresses are replaced at every hop.
- **Forgetting DNS.** A site that is unreachable by name but reachable by address is a DNS problem, not a routing or server problem.
- **Believing routers read TCP and HTTP.** A router normally examines only the IP header (and the link header on arrival). Devices that inspect higher layers, such as some firewalls, are doing extra work.
- **Mixing up TCP and IP responsibilities.** IP delivers packets on a best-effort basis. TCP is what adds reliability and ordering between the two end hosts.

## Quick check

1. Which OSI layers correspond to the TCP/IP application layer?

**Answer:** Application (7), presentation (6) and session (5) together.

2. When your laptop sends a packet to a server on another network, whose MAC address is in the destination field of the frame?

**Answer:** The MAC address of the next hop on the local network, normally the default gateway (found using ARP), not the server's.

3. What changes and what stays the same in a packet as it crosses a router?

**Answer:** The link-layer header is replaced, so the MAC addresses change, and the TTL goes down by one. The IP addresses and the transport and application data stay the same (unless NAT rewrites an address).

4. Why does a TCP connection start with a three-way handshake?

**Answer:** The network layer gives no guarantees, so both sides need to confirm that the other is reachable and agree on starting sequence numbers before sending data.

## Key takeaways

- The TCP/IP model has four layers: Application, Transport, Internet and Link.
- Its application layer covers OSI layers 7, 6 and 5, and its link layer covers OSI layers 2 and 1.
- A web request uses DNS to find the address, TCP to connect, optionally TLS to encrypt, and HTTP to carry the request.
- Each layer wraps the data with its own header: ports and sequence numbers in TCP, IP addresses and TTL in IP, and MAC addresses in the frame.
- MAC addresses change at every hop, while IP addresses normally stay the same all the way.
- OSI is the common vocabulary, and TCP/IP is what the Internet actually runs.
- TCP/IP succeeded because it is open, runs over any link, keeps the core simple and was already working.
