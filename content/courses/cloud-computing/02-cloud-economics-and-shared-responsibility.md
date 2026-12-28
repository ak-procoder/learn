---
title: "Cloud Economics and the Shared Responsibility Model"
summary: "Compare cloud and owned infrastructure using capital versus operating cost and utilization, and state who secures what under each service type."
duration: 15
order: 2
---

# Cloud Economics and the Shared Responsibility Model

Two questions decide most cloud projects: what will it cost, and who is responsible when something goes wrong? Teams that skip the first get surprise bills. Teams that skip the second get breaches they assumed someone else was preventing. This lesson gives you simple tools for both.

## What you will learn

- Explain the difference between capital expense and operating expense and why it matters
- Describe why utilization decides whether pay-as-you-go saves money
- Work through a cost comparison and find the break-even point
- Name the cost items that total cost of ownership includes
- State who secures what under infrastructure, platform, and software services
- Explain vendor lock-in as a trade-off, not a flaw

## Capital expense versus operating expense

A **capital expense** (often written CapEx) is money spent up front on something that lasts, such as buying servers. You pay a large amount first and then use the asset for years. An **operating expense** (OpEx) is money spent as you go to keep things running, such as a monthly bill.

Owning a data center is mostly CapEx: you buy hardware, build or rent space, and install power and cooling before serving a single user. Using the cloud is mostly OpEx: you pay for what you use, when you use it.

```mermaid
flowchart LR
    subgraph Own["Owned hardware"]
        A["Large purchase<br/>on day one"] --> B["Years of use"]
    end
    subgraph Rent["Cloud"]
        C["Small start"] --> D["Pay each period<br/>for actual use"]
    end
```

The diagram contrasts the shape of the spending. Owning front-loads cost and then looks cheap per month. Renting spreads cost evenly and tracks usage. Neither shape is automatically better. The difference matters because a large upfront purchase is a bet: you must guess your needs for several years. If the guess is too low, you run out of capacity. If it is too high, you paid for idle machines.

## Pay-as-you-go pricing

**Pay-as-you-go** means you are charged for the resources you consume, usually counted by time, amount stored, or number of requests, and you can stop at any moment without a penalty. This removes the guessing bet. You can start small, watch real usage, and adjust.

It also changes who carries risk. With owned hardware, you carry the risk of under-using it. With pay-as-you-go, the provider carries that risk, which is one reason the hourly rate for a rented server is higher than the hourly cost of an owned one that runs flat out.

Many providers also offer discounted pricing if you commit to a steady amount of use for a long period, and cheaper but interruptible capacity for jobs that can be paused. Prices and terms differ between providers and change, so this course teaches the idea rather than the numbers: you can trade flexibility for a lower rate, and the trade is worth it only when your usage is predictable.

## Why utilization matters

**Utilization** is the share of a resource's capacity that you actually use over time. A server that works at full load all day has high utilization. A server that sits idle overnight and on weekends has low utilization.

Utilization is the single most important number in cloud economics. An owned server costs about the same whether it is busy or idle, because you already bought it. A rented server costs you only while it exists. So low utilization favours renting, and high steady utilization favours owning.

Think of a car. If you drive daily to the same place, owning is cheaper than hiring a taxi each time. If you need a vehicle twice a year, hiring wins by far. The taxi charges more per trip but nothing when you do not travel.

Because demand in many businesses swings (daytime versus night, weekdays versus weekends, normal days versus sales), the cloud's ability to follow demand often lifts effective utilization. You are no longer sized for the peak all year.

## A worked cost comparison

This is an **example with made-up round numbers** to show the method. It is not real pricing. Suppose a service needs capacity equal to 10 servers at its busiest.

**Owning.** Each server costs 4,000 up front and lasts 4 years, so its purchase cost is 1,000 per year. Power, space, and support add 1,000 per server per year. Total: 2,000 per server per year, or 20,000 per year for 10 servers. It costs the same whether busy or idle.

**Renting.** A comparable cloud server costs 0.50 per hour. A year has 8,760 hours, so one server running all year costs 4,380.

Now compare two usage patterns.

**Pattern A, spiky.** The service needs 10 servers for 4 hours each day and 2 servers for the other 20 hours. That is 40 + 40 = 80 server-hours per day, or 29,200 per year, costing 14,600 per year in the cloud.

**Pattern B, steady.** The service needs 10 servers around the clock: 10 x 4,380 = 43,800 per year in the cloud.

The next section reads the results.

## Reading the results

| Pattern | Owned (per year) | Cloud (per year) | Cheaper |
|---|---|---|---|
| A: spiky, about one third utilization | 20,000 | 14,600 | Cloud |
| B: steady, full utilization | 20,000 | 43,800 | Owned |

In pattern A the owner must still buy 10 servers for the peak, so most capacity idles. The cloud customer pays only for hours used. In pattern B nothing is idle, so the owned servers earn their cost and the cloud's higher hourly rate hurts.

