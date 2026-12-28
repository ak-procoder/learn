---
title: "Network Troubleshooting Methodology"
summary: "Apply a structured method and the core command-line tools to find, fix and document network faults instead of guessing."
duration: 20
order: 14
---

# Network Troubleshooting Methodology

Something is broken: a page will not load, a video call stutters, a server cannot be reached. The difference between an experienced engineer and a beginner is rarely knowledge of exotic commands. It is method. A calm, structured approach turns a vague complaint into a narrow, testable question, and it stops you from changing five things at once and learning nothing.

## What you will learn

- Follow a six-step method: define, isolate, test, fix, verify, document.
- Choose between bottom-up, top-down and divide-and-conquer approaches.
- Use ping, traceroute, nslookup or dig, ip, ss, curl and packet capture for the right job.
- Read example tool output and draw a conclusion from it.
- Map common symptoms to their likely causes.

## Why method beats guessing

When a fault appears, the natural reaction is to try things: reboot the router, change the DNS server, reinstall the browser. Sometimes that works, but you learn nothing, and sometimes you make things worse or hide the real fault until it returns.

A network is a stack of layers, and each layer depends on the one below. A website that will not open might fail because the cable is unplugged, the device has no address, the name does not resolve, a firewall drops the connection, or the web server is down. All of these look identical to a user: "the internet is broken". Method lets you separate these possibilities quickly.

The core idea is to **form a hypothesis, run the smallest test that can prove it wrong, and let the result decide your next step**. Every test should eliminate a whole class of causes. If a test cannot change your next action, skip it.

Also change only one thing at a time. If you alter two settings and the problem disappears, you will not know which one mattered, and you cannot tell the next person what to do.

## The six steps

The standard sequence is **define, isolate, test, fix, verify, document**. It sounds obvious, yet skipping steps is the cause of most wasted hours.

**Define** the problem precisely. Who is affected, one user or everyone? What exactly fails, and what still works? When did it start, and what changed just before? "The Wi-Fi is down" becomes "Only the laptop in room 3 cannot open any website, but its chat app works."

**Isolate** the scope: which layer, which device, which segment. **Test** hypotheses with tools. **Fix** the cause with one deliberate change. **Verify** that the original symptom is gone, from the user's point of view, and that nothing else broke. **Document** what you saw, what the cause was and what you changed.

```mermaid
flowchart LR
    A["1 Define"] --> B["2 Isolate"]
    B --> C["3 Test"]
    C --> D["4 Fix"]
    D --> E["5 Verify"]
    E --> F["6 Document"]
    E -.->|"still broken"| B
```

The dotted arrow is important: if verification fails, you return to isolating, with new knowledge. Troubleshooting is a loop, not a straight line.

## Define: ask good questions

Most of the diagnosis is done in the first five minutes if you ask well. Useful questions include: What were you trying to do, and what happened instead? Is any error message shown, word for word? Did it ever work? What changed recently, such as a new device, update, password or configuration? Can others reach the same service? Does it fail from another network?

Reproduce the problem yourself if you can. A fault you can trigger on demand can be tested; one you cannot is only a story.

Record the exact error text. "Connection refused", "connection timed out" and "no such host" point to completely different causes, as later sections show. A refusal means something answered and said no. A timeout means nobody answered. A missing host means a name could not be resolved.

A common trap is trusting the first description. Users report symptoms, not causes. "The server is down" might mean the server is up and the user has the wrong address. Treat reports as clues, and confirm them with your own tests.

## Three search strategies

Once you know the symptom, you choose where to start looking. There are three classic strategies.

**Bottom-up** starts at the physical layer and moves upward: cable and link lights, then addressing, then routing, then transport ports, then the application. It is thorough and ideal when you suspect hardware or when nothing works at all.

**Top-down** starts at the application and works downward. It suits a case where only one application fails: if the browser cannot reach a site but ping works, the lower layers are plainly fine, so start high.

**Divide-and-conquer** starts in the middle, usually with a test at the network layer such as ping. A success proves the layers beneath work, so you move upward. A failure proves a fault at or below that level, so you move downward. Each test halves the search space, which is why it is often the fastest.

A fourth idea sometimes used is **follow the path**: trace the route of a packet hop by hop and stop where it disappears. Another is **compare to a working case**: if one device works and another does not, the difference between them is where the fault lives.

## A decision flowchart

The following flowchart is a practical divide-and-conquer path for "I cannot reach a website". It is a guide, not a law.

