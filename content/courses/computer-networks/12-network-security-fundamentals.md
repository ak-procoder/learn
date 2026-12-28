---
title: "Network Security Fundamentals"
summary: "Explain the CIA triad, describe how common network attacks work, and use layered defenses such as firewalls, ACLs, IDS or IPS, segmentation, and a DMZ."
duration: 20
order: 12
---

# Network Security Fundamentals

Every network was built to move data, and almost every protocol in the earlier lessons was designed to cooperate, not to resist attack. Security is the work of adding trust, limits, and visibility on top of a network that would otherwise believe anything it is told. Knowing how attacks work is the first step to defending against them.

## What you will learn

- Explain confidentiality, integrity, and availability and match attacks to the property they target.
- Describe how denial of service, man-in-the-middle, spoofing, phishing, and malware work.
- Explain defense in depth and why no single control is enough.
- Compare stateless and stateful firewalls and write and read an access control list.
- Distinguish an intrusion detection system from an intrusion prevention system.
- Use segmentation and a DMZ to limit how far a compromise can spread.

## The CIA triad

Security goals are usually grouped into three properties, known as the **CIA triad**.

**Confidentiality** means only authorised people and systems can read the data. Encryption and access control protect it. **Integrity** means data is not changed without permission, and that any change can be detected. Checksums, digital signatures, and careful permissions protect it. **Availability** means the system is working and reachable when users need it. Redundancy, capacity, and protection against attacks that overload services protect it.

The three goals can pull against each other. A system that is locked down tightly is secure but may be hard to use. A system that is always available may expose more than it should. Security work is largely about choosing the right balance for the data at hand.

The triad is also a handy tool for analysis. When you hear about an incident, ask which property failed. A leaked customer list is a confidentiality failure. A tampered bank balance is an integrity failure. A website knocked offline by traffic is an availability failure. The questions that follow, and the defences that apply, differ for each.

## Threats and how they target the triad

An attacker needs a **vulnerability** (a weakness), a **threat** (someone or something that can exploit it), and a way in. In the next sections we look at five common attack types. Seeing the mechanism of each makes the defences obvious rather than mysterious.

```mermaid
flowchart LR
    DoS["Denial of service"] --> Avail["Availability"]
    MITM["Man-in-the-middle"] --> Conf["Confidentiality"]
    MITM --> Integ["Integrity"]
    Spoof["Spoofing"] --> Integ
    Phish["Phishing"] --> Conf
    Mal["Malware"] --> Conf
    Mal --> Integ
    Mal --> Avail
```

Read the diagram from left to right. Some attacks have one main target, such as denial of service, which attacks availability. Others, such as malware, can break all three properties depending on what the code does. Real incidents often chain several attacks. A phishing message delivers malware, which then lets an attacker spoof or intercept further traffic.

## Denial of service

A **denial of service** (DoS) attack tries to make a service unavailable by consuming something it needs: network bandwidth, server CPU, memory, or connection slots. A **distributed** DoS (DDoS) uses many machines at once, often computers infected with malware, so the traffic is huge and does not come from one address that can be blocked.

Two common styles show the mechanism. A **volumetric** attack sends so much traffic that the victim's network link fills up, and real users cannot get through. A **protocol** attack exploits how a protocol works. In a **SYN flood**, the attacker sends many TCP connection requests (SYN packets) and never completes the handshake. The server keeps a half-open connection for each one, its table of waiting connections fills, and legitimate clients are refused.

Defences focus on absorbing, filtering, and spreading load. Providers can filter obviously bad traffic upstream. Content delivery networks spread requests over many locations. Servers can use SYN cookies and rate limits, and architectures can add spare capacity. No defence is perfect, because the attacker only needs to look like normal users. That is what makes DoS hard.

## Man-in-the-middle

In a **man-in-the-middle** (MITM) attack, the attacker secretly positions themselves between two parties and relays their messages. Neither side knows. The attacker can read the traffic, which breaks confidentiality, and can also modify it, which breaks integrity.

How does an attacker get in the middle? On a local network, one way is **ARP spoofing**. The attacker sends false ARP replies claiming "the gateway's IP address belongs to my MAC address". Victims update their ARP caches and send their traffic to the attacker, who forwards it onward to keep things working. Another way is a rogue Wi-Fi access point with a familiar name, or a manipulated DNS answer that points a site name to the attacker's server.

```mermaid
sequenceDiagram
    participant V as Victim
    participant A as Attacker
    participant G as Gateway
    A->>V: False ARP reply (gateway IP is at attacker MAC)
    V->>A: Traffic meant for the gateway
    A->>G: Relayed traffic
    G->>A: Reply
    A->>V: Relayed reply
```

