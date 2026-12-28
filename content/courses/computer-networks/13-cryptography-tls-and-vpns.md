---
title: "Cryptography, TLS, and VPNs"
summary: "Explain how encryption, hashing, signatures and certificates combine in TLS, and compare the main types of VPN."
duration: 20
order: 13
---

# Cryptography, TLS, and VPNs

Every packet you send crosses networks you do not own: a Wi-Fi access point, an internet provider, many routers you will never see. Anyone who controls one of those devices can read or change traffic that is sent in plain form. Cryptography is the toolbox that makes private, trustworthy communication possible over untrusted links, and TLS and VPNs are the two places where most people meet it every day.

## What you will learn

- Compare symmetric and asymmetric encryption and explain why real systems use both.
- Explain what a hash function does and why hashing is not encryption.
- Describe how digital signatures and certificates let you trust a public key.
- Walk through the TLS handshake step by step at a high level.
- Distinguish remote-access VPNs from site-to-site VPNs and explain tunnelling.
- Use Python's `hashlib` and `hmac` modules to detect tampering safely.

## The problem: an open network

Imagine sending a postcard. The postal workers who carry it can read it, and one of them could cross out a sentence and write a new one. The internet works much the same way by default. Data hops between many devices, and each hop can observe or alter it.

Security people describe three goals. **Confidentiality** means only the intended reader can understand the data. **Integrity** means the data cannot be changed without the change being noticed. **Authentication** means you know who you are really talking to. A fourth idea, **non-repudiation**, means a sender cannot convincingly deny having sent something.

Different tools deliver different goals. Encryption mainly gives confidentiality. Hashes and message authentication codes give integrity. Signatures and certificates give authentication. A protocol such as TLS is a carefully designed recipe that combines all of them. As you read, ask of each tool: which of the goals does it provide, and which does it not?

```mermaid
flowchart LR
    A["Confidentiality<br/>Encryption"] --> T["Secure channel"]
    B["Integrity<br/>Hash / MAC"] --> T
    C["Authentication<br/>Signatures, certificates"] --> T
```

The diagram shows three tools feeding one goal. Notice that no single tool is enough. Encryption alone does not tell you who is on the other end, and a signature alone does not hide the content.

## Symmetric encryption

**Encryption** scrambles readable data, called **plaintext**, into unreadable **ciphertext** using an algorithm and a **key**. In **symmetric encryption** the same secret key both encrypts and decrypts. AES is a widely used symmetric cipher.

Think of a padlock where every copy of the key is identical. If you and a friend each hold a copy, either of you can lock or unlock a box. The strength is speed: symmetric ciphers are fast enough to protect large streams of data, such as a video call, without slowing it down.

The weakness is the key itself. Before two people can use it, they must both know it, and they must agree on it without an eavesdropper learning it. If you and a website have never met, how do you share a secret over a network that someone is watching? This is the **key distribution problem**, and it is the main reason asymmetric cryptography exists.

A second point of confusion: the algorithm is not the secret. Good designs assume attackers know exactly how the cipher works, and security rests only on the key staying private and being long and random enough. Inventing your own cipher is almost always a mistake; use well-reviewed ones from trusted libraries.

## Asymmetric encryption

**Asymmetric encryption**, also called public-key cryptography, uses a mathematically linked pair of keys. The **public key** can be shared with anyone. The **private key** is never shared. Data locked with one key can only be unlocked with the other.

An analogy: a mailbox with a slot. Anyone can drop a letter through the slot (use the public key), but only the owner with the mailbox key can take letters out (use the private key). You can publish the slot's address to the whole world without losing any security.

This solves key distribution, because the public key need not be secret. The price is speed. Asymmetric operations are far slower than symmetric ones and are practical only for small pieces of data. RSA and elliptic-curve systems are common families.

Asymmetric keys also unlock a second trick. If the owner uses the private key to produce a value that anyone can check with the public key, only the owner could have produced it. That is the basis of digital signatures, covered shortly.

| Feature | Symmetric | Asymmetric |
|---|---|---|
| Keys | One shared secret | Public and private pair |
| Speed | Fast | Slow |
| Main job | Encrypting bulk data | Key exchange, signatures |
| Hard part | Sharing the key safely | Trusting whose public key it is |

## Why we use both together

Since each style has a weakness the other covers, real protocols use a **hybrid** approach. First, the two sides use asymmetric techniques to agree on a fresh secret. Then they switch to fast symmetric encryption, using that secret as a **session key**, for the rest of the conversation.