```mermaid
flowchart TD
    A["Cannot reach site"] --> B{"Can you ping the<br/>default gateway?"}
    B -->|"No"| C["Check link, Wi-Fi,<br/>IP address, cable"]
    B -->|"Yes"| D{"Can you ping a<br/>public IP address?"}
    D -->|"No"| E["Check routing,<br/>ISP, NAT, firewall"]
    D -->|"Yes"| F{"Does the name<br/>resolve?"}
    F -->|"No"| G["Check DNS settings<br/>and DNS server"]
    F -->|"Yes"| H{"Does curl get a<br/>response?"}
    H -->|"No"| I["Check ports,<br/>firewall, server"]
    H -->|"Yes"| J["Application or<br/>browser problem"]
```

Read it from the top: each question tests one layer and sends you to a short list of causes. Notice that pinging a raw IP address and then a name is a deliberate trick. It separates "no connectivity" from "no name resolution" in two commands.

Remember that some networks block ping (ICMP) on purpose. A failed ping is a clue to check further, not proof of a dead host.

## Your toolbox

You need only a handful of tools, and each answers one kind of question. Learn what question each answers, and you will rarely pick the wrong one.

| Tool | Question it answers |
|---|---|
| `ping` | Is the other host reachable, and how long does a round trip take? |
| `traceroute` / `tracert` | Which path do packets take, and where do they stop? |
| `nslookup` / `dig` | Does this name resolve, and to what? |
| `ip addr`, `ip route` | What address, mask, gateway and routes does this machine have? |
| `ss` / `netstat` | Which ports is this machine listening on or connected to? |
| `curl` | Does the application respond, and what exactly does it say? |
| packet capture | What really crossed the wire? |

Commands differ slightly by system. `ip` is on Linux; macOS uses `ifconfig` and `netstat -rn`; Windows uses `ipconfig` and `route print`. Windows calls the path tool `tracert`. The ideas are the same everywhere.

All of these are read-only observers. They are safe to run, but be considerate: do not point scanning or flood-style tools at networks you do not own or administer.

## Ping: reachability and latency

`ping` sends small ICMP echo request messages and waits for echo replies. It tells you whether a host answers and how long the round trip took, in milliseconds. Use `-c 4` on Linux and macOS to send four packets; Windows uses `-n 4`.

Here is an example of typical output. The addresses are from a documentation range and the numbers are illustrative only.

```text
$ ping -c 4 192.0.2.10
PING 192.0.2.10 (192.0.2.10): 56 data bytes
64 bytes from 192.0.2.10: icmp_seq=0 ttl=57 time=14.2 ms
64 bytes from 192.0.2.10: icmp_seq=1 ttl=57 time=13.9 ms
64 bytes from 192.0.2.10: icmp_seq=2 ttl=57 time=14.8 ms
64 bytes from 192.0.2.10: icmp_seq=3 ttl=57 time=14.1 ms

--- 192.0.2.10 ping statistics ---
4 packets transmitted, 4 packets received, 0.0% packet loss
```

How to read it: four of four replies means the path works in both directions. The times show latency, and large variation between them (called **jitter**) suggests congestion. The `ttl` value is the remaining hop limit on the reply, which gives a rough idea of distance.

Contrast two failures. "Destination Host Unreachable" usually comes from a router that has no route, so something replied and said no. Plain timeouts, with no replies at all, mean nothing came back: the host may be down, a firewall may drop ICMP, or the return path may be broken.

## Traceroute: finding where the path stops

`traceroute` (Linux, macOS) or `tracert` (Windows) reveals the routers along the path. It sends packets with a small **TTL** (time to live) value, starting at one. Each router decreases TTL, and the router that reduces it to zero discards the packet and reports back. Then TTL two is tried, and so on, so each reply exposes the next hop.

Example output, illustrative only:

```text
$ traceroute 192.0.2.10
 1  192.168.1.1     1.2 ms   1.0 ms   1.1 ms
 2  198.51.100.1    9.8 ms   9.5 ms  10.1 ms
 3  203.0.113.5    12.4 ms  12.7 ms  12.2 ms
 4  * * *
 5  192.0.2.10     14.3 ms  14.0 ms  14.5 ms
```

Look for where the path ends or where latency jumps. Hop 1 is the default gateway. Hop 4 shows asterisks, meaning no reply, yet hop 5 answers, so the packets still got through: that router simply does not send the expected messages. Stars in the middle are often harmless. Stars from some hop to the very end point to a block or break at or after that hop.

Be careful with interpretation. Paths can differ between the forward and return directions, and a single slow hop that does not affect later hops usually reflects how that router treats the probe, not a real problem.