The best defence is end-to-end encryption with authentication. With HTTPS, the client verifies the server's certificate, so a middleman cannot read or alter the content without the client noticing. On the network, switches can inspect and validate ARP, and wireless networks can use per-user authentication.

## Spoofing

**Spoofing** means forging an identity so that a system accepts a message as coming from someone it trusts. The reason it works is that many protocols never verify the claims they carry. An IP packet has a source address field, but nothing in IP proves the sender is honest. A MAC address is set by software and can be changed. An email "From" line can say anything.

Here are common forms. **IP spoofing** forges the source IP address. It is often used in denial of service, because the attacker does not need replies. In **reflection** attacks, the attacker spoofs the victim's address and sends small requests to many servers, which then send larger replies to the victim. **MAC spoofing** copies a trusted device's hardware address to slip past a filter. **DNS spoofing** inserts a false answer to send users to the wrong place. **Email spoofing** fakes a sender to look trustworthy.

Defences rely on verifying instead of believing. Providers and edge routers can drop packets whose source address cannot possibly belong on that link, an ingress filtering practice. Networks can bind ports to expected devices. Authentication, cryptographic signatures, and email sender checks make the claimed identity provable.

## Phishing

**Phishing** is an attack on people instead of machines. The attacker sends a message, usually email, text, or a fake web page, that pretends to come from a bank, an employer, or a service you use. The message creates urgency, such as "your account will be closed", and asks you to click a link, open an attachment, or enter a password.

It works because humans are the easiest part of a system to trick, and one successful message can bypass expensive technical controls. Variants include **spear phishing**, which is tailored to a specific person using details the attacker has researched, and fake login pages that look identical to the real one and capture whatever is typed.

Technical defences help but do not replace awareness. Email filtering can block known bad senders and links. **Multi-factor authentication** limits the damage of a stolen password, because the attacker also needs the second factor. Browsers and password managers can warn when a site name is not the one you saved. Habits matter too: check the actual address of a link before clicking, treat unexpected urgency with suspicion, and report suspicious messages instead of deleting them silently.

## Malware

**Malware** is software written to do harm. The word covers several families that differ in how they spread and what they do.

- A **virus** attaches itself to a legitimate file and runs when that file does.
- A **worm** spreads by itself across the network by exploiting a vulnerability, without needing a person to run anything.
- A **trojan** pretends to be useful software and carries a hidden payload.
- **Ransomware** encrypts a victim's files and demands payment for the key, attacking availability.
- **Spyware** and keyloggers quietly record activity, attacking confidentiality.
- A **botnet** is a group of infected machines controlled remotely, often used for DDoS or spam.

Malware usually arrives through phishing attachments, malicious downloads, or unpatched software. Defences include keeping systems updated, running endpoint protection, giving users only the permissions they need, keeping tested offline backups, and segmenting the network so one infected machine cannot reach everything. Notice how many defences from this lesson apply to several threats at once. That overlap is deliberate.

## Defense in depth

No control is perfect. A firewall can be misconfigured, a user can click a link, and software can have unknown flaws. **Defense in depth** means layering many independent controls, so that when one fails another still protects the asset. The comparison to a castle is common: moat, wall, gate, guards, and a locked treasury room.

```mermaid
flowchart TD
    L1["Policy and training"] --> L2["Perimeter: firewall, DMZ"]
    L2 --> L3["Network: segmentation, IDS or IPS"]
    L3 --> L4["Host: patches, endpoint protection"]
    L4 --> L5["Application: authentication, input checks"]
    L5 --> L6["Data: encryption, backups"]
```

The diagram lists layers from the outside to the data. An attacker has to defeat several of them, which costs time and raises the chance of detection. Two supporting ideas strengthen the layers. **Least privilege** gives every user and program only the access its job requires, so a compromised account can do limited harm. **Fail safe** design makes a control block traffic, not allow it, when something goes wrong.

Defense in depth also accepts that breaches happen. Good design includes detection and recovery, such as logging and backups, not just prevention.

## Firewalls: stateless filtering

A **firewall** is a control point that decides which network traffic is allowed to pass between networks. Think of a security guard checking each visitor against a list.

A **stateless** firewall, also called a packet filter, judges every packet **on its own**, using only fields in the packet headers: source and destination IP address, protocol, and source and destination port. It has no memory of earlier packets. It is fast and simple, and it fits well at high speed on routers.