The **break-even point** is the utilization at which both options cost the same. Here, an owned server costs 2,000 a year and a fully used cloud server 4,380, so break-even is 2,000 / 4,380, about 46 percent. Below that, rent. Above it, owning begins to win on pure hardware cost.

Treat this as a method, not a verdict. The example ignores the staff needed to run owned hardware, discounts for committed cloud use, and the cost of buying too little. Real decisions use real quotes. The takeaway is the shape of the logic: compare cost against utilization, not just price per hour.

## Checking the arithmetic in code

You can verify the example, and try your own numbers, with a few lines of Python. Change the values to model a different situation.

```python
own_per_server_year = 4000 / 4 + 1000
servers = 10
cloud_rate = 0.50
hours_per_year = 24 * 365

own = own_per_server_year * servers
spiky_hours = (10 * 4 + 2 * 20) * 365
cloud_spiky = spiky_hours * cloud_rate
cloud_steady = servers * hours_per_year * cloud_rate
breakeven = own_per_server_year / (hours_per_year * cloud_rate)

print("own:", own)
print("cloud spiky:", cloud_spiky)
print("cloud steady:", cloud_steady)
print("break-even utilization:", round(breakeven * 100), "percent")
```

```text
own: 20000.0
cloud spiky: 14600.0
cloud steady: 43800.0
break-even utilization: 46 percent
```

The output matches the table. Notice that the code makes assumptions visible, which is useful: when someone disagrees with a result, you can discuss the inputs instead of the conclusion.

## Total cost of ownership

**Total cost of ownership** (TCO) is the full cost of running something over its life, including items that do not appear on a price list. Comparing only server prices is the classic mistake.

For owned infrastructure, TCO includes hardware, replacement parts, power, cooling, floor space, networking equipment, software licences, security, insurance, the salaries of people who maintain it all, and the cost of downtime. It also includes **opportunity cost**: what your team could have built instead of replacing disks.

For cloud, TCO includes compute, storage, data transfer out of the provider (often charged separately), support plans, the effort to design and secure the environment, monitoring tools, training, and the cost of changing course later.

```mermaid
flowchart TD
    T["Total cost of ownership"] --> H["Direct costs<br/>hardware or rented services"]
    T --> O["Operations<br/>people, tools, support"]
    T --> R["Risk costs<br/>outages, breaches, lock-in"]
    T --> L["Lifecycle<br/>upgrades, migration, retirement"]
```

Read the diagram as four buckets. Beginners focus on the first and ignore the other three. A fair comparison fills every bucket for each option, including the less obvious ones such as data transfer fees and the effort of running things well.

## Where cloud bills surprise people

Cloud costs usually grow in predictable ways, and knowing them helps you avoid them.

**Idle resources.** A test server left running over a weekend is billed for every hour. **Data transfer.** Moving data into a provider is often cheap or free, while moving it out or between regions is typically charged. **Over-sizing.** Choosing a large server "to be safe" and never revisiting the choice wastes money every hour. **Always-on environments.** Development copies that run around the clock when people use them only during work hours.

Three habits control most of this. Add **tags** (labels such as "project" or "team") to every resource so costs can be attributed. Set **budgets and alerts** that warn you when spending passes a threshold. Review usage regularly and remove or shrink what is idle. The practice of managing cloud spending is sometimes called FinOps, short for financial operations.

## The shared responsibility model

Once you rent infrastructure, security work is split between you and the provider. The **shared responsibility model** is the principle that the provider secures the cloud itself, and the customer secures what they put in and run on the cloud.

A common summary says the provider is responsible for security **of** the cloud and the customer for security **in** the cloud. The provider protects buildings, power, physical machines, and the core software that divides them among customers. You protect your data, your accounts, your settings, and the software you run.

The line moves depending on how much of the stack you rent. The three common service types are **infrastructure as a service** (you rent virtual machines and networks), **platform as a service** (you rent a place to run your code) and **software as a service** (you use a finished application). The next lesson explains these in depth. For now, know that the more the provider runs for you, the less you must secure, but you never reach zero.

## Responsibility by service type

```mermaid
flowchart TB
    subgraph Customer["Customer responsibility"]
        direction LR
        A["Data and access settings<br/>always yours"]
        B["Application code<br/>yours except in SaaS"]
        C["Operating system<br/>yours only in IaaS"]
    end
    subgraph Provider["Provider responsibility"]
        direction LR
        D["Virtualization"]
        E["Hardware and data center"]
    end
    Customer --> Provider
```

The diagram stacks what you must protect above what the provider protects. Two things never leave your side: your data and who is allowed to access it. Everything lower can be handed to the provider, depending on the service.

The table gives the usual split. Contracts and services differ, so always read your provider's documentation for the exact division.

| Layer | On premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Data and classification | You | You | You | You |
| User accounts and access settings | You | You | You | You |
| Application code | You | You | You | Provider |
| Runtime and middleware | You | You | Provider | Provider |
| Operating system patches | You | You | Provider | Provider |
| Network controls (firewall rules) | You | You | Shared | Provider |
| Virtualization layer | You | Provider | Provider | Provider |
| Physical hardware and data center | You | Provider | Provider | Provider |

