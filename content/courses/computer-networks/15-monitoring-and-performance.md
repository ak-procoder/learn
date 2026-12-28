---
title: "Network Monitoring and Performance"
summary: "Choose the right metrics, set baselines and alerts, understand SNMP, logs, flows and QoS, and calculate bandwidth-delay product and capacity needs."
duration: 20
order: 15
---

# Network Monitoring and Performance

A network that works today may not work tomorrow, and often nobody notices until users complain. Monitoring turns the network from a black box into something you can measure, so you spot trouble early, prove where it lives and plan growth before it hurts. Performance work then asks a harder question: not just "is it up?" but "is it good enough, and why not?"

## What you will learn

- Name the six core measurements and say what each one tells you.
- Build a baseline and turn it into sensible alert thresholds.
- Describe how SNMP, logs and flow records collect different kinds of evidence.
- Explain QoS in simple terms: classification, queueing and shaping.
- Calculate a bandwidth-delay product and use it to explain slow transfers.
- Outline a basic capacity planning process.

## Why measure at all

You cannot improve or defend what you cannot see. Without measurements, a complaint such as "the network feels slow" gives you nothing to compare against. With measurements, you can say: latency to the server doubled at 9:00 and utilization on the uplink hit its ceiling.

Monitoring has three jobs. First, **detection**: learn about failures and degradation before users do. Second, **diagnosis**: provide evidence for the troubleshooting method from the previous lesson, such as when a problem began and which links were involved. Third, **planning**: show trends so you can add capacity or change design ahead of need.

There are two broad styles. **Active monitoring** generates test traffic, such as pings or sample web requests, and measures the result. It shows what a user would experience. **Passive monitoring** observes real traffic and device counters without adding any. It shows what is actually happening, but says nothing about paths that carry no traffic.

Good monitoring uses both. Active checks tell you whether a service is reachable right now, and passive data explains why.

## The six things to measure

Most network health questions reduce to six measurements.

**Availability** is the fraction of time something is reachable and working, often written as a percentage. **Latency** is the time for a packet to travel, usually reported as round-trip time. **Throughput** is how much data actually moves per second. **Packet loss** is the share of packets that never arrive. **Errors** are damaged frames or discards counted by interfaces. **Utilization** is how much of a link's capacity is in use.

These are related but different. A link can have low utilization and still have terrible latency if a wireless signal is poor. A link can have excellent throughput and also high latency, as on a long satellite path. Always ask which measurement matches the user's complaint: a video call cares about latency, jitter and loss; a large download cares about throughput.

**Jitter** is the variation in latency from packet to packet. Real-time voice and video suffer from jitter even when the average latency is fine.

```mermaid
mindmap
  root(("Network health"))
    Availability
      "Is it up?"
    Latency
      "How long?"
      "Jitter"
    Throughput
      "How much per second?"
    Loss
      "Packets dropped"
    Errors
      "Bad frames"
    Utilization
      "Share of capacity"
```

The map groups the questions you can ask. Treat each branch as one question to answer with a number and a history.

## Baselines: knowing what normal looks like

A single number means little without context. Is 35 ms latency good? It depends on the path. Is 70 percent utilization worrying? It depends on whether that is the usual afternoon peak.

A **baseline** is a record of normal behaviour over a representative period, including daily and weekly patterns. An office network is quiet at night, busy at the start of work, and different on weekends. Measure across at least a full cycle so ordinary peaks are not mistaken for faults.

You use the baseline in two ways. During an incident, comparing current values to the baseline immediately shows what changed. And for alerting, it tells you what an abnormal value is.

A simple statistical approach is to compute the average and the spread, then alert when a value goes well beyond them. The snippet below shows the idea with sample latency numbers in milliseconds.

```python
import statistics

baseline = [12, 13, 12, 14, 13, 12, 15, 13, 12, 14, 13]
mean = statistics.mean(baseline)
spread = statistics.pstdev(baseline)
limit = mean + 3 * spread
print("mean %.1f ms, alert above %.1f ms" % (mean, limit))

for sample in [13, 14, 90]:
    if sample > limit:
        print("ALERT: latency", sample, "ms")
```

```text
mean 13.0 ms, alert above 15.9 ms
ALERT: latency 90 ms
```