This is like using a slow, careful courier to deliver a single small key, and then using that key to lock a huge number of fast, cheap boxes. The session key is temporary and thrown away when the conversation ends, so stealing it later reveals only one session.

Modern protocols prefer key agreement schemes that provide **forward secrecy**. In plain terms, the long-term private key is not used to encrypt the session key directly. Instead each session derives a new, short-lived secret. If an attacker records encrypted traffic today and steals the server's private key next year, they still cannot decrypt the old recordings.

```mermaid
flowchart LR
    A["Asymmetric step<br/>agree on a secret"] --> B["Session key<br/>shared, temporary"]
    B --> C["Symmetric step<br/>encrypt all data fast"]
```

Read the diagram left to right: the slow step runs once at the start, and the fast step carries all the traffic. This is the pattern inside TLS.

## Hashing is not encryption

A **hash function** takes input of any size and produces a fixed-size output called a **digest** or hash. SHA-256 always outputs 32 bytes, whether the input is one letter or a whole movie.

Good cryptographic hashes have key properties. They are **deterministic**: the same input always gives the same digest. They are **one-way**: given a digest, you cannot feasibly work backward to the input. They show the **avalanche effect**: changing one bit of input changes the digest completely and unpredictably. And they are **collision resistant**: finding two different inputs with the same digest is infeasible.

This is why hashing differs from encryption. Encryption is designed to be reversed by someone with the key. A hash has no key and no way back. You use it to check that data is unchanged, not to hide data. Think of a fingerprint: it identifies a person, but you cannot rebuild the person from it.

Common uses include verifying a downloaded file against a published digest, detecting changes in stored data, and storing passwords. Saying a hash is "encrypted" is a frequent beginner error.

## Message authentication codes

A plain hash has a gap. If an attacker changes a message, they can simply recompute the hash and replace it too. Anyone can compute a hash, so a hash alone cannot prove who made the message.

A **message authentication code** (MAC) fixes this by mixing a secret key into the hash. **HMAC** is the standard construction. The sender computes a tag from the key and message and sends both. The receiver, who shares the key, recomputes the tag and compares. An attacker who lacks the key cannot produce a valid tag for altered data.

So a MAC gives integrity and a basic form of authentication: the message was produced by someone who holds the shared key. It does not give non-repudiation, since both sides hold the same key and either could have created the tag. For that you need signatures.

One more careful detail: when comparing tags in code, use a constant-time comparison such as `hmac.compare_digest`. A normal `==` comparison can stop at the first differing byte, and the tiny timing difference can leak information to a determined attacker.

## Digital signatures

A **digital signature** uses the asymmetric pair in reverse. The signer computes a hash of the message, then transforms that digest with their private key. The result is the signature. Anyone can verify it using the signer's public key and the message.

Verification succeeds only if two things are true: the message is exactly what was signed (integrity), and the signature was made with the matching private key (authentication). Because only the owner has the private key, the owner cannot easily deny signing, which gives non-repudiation.

Why hash first? Asymmetric operations are slow and have size limits. Signing a short fixed-size digest is fast and works for documents of any length.

```mermaid
sequenceDiagram
    participant S as "Signer"
    participant V as "Verifier"
    S->>S: "Hash the message"
    S->>S: "Sign the digest with private key"
    S->>V: "Send message + signature"
    V->>V: "Hash the received message"
    V->>V: "Check signature with public key"
    V-->>S: "Accept if the checks match"
```

Follow the arrows: the verifier never sees the private key, yet can confirm the signature. If even one letter of the message changed in transit, the verifier's fresh hash will not match and verification fails.

A signature proves the key holder signed it. It does not yet prove the key holder is who they claim to be. That gap is filled by certificates.

## Certificates and certificate authorities

Suppose your browser receives a public key labelled "this is your bank". An attacker in the middle could hand over their own public key with the same label. How can you tell the difference? You need a trusted third party to vouch for the link between a name and a key.

A **digital certificate** is a small document that binds an identity, such as a domain name, to a public key. It also records who issued it, a validity period and what the key may be used for. The issuer, called a **certificate authority** (CA), adds its own digital signature over all of it.

Your operating system and browser ship with a **trust store**: a list of root CAs they trust. Usually a site's certificate is signed by an intermediate CA, which is signed by a root. This **chain of trust** lets the browser verify each signature up to a root it already knows.

```mermaid
flowchart TD
    R["Root CA<br/>in your trust store"] -->|"signs"| I["Intermediate CA"]
    I -->|"signs"| L["Site certificate<br/>name + public key"]
```

---

