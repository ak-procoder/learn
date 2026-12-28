---
title: "Cost Management and FinOps"
summary: "Explain what drives a cloud bill, estimate costs with a small program, right-size resources, choose between purchasing models, and apply the FinOps cycle to keep spending under control."
duration: 15
order: 14
---

# Cost Management and FinOps

The cloud turns infrastructure from a one-time purchase into a running meter. That is wonderful for flexibility and dangerous for budgets, because anyone with the right permissions can start spending money in seconds. Teams that treat cost as an engineering topic, measured and improved like performance, spend far less than teams that open the invoice once a month and hope for the best. This lesson gives you that discipline, which is called FinOps.

## What you will learn

- Identify the four main drivers of a cloud bill: compute, storage, data transfer and requests.
- Use tags to attribute every cost to a team, project and environment.
- Right-size resources using measured utilisation, and work through an example.
- Compare on-demand, committed and interruptible capacity and say when each fits.
- Set budgets and alerts that warn you before spending becomes a surprise.
- Describe the FinOps cycle of inform, optimise and operate, and run a simple cost estimator in Python.

## Why cloud bills surprise people

In a data centre you buy servers up front. Once they are installed, running one more experiment costs almost nothing extra. In the cloud the situation reverses. Nothing is bought up front, but almost everything is metered: every running machine, every stored gigabyte and every network transfer adds to the bill. A resource keeps costing money for as long as it exists, whether or not anyone uses it.

This creates a common failure pattern. An engineer starts a large machine to test something, gets distracted and leaves it running. A team stores logs forever because deleting them feels risky. A data pipeline copies information between regions thousands of times a day. None of these are mistakes in the technical sense, since the system works. They are mistakes of visibility: nobody saw the cost until the invoice arrived.

Cost management is therefore mostly about making spending visible, attributable and adjustable. The pricing details differ between providers and change over time, but the structure is stable. The next sections walk through that structure, and every number in this lesson is a made-up round value used only to show the reasoning. Never treat them as real prices.

## The four meters: compute, storage, transfer and requests

Almost every service charges along a small set of dimensions. **Compute** is the time that virtual machines, containers or functions spend running, usually scaled by how large they are. **Storage** is how much data you keep and for how long, often priced differently by how quickly you need to read it back. **Data transfer** is the amount of data that moves across a network boundary. **Requests** are the number of operations, such as reads and writes to a storage service or calls to an API.

---

Different services emphasise different meters. A virtual machine is mostly a compute cost. A file archive is mostly a storage cost. A video site is heavily a transfer cost. A function that runs briefly but millions of times is a request and execution cost.

A useful habit is to ask, for each part of your design, "what is the meter here, and what makes the number grow?" If a number grows with users, your costs scale with success and you need a plan. If it grows with time even when nobody uses the system, such as idle machines and old snapshots, you have waste.

The meters also interact. Moving to a bigger machine raises compute but may lower request latency, which lowers the number of machines you need elsewhere.

## Data transfer: the quiet part of the bill

Data transfer is the meter that beginners most often forget. Providers generally let data flow into the cloud cheaply or freely, but charge for data leaving it, and often for data crossing between regions or sometimes between zones. The exact rules vary by provider and service, so read the current documentation for the services you use.

The logic behind it is physical. Moving bytes across long-distance links costs the provider real capacity, and the charge also encourages you to keep chatty components close together. Because the rules differ, an architecture that looks identical on a diagram can have very different transfer costs depending on where each box is placed.

Consider a hypothetical example. An application server in one region reads a large file from storage in another region each time a user asks. Every request now includes a cross-region transfer. Moving the storage next to the server, or caching the file near users, removes most of that traffic and also makes the application faster.

---

Three habits help. Place components that talk often in the same region. Use a content delivery network or cache for popular files. Treat any design that copies large datasets repeatedly as a cost risk, and estimate it before building.

## Estimating a bill with a small program

Before building, you can estimate cost with simple arithmetic: quantity multiplied by rate for each meter. The program below does exactly that. The rates are illustrative round numbers in abstract cost units, not real prices from any provider.

