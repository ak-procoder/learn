---
title: "IP Addressing and Subnetting"
summary: "Read and write IPv4 addresses with CIDR notation, work out the network, broadcast and usable host range of any subnet, and explain why NAT and IPv6 exist."
duration: 15
order: 5
---

# IP Addressing and Subnetting

Every device that talks over the internet needs an address, just as every house needs one before the mail can arrive. IP addresses are more than labels, though: their structure tells routers where to send traffic without knowing about every device on Earth. Learning to read that structure, and to carve a big block of addresses into smaller networks, is one of the most useful practical skills in networking.

## What you will learn

- Describe how a 32-bit IPv4 address is written and how it splits into a network part and a host part
- Read subnet masks and CIDR prefixes such as /24 and convert between them
- Calculate the network address, broadcast address and usable host range for any subnet
- Divide a larger network into equal smaller subnets
- Explain why private addresses and NAT exist and how a NAT router rewrites traffic
- Recognise an IPv6 address and explain what problem it solves

## What an IPv4 address really is

An **IPv4 address** is a single 32-bit number. Humans do not enjoy reading 32 ones and zeros, so we cut the number into four groups of 8 bits, called **octets**, and write each octet as a decimal number from 0 to 255 separated by dots. This is called dotted-decimal notation.

The address 192.168.10.77 is really this bit pattern:

```text
11000000.10101000.00001010.01001101
  192   .  168   .   10   .   77
```

Because there are 32 bits, there are 2^32 possible addresses, which is a little over four billion. That sounds like plenty until you count phones, laptops, servers and sensors. The shortage is the reason NAT and IPv6, covered later in this lesson, exist.

A common confusion: the dots are only for people. Routers see one 32-bit value. Whenever the dotted form feels confusing, convert the octet you care about into binary and think in bits.

## Network bits and host bits

Postal addresses work in layers: country, city, street, house number. An IP address does the same in two layers. The first part identifies the **network** (which street) and the remaining part identifies the **host** (which house on that street).

Why split it? Scale. A router in another country does not need to remember your laptop. It only needs to know "everything starting with this network part goes toward that provider." Thousands of devices collapse into one routing entry.

All devices that share the same network part sit in one network and can reach each other directly, without a router. To reach a different network, a device sends its traffic to a **default gateway**, which is the router on its own network.

```mermaid
flowchart LR
    A["IPv4 address<br/>32 bits"] --> B["Network part<br/>first N bits"]
    A --> C["Host part<br/>remaining 32 - N bits"]
    B --> D["Same for every device<br/>on this network"]
    C --> E["Unique per device<br/>on this network"]
```

Read the diagram from left to right: one address is cut at a boundary into two parts. The big question is where the boundary falls, and that is exactly what a subnet mask answers.

## Subnet masks

A **subnet mask** is a 32-bit pattern that marks the boundary. Where the mask has a 1, the matching address bit belongs to the network part. Where it has a 0, the bit belongs to the host part. The ones always come first, then the zeros.

The mask 255.255.255.0 in binary is 24 ones followed by 8 zeros. So the first 24 bits are the network and the last 8 bits are the host.

To find which network an address belongs to, a device performs a bitwise AND between the address and the mask. AND keeps a bit only if both inputs are 1, so every host bit becomes 0 and the network bits survive. The result is the **network address**.

```text
Address   11000000.10101000.00001010.01001101   192.168.10.77
Mask      11111111.11111111.11111111.11000000   255.255.255.192
AND       11000000.10101000.00001010.01000000   192.168.10.64
```

Devices use this calculation constantly. When your computer wants to send a packet, it ANDs the destination with its own mask. If the result equals its own network address, the target is local and the packet goes straight out. If not, it goes to the default gateway.

## CIDR notation

Writing both an address and a long mask is clumsy. **CIDR** (Classless Inter-Domain Routing) notation shortens the mask to a slash and the count of network bits: 192.168.10.0/24 means "the first 24 bits are the network."

Early IP used rigid classes (A, B, C) with fixed boundaries at 8, 16 and 24 bits. That wasted addresses: an organization that needed 300 addresses had to take a block of 65,536. CIDR lets the boundary fall at any bit, so blocks fit the real need.

