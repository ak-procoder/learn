---
title: "How the Internet Finds a Website: DNS, IP, Ports and HTTP"
summary: Follow one web request from typing a name to seeing a page. Learn what DNS, IP addresses, ports, HTTP and TLS each do, with code you can run offline.
date: 2025-11-23
tags: [networking, dns, http, python]
---

*Typing a name into a browser sets off a short chain of lookups and conversations. Here is every link in that chain.*

## The big picture

When you visit `example.com`, your computer does not know where that is. Computers on the internet find each other with numbers, so the first job is turning the name into a number. After that, your browser connects to the right program on that machine, secures the connection, asks for the page and shows the answer.

Here is the whole trip at a glance:

```mermaid
sequenceDiagram
    participant B as "Browser"
    participant R as "DNS resolver"
    participant S as "Web server"
    B->>R: "What is the address of example.com?"
    R-->>B: "It is 203.0.113.7"
    B->>S: "Open a connection to port 443"
    S-->>B: "Connection accepted"
    B->>S: "TLS handshake (agree on secret keys)"
    S-->>B: "Certificate and key exchange"
    B->>S: "GET / (encrypted)"
    S-->>B: "200 OK and the page (encrypted)"
```

Let's take the steps one at a time.

## Step 1: DNS turns names into addresses

The **Domain Name System (DNS)** is like a phone book for the internet. People remember `example.com`; computers need an **IP address**, such as `203.0.113.7` (IPv4) or a longer one written with colons (IPv6).

Your device usually asks a **resolver**, a helper run by your network or a public provider. If the resolver already knows the answer from a recent request, it replies at once, which is called a **cache hit**. If not, it asks a chain of servers: one that knows the top-level part (`.com`), then one that knows the domain, until it finds the address. Each answer says how long it may be remembered, called its **TTL** (time to live).

You can ask your own operating system to do this lookup from Python. To keep this post runnable offline, we will look up the special name `localhost`, which always means "this computer":

```python
import socket

results = socket.getaddrinfo("localhost", 80, proto=socket.IPPROTO_TCP)

for family, kind, proto, canonical, address in results:
    print(family.name, address)
```

You will see one or two lines, such as `AF_INET ('127.0.0.1', 80)` and possibly an IPv6 line with `::1`. `127.0.0.1` is the **loopback** address: traffic sent there never leaves your machine. For a real site, the same call would ask DNS and return the server's public address.

## Step 2: IP finds the machine, a port finds the program

An IP address identifies a computer. But one computer runs many network programs at once: a web server, a mail server, a database. A **port** is a number from 0 to 65535 that says which program should receive the data.

Some ports are conventional:

| Port | Used for |
| --- | --- |
| 80 | HTTP (plain web traffic) |
| 443 | HTTPS (web traffic secured with TLS) |
| 22 | SSH (remote login) |
| 53 | DNS |

Think of the IP address as the street address of an apartment building and the port as the apartment number. Together with the protocol, TCP, they define one end of a connection. TCP's job is to make the bytes arrive complete and in order, even if the network underneath loses some packets and has to resend them.

## Step 3: TLS makes the connection private

On port 443 the browser and server first run a **TLS handshake**, before any page content is sent. At a high level:

1. The browser says which security options it supports.
2. The server sends its **certificate**: a signed statement that this public key belongs to `example.com`. A certificate authority that your browser already trusts did the signing.
3. The two sides use public-key math to agree on a shared secret key without ever sending it across the wire.
4. From then on, everything is encrypted with that shared key.

This gives you three things: **privacy** (people on the network cannot read the traffic), **integrity** (changes in transit are detected) and **authenticity** (you are talking to the real owner of the name, not an impostor). The padlock in the address bar means this worked.

## Step 4: HTTP is the conversation

**HTTP** is the language the browser and server speak once they are connected. It is plain text, built around a request and a response.

A request looks like this:

```text
GET /index.html HTTP/1.1
Host: example.com
Accept: text/html
```

It has a **method** (`GET` means "give me this"), a **path**, and **headers** that add details. The `Host` header matters because one server can host many sites.

A response looks like this:

```text
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 40

<html><body><h1>Hello</h1></body></html>
```

The first line holds a **status code**. Some you will meet often:

- `200` means OK.
- `301` means the page moved permanently.
- `404` means not found.
- `500` means the server hit an error.

Then come headers, a blank line, and the **body**, which is the page itself. After receiving HTML, the browser finds more things it needs, like images, styles and scripts, and makes more requests for each.

## Try it: a real request on your own machine

We can watch this entire conversation without touching the internet. The code below starts a tiny web server on your own computer in a background thread, then asks it for a page using the standard library:

```python
import http.client
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer


class Hello(BaseHTTPRequestHandler):
    def do_GET(self):
        body = b"<h1>Hello from localhost</h1>"
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        pass  # keep the output quiet


server = HTTPServer(("127.0.0.1", 0), Hello)  # port 0 means "pick a free port"
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()

conn = http.client.HTTPConnection("localhost", port)
conn.request("GET", "/", headers={"Accept": "text/html"})
response = conn.getresponse()

print("status:", response.status, response.reason)
print("content-type:", response.getheader("Content-Type"))
print("body:", response.read().decode())

conn.close()
server.shutdown()
server.server_close()
```

Run it and you will see `status: 200 OK`, the content type, and the body. Notice every step from this post in miniature: the name `localhost` is resolved to an address, a TCP connection opens to a port, the client sends a `GET` request, and the server replies with a status line, headers and a body. The only things missing are the public DNS lookup and TLS, which a real site adds on top.

## What can go wrong

Knowing the chain helps you debug it:

- **"Server not found"** usually means DNS failed: a typo, an expired domain or a resolver problem.
- **"Connection refused" or "timed out"** means the address is fine but nothing is listening on that port, or a firewall is blocking it.
- **A certificate warning** means TLS could not prove the site is who it claims, perhaps because the certificate expired or the name does not match.
- **A 404 or 500 page** means the whole chain worked and the problem is inside the web application.

## Takeaway

A web visit is a relay of small, simple steps: DNS turns a name into an IP address, the IP address finds the machine, a port finds the program, TLS secures the channel, and HTTP carries the request and response. Each layer has one job and trusts the others to do theirs. When something breaks, ask which step failed, and you will usually know where to look.