Verification walks the chain upward. The browser also checks that the certificate has not expired, that the name matches the address you typed, and that it has not been revoked. The system's security depends on CAs being careful about who they issue to, which is why a mistake by a CA is a serious event.

## The TLS handshake at a high level

**TLS** (Transport Layer Security) protects application protocols such as HTTP; HTTPS is HTTP carried inside TLS. Before sending data, the client and server perform a **handshake** to agree on settings, authenticate the server and create session keys.

In outline: the client announces which cipher options it supports and sends its half of a key agreement. The server picks the options, sends its certificate and its half of the agreement, and proves it owns the certificate's private key by signing handshake data. The client validates the certificate chain and name. Both sides now compute the same session keys from the exchanged values. Each confirms the handshake was not tampered with, and then encrypted data flows.

```mermaid
sequenceDiagram
    participant C as "Client"
    participant S as "Server"
    C->>S: "ClientHello: options + key share"
    S->>C: "ServerHello: chosen options + key share"
    S->>C: "Certificate + signature"
    C->>C: "Validate chain, name, dates"
    C->>S: "Finished (keys confirmed)"
    S->>C: "Finished (keys confirmed)"
    C->>S: "Encrypted application data"
```

Notice that the certificate and signature carry authentication, the key shares carry the agreement of a secret, and the symmetric session keys protect everything after. The handshake costs a few round trips once per connection, which is why connections are reused where possible.

## What TLS does and does not protect

TLS gives the connection confidentiality, integrity and server authentication. An eavesdropper on the Wi-Fi sees that you connected to a server address, and roughly how much data moved, but not the page content or form fields.

Where does TLS fall short? It protects data in transit, not at rest; once the server receives your data, the server's own security takes over. It proves you reached the owner of a certificate for that name, not that the site is honest. A scam site can hold a perfectly valid certificate for its own domain. A padlock icon means the connection is protected, not that the site is trustworthy.

Normally only the server is authenticated. In **mutual TLS** the client also presents a certificate, which is common between internal services.

Certificate errors are warnings you should respect. Typical causes are an expired certificate, a name mismatch, a certificate signed by an unknown CA, or a device with the wrong clock. Clicking through such warnings removes exactly the protection the handshake was designed to provide.

## VPNs and tunnelling

A **VPN** (virtual private network) creates a protected path across an untrusted network such as the internet. It does so with **tunnelling**: the original packet is wrapped (encapsulated) inside another packet, usually after being encrypted, and sent between two tunnel endpoints. The far endpoint unwraps it and forwards the original.

Think of putting a sealed envelope inside a larger courier parcel. The courier only sees the outer address, which is the VPN endpoint. The inner envelope has its own address and contents, which stay hidden.

```mermaid
flowchart LR
    A["Laptop<br/>inner packet"] --> B["Encrypt + wrap"]
    B --> C["Internet<br/>outer packet"]
    C --> D["VPN gateway<br/>unwrap + decrypt"]
    D --> E["Private network"]
```

Notice that the internet in the middle only ever carries the outer packet between two public addresses. Common VPN technologies include IPsec, which works at the network layer, and WireGuard or TLS-based VPNs. The principle is the same: authenticate both ends, agree on keys, encapsulate and encrypt.

Tunnelling has a cost. The extra headers reduce usable packet size, and encryption adds some processing and delay.

## Remote-access and site-to-site VPNs

A **remote-access VPN** connects one device, such as a laptop at home, to a network. A VPN client on the device authenticates the user, builds a tunnel to a gateway at the organization, and makes the laptop behave as if it were on the internal network. It is used by individuals and is created on demand.

A **site-to-site VPN** connects two whole networks, such as a head office and a branch, through gateways (often routers or firewalls). Ordinary devices run no VPN software. Their traffic is routed to the local gateway, which tunnels it to the other gateway. It is typically always on.

```mermaid
flowchart LR
    L["Laptop<br/>with VPN client"] -->|"remote access"| G1["Office gateway"]
    B["Branch network"] --- G2["Branch gateway"]
    G2 -->|"site-to-site tunnel"| G1
    G1 --- HQ["Head office network"]
```

Two design choices matter. In **full tunnel** mode all traffic goes through the VPN, giving central inspection but extra load. In **split tunnel** mode only traffic for the private network does, which is lighter but leaves the rest of the device exposed to the local network.

A VPN does not make you anonymous. It moves your trust from the local network to the VPN operator, who can see where your traffic goes after the tunnel ends.

## Hands-on: hashes and HMAC in Python

Python's standard library lets you experiment safely. First, hashing a message and a slightly modified one shows the avalanche effect.

