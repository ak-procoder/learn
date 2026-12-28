---
title: "TCP, UDP, and Ports"
summary: "Explain how ports and sockets deliver data to the right program, how TCP builds a reliable connection, and when UDP is the better choice."
duration: 15
order: 6
---

# TCP, UDP, and Ports

An IP address gets a packet to the right machine, but a machine runs dozens of programs at once: a browser, a chat app, a music stream, a background update. Something must decide which program receives each piece of data, and something must decide how careful the delivery should be. That job belongs to the transport layer, where TCP and UDP live.

## What you will learn

- Explain what ports and sockets are and how they let many programs share one IP address
- Walk through the TCP three-way handshake and say what each message achieves
- Describe how sequence numbers, acknowledgements and retransmission make TCP reliable
- Tell flow control apart from congestion control
- Trace a TCP connection through teardown using a state diagram
- Choose between TCP and UDP for a given application and run both in Python on localhost

## Why a transport layer exists

The network layer (IP) is a best-effort service. It tries to move packets from one machine to another, but it makes no promises: packets can be lost, duplicated, delayed or arrive out of order. It also has no idea which program on the destination machine wants the data.

The **transport layer** fixes both gaps. First, it adds **ports**, so data reaches the right program. Second, it lets applications choose a level of service. **TCP** (Transmission Control Protocol) gives a reliable, ordered stream of bytes. **UDP** (User Datagram Protocol) gives a thin, fast way to send individual messages with no guarantees.

Think of IP as a postal service that delivers to a building, and the transport layer as the mailroom that sorts letters to the right apartment. TCP is registered mail with receipts. UDP is a postcard: cheap and quick, with no confirmation that it arrived.

## Ports

A **port** is a 16-bit number, from 0 to 65535, that identifies one communication endpoint on a machine. The IP address chooses the machine and the port chooses the program or service.

Ports fall into rough groups. Low numbers (0 to 1023) are **well-known ports** assigned to standard services. Higher numbers are used for registered services and for temporary **ephemeral ports**, which your operating system picks when your program starts a connection.

| Port | Service | Transport |
|------|---------|-----------|
| 22 | SSH remote login | TCP |
| 25 | SMTP mail transfer between servers | TCP |
| 53 | DNS | UDP and TCP |
| 80 | HTTP | TCP |
| 443 | HTTPS | TCP |

When your browser opens a page, it connects to port 443 on the server (the well-known port) from a random ephemeral port on your machine, such as 52114. The server answers back to that ephemeral port. A frequent confusion is thinking ports are physical sockets on a device. They are purely numbers in packet headers, managed by software.

## Sockets

A **socket** is the programming handle an application uses to send and receive over the network. The operating system attaches it to an IP address, a port and a protocol.

A TCP connection is uniquely identified by four values: source IP, source port, destination IP and destination port. This is why a web server listening on port 443 can talk to thousands of clients at once. Every client arrives with a different address and port combination, so the operating system keeps each conversation separate.

```mermaid
flowchart LR
    A["Browser tab 1<br/>10.0.0.5:52114"] --> S["Web server<br/>203.0.113.10:443"]
    B["Browser tab 2<br/>10.0.0.5:52115"] --> S
    C["Phone<br/>10.0.0.8:49822"] --> S
```

All three connections end at the same server port. Notice that the two tabs share an IP address but differ in source port, so the server still sees three distinct connections. Listening is done on one socket; each accepted connection gets its own socket.

## The TCP three-way handshake

Before any data flows, TCP sets up a connection. Both sides need to agree that they are alive, willing to talk, and what **sequence number** each will start counting from. Sequence numbers label bytes so the receiver can order them and detect gaps.

This takes three messages, called the **three-way handshake**.

```mermaid
sequenceDiagram
    participant C as "Client"
    participant S as "Server"
    C->>S: "SYN (my starting number is x)"
    S->>C: "SYN-ACK (my starting number is y, I expect x+1)"
    C->>S: "ACK (I expect y+1)"
    Note over C,S: "Connection established, data can flow"
```