## Where responsibility gaps cause harm

Most real cloud security incidents do not come from the provider's data centers being broken into. They come from the customer's side of the line: a storage container left open to the public, a password that was never changed, an access key pasted into code, or a server that nobody patched.

The reason is a misunderstanding. Teams read "the provider secures the cloud" and conclude "my application is secure". But the provider cannot know which of your files are private. It cannot know that you gave a contractor too much access. Those are your decisions, so the platform treats them as yours.

Consider a hypothetical example. A team stores customer files in a cloud storage service and, to make testing easier, sets the storage to allow anyone to read it. The provider's systems work exactly as designed and faithfully serve the files to anyone who asks. The failure sits on the customer's side of the line.

A practical habit follows: for every service you adopt, write down which parts are yours to secure. Doing so turns a vague sense of safety into a checklist.

## Vendor lock-in as a trade-off

**Vendor lock-in** means that switching away from a provider would be costly or slow because your system depends on that provider's specific services, formats, or tools. It is a cost of moving, not a contract trap.

Lock-in grows with convenience. A managed database that only one provider offers saves you hours of work, and also ties your data and code to that provider's way of working. Using plain virtual machines and standard open software is easier to move, but you do more of the work yourself.

```mermaid
quadrantChart
    title Convenience versus portability
    x-axis "Low convenience" --> "High convenience"
    y-axis "Hard to move" --> "Easy to move"
    quadrant-1 "Easy and convenient"
    quadrant-2 "Easy but more work"
    quadrant-3 "Hard and more work"
    quadrant-4 "Convenient but locked in"
    "Virtual machines with open software": [0.25, 0.8]
    "Provider-specific managed service": [0.85, 0.2]
    "Containers on a standard platform": [0.55, 0.65]
```

Read the chart as a general tendency. Moving toward higher convenience often moves toward harder-to-move. The placement of the items is a rough illustration, not a measurement.

## Managing lock-in sensibly

Avoiding all lock-in is usually the wrong goal. It can mean building everything yourself, which costs time and money and may be slower than the risk you were avoiding. The better question is: how likely am I to move, and what would moving cost?

A start-up proving an idea should probably accept lock-in and move fast. A government system that must outlast any single supplier may pay for portability. Neither is wrong.

Practical ways to keep options open without giving up the benefits:

- Prefer **open standards and open-source** software where it costs little extra, for example common database engines and container formats.
- Keep your **data exportable** in a plain format and test the export.
- Separate your **business logic** from provider-specific code so that only a thin layer would need rewriting.
- Write down your **exit plan**: what you would move, in what order, and roughly what it would cost.
- Remember that **multi-cloud** (using several providers at once) reduces dependence on one but adds complexity and cost of its own.

## Common mistakes

- **Comparing only the hourly price.** Compare total cost over the life of the system, including people, transfer, and downtime, at your real utilization.
- **Forgetting to turn things off.** Use budgets, alerts, and tags, and schedule non-production environments to stop outside working hours.
- **Assuming the provider secures your data.** Data and access settings are always yours. Review them first.
- **Treating lock-in as either impossible or irrelevant.** Estimate the cost of moving and decide on purpose.
- **Using one made-up example as a forecast.** Cost models are only as good as their inputs. Rebuild them with real quotes and measured usage.

## Quick check

1. Is renting cloud servers mainly CapEx or OpEx?

**Answer:** Mainly OpEx. You pay as you use rather than buying assets up front.

2. A workload runs at full load all year. Does the cloud's hourly rate usually make it cheaper or more expensive than owning?

**Answer:** Often more expensive for pure hardware cost, because owned servers earn their cost when fully used. Committed-use discounts and avoided staff costs can change the result.

3. In our example, what was the break-even utilization and how was it found?

**Answer:** About 46 percent, from the owned yearly cost per server (2,000) divided by the cloud cost of running one server all year (4,380).

4. Who is responsible for patching the operating system under IaaS? Under PaaS?

**Answer:** The customer under IaaS. The provider under PaaS.

5. Why is lock-in a trade-off?

**Answer:** Provider-specific services save effort now but raise the cost of moving later. Whether it is worth it depends on how likely you are to move.

## Key takeaways

- CapEx is up-front spending on lasting assets; OpEx is ongoing spending as you use something. The cloud shifts spending toward OpEx.
- Utilization decides the economics: low or spiky use favours renting; high steady use can favour owning.
- Compare options by total cost of ownership, not by sticker price.
- Control surprise bills with tags, budgets, alerts, and regular clean-up.
- The provider secures the cloud itself; you secure your data, access, and whatever you run, with the line moving by service type.
- Data and access settings are the customer's responsibility in every model.
- Lock-in is the price of convenience; manage it with open standards, exportable data, and an exit plan.
