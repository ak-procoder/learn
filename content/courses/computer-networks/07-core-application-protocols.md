---
title: "DNS, HTTP, DHCP, and Email"
summary: "Explain how names become addresses with DNS, how web requests and responses are built, how devices get configured by DHCP, and how email travels between servers and mailboxes."
duration: 15
order: 7
---

# DNS, HTTP, DHCP, and Email

When you open a website, several protocols quietly cooperate before a single pixel appears. DHCP gave your device an address. DNS turned a name into a number. HTTP asked for the page, often wrapped in encryption. Email follows its own set of rules to cross the world in seconds. These application-layer protocols are the ones you will meet most often when something breaks, so it pays to know what each one does.

## What you will learn

- Trace a DNS lookup from your device through a resolver to the authoritative server
- Explain recursive versus iterative queries, caching and the common DNS record types
- Read an HTTP request and response and name their parts
- Match HTTP methods and status code families to their meanings
- Describe what HTTPS adds on top of HTTP
- Follow the four DHCP steps and the path an email takes from sender to reader

## Why DNS exists

Computers route traffic by IP address, but people remember names. The **Domain Name System (DNS)** is a distributed directory that maps names such as www.example.com to IP addresses. Before it existed, every machine kept a single file listing all names, which stopped working once the network grew. DNS replaced that file with a hierarchy that no single organization has to hold completely.

A name is read from right to left. In www.example.com, the last part, **com**, is a top-level domain. Just left of it, **example** is a domain registered under com. The leftmost part, **www**, is a host name chosen by whoever owns example.com. The empty root above everything is written as a trailing dot.

```mermaid
flowchart TD
    R["Root"] --> T1["com"]
    R --> T2["org"]
    R --> T3["net"]
    T1 --> D1["example.com"]
    T1 --> D2["another.com"]
    D1 --> H1["www.example.com"]
    D1 --> H2["mail.example.com"]
```

Read this as an upside-down tree. Each level is run by different servers, and each level only knows who to ask next. Nobody holds the whole tree, which is what makes DNS scale.

## How a lookup works

Your device does not walk the tree itself. A small piece of software on it, the **stub resolver**, asks a **recursive resolver**, usually run by your internet provider or a public DNS service, and the recursive resolver does the legwork.

The recursive resolver starts at the **root servers**, which know only who runs each top-level domain. The **TLD servers** for com know who is responsible for example.com. Finally the **authoritative server** for example.com holds the real answer: the address of www.

```mermaid
sequenceDiagram
    participant C as "Your device"
    participant R as "Recursive resolver"
    participant Root as "Root server"
    participant TLD as "com server"
    participant A as "example.com server"
    C->>R: "Address of www.example.com?"
    R->>Root: "Address of www.example.com?"
    Root-->>R: "Ask the com servers"
    R->>TLD: "Address of www.example.com?"
    TLD-->>R: "Ask the example.com servers"
    R->>A: "Address of www.example.com?"
    A-->>R: "198.51.100.20"
    R-->>C: "198.51.100.20"
```

The addresses here are documentation examples. Notice that three times the resolver gets a referral rather than an answer, and only the last server answers the question.

## Recursive versus iterative queries

These two words describe who does the work. In a **recursive query**, the asker demands a final answer and the server does whatever it takes to find it. Your device asks the resolver recursively: "Do not come back without an address."

In an **iterative query**, the server returns the best help it has, either the answer or a referral to someone closer, and the asker follows up itself. The resolver asks the root, TLD and authoritative servers iteratively. A root server answering every question for the whole internet by recursion would be overwhelmed, so root and TLD servers only refer.

So one lookup is really one recursive query between device and resolver, plus a chain of iterative queries between the resolver and the hierarchy. Learners often think the root servers know all addresses. They do not. They only point downward.

DNS usually travels over UDP on port 53, because a question and answer are tiny. If an answer is too large for a single UDP message, the exchange falls back to TCP.

## Caching and TTL

If the resolver repeated the whole chain for every lookup, DNS would be slow and the root servers would collapse. Instead every answer is **cached**: stored for reuse. Each record carries a **TTL** (time to live), a number of seconds that the owner says the answer may be reused before asking again.

Caching happens at several levels: your browser, your operating system, and the recursive resolver. The second person to look up a popular name gets an instant answer from the resolver's memory.

The trade-off is freshness. If a site moves to a new server and changes its record, some users keep reaching the old address until the cached copies expire. Administrators therefore lower the TTL before a planned move, wait for old caches to expire, then switch.

A related surprise: "DNS propagation" is not records being pushed around the world. It is simply many independent caches expiring at different times. This also explains why two people can briefly see different results for the same name.

## Common record types

A DNS zone holds several kinds of **resource records**. Each type answers a different question.