The client sends a SYN (synchronize) with its starting number x. The server replies with a SYN of its own plus an ACK (acknowledgement) saying it expects x+1 next. The client confirms with a final ACK. Each side has now proved it can both send and receive, and each knows the other's starting number.

Starting numbers are not always zero. Choosing unpredictable ones helps avoid confusion with stray packets from older connections and makes it harder for attackers to forge traffic.

## Reliability: sequence numbers and acknowledgements

Once connected, TCP numbers every byte it sends. Data travels in chunks called **segments**, each carrying the sequence number of its first byte. The receiver sends back **acknowledgements** stating the next byte number it expects.

Suppose a sender transmits three segments of 100 bytes each, starting at byte 1. If all arrive, the receiver acknowledges 301: "I have everything before 301, send 301 next." Acknowledgements are **cumulative**, so one ACK can confirm many segments.

This numbering solves three problems at once:

- Out-of-order arrival: the receiver sorts segments by sequence number before handing them to the application.
- Duplicates: a repeated segment has a number the receiver has already seen, so it is dropped.
- Loss: a gap in numbering shows that something is missing.

The application never sees any of this. It reads a clean, ordered stream of bytes, as if the network were a perfect pipe.

## Retransmission

How does TCP deal with a lost segment? The sender starts a timer when it sends data. If no acknowledgement arrives before the timer expires, the sender assumes loss and sends the segment again. This is **retransmission**.

Waiting for a timer is slow, so TCP also uses a shortcut. If the receiver gets segments after a gap, it keeps repeating the ACK for the missing byte. When the sender sees several duplicate ACKs, it concludes that one segment was lost while later ones arrived, and resends it immediately without waiting.

```mermaid
sequenceDiagram
    participant S as "Sender"
    participant R as "Receiver"
    S->>R: "Segment 1 (bytes 1-100)"
    R->>S: "ACK 101"
    S-xR: "Segment 2 (bytes 101-200) lost"
    S->>R: "Segment 3 (bytes 201-300)"
    R->>S: "ACK 101 (still waiting for 101)"
    Note over S: "Timer expires or duplicate ACKs arrive"
    S->>R: "Segment 2 again"
    R->>S: "ACK 301"
```

The arrow ending in a cross is the lost segment. Notice that the receiver keeps asking for 101 even though it holds bytes 201 to 300. After the retransmission arrives, one ACK for 301 covers both. The price of reliability is delay: a lost segment holds back everything behind it until the gap is filled.

## Flow control

A fast sender can overwhelm a slow receiver, whose memory for incoming data is limited. **Flow control** protects the receiver. Every ACK carries a **window size**: how many more bytes the receiver can accept right now.

The sender may have only that much unacknowledged data in flight. If the receiving application is slow to read, the buffer fills, the advertised window shrinks, and eventually it reaches zero, which tells the sender to pause. When the application reads data and space frees up, the window opens again.

This is a sliding window. As acknowledgements arrive, the window slides forward along the byte stream, allowing new data to be sent. Sending many segments before waiting for ACKs is what keeps a long-distance link busy. Without a window, TCP would send one segment, wait a full round trip, then send the next, and speed would be terrible.

The key point: flow control is a conversation between two endpoints about the receiver's capacity. It knows nothing about the network in between.

## Congestion control

The network between the two endpoints has limited capacity too. If every sender transmits as fast as the receivers allow, routers' queues overflow and packets get dropped. Dropped packets cause retransmissions, which add more load, which causes more drops. This spiral is called **congestion collapse**.

**Congestion control** prevents it. Each sender keeps a private estimate of how much data the network can carry, called the congestion window. The sender may send no more than the smaller of the receiver's window and its own congestion window.