The 90 ms reading stands out clearly against this baseline. Real systems use richer methods, but the logic is the same: normal first, then deviation.

## Alerting thresholds

An **alert** is a message sent to a human when a condition needs attention. Poor alerts are worse than none. If a system sends dozens of messages a day that mean nothing, people learn to ignore it, and the one real alarm is lost in the noise. This is called **alert fatigue**.

Good alerting follows some principles. Alert on conditions that need action, not every fluctuation. Use two levels: a **warning** for "look soon" and a **critical** for "act now". Require a condition to persist for a short time, for example several minutes, so a brief spike does not wake someone. Tie alerts to user impact where possible, such as a service being unreachable, rather than only internal counters.

Choose thresholds from the baseline and from service goals. A link that normally peaks at 40 percent might warn at 70 percent and become critical at 90 percent. A fixed number from a textbook is only a starting guess.

---

Every alert should come with context: what is wrong, where, since when, and what to check first. Review alerts regularly. If an alert is never acted on, delete or tune it.

```mermaid
stateDiagram-v2
    [*] --> OK
    OK --> Warning: "Metric above warning level"
    Warning --> Critical: "Persists or worsens"
    Warning --> OK: "Returns to normal"
    Critical --> OK: "Fixed and confirmed"
```

The diagram shows alert states as a lifecycle. Notice that an alert should return to OK when the problem is resolved, and that the system moves to critical only after the condition persists.

## SNMP: asking devices how they are doing

**SNMP** (Simple Network Management Protocol) is a standard way to collect information from network devices such as routers, switches and printers. A **manager** (the monitoring system) talks to an **agent**, a small service running on each device.

Each measurable item is identified by an **object identifier** (OID), a dotted number path in a tree. The definitions of these objects are collected in a **MIB** (management information base). For example, there are standard objects for interface speed, bytes received, errors and operational status.

The manager usually **polls**: it asks each device for values at regular intervals, such as every minute. Devices can also send an unsolicited message called a **trap** (or notification) when an event happens, such as a link going down. Polling gives regular history for graphs; traps give instant notice.

```mermaid
sequenceDiagram
    participant M as "Manager"
    participant A as "Agent on switch"
    M->>A: "GET interface byte counter"
    A-->>M: "Counter value"
    Note over M,A: "Repeat each interval"
    A->>M: "Trap: link down"
```

Read it as a routine conversation with an occasional interruption. Most SNMP data comes from polling, and traps add speed.

Security matters. Older SNMP configurations use shared community strings sent in clear text. Use the version that supports authentication and encryption, restrict which systems may query devices, and avoid well-known default strings.

## Turning counters into rates

Many SNMP values are **counters**: numbers that only grow, such as the total bytes sent since the device started. A counter on its own says little. To get a rate, read it twice and divide the change by the time between readings.

Suppose an interface counter reads one billion bytes, and 60 seconds later it reads 1.45 billion. The difference is 450 million bytes in a minute. Multiply by 8 to get bits and divide by the time:

```python
first_reading = 1_000_000_000
second_reading = 1_450_000_000
seconds_between = 60
link_speed_bps = 100_000_000

bits_sent = (second_reading - first_reading) * 8
rate_bps = bits_sent / seconds_between
print("rate: %.1f Mbit/s" % (rate_bps / 1e6))
print("utilization: %.0f%%" % (100 * rate_bps / link_speed_bps))
```

```text
rate: 60.0 Mbit/s
utilization: 60%
```

Two pitfalls. Counters have a maximum value and **wrap** back to zero, so monitoring tools must handle a reading that is smaller than the last. And polling gives an average over the interval: a burst lasting a few seconds can be invisible in one-minute averages while still hurting users.

## Logs and events

Devices and servers also write **logs**: timestamped text records of events, such as an interface going down, a login failure, a firewall rule matching or a DHCP address being given out. **Syslog** is the common standard for sending log messages from devices to a central collector.

Logs answer "what happened, and when?" where counters answer "how much?". They are essential for diagnosis. If users lost connectivity at 10:14, the logs may show a switch port flapping at 10:14, a clue no graph would give.

Collecting logs in one place matters for three reasons. You can search across many devices at once. Records survive even if a device fails or is tampered with. And you can correlate events: a power event on one device followed by routing changes on another.

For this to work, device clocks must agree. Use a time synchronization service so that timestamps from different systems can be lined up; otherwise correlation becomes guesswork.