## Name resolution: nslookup and dig

Many "network down" complaints are really DNS failures. `nslookup` (all systems) and `dig` (Linux, macOS) ask a DNS server to translate a name to an address. Because applications use names, this step is separate from connectivity.

Example, with a documentation domain and address:

```text
$ dig example.com +short
203.0.113.34
$ nslookup example.com
Server:   192.168.1.1
Address:  192.168.1.1#53

Non-authoritative answer:
Name:     example.com
Address:  203.0.113.34
```

The lines to notice are `Server`, which tells you which resolver was asked, and the `Address`, which is the answer. If the answer is empty or you see `NXDOMAIN`, the name does not exist or the resolver cannot find it. If the query times out, the resolver itself is unreachable.

A very useful comparison is to query a different resolver directly, for example `dig example.com @192.0.2.53`. If another resolver gives an answer and yours does not, the fault is in your configured DNS server, not in the name or the internet.

Beware stale or cached answers: a changed record may take time to be seen because resolvers cache answers for the record's lifetime.

## Local configuration: ip addr and ip route

Before blaming the internet, inspect the device. `ip addr` (Linux) lists interfaces and their addresses. `ip route` shows the routing table, including the **default gateway**, the router used for everything not on the local network.

Example Linux output, illustrative only:

```text
$ ip addr show eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
    inet 192.168.1.50/24 brd 192.168.1.255 scope global eth0
$ ip route
default via 192.168.1.1 dev eth0
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.50
```

Check four things. The interface is `UP` and has `LOWER_UP`, meaning the link is connected. It has a sensible address. A `default via` line exists. And the gateway lies inside the interface's own subnet.

Red flags: an address starting with `169.254` on an IPv4 interface, called a self-assigned link-local address, means the device did not receive an address from DHCP. A missing default route means the device can talk only to its local subnet. A wrong mask can make the device think distant hosts are local and try to reach them directly.

On macOS use `ifconfig` and `netstat -rn`; on Windows use `ipconfig /all` and `route print`.

## Ports and connections: ss and netstat

Reaching a machine is not the same as reaching a service. A service listens on a **port**. `ss` (Linux) and `netstat` (all major systems) show which ports are open on the local machine and what connections exist.

Example, illustrative only:

```text
$ ss -tln
State   Recv-Q  Send-Q  Local Address:Port   Peer Address:Port
LISTEN  0       128     0.0.0.0:22           0.0.0.0:*
LISTEN  0       511     127.0.0.1:8080       0.0.0.0:*
```

The flags mean TCP, listening, numeric. The first line shows a service listening on port 22 on all interfaces. The second listens on port 8080 on `127.0.0.1` only, the loopback address, so it is reachable only from this same machine. This one detail explains many "works locally, not from another computer" problems.

If a service you expect is not in the list, it is not running or is bound elsewhere, so no firewall change will help. If it is listening and a remote client still cannot connect, suspect a firewall or a security rule on the path.

You can also use `ss -tn` to see established connections, which helps to confirm that clients are really connecting.

## curl: testing the application

`curl` makes an actual request, so it tests names, routing, ports, TLS and the application together. Its verbose option reveals each step. Using `-I` asks only for headers.

Example, illustrative only:

```bash
curl -I https://example.com
```

```text
HTTP/1.1 200 OK
content-type: text/html
content-length: 1256
```

An HTTP status gives strong evidence. 2xx means success. 3xx means a redirect. 4xx means the server received the request and rejected it, for example 404 not found or 403 forbidden, so the network works and the problem is the request or permissions. 5xx means the server itself failed.

Equally useful are curl's own errors. "Could not resolve host" is a DNS problem. "Connection refused" means the host answered but nothing is listening on that port. "Operation timed out" suggests a dropped packet or firewall. A certificate error points to the TLS issues from the previous lesson, such as an expired certificate or a wrong clock.

Add `-v` for verbose output showing the resolved address, the connection, the handshake and the headers.

## Packet capture: seeing the wire

When tools disagree or the fault is subtle, you can capture packets. A **packet capture** records the frames passing an interface so you can examine them afterwards. Wireshark is a graphical analyzer, and `tcpdump` is a command-line equivalent. Capturing needs administrator rights and should be done only on networks you are authorized to inspect.

What to look for depends on the question. In a TCP connection you expect the three-way handshake: SYN, SYN-ACK, ACK. If you see repeated SYN packets with no reply, the packets are lost or filtered. If a SYN is answered by RST, the port is closed. A burst of retransmissions indicates loss. A DNS query with no answer shows a resolver problem.