```python
RATES = {
    "vm_hour": 0.10,
    "storage_gb_month": 0.02,
    "transfer_gb": 0.08,
    "million_requests": 0.40,
}
HOURS_PER_MONTH = 730

def estimate(vm_count, storage_gb, transfer_gb, requests_millions, discount=0.0):
    compute = vm_count * HOURS_PER_MONTH * RATES["vm_hour"] * (1 - discount)
    storage = storage_gb * RATES["storage_gb_month"]
    transfer = transfer_gb * RATES["transfer_gb"]
    requests = requests_millions * RATES["million_requests"]
    return {"compute": compute, "storage": storage,
            "transfer": transfer, "requests": requests}

lines = estimate(vm_count=4, storage_gb=500, transfer_gb=1000, requests_millions=50)
total = sum(lines.values())
for name, cost in lines.items():
    print(f"{name:<9} {cost:>8.2f}  {cost / total:>5.1%}")
print(f"{'total':<9} {total:>8.2f}")
```

```text
compute     292.00  72.6%
storage      10.00   2.5%
transfer     80.00  19.9%
requests     20.00   5.0%
total       402.00
```

A month is treated as 730 hours, which is roughly 8,760 hours in a year divided by twelve. The estimate takes the model of the system, four machines, 500 GB stored, 1,000 GB sent out and 50 million requests, and turns it into a breakdown. Real estimates need more lines, but the method is identical.

## Reading the estimate

The estimator prints percentages for a reason: the shape of a bill tells you where to look. The chart below plots the illustrative result.

```mermaid
pie title "Illustrative monthly bill by meter"
    "Compute" : 292
    "Storage" : 10
    "Data transfer" : 80
    "Requests" : 20
```

Compute dominates, with transfer a clear second. Storage looks tiny, which is a typical surprise: holding data is cheap compared with moving or processing it. This is why a first optimisation effort should target the largest slice, not the most interesting one. Shaving ten percent off compute beats eliminating storage entirely.

Notice also what the estimator makes possible. You can change one input and see its effect. Doubling the requests changes the total by a small amount, while doubling the transfer changes it a lot. That tells you which assumptions deserve careful measurement and which can be rough.

An estimate is only as good as its assumptions. Compare it with the real bill once the system runs. A gap between estimate and reality is useful information: it shows a traffic pattern or a service you did not model.

## Tagging and cost allocation

A bill that lists a thousand resources is useless unless you know who owns each one. A **tag** is a label, a key and value pair such as `environment = prod`, attached to a resource. Providers can then group costs by tag, which is called **cost allocation**. Google Cloud calls them labels in many places; the idea is the same.

A good tagging scheme is small and enforced. A common minimum is `owner` (a team or person who can answer questions), `environment` (development, testing or production) and `project` (the product or cost centre). The `owner` tag is the most valuable: when a mystery resource appears, you know whom to ask.

The check below finds resources that are missing required tags. It is the kind of script teams run on exported inventory lists.

```python
REQUIRED = {"owner", "environment", "project"}

resources = [
    {"id": "vm-101", "tags": {"owner": "web-team", "environment": "prod", "project": "shop"}},
    {"id": "vm-102", "tags": {"owner": "web-team"}},
    {"id": "bucket-7", "tags": {}},
]

for r in resources:
    missing = sorted(REQUIRED - r["tags"].keys())
    status = "ok" if not missing else "missing " + ", ".join(missing)
    print(f"{r['id']}: {status}")
```

```text
vm-101: ok
vm-102: missing environment, project
bucket-7: missing environment, owner, project
```

Tags only work when applied consistently, so mature teams enforce them through policy or infrastructure as code rather than reminders. Some costs, such as shared networking, cannot be tagged to one team and need an agreed rule for splitting them.

## Right-sizing: matching resources to demand

**Right-sizing** means choosing resource sizes that fit the real workload. People overprovision for understandable reasons: nobody wants the system to slow down, resizing feels risky, and in a data centre extra capacity was already paid for. In the cloud, every unused core still costs money.