Each log message has a **severity**, from debugging detail up to emergencies. Choose what to keep carefully. Logging everything fills storage and hides signals, while logging too little leaves gaps when you need evidence. Also remember that logs can contain sensitive data, so protect access and set a retention period.

## Flow records

Counters tell you a link is busy, but not who is using it. **Flow records** fill that gap. A **flow** is a set of packets that share key properties, typically source and destination address, source and destination port, and protocol. A router or switch summarizes each flow into one record with packet and byte counts and start and end times, then exports it to a **collector**.

NetFlow, IPFIX and sFlow are technologies and standards for exporting this kind of data; they differ in detail, for example whether they summarize every flow or sample packets, but the concept is the same.

Flow data answers questions such as: which hosts send the most traffic, which applications dominate, where is the traffic going, and is a device suddenly talking to unusual destinations. It is excellent for finding the "top talker" behind a saturated link and for spotting security anomalies.

It does not contain packet contents. That makes it far smaller and less privacy-sensitive than packet capture, and practical to keep for long periods. The trade-off is detail: you learn who talked to whom and how much, not what was said.

| Source | Answers | Detail |
|---|---|---|
| SNMP counters | How much, how busy? | Per interface totals |
| Logs | What happened, when? | Individual events |
| Flow records | Who talks to whom? | Per conversation summary |
| Packet capture | What exactly was sent? | Every packet |

## QoS: why some traffic needs priority

When a link has spare capacity, every packet gets through quickly. When it is full, packets queue, and if the queue overflows, packets are dropped. **Quality of Service** (QoS) is a set of techniques that decide whose packets wait or get dropped first, so important traffic stays usable during congestion.

Why does it matter? Different applications need different things. A voice call tolerates little delay and jitter but needs little bandwidth. A large file transfer needs bandwidth but does not mind delay. If a transfer fills a queue, voice packets wait behind it and the call becomes choppy. QoS lets the voice packets go first.

QoS does not create bandwidth. It divides what exists. If a link is permanently overloaded, QoS only chooses who suffers; the real fix is more capacity or less demand. It also works only where it is configured: a priority marking set on your network is often ignored once packets enter the public internet.

QoS has three basic steps: classify traffic, queue it according to its class, and optionally shape or limit the rate.

```mermaid
flowchart LR
    A["Incoming packets"] --> B["Classify and mark"]
    B --> C["Queues by class"]
    C --> D["Scheduler"]
    D --> E["Outgoing link"]
```

Read it left to right: packets are sorted by class, wait in separate queues, and a scheduler decides which queue is served next.

## Classification, queueing and shaping

**Classification** identifies what kind of traffic a packet belongs to, using properties such as port, protocol, address, or an existing marking. The device then **marks** the packet, commonly by setting a field in the IP header called DSCP, so later devices can treat it accordingly without repeating the analysis.

**Queueing** decides the service order. A plain first-in-first-out queue treats everything equally. A **priority queue** always serves the urgent class first, which is excellent for voice but can starve other classes if urgent traffic never stops. **Weighted fair queueing** and similar schemes give each class a guaranteed share of the link and let unused share be borrowed.

**Shaping** smooths traffic to a configured rate by holding extra packets in a buffer and releasing them steadily. **Policing** instead drops or re-marks packets that exceed the rate. An analogy: shaping is a bouncer making people wait in a line; policing is turning them away.

Shaping adds delay but avoids loss; policing adds no delay but causes drops. Shaping is typical when you send into a slower link, such as a branch connection with a contracted rate, so your own device controls who waits instead of the provider dropping packets at random.

## Bandwidth-delay product

Why can a fast link still give slow downloads? Part of the answer is the **bandwidth-delay product** (BDP): bandwidth multiplied by round-trip time. It is the amount of data that is "in flight" on the path when the sender is transmitting at full speed.

Think of a pipe. Bandwidth is how wide it is, delay is how long it is, and BDP is the volume of water the pipe holds. To keep the pipe full, the sender must keep sending without waiting for acknowledgements until that much data is outstanding.

TCP limits how much data may be unacknowledged using its window. If the window is smaller than the BDP, the sender stops and waits with the pipe partly empty, so throughput is limited to roughly **window divided by round-trip time**.