The limitation shows up with replies. Suppose an inside user opens a web page. The outbound packet goes to port 443 on a server. The reply comes back from port 443 to a high-numbered port chosen by the user's computer. To allow replies, a stateless filter needs a rule permitting traffic from port 443 into the network, but that rule cannot tell a real reply from an attacker who simply sets the source port to 443. Stateless rules are therefore either too loose or too complicated.

Another weakness is that a packet filter cannot see whether a packet is part of a real conversation. It only looks at one packet, so tricks such as crafted fragments or unexpected flag combinations may be harder to catch.

## Firewalls: stateful inspection

A **stateful** firewall tracks **connections**. It keeps a **state table** with an entry for each conversation it has seen. When an inside host starts a connection to the outside, the firewall records the addresses, ports, and protocol. A returning packet is allowed only if it matches an existing entry as a reply. Unsolicited packets from outside, which match no entry, are dropped by default.

```mermaid
sequenceDiagram
    participant In as Inside host
    participant FW as Stateful firewall
    participant Out as Web server
    In->>FW: SYN to server port 443
    Note over FW: Record connection in state table
    FW->>Out: SYN forwarded
    Out->>FW: SYN-ACK reply
    Note over FW: Matches state table entry, allow
    FW->>In: SYN-ACK delivered
    Out->>FW: Unsolicited packet to inside host
    Note over FW: No matching entry, drop
```

The diagram shows why this is stronger. The rule set can be short: "allow inside users to start connections outward". Replies are permitted automatically as part of known conversations, and everything unrequested is dropped. The cost is memory and processing for the state table, and a table that can itself be filled by an attack such as a SYN flood.

Some firewalls go further and inspect the application data, recognising protocols and blocking known bad content. These next-generation or application-aware devices trade speed for more insight.

## Access control lists

An **access control list** (ACL) is an ordered list of permit and deny rules, each matching traffic by fields such as protocol, source, destination, and port. Routers, switches, and firewalls use ACLs, and syntax differs between vendors, but the logic is the same.

Two rules govern how an ACL works. Rules are checked **top to bottom, and the first match wins**. And at the end of every list there is an **implicit deny**: traffic matching nothing is dropped. So order matters, and specific rules must come before general ones.

Here is a worked example for staff network `10.0.10.0/24`. We want staff to reach one internal web server (`10.0.20.5`) on HTTPS only, to be blocked from the rest of the server network (`10.0.20.0/24`), and to be allowed out to the internet.

| Order | Action | Protocol | Source | Destination | Port |
|---|---|---|---|---|---|
| 1 | permit | tcp | `10.0.10.0/24` | `10.0.20.5/32` | 443 |
| 2 | deny | tcp | `10.0.10.0/24` | `10.0.20.0/24` | any |
| 3 | permit | ip | `10.0.10.0/24` | any | any |
| end | deny | any | any | any | implicit |

Rule 1 is more specific than rule 2, so it comes first. If we swapped them, rule 2 would match the web server traffic and block it, and rule 1 would never be reached. Rule 3 opens internet access for staff and, because of the implicit deny, nothing from other networks is permitted.

## Testing the ACL

We can check the logic with a short simulation that applies the same ordered rules. It walks the list and returns the action of the first matching rule, or the implicit deny.

```python
import ipaddress
# First match wins; if nothing matches, the implicit rule is deny.
acl = [
    ("permit", "tcp", "10.0.10.0/24", "10.0.20.5/32", 443),
    ("deny",   "tcp", "10.0.10.0/24", "10.0.20.0/24", None),
    ("permit", "ip",  "10.0.10.0/24", "0.0.0.0/0",    None),
]
def check(proto, src, dst, port):
    for action, p, s, d, dport in acl:
        if p not in ("ip", proto):
            continue
        if ipaddress.ip_address(src) not in ipaddress.ip_network(s):
            continue
        if ipaddress.ip_address(dst) not in ipaddress.ip_network(d):
            continue
        if dport is not None and dport != port:
            continue
        return action
    return "deny (implicit)"
tests = [("10.0.10.4", "10.0.20.5", 443), ("10.0.10.4", "10.0.20.5", 22),
         ("10.0.10.4", "198.51.100.7", 80), ("10.0.99.4", "198.51.100.7", 80)]
for src, dst, port in tests:
    print(src, "->", dst, port, check("tcp", src, dst, port))
```

```text
10.0.10.4 -> 10.0.20.5 443 permit
10.0.10.4 -> 10.0.20.5 22 deny
10.0.10.4 -> 198.51.100.7 80 permit
10.0.99.4 -> 198.51.100.7 80 deny (implicit)
```