| Type | Purpose | Example meaning |
|------|---------|-----------------|
| A | Name to IPv4 address | www.example.com is 198.51.100.20 |
| AAAA | Name to IPv6 address | www.example.com is 2001:db8::20 |
| CNAME | Alias to another name | shop.example.com is really stores.example.net |
| MX | Mail server for a domain | Email for example.com goes to mail.example.com |
| NS | Which servers are authoritative | example.com is served by ns1.example.com |
| TXT | Free text, often for verification and email policies | Proof that you own a domain |
| PTR | IP address back to a name | Reverse lookup |

A CNAME is a pointer to a name, not an address, so the resolver must follow it with a second lookup. A domain may have several MX records with priorities, so mail can fall back to a backup server. You can query these yourself with a command such as `dig example.com MX` on Linux and macOS, or `nslookup -type=MX example.com` on any platform.

## HTTP: the shape of a request

**HTTP** (HyperText Transfer Protocol) is the language web browsers and servers speak. It follows a simple pattern: a client sends a **request**, the server sends back a **response**. HTTP is **stateless**: each request stands alone, and the server does not automatically remember earlier ones. Features like logins use cookies to carry identity from one request to the next.

An HTTP/1.1 request is readable text with three parts: a request line, headers and an optional body.

```text
GET /courses/networks?page=2 HTTP/1.1
Host: www.example.com
Accept: text/html
User-Agent: ExampleBrowser

```

The **request line** holds the method (GET), the path and query (`/courses/networks?page=2`) and the protocol version. **Headers** are name and value pairs giving extra information. The Host header is required in HTTP/1.1 because one server and IP address can host many sites, so the server needs to know which one you mean. A blank line ends the headers. Requests that send data, such as a form submission, carry it in the body after that blank line.

Other versions of HTTP package the same ideas in a more efficient binary format, but the concepts of method, headers, status and body stay the same.

## HTTP: the shape of a response

The server answers with a **status line**, headers and a body.

```text
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 1256
Cache-Control: max-age=3600

<!doctype html>
<html>...
```

The status line contains the version, a three-digit **status code** and a short reason phrase. The headers describe the body: its type (`Content-Type`), its size (`Content-Length`) and how long it may be cached (`Cache-Control`). The body is the actual content: a page, an image or JSON data.

A page usually needs many requests. The first response is an HTML document, and while reading it the browser discovers images, scripts and style sheets, then requests each of those separately. That is why one page view can involve dozens of HTTP exchanges and several DNS lookups, one for each different host name involved.

## Methods and status code families

The **method** tells the server what kind of action you want.

| Method | Meaning | Changes data? |
|--------|---------|---------------|
| GET | Retrieve a resource | No |
| HEAD | Like GET but headers only | No |
| POST | Submit data for processing, often creates something | Yes |
| PUT | Replace a resource with the one sent | Yes |
| PATCH | Partially modify a resource | Yes |
| DELETE | Remove a resource | Yes |

GET is "safe": it should never change anything, so browsers and caches may repeat or prefetch it freely. PUT and DELETE are **idempotent**: doing them twice leaves the same end result as doing them once. POST is neither, which is why a browser warns before resubmitting a form.

Status codes are grouped by their first digit.

| Family | Meaning | Common examples |
|--------|---------|-----------------|
| 1xx | Informational | 100 Continue |
| 2xx | Success | 200 OK, 201 Created, 204 No Content |
| 3xx | Redirection | 301 Moved Permanently, 304 Not Modified |
| 4xx | Client error | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found |
| 5xx | Server error | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable |

The first digit alone tells you whose problem it is: 4xx means the request was wrong, 5xx means the server failed.

## What HTTPS adds

Plain HTTP travels as readable text. Anyone along the path, such as someone on the same café Wi-Fi, could read or modify it. **HTTPS** is ordinary HTTP carried inside a protocol called **TLS** (Transport Layer Security), which adds three protections.

- **Encryption:** the content is scrambled so eavesdroppers see only meaningless data.
- **Integrity:** tampering with the data in transit is detected.
- **Authentication:** the server proves its identity with a **certificate**, a document that ties its name to a public key and is signed by a trusted **certificate authority**. Your browser ships with a list of authorities it trusts.

---

At a high level, after TCP connects, the browser and server run a TLS handshake. They agree on settings, the server presents its certificate, and both sides derive shared secret keys. Then they encrypt all HTTP traffic with those keys. Fast symmetric encryption protects the data, and public-key cryptography is used only to set up the keys safely.

HTTPS protects the conversation, not the destination's honesty. A scammer can also get a valid certificate for their own domain, so the padlock means "you are talking privately to the name in the address bar," not "this site is trustworthy." An observer can generally still see which server you contacted, just not what you exchanged.

## DHCP: getting configured automatically

Before DNS and HTTP can work, your device needs an IP address, a subnet mask, a default gateway and a DNS server. Typing these by hand on every phone and laptop would be a nightmare, so **DHCP** (Dynamic Host Configuration Protocol) hands them out automatically. A DHCP server, often built into your router, owns a pool of addresses and **leases** them for a limited time.