The common approach works like feeling your way in the dark. A new connection starts cautiously and grows its window quickly while everything is acknowledged. When loss or other signs of congestion appear, the sender cuts its window sharply, then grows again more gently. Since every TCP sender follows similar rules, they share the link fairly.

| | Flow control | Congestion control |
|---|---|---|
| Protects | The receiver | The network |
| Signal | Window size in ACKs | Loss or delay noticed by the sender |
| Limit kept by | Receiver advertises it | Sender estimates it |

## Closing a connection

TCP connections are **full duplex**: each direction is a separate stream, and each direction is closed on its own. An endpoint that has no more data to send sends a **FIN** (finish). The other side acknowledges it. Later it may send its own FIN when it too is done.

That is why a normal teardown takes four messages: FIN, ACK, FIN, ACK. The side that closes first then enters a waiting state called TIME_WAIT. It stays there for a while so that it can re-send the last ACK if it was lost, and so that any delayed packets from this connection die out before the same address and port pair is reused.

A connection can also be ended abruptly with an RST (reset), for example when a packet arrives for a port where nothing is listening, or when a program crashes. RST says "this connection is invalid, forget it" and skips the polite exchange.

## The TCP state diagram

Both ends track the connection with a **state machine**. The diagram below shows the states of the side that closes first, then the side that answers.

```mermaid
stateDiagram-v2
    [*] --> ESTABLISHED
    ESTABLISHED --> FIN_WAIT_1: "app closes, send FIN"
    FIN_WAIT_1 --> FIN_WAIT_2: "receive ACK"
    FIN_WAIT_2 --> TIME_WAIT: "receive FIN, send ACK"
    TIME_WAIT --> CLOSED: "timeout"
    ESTABLISHED --> CLOSE_WAIT: "receive FIN, send ACK"
    CLOSE_WAIT --> LAST_ACK: "app closes, send FIN"
    LAST_ACK --> CLOSED: "receive ACK"
    CLOSED --> [*]
```

There are two paths into CLOSED. The first branch (FIN_WAIT_1, FIN_WAIT_2, TIME_WAIT) is the endpoint that closes first, the active closer. The second branch (CLOSE_WAIT, LAST_ACK) is the endpoint that receives the FIN, the passive closer. A server with many connections stuck in CLOSE_WAIT usually has a bug: its application received the FIN but never closed its own socket.

## UDP: simple and fast

**UDP** does almost nothing, on purpose. It adds ports and a checksum to catch corrupted data, and nothing else. There is no handshake, no connection, no ordering, no retransmission and no congestion control. Each message, called a **datagram**, is sent independently and may arrive late, out of order, duplicated or not at all.

Why would anyone want that? Because the missing features have costs. A handshake adds a round trip before the first byte. Retransmission and in-order delivery add waiting: in a live voice call, a retransmitted sound from half a second ago is useless, and playing it would only delay everything after it. It is better to skip the lost piece and keep going.

UDP also keeps message boundaries. If you send three datagrams, the receiver gets three separate messages, while TCP delivers one undivided byte stream where your three writes may merge or split.

Applications that use UDP can add only the reliability they need. Some protocols build their own reliability on top of UDP for exactly this reason.

## Choosing between TCP and UDP

The decision is about what a late or missing piece of data means to your application.

| Question | Points to TCP | Points to UDP |
|----------|---------------|---------------|
| Must every byte arrive, in order? | Yes (web pages, files, email) | No (a lost video frame is fine) |
| Is low delay more important than completeness? | No | Yes (calls, games) |
| Are messages tiny and independent? | No | Yes (a DNS lookup) |
| Do you need broadcast or multicast? | Not possible | Possible |

A DNS lookup is a good UDP case: one small question, one small answer. If the answer does not arrive, the client simply asks again, which is cheaper than setting up a connection. Web pages, file transfers, remote login and email use TCP because a missing byte would corrupt the result.

Learners often assume UDP is simply "worse." It is not. It is a different trade-off that hands control to the application.