| CIDR | Subnet mask | Host bits | Total addresses | Usable hosts |
|------|-------------|-----------|-----------------|--------------|
| /8 | 255.0.0.0 | 24 | 16,777,216 | 16,777,214 |
| /16 | 255.255.0.0 | 16 | 65,536 | 65,534 |
| /24 | 255.255.255.0 | 8 | 256 | 254 |
| /26 | 255.255.255.192 | 6 | 64 | 62 |
| /30 | 255.255.255.252 | 2 | 4 | 2 |

The pattern: with h host bits there are 2^h addresses in the block. The bigger the prefix number, the smaller the network. Learners often flip this and think /30 is bigger than /8. Remember that the number counts network bits, so more network bits leave fewer host bits.

## Network, broadcast and usable hosts

Inside every ordinary subnet, two addresses are reserved. The **network address** has all host bits set to 0 and names the subnet itself. The **broadcast address** has all host bits set to 1 and means "every device on this subnet." Neither can be assigned to a single device.

So the usable host count is 2^h minus 2. A /24 has 8 host bits, so 256 minus 2 gives 254 usable addresses. The first usable address is the network address plus one, and the last usable address is the broadcast address minus one.

```mermaid
flowchart LR
    A["192.168.10.64<br/>network address"] --> B["192.168.10.65<br/>first usable"]
    B --> C["... 60 more hosts ..."]
    C --> D["192.168.10.126<br/>last usable"]
    D --> E["192.168.10.127<br/>broadcast"]
```

This is the /26 block from the earlier example. Notice that the block is 64 addresses long: one network address, 62 usable hosts, one broadcast address. In the next sections we will calculate blocks like this by hand.

## Worked example 1: a /26 network

Question: a laptop has the address 192.168.10.77/26. Find the network, broadcast and usable range.

**Step 1: find the block size.** A /26 leaves 32 - 26 = 6 host bits, so each block holds 2^6 = 64 addresses.

**Step 2: find the interesting octet.** The first three octets are fully network bits. Only the fourth octet is split, so we work with 77.

**Step 3: find the block that contains 77.** Blocks in the fourth octet start at 0, 64, 128 and 192. The largest start not above 77 is 64, so the network address is 192.168.10.64.

**Step 4: find the broadcast.** The block ends one before the next start (128), so the broadcast is 192.168.10.127.

**Step 5: find the usable range.** The first host is .65 and the last host is .126. That is 62 usable hosts.

This "block size" shortcut gives the same answer as the binary AND shown earlier. Use binary when you want to see why it works, and block sizes when you want speed.

## Worked example 2: a /20 network

Question: a server has the address 172.16.37.200/20. Find the network, broadcast and usable range.

**Step 1: block size.** A /20 leaves 12 host bits, so 4,096 addresses per block.

**Step 2: find the split octet.** 20 bits means two full octets (16 bits) plus 4 bits of the third octet. The mask is 255.255.240.0, so the third octet is the interesting one.

**Step 3: block size in that octet.** 256 - 240 = 16. Third-octet blocks start at 0, 16, 32, 48 and so on.

**Step 4: pick the block.** The third octet is 37. The largest multiple of 16 not above 37 is 32. The network address is 172.16.32.0.

**Step 5: broadcast.** The next block starts at third octet 48, so this one ends at 172.16.47.255.

**Step 6: usable range.** 172.16.32.1 to 172.16.47.254, which is 4,094 hosts.

Notice the broadcast is not .255 in only the last octet: when host bits spill into the third octet, all of them become 1. Forgetting this is a classic mistake.

## Private ranges and splitting a network

Not every address is reachable from the public internet. RFC 1918 reserves three blocks for **private addresses** that anyone may use inside their own networks, and that public routers will not route.

| Block | Range | Typical use |
|-------|-------|-------------|
| 10.0.0.0/8 | 10.0.0.0 to 10.255.255.255 | Large organizations, cloud networks |
| 172.16.0.0/12 | 172.16.0.0 to 172.31.255.255 | Medium networks |
| 192.168.0.0/16 | 192.168.0.0 to 192.168.255.255 | Home and small office |