The method is simple. Measure utilisation over a representative period, including the busiest times. Compare the peak demand with what you provisioned. Pick the smallest size that still keeps peak utilisation below a comfortable ceiling, often leaving headroom so a sudden spike does not cause trouble. Make the change, then watch metrics to confirm that performance is unchanged.

Two cautions matter. First, use the peak or a high percentile, not the average. A server that averages ten percent but spikes to ninety percent every night is not oversized. Second, look at memory and network as well as processor use, since a machine can be idle on one dimension and saturated on another.

Right-sizing also covers more than virtual machines. Databases with unused capacity, disks larger than needed, and idle load balancers are all candidates. Switching off development environments overnight is the simplest and often the largest saving of all.

## A worked right-sizing example

This is a hypothetical fleet with illustrative numbers. Two web servers each have 8 vCPUs (virtual processors) but peak at 30 percent utilisation. A batch server with 8 vCPUs peaks at 95 percent. The rule is to keep peak utilisation at or below 60 percent after resizing. The rate is 0.05 cost units per vCPU-hour, over 730 hours.

```python
SIZES = [1, 2, 4, 8]
RATE_PER_VCPU_HOUR = 0.05  # illustrative cost units
HOURS = 730
TARGET_PEAK = 0.60

fleet = [
    {"name": "web-1", "vcpu": 8, "peak_pct": 30},
    {"name": "web-2", "vcpu": 8, "peak_pct": 30},
    {"name": "batch", "vcpu": 8, "peak_pct": 95},
]

total_saving = 0
for vm in fleet:
    busy_vcpus = vm["vcpu"] * vm["peak_pct"] / 100
    fits = (s for s in SIZES if busy_vcpus / s <= TARGET_PEAK)
    new_size = next(fits, vm["vcpu"])
    saving = (vm["vcpu"] - new_size) * RATE_PER_VCPU_HOUR * HOURS
    total_saving += saving
    print(f"{vm['name']}: {vm['vcpu']} -> {new_size} vCPU, saves {saving:.2f}")
print(f"total monthly saving: {total_saving:.2f}")
```

```text
web-1: 8 -> 4 vCPU, saves 146.00
web-2: 8 -> 4 vCPU, saves 146.00
batch: 8 -> 8 vCPU, saves 0.00
total monthly saving: 292.00
```

Each web server uses 2.4 vCPUs at peak (30 percent of 8). A 4 vCPU machine would run at 60 percent, which meets the rule, while 2 vCPUs would be overloaded. The batch server is correctly left alone, because it is busy. The fleet cost 876 units before and 584 after, a saving of about one third, without touching the busy workload.

## Capacity purchasing models

Providers sell the same capacity in several ways, trading flexibility against price. These are concepts; names and exact terms vary by provider.

**On-demand** capacity is the default. You start and stop resources whenever you like and pay for the time used. It is the most flexible and, per hour, usually the most expensive.

**Committed** capacity (often called reserved instances, savings plans or committed use) means you promise to use a certain amount for a fixed period, such as one or three years, in return for a lower rate. The risk is paying for capacity you stop needing.

**Interruptible** capacity (called spot, preemptible or similar) is spare capacity sold at a discount. The catch is that the provider can reclaim it with short notice. It suits work that can be stopped and restarted without harm.

```mermaid
flowchart TD
    A["Workload"] --> B{"Steady and<br/>predictable?"}
    B -->|"Yes"| C["Commit for the baseline"]
    B -->|"No"| D{"Can it tolerate<br/>interruption?"}
    D -->|"Yes"| E["Use interruptible capacity"]
    D -->|"No"| F["Use on-demand"]
```

Read the flowchart from the top. Commit only to the floor you are sure to use, cover spikes with on-demand, and send fault-tolerant batch jobs to interruptible capacity. A mixed approach usually beats any single model. Commit after right-sizing, not before, so you do not lock in an oversized machine.

## Budgets and alerts

A **budget** is a spending target for a scope, such as an account, a project or a tag. An **alert** notifies people when actual or forecast spending crosses a threshold. Providers offer both as built-in features, and some can trigger automated actions.