```python
import hashlib

a = hashlib.sha256(b"transfer 100 to alice").hexdigest()
b = hashlib.sha256(b"transfer 900 to alice").hexdigest()
print(a)
print(b)
print(len(hashlib.sha256(b"a").digest()), len(hashlib.sha256(b"a" * 10000).digest()))
```

```text
766e90601b2e01f7c7a633d6368a07a53315cd82632455ed1df9e4d60fb70e89
eb9535686c306af9c27094fd36a172732df9ef611261152059e8352707a38bdd
32 32
```

One changed character gives a completely different digest, and both short and long inputs give 32 bytes. Now add a secret key with HMAC.

```python
import hashlib
import hmac

key = b"shared-demo-key"
msg = b"transfer 100 to alice"
tag = hmac.new(key, msg, hashlib.sha256).hexdigest()

def verify(key, msg, tag):
    expected = hmac.new(key, msg, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, tag)

print(verify(key, msg, tag))
print(verify(key, b"transfer 900 to alice", tag))
print(verify(b"wrong-key", msg, tag))
```

```text
True
False
False
```

The tag is valid only for the exact message and the exact key. Never use a fixed demo key like this in real systems; real keys are random and kept secret.

## Storing passwords properly

One of the most common uses of hashing is storing passwords. A service should never keep the password itself, only a digest. At login it hashes what you typed and compares.

A fast hash such as plain SHA-256 is a poor choice here, because attackers can try billions of guesses per second against a stolen database. Two defences help. A **salt** is a random value stored with each hash, so identical passwords produce different digests and precomputed tables are useless. A **key derivation function** is deliberately slow, repeating its work many times to make each guess expensive.

```python
import hashlib
import os

password = b"correct horse"
salt = os.urandom(16)
digest = hashlib.pbkdf2_hmac("sha256", password, salt, 200_000)
again = hashlib.pbkdf2_hmac("sha256", password, salt, 200_000)
other = hashlib.pbkdf2_hmac("sha256", password, os.urandom(16), 200_000)
print(len(digest), digest == again, digest == other)
```

```text
32 True False
```

The same password and salt give the same result, while a different salt gives a different one. In real projects, prefer a well-maintained password hashing library and follow current guidance on cost settings, rather than choosing numbers yourself.

## Common mistakes

- **Calling a hash "encryption".** A hash cannot be reversed and has no key. Use encryption when you need the data back, and hashing when you need to compare or verify.
- **Trusting the padlock as proof of honesty.** A valid certificate shows a protected connection to a named domain, not a trustworthy owner. Check the domain name carefully.
- **Ignoring certificate warnings.** Expired or mismatched certificates break the guarantee of who you are talking to. Fix the cause, such as renewing a certificate or correcting a clock.
- **Storing passwords with a plain fast hash or no salt.** Use a salted, slow key derivation function from a vetted library.
- **Believing a VPN makes you anonymous.** It shifts trust to the VPN operator and protects only the tunnelled portion of the path.

## Quick check

1. Why do protocols such as TLS use both asymmetric and symmetric encryption?

   **Answer:** Asymmetric cryptography helps agree on a secret but is slow. Symmetric encryption is fast for bulk data. TLS uses the first to set up a session key and the second to encrypt the data.

2. Why can't an attacker simply replace a message and its plain SHA-256 hash, if you use HMAC instead?

   **Answer:** With a plain hash, anyone can recompute the digest for altered data. HMAC needs a secret key, which the attacker lacks, so they cannot produce a valid tag.

3. What does a certificate authority contribute to the TLS handshake?

   **Answer:** It signs a certificate binding a domain name to a public key. The client checks the signature chain against its trust store.

4. What is the difference between a remote-access VPN and a site-to-site VPN?

   **Answer:** A remote-access VPN connects one device to a network using client software. A site-to-site VPN connects two networks through gateways, with no software on ordinary devices.

## Key takeaways

- Security goals are confidentiality, integrity and authentication; different tools provide different goals.
- Symmetric encryption is fast but needs a shared key; asymmetric encryption uses a key pair and helps with key exchange but is slow.
- Real protocols are hybrid: asymmetric steps set up a temporary session key, and symmetric encryption protects the data.
- A hash is a one-way fixed-size fingerprint, not encryption. HMAC adds a secret key so only key holders can create valid tags.
- Digital signatures and certificates, backed by certificate authorities and a chain of trust, tie public keys to identities.
- The TLS handshake negotiates options, authenticates the server, derives session keys and then protects application data.
- VPNs use tunnelling to build protected paths: remote-access for individual devices, site-to-site for joining networks.