Because many networks reuse the same private blocks, two companies can both use 10.0.0.0/8 without conflict, as long as they never connect directly.

**Subnetting** means borrowing host bits to make more, smaller networks. Suppose an office has the block 10.0.0.0/24 and needs four separate networks (staff, guests, servers, cameras). Borrow 2 bits: 2^2 = 4 subnets, each now /26 with 64 addresses. The subnets are 10.0.0.0/26, 10.0.0.64/26, 10.0.0.128/26 and 10.0.0.192/26. Each borrowed bit doubles the number of subnets and halves their size.

## Checking your work with Python

The `ipaddress` module in the standard library does all this arithmetic for you. Use it to check hand calculations, never to skip learning them.

```python
import ipaddress

net = ipaddress.ip_network("192.168.10.77/26", strict=False)
print("Network:   ", net.network_address)
print("Netmask:   ", net.netmask)
print("Broadcast: ", net.broadcast_address)
hosts = list(net.hosts())
print("First host:", hosts[0])
print("Last host: ", hosts[-1])
print("Usable:    ", net.num_addresses - 2)
```

```text
Network:    192.168.10.64
Netmask:    255.255.255.192
Broadcast:  192.168.10.127
First host: 192.168.10.65
Last host:  192.168.10.126
Usable:     62
```

The argument `strict=False` lets us pass a host address (77) instead of a clean network address. Without it Python raises an error. Now split and test membership:

```python
import ipaddress

lan = ipaddress.ip_network("10.0.0.0/24")
for sub in lan.subnets(new_prefix=26):
    print(sub, "->", sub[1], "to", sub[-2])

print(ipaddress.ip_address("172.20.5.9").is_private)
print(ipaddress.ip_address("8.8.8.8").is_private)
print(ipaddress.ip_address("10.1.2.3") in ipaddress.ip_network("10.0.0.0/8"))
```

```text
10.0.0.0/26 -> 10.0.0.1 to 10.0.0.62
10.0.0.64/26 -> 10.0.0.65 to 10.0.0.126
10.0.0.128/26 -> 10.0.0.129 to 10.0.0.190
10.0.0.192/26 -> 10.0.0.193 to 10.0.0.254
True
False
True
```

The four subnets match our hand-made list, and the usable range of each is its second address to its second-to-last address.

## Why NAT exists

If private addresses are not routable on the internet, how does a laptop at 192.168.1.20 load a website? The answer is **NAT** (Network Address Translation). It was created to stretch the limited supply of public IPv4 addresses: a whole household or company can share one public address.

The device doing the work is usually the router. It has two sides. The inside interface uses a private address. The outside interface holds a public address from the internet provider. As packets cross, the router rewrites the source address so replies can find their way back.

Most home NAT is really **PAT** (Port Address Translation), also called NAT overload. Many inside devices share one public address, and the router tells their conversations apart by the source port number. Ports are covered in the next lesson; for now think of a port as a numbered doorway on a device.

NAT also has a side effect: outsiders cannot start a connection to an inside device, because the router has no table entry for it. People often call this security. It is a useful by-product, not a replacement for a firewall.

## How NAT rewrites a packet

Follow one request through a NAT router to see the translation table in action.

```mermaid
sequenceDiagram
    participant L as "Laptop<br/>192.168.1.20"
    participant R as "NAT router<br/>public 203.0.113.5"
    participant S as "Web server<br/>198.51.100.9"
    L->>R: "src 192.168.1.20:50000, dst 198.51.100.9:443"
    Note over R: "Record 192.168.1.20:50000 as 203.0.113.5:61000"
    R->>S: "src 203.0.113.5:61000, dst 198.51.100.9:443"
    S->>R: "src 198.51.100.9:443, dst 203.0.113.5:61000"
    Note over R: "Look up 61000, restore 192.168.1.20:50000"
    R->>L: "src 198.51.100.9:443, dst 192.168.1.20:50000"
```