Each result confirms the design. HTTPS to the web server passes by rule 1. SSH to the same server is caught by rule 2. Internet browsing passes by rule 3. A host from an unlisted network matches nothing and falls to the implicit deny. Always test an ACL with both traffic that should pass and traffic that should fail.

## IDS and IPS

A firewall decides based on addresses and ports. It does not judge whether permitted traffic is malicious. An **intrusion detection system** (IDS) examines traffic or system activity and raises alerts when it sees something suspicious. An **intrusion prevention system** (IPS) does the same but sits **in the path** of traffic, so it can also block the suspicious packets or connections.

| | IDS | IPS |
|---|---|---|
| Position | usually off to the side, watching a copy of traffic | in line, traffic passes through it |
| Action | alerts and logs | alerts and blocks |
| Risk | may miss or alert too late | a mistaken block disrupts real users, and a failure can break the link |

Both use two main detection methods. **Signature-based** detection compares activity to patterns of known attacks, and it is accurate for known threats but blind to new ones. **Anomaly-based** detection learns what normal looks like and flags deviations, so it can notice unknown attacks, but it also produces false positives. A **false positive** is a harmless event flagged as an attack, and a **false negative** is an attack that goes unnoticed. Tuning is a constant balance between the two.

## Segmentation and the DMZ

A flat network, where every device can talk to every other, lets an intruder who compromises one machine roam freely. **Segmentation** divides the network into zones with controlled paths between them, using VLANs and subnets with firewalls or ACLs at the boundaries. If the guest zone is breached, the attacker still faces a barrier before reaching the finance zone.

A **DMZ** (demilitarised zone) is a special segment for systems that must be reachable from the internet, such as a public web server or mail gateway. They are exposed by design, so we assume they could be compromised. We place them in a separate zone so that a breach there does not give direct access to the internal network.

```mermaid
flowchart LR
    Net["Internet"] --> FW1["Outer firewall"]
    FW1 --> DMZ["DMZ<br/>web server, mail gateway"]
    FW1 --> FW2["Inner firewall"]
    DMZ --> FW2
    FW2 --> LAN["Internal network<br/>staff, databases"]
```

The rules are strict. The internet may reach only specific services in the DMZ. The DMZ may reach only the specific internal services it needs, such as one database port. The internet may never connect directly to the internal network. Notice how this applies least privilege and defense in depth together.

## Common mistakes

- **Relying on one control.** A firewall alone does not stop phishing or malware that arrives over an allowed connection. Combine layers.
- **Putting ACL rules in the wrong order.** A broad rule placed first can hide a specific one beneath it. Put specific rules before general ones and test them.
- **Forgetting the implicit deny.** Traffic you did not permit is dropped. A missing permit rule is a common reason why something stops working after a new ACL is applied.
- **Treating an IDS as protection.** An IDS only alerts. If nobody reads the alerts, or nothing blocks the traffic, the attack proceeds.
- **Leaving internet-facing servers in the internal network.** A public server should sit in a DMZ so that its compromise does not open the whole network.

## Quick check

1. A ransomware attack encrypts the files of a company. Which property of the CIA triad is most directly harmed?

   **Answer:** Availability, because the owners cannot use their data. Confidentiality may also be harmed if the attackers steal copies first.

2. Why is a stateful firewall better than a stateless one for allowing web browsing from the inside?

   **Answer:** It records outbound connections and lets in only matching replies, so it does not need a broad rule that also lets attackers send packets in from outside.

3. In the ACL example, what happens if rule 2 is moved above rule 1?

   **Answer:** Staff HTTPS traffic to `10.0.20.5` would match the deny rule first and be blocked, because the first match wins.

4. What is the key difference between an IDS and an IPS?

   **Answer:** An IDS watches and alerts. An IPS sits in line and can also block the traffic.

5. Why do we place a public web server in a DMZ instead of the internal network?

   **Answer:** It is exposed to the internet and may be compromised. The DMZ limits what an attacker can reach from there, and the inner firewall protects the internal network.

## Key takeaways

- The CIA triad of confidentiality, integrity, and availability gives a simple way to describe what an attack or a control affects.
- DoS attacks exhaust resources, MITM and spoofing exploit unverified trust, phishing targets people, and malware runs hostile code on a device.
- Defense in depth layers independent controls and combines with least privilege, so a single failure does not mean total loss.
- Stateless firewalls judge each packet alone, while stateful firewalls track connections and allow only expected replies.
- ACLs are checked top to bottom, the first match wins, and an implicit deny ends the list, so order and testing matter.
- An IDS detects and alerts, while an IPS sits in the path and can block.
- Segmentation and a DMZ limit how far a compromise can spread and keep internet-facing systems away from internal data.