Capture filters keep the file small, for example only traffic to a single host or port. Captured data may contain sensitive information, so treat capture files as confidential and store them carefully.

Packet capture is the last resort, not the first, because it produces a large amount of data. But it is decisive, because it shows what actually happened rather than what software reported.

## From symptom to likely cause

Experience builds a mental table linking what you see to where to look. Use this as a starting hypothesis list, never as a final answer.

| Symptom | Likely causes | First test |
|---|---|---|
| No link, no address | Cable, Wi-Fi, switch port, disabled interface | `ip addr`, link lights |
| Address starting `169.254` | DHCP server unreachable or exhausted | Check DHCP, renew the lease |
| Can ping IP, not names | DNS server or setting wrong | `dig` or `nslookup` |
| Local sites work, internet does not | Default gateway, routing, ISP, NAT | `ip route`, ping the gateway |
| One site fails, others fine | Site down, firewall, DNS record, routing to that host | `curl`, `traceroute` |
| Connection refused | Service not running or wrong port | `ss -tln` on the server |
| Connection timed out | Firewall dropping packets, host down, no route | `traceroute`, check rules |
| Slow but working | Congestion, high loss, Wi-Fi interference, overloaded server | `ping` for loss and jitter |
| Intermittent drops | Duplex or cable fault, wireless interference, address conflict | Watch `ping`, check logs |
| Certificate warning | Expired certificate, wrong name, wrong clock | `curl -v` |

The table works because each row narrows a layer. Use it to choose which tool to run next, then let the result confirm or reject the idea.

## Fix, verify and document

Once the cause is identified, make one deliberate change. Prefer the smallest, reversible fix, and if the system is in production, follow your change process. Note the original setting before altering it, so you can undo your change.

**Verify** from the user's point of view. Run the exact action that failed, not just a convenient test. Ask the user to confirm. Check related services too: a firewall rule opened for one fix might have unintended side effects.

**Document** the incident in a short, searchable note: the symptoms, the evidence, the root cause, the fix and how to detect it earlier. This is not paperwork for its own sake. The next time the same symptoms appear, perhaps months later and handled by someone else, the note turns an hour of work into five minutes. If a cause keeps recurring, it points to a deeper design problem worth fixing permanently.

Also separate the **symptom fix** from the **root cause**. Restarting a service may bring it back, but if it crashed because the disk was full, the fault returns until you address the disk.

## Common mistakes

- **Changing several things at once.** You cannot tell what fixed it. Change one variable, test, and then continue.
- **Treating a failed ping as proof of failure.** Many networks block ICMP. Confirm with another test, such as `curl` to the actual service.
- **Skipping the question "what changed?"** Most faults follow a change. Ask for recent updates, new devices and configuration edits first.
- **Starting with packet capture or complicated tools.** Use simple tools first; they are faster and usually enough.
- **Not verifying or documenting.** A fix that was never confirmed from the user's side may not be a fix, and an undocumented fix will be repeated from scratch.

## Quick check

1. A user says "the internet is down". You can ping the gateway and a public IP address, but a website name fails. Which layer do you suspect?

   **Answer:** Name resolution (DNS). Connectivity works, since ping by IP address succeeds, so test with `dig` or `nslookup` and check the configured DNS server.

2. What is the difference between "connection refused" and "connection timed out"?

   **Answer:** Refused means the host replied that nothing listens on that port. Timed out means no reply arrived, which suggests a drop by a firewall, a down host or a routing problem.

3. When is divide-and-conquer a better strategy than bottom-up?

   **Answer:** When you have no strong hint. Testing at the middle layer, such as ping, rules out or points to half the stack at once, which usually needs fewer tests than starting at the cable.

4. A service works from the server itself but not from other computers, and `ss -tln` shows it listening on `127.0.0.1`. What is the likely cause?

   **Answer:** It is bound to the loopback address only. Reconfigure it to listen on a network-facing address, then check any firewall.

## Key takeaways

- Follow six steps: define, isolate, test, fix, verify, document, and loop back if verification fails.
- Form a hypothesis and run the smallest test that can disprove it; change one thing at a time.
- Bottom-up, top-down and divide-and-conquer are strategies; pick based on how much you already know.
- Ping tests reachability, traceroute shows the path, dig and nslookup test names, ip shows local setup, ss shows ports, and curl tests the application.
- Exact error wording carries information: refused, timed out and unresolved point to different causes.
- Packet capture shows the truth on the wire but is a later step, and captures must be handled responsibly.
- Documentation turns one fix into reusable knowledge.