The addresses 203.0.113.5 and 198.51.100.9 come from ranges reserved for documentation, so they are safe examples. Notice that the server only ever sees the router's public address and a translated port. The router's table entry is the memory that makes the reverse translation possible, and entries expire after a period of inactivity.

The trade-off: NAT breaks the original idea that every device can be reached directly. Peer-to-peer apps, game hosting and video calls need extra tricks to work through it.

## A short introduction to IPv6

**IPv6** solves the shortage by using 128-bit addresses, giving 2^128 possibilities, an almost unimaginable number. With so many addresses, every device can have its own globally unique one and NAT is no longer needed for address saving.

IPv6 addresses are written as eight groups of four hexadecimal digits separated by colons, such as 2001:0db8:0000:0000:0000:0000:0000:0001. Two shortcuts make them readable: drop leading zeros in a group, and replace one run of all-zero groups with a double colon. The example becomes 2001:db8::1. You may use `::` only once per address, or it would be ambiguous.

```python
import ipaddress

addr = ipaddress.ip_address("2001:db8:0:0:0:0:0:1")
print(addr.compressed)
print(addr.exploded)
print(ipaddress.ip_address("fe80::1").is_link_local)
```

```text
2001:db8::1
2001:0db8:0000:0000:0000:0000:0000:0001
True
```

Other differences: IPv6 has no broadcast (it uses multicast instead), every interface has a link-local address starting with fe80 for talking to neighbours, and a typical subnet uses a /64 prefix, leaving 64 bits for hosts. The prefix idea is the same as CIDR. IPv4 and IPv6 often run side by side on the same network, so you need to recognise both.

## Common mistakes

- **Assigning the network or broadcast address to a device.** Always skip the first and last address of a subnet. Subtract 2 when counting hosts.
- **Reading a bigger prefix as a bigger network.** A /30 is tiny and a /8 is huge. The prefix counts network bits, not hosts.
- **Assuming the broadcast always ends in .255.** It does only when the host bits cover the whole last octet. In a /26 it can be .63, .127, .191 or .255.
- **Putting devices on different subnets without a router.** Two hosts with different network parts cannot talk directly. They need a gateway between them.
- **Treating NAT as a firewall.** NAT blocks unsolicited inbound traffic as a side effect, but it does not inspect or filter traffic by policy.

## Quick check

1. How many usable host addresses does a /27 subnet have?

**Answer:** A /27 has 5 host bits, so 2^5 = 32 addresses, minus the network and broadcast addresses gives 30 usable hosts.

2. What are the network and broadcast addresses of 192.168.5.130/25?

**Answer:** A /25 has blocks of 128 in the last octet, starting at 0 and 128. The address is in the block starting at 128, so the network is 192.168.5.128 and the broadcast is 192.168.5.255.

3. Which of these is a private address: 172.15.0.1, 172.16.0.1, 192.169.1.1?

**Answer:** Only 172.16.0.1. The private range is 172.16.0.0 to 172.31.255.255, and the 192.168 block needs exactly 168 in the second octet.

4. Why does the NAT router keep a translation table?

**Answer:** Many inside devices share one public address. The table records which inside address and port belongs to each translated port, so replies can be sent back to the right device.

5. Why can an IPv6 address contain `::` only once?

**Answer:** The double colon stands for an unknown number of zero groups. With two of them you could not tell how many groups each one replaced.

## Key takeaways

- An IPv4 address is a 32-bit number written as four octets, split into a network part and a host part.
- The subnet mask or CIDR prefix marks the boundary: a device ANDs an address with the mask to find the network.
- Each subnet reserves its first address as the network address and its last as the broadcast, so usable hosts equal 2^h minus 2.
- The block-size method gives fast answers: find the block that contains the address, then read off the start, the end and the range between.
- Subnetting borrows host bits, so every borrowed bit doubles the number of subnets and halves their size.
- RFC 1918 private ranges (10/8, 172.16/12, 192.168/16) are reused everywhere, and NAT or PAT lets them share public addresses.
- IPv6 uses 128-bit addresses, which removes the shortage and the need for NAT as an address-saving tool.