---

Good alerts have a few properties. They exist at several thresholds, for example when half of the budget is used, then most of it, then all of it, so that the first message arrives with time to act. They include **forecast** alerts, which warn that spending is on course to exceed the budget even if it has not yet. They go to a real destination that someone reads, such as a team channel, not to an inbox nobody monitors.

Budgets do not usually stop spending by themselves. A budget alert is a smoke detector, not a sprinkler. If you need hard limits, for example in a learning account, check what automated actions your provider supports, and remember that shutting down resources automatically can itself cause outages.

Also set up anomaly detection if your provider offers it. It flags sudden unusual changes, such as a cost that tripled overnight, even when the total is still under budget. Pair every alert with an owner and a known first step, so the response to a warning is a checklist, not a debate.

## The FinOps cycle

**FinOps** (financial operations) is the practice of bringing engineering, finance and business teams together to manage cloud spending. The central idea is shared accountability: the people who create costs, the engineers, can see and influence them. The work runs in a repeating cycle of three phases.

```mermaid
flowchart LR
    A["Inform<br/>visibility, tags,<br/>reports, budgets"] --> B["Optimise<br/>right-size, commit,<br/>remove waste"]
    B --> C["Operate<br/>policies, reviews,<br/>automation"]
    C --> A
```

**Inform** gives everyone an accurate view: tagged resources, dashboards, allocation of shared costs and forecasts. You cannot improve what you cannot see. **Optimise** acts on what you learned: right-sizing, choosing purchasing models, deleting unused resources and improving architecture. **Operate** makes the gains stick through policies, regular reviews and automation, such as tag enforcement and schedules that shut down development environments at night. The cycle then restarts with fresh data.

Notice that the arrow from Operate back to Inform matters most. Costs drift as systems change, so optimisation is never finished. Teams that optimise once and stop usually find spending has crept back within a few months.

A useful measure to track in the Inform phase is a **unit cost**: the cost per business outcome, such as per order or per thousand users. A total bill that rises while unit cost falls is healthy growth, not a problem.

## Common mistakes

- **Optimising before measuring.** Guessing leads to resizing the wrong things. Collect utilisation and cost data first, then target the biggest slices.
- **Sizing for the average.** Averages hide spikes. Use peaks or high percentiles, and verify after the change.
- **Committing too early.** A long commitment on an oversized or temporary workload locks in waste. Right-size first and commit only to the steady baseline.
- **Forgetting data transfer and leftovers.** Cross-region traffic, old snapshots, unattached disks and idle load balancers keep billing quietly. Review them regularly.
- **Untagged resources.** Without an owner and a project, nobody takes responsibility. Enforce tags at creation.

## Quick check

1. Which four meters drive most cloud bills?

**Answer:** Compute, storage, data transfer and requests.

2. Why should right-sizing use peak utilisation instead of the average?

**Answer:** Averages hide spikes. A server with a low average but a high peak can still be fully used at busy times, so shrinking it based on the average would cause slowdowns.

3. In the worked example, why was the batch server left at 8 vCPUs?

**Answer:** Its peak was 95 percent, so a smaller size would exceed the 60 percent peak target. No size below the current one fit.

4. When is interruptible capacity a good choice?

**Answer:** For work that can safely be stopped and restarted, such as batch processing, because the provider may reclaim the capacity at short notice.

5. What are the three phases of the FinOps cycle?

**Answer:** Inform, optimise and operate, repeated continuously.

## Key takeaways

- Cloud costs are metered continuously, so visibility is the first requirement.
- Compute, storage, data transfer and requests are the four meters; know which one dominates your system.
- Data transfer, especially leaving the provider or crossing regions, is the most commonly overlooked cost.
- Tags such as owner, environment and project make costs attributable and enforce accountability.
- Right-size from measured peak demand, then commit to the steady baseline, cover spikes on demand and use interruptible capacity for restartable work.
- Budgets and forecast alerts are warnings, not brakes; assign an owner and a first response.
- FinOps is a loop of inform, optimise and operate, and tracking unit cost shows whether growth is efficient.