**Worked example.** A link has 100 Mbit/s bandwidth and a 40 ms round-trip time.

```python
bandwidth_bps = 100_000_000
rtt_s = 0.040
bdp_bits = bandwidth_bps * rtt_s
print("BDP:", bdp_bits / 8 / 1000, "kB")

window_bytes = 65_535
max_bps = window_bytes * 8 / rtt_s
print("Window-limited rate: %.1f Mbit/s" % (max_bps / 1e6))
print("Utilization: %.1f%%" % (100 * max_bps / bandwidth_bps))
```

```text
BDP: 500.0 kB
Window-limited rate: 13.1 Mbit/s
Utilization: 13.1%
```

The pipe holds 500 kB, but a 65,535-byte window allows only about 13 percent of it. The link is fast, yet one connection cannot use it. Operating systems avoid this by scaling the window and tuning buffers automatically, and applications can open several connections. The lesson stays: long, fat paths need large windows, and latency matters as much as bandwidth.

## Capacity planning

**Capacity planning** is predicting when current resources will no longer be enough, so you add capacity before users feel the lack. It is monitoring data turned into decisions.

A practical process has five steps. First, collect utilization history for links, devices and services, focusing on peaks rather than averages, since users suffer at the busiest moment. Second, find the trend: is demand growing steadily, in seasonal waves or in sudden steps? Third, project forward and compare with capacity, agreeing a headroom target so that normal peaks use only part of the link. Fourth, factor in planned changes, such as new offices, new applications, backups or video. Fifth, act: upgrade links, rebalance traffic, apply QoS, or reduce demand through caching and compression.

Headroom matters because traffic is bursty. A link averaging half its capacity may still overflow during bursts, causing delay and loss. Many teams choose to plan an upgrade well before sustained peak utilization nears full.

```mermaid
flowchart LR
    A["Measure peak<br/>utilization"] --> B["Find the trend"]
    B --> C["Project demand"]
    C --> D{"Below headroom<br/>target?"}
    D -->|"Yes"| A
    D -->|"No"| E["Plan upgrade or<br/>other change"]
    E --> A
```

The loop never ends: after each change you measure again. Capacity planning is only as good as its data, which is why baselines and long-term history are worth keeping.

## Common mistakes

- **Monitoring only whether devices are up.** A device can respond to ping while users suffer from loss or latency. Measure the user-facing metrics as well.
- **Using averages alone.** Averages hide bursts and peaks. Look at maximums and percentiles over short intervals.
- **Alerting on everything.** Too many alerts cause fatigue. Alert on actionable conditions with persistence and clear severity.
- **Believing QoS adds bandwidth.** It only decides who waits when the link is full. A chronically overloaded link needs capacity.
- **Ignoring clock sync and counter wrap.** Unsynchronized clocks ruin log correlation, and unhandled counter wrap produces false spikes or negative rates.

## Quick check

1. What is the difference between a baseline and a threshold?

   **Answer:** A baseline records normal behaviour over time. A threshold is a limit chosen, usually using the baseline, at which an alert is triggered.

2. Which source would you use to find out which host is filling a saturated link: SNMP counters or flow records?

   **Answer:** Flow records. Counters show how busy the link is, but flows show who is talking to whom and how much.

3. Compute the BDP for 50 Mbit/s and a 100 ms round-trip time.

   **Answer:** 50,000,000 bits per second times 0.1 seconds is 5,000,000 bits, which is 625,000 bytes, about 625 kB.

4. What is the difference between shaping and policing?

   **Answer:** Shaping buffers excess packets and sends them later at the allowed rate, adding delay but avoiding loss. Policing drops or re-marks packets that exceed the rate.

## Key takeaways

- Measure availability, latency, throughput, loss, errors and utilization, and match the metric to the complaint.
- A baseline of normal behaviour makes both diagnosis and alert thresholds meaningful.
- Good alerts are actionable, tiered, persistent and documented; too many alerts cause fatigue.
- SNMP polls device counters and receives traps; logs record events; flow records summarize who talked to whom.
- QoS classifies, queues and shapes traffic to protect sensitive applications; it divides bandwidth but does not create it.
- BDP is bandwidth times round-trip time, and a window smaller than the BDP limits throughput.
- Capacity planning projects peak demand against headroom so upgrades happen before users suffer.