## Trying it in Python

Python's `socket` module exposes the same sockets real programs use. This example starts a TCP server in a thread on localhost and connects to it. We bind to port 0 so the operating system picks any free port.

```python
import socket
import threading

ready = threading.Event()
info = {}

def serve():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as srv:
        srv.bind(("127.0.0.1", 0))
        srv.listen()
        info["port"] = srv.getsockname()[1]
        ready.set()
        conn, addr = srv.accept()
        with conn:
            conn.sendall(b"echo: " + conn.recv(1024))

threading.Thread(target=serve).start()
ready.wait()

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as cli:
    cli.connect(("127.0.0.1", info["port"]))
    print("client port differs:", cli.getsockname()[1] != info["port"])
    cli.sendall(b"hello tcp")
    print(cli.recv(1024).decode())
```

```text
client port differs: True
echo: hello tcp
```

The `connect` call performs the three-way handshake for you, and `accept` returns a new socket for that one connection. The client's own port is an ephemeral one chosen by the system. Now the UDP version, which needs no connection:

```python
import socket

with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as receiver:
    receiver.bind(("127.0.0.1", 0))
    port = receiver.getsockname()[1]

    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sender:
        sender.sendto(b"hello udp", ("127.0.0.1", port))

    data, addr = receiver.recvfrom(1024)
    print(data.decode(), "from", addr[0])
```

```text
hello udp from 127.0.0.1
```

There is no `listen`, `accept` or `connect`: the sender just addresses a datagram. On localhost it arrives reliably, but across a real network nothing would guarantee that.

## Common mistakes

- **Believing TCP guarantees speed.** TCP guarantees ordered, complete delivery, not low delay. Loss makes it wait.
- **Mixing up flow and congestion control.** Flow control protects the receiver's buffer. Congestion control protects the network path. A sender obeys both.
- **Thinking UDP is unreliable so it is useless.** Many real-time and lookup tasks work better with UDP, and applications can add their own checks.
- **Expecting one `send` to equal one `recv` on TCP.** TCP is a byte stream with no message boundaries. Your program must mark where messages end, for example with a length prefix or delimiter.
- **Ignoring ports when a service seems down.** A host can answer pings and still refuse a connection if nothing listens on the port or a firewall blocks it.

## Quick check

1. What four values uniquely identify a TCP connection?

**Answer:** Source IP address, source port, destination IP address and destination port.

2. Why does the three-way handshake use three messages instead of two?

**Answer:** Both sides must announce a starting sequence number and have it acknowledged. SYN, SYN-ACK and ACK accomplish both directions in three messages and confirm each side can send and receive.

3. A receiver keeps sending ACK 101 while later segments arrive. What does that tell the sender?

**Answer:** The segment beginning at byte 101 was lost or delayed, and the sender should retransmit it.

4. Which mechanism stops a fast sender from overflowing a slow receiver, and which one protects the routers in between?

**Answer:** Flow control (the receiver's advertised window) protects the receiver. Congestion control (the sender's congestion window) protects the network.

5. Why do live voice calls usually prefer UDP?

**Answer:** Waiting to retransmit an old lost piece would delay all newer audio. Skipping the loss keeps the call current, and a brief glitch is better than lag.

## Key takeaways

- Ports identify programs on a machine, and a socket binds a program to an address, a port and a protocol.
- A TCP connection is identified by source and destination address and port, so one server port can serve many clients.
- The three-way handshake (SYN, SYN-ACK, ACK) agrees on starting sequence numbers before data moves.
- Sequence numbers, cumulative ACKs and retransmission give TCP ordered, complete delivery over an unreliable network.
- Flow control protects the receiver with a window, while congestion control protects the network by letting the sender estimate capacity.
- Teardown is per direction (FIN and ACK each way), and the closing side waits in TIME_WAIT before the connection is fully gone.
- UDP trades guarantees for low overhead and low delay, and it suits short queries and real-time media.