The difficulty is a chicken-and-egg problem: a device with no address has to find a server without knowing where it is. It solves this by broadcasting. DHCP uses UDP, and the whole exchange has four steps, often remembered as **DORA**: Discover, Offer, Request, Acknowledge.

```mermaid
sequenceDiagram
    participant C as "New device"
    participant S as "DHCP server"
    C->>S: "1. Discover (broadcast: any DHCP servers?)"
    S->>C: "2. Offer (you could use 192.168.1.50)"
    C->>S: "3. Request (I accept 192.168.1.50)"
    S->>C: "4. Acknowledge (lease granted, with mask, gateway, DNS)"
```

The client broadcasts because it has no address yet. The Offer proposes a configuration. The Request is also broadcast, so that if several servers made offers, the others learn which one was chosen. The Acknowledge finalizes the lease and delivers the settings.

Leases expire. Before the lease ends, the device asks the server to renew it, usually keeping the same address. If it leaves the network, the address returns to the pool. Two DHCP servers on the same network can hand out conflicting settings, a classic cause of mysterious problems.

## How email moves

Email uses different protocols for sending and for reading. **SMTP** (Simple Mail Transfer Protocol) is a push protocol: it moves messages from your mail program to your provider's server, and from server to server. **IMAP** and **POP3** are retrieval protocols that let you fetch mail from your own mailbox.

When you send a message to a friend at example.org, your mail program passes it by SMTP to your provider's server. That server looks up the **MX record** for example.org in DNS to find where mail for that domain should go, then connects to that server and hands it over by SMTP. The friend's provider stores it in their mailbox.

```mermaid
flowchart LR
    A["Your mail app"] -->|"SMTP"| B["Your provider's server"]
    B -->|"SMTP after MX lookup"| C["Friend's provider's server"]
    C --> D[("Friend's mailbox")]
    D -->|"IMAP or POP3"| E["Friend's mail app"]
```

Notice that SMTP appears twice, while IMAP or POP3 appear only at the last step. SMTP never lets a reader pull mail out.

| | IMAP | POP3 |
|---|------|------|
| Mail lives | On the server, synced to devices | Typically downloaded to one device |
| Multiple devices | Works well | Awkward |
| Read and folder status | Shared across devices | Stays local |

IMAP suits people who read mail on a phone and a laptop. POP3 is simpler and fits one device. Because the sender is not authenticated by the basic design of SMTP, additional DNS records in TXT form are used to help receivers decide whether a message really came from the domain it claims.

## Common mistakes

- **Blaming DNS for everything or never checking it.** If a site opens by IP address but not by name, DNS is the suspect. If neither works, look at the connection itself.
- **Expecting DNS changes to be instant.** Cached answers last for their TTL. Plan changes ahead and lower TTLs first.
- **Reading a 4xx as a server fault.** A 404 or 403 means the request or permission was wrong. Only 5xx codes point at server trouble.
- **Treating the padlock as proof of safety.** HTTPS gives privacy and server identity for that name, not a guarantee the site's owner is honest.
- **Mixing up SMTP, IMAP and POP3.** SMTP sends, IMAP and POP3 read. Configuring a mail app needs both an outgoing and an incoming server.

## Quick check

1. Why do root DNS servers answer with a referral instead of an address?

**Answer:** They only know which servers run each top-level domain. They answer iteratively by pointing the resolver down the hierarchy.

2. A site moved servers, but some users still see the old one for an hour. Why?

**Answer:** Their resolvers and browsers cached the old record, and it stays valid until its TTL expires.

3. What status family is 503, and who is at fault?

**Answer:** It is in the 5xx family, a server error: the server is unavailable or overloaded, so the fault lies with the server side.

4. Why does a new device broadcast in the first DHCP step?

**Answer:** It has no IP address yet and does not know the DHCP server's address, so it broadcasts to reach any server on the local network.

5. Which protocol puts a message on its way, and which lets you read your mailbox on several devices?

**Answer:** SMTP sends the message. IMAP lets you read the same mailbox from several devices because mail stays on the server.

## Key takeaways

- DNS maps names to addresses through a hierarchy of root, TLD and authoritative servers, with a recursive resolver doing the searching.
- The device-to-resolver query is recursive, while the resolver-to-hierarchy queries are iterative referrals.
- Caching with TTLs makes DNS fast, but also explains why changes take time to show up everywhere.
- HTTP is a stateless request and response protocol made of a start line, headers and an optional body.
- The first digit of a status code tells you the story: 2xx success, 3xx redirect, 4xx client error, 5xx server error.
- HTTPS is HTTP inside TLS, adding encryption, integrity and server authentication through certificates.
- DHCP leases addresses in four steps (Discover, Offer, Request, Acknowledge), and email uses SMTP to send and IMAP or POP3 to read.
