---
title: "Cloud Service Models: IaaS, PaaS, and SaaS"
summary: "Describe the layers of a computing stack, say who manages each layer under IaaS, PaaS, and SaaS, and choose a model for a given project."
duration: 15
order: 3
---

# Cloud Service Models: IaaS, PaaS, and SaaS

Renting "the cloud" is not one decision. You can rent bare machines and run everything yourself, rent a ready-made place to run your code, or simply use a finished application. Each choice hands a different amount of work to the provider. Learning to read that split is one of the most useful skills in cloud computing.

## What you will learn

- Name the layers of a computing stack from hardware to application
- Explain who manages each layer under IaaS, PaaS, and SaaS
- Give examples of each model by category of service
- Choose a service model for a project using control, effort, and flexibility
- Walk through a worked decision for a small web application
- Recognise what "as a service" means more broadly

## The computing stack

Every application sits on top of a **stack**: a set of layers, each depending on the one below. From bottom to top:

1. **Facilities and hardware**: the building, power, cooling, physical servers, disks, and network cables.
2. **Virtualization**: software that divides physical machines into virtual machines.
3. **Operating system**: the software that manages a machine, such as Linux or Windows.
4. **Runtime and middleware**: the language runtime and supporting software your code needs, such as a Python interpreter or a web server.
5. **Application**: the program that does the actual job.
6. **Data**: the information the application stores and processes.

```mermaid
flowchart BT
    A["Facilities and hardware"] --> B["Virtualization"]
    B --> C["Operating system"]
    C --> D["Runtime and middleware"]
    D --> E["Application"]
    E --> F["Data"]
```

The arrows point upward because each layer is built on the one beneath it. Someone has to manage every layer: install it, update it, secure it, and fix it when it breaks. The three **service models** answer one question: how many of these layers does the provider manage for you? The more layers they manage, the less control you have, and the less work you do.

## Infrastructure as a service

**Infrastructure as a service** (IaaS) gives you the basic building blocks of computing: virtual machines, storage, and networks, rented on demand. The provider manages the lower layers: facilities, hardware, and virtualization. You get a machine that is switched on and empty, and you manage everything from the operating system upward.

Picture renting an empty workshop with power and water connected. You bring your own tools, arrange the benches, and decide how it runs. You also clean it and fix anything you break.

With IaaS you choose the operating system, install a web server, apply security updates, configure the firewall, and set up backups. This gives you the most flexibility. You can run almost any software, in any configuration, including old or unusual programs.

The price of flexibility is responsibility. An unpatched operating system is your problem. A full disk is your problem. Under IaaS you are doing the work of a system administrator, only without owning the hardware.

## Platform as a service

**Platform as a service** (PaaS) gives you a ready-made environment for running your own code. The provider manages everything up to and including the runtime: hardware, virtualization, operating system, and middleware. You supply the application and its data.

Extending the workshop analogy: you now rent a workshop that already has benches, tools, and a cleaner. You walk in and start building your product. You cannot rearrange the walls, but you do not need to.

With PaaS you typically upload your code or point to your code repository, and the platform builds it, runs it, and often scales it. You do not log in to patch an operating system, because you never manage one. Platform examples include managed application hosting and managed database services, where the provider runs and updates the database engine.

The trade-off is constraint. You can use only the languages, versions, and settings the platform supports. Unusual requirements, such as installing a special system library, may not be possible. You are also more tied to the platform's way of working.

## Software as a service

**Software as a service** (SaaS) is a finished application delivered over the network, usually through a web browser. The provider manages every layer, including the application itself. You use it and configure it.

This time the analogy is not a workshop at all but a restaurant: you do not cook, you order. The kitchen, ingredients, and cleaning are somebody else's job.

Email services, online office suites, customer-relationship tools, and video-meeting software are SaaS. You do not install or update anything on a server. You sign in, adjust your settings, and manage your users and data.

The upside is speed and low effort: no servers, no patching, and usually no setup beyond accounts. The downside is limited control. You use the features the vendor provides, on the vendor's schedule. If the vendor changes a feature, you adapt. Even so, you remain responsible for your own data, your user accounts, and how permissions are set.

## Who manages what

This diagram shows how the boundary of your responsibility moves up as the provider takes on more.

```mermaid
flowchart LR
    subgraph IaaS["IaaS"]
        I1["You: OS, runtime, app, data"]
        I2["Provider: virtualization, hardware"]
    end
    subgraph PaaS["PaaS"]
        P1["You: app, data"]
        P2["Provider: OS, runtime, virtualization, hardware"]
    end
    subgraph SaaS["SaaS"]
        S1["You: data and settings"]
        S2["Provider: everything else"]
    end
```

Read each box pair as a division of labour. In IaaS the line sits just above virtualization. In PaaS it moves up to just below your application. In SaaS it moves almost to the top. The table below lists every layer.

| Layer | On premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Data and settings | You | You | You | You |
| Application | You | You | You | Provider |
| Runtime and middleware | You | You | Provider | Provider |
| Operating system | You | You | Provider | Provider |
| Virtualization | You | Provider | Provider | Provider |
| Hardware and facilities | You | Provider | Provider | Provider |

Notice the bottom of the "You" column in the first row: data and settings stay yours in every column. That is the same boundary the shared responsibility model describes.

## Choosing between the models

There is no best model. The choice is a trade between control and convenience.

```mermaid
quadrantChart
    title Control versus effort
    x-axis "Less effort" --> "More effort"
    y-axis "Less control" --> "More control"
    quadrant-1 "Maximum control, maximum work"
    quadrant-2 "Control with less work"
    quadrant-3 "Least work, least control"
    quadrant-4 "Work without control"
    "SaaS": [0.15, 0.15]
    "PaaS": [0.5, 0.5]
    "IaaS": [0.85, 0.85]
```

The chart shows the general tendency: as you move from SaaS to IaaS you gain control and take on effort. The positions are illustrative.

A useful rule is to **choose the highest layer that still meets your needs**. If an existing SaaS product does the job, using it beats building your own. If you must write your own application but have no special system needs, PaaS removes the maintenance. Use IaaS when you need control that the higher layers do not offer, such as a custom operating system setup, special software, or strict tuning.

Ask four questions: Does a finished product already solve this? Do I need to run unusual software? Do I have people to maintain servers? How much do I need to be able to move later?

## Examples by category

Examples are easier to remember by category than by product name. The big providers each have services in every category. Amazon Web Services (AWS), Microsoft Azure, and Google Cloud are the three most commonly named, and the table gives a generic category with a few well-known equivalents.

| Model | Category of service | Familiar examples |
|---|---|---|
| IaaS | Virtual machines | Amazon EC2, Azure Virtual Machines, Google Compute Engine |
| IaaS | Raw storage and virtual networks | Object and block storage, virtual private networks in all three |
| PaaS | Managed application hosting | AWS Elastic Beanstalk, Azure App Service, Google App Engine |
| PaaS | Managed databases | Relational database services offered by all three |
| SaaS | Email and office tools | Microsoft 365, Google Workspace |
| SaaS | Business applications | Customer-relationship and accounting tools |

The boundaries are not perfectly sharp. A managed database is often called PaaS because the provider runs the engine, yet you still choose its size and manage its users. Some products sit between categories. Do not worry about labelling every service perfectly. Focus on the question the labels answer: which layers do I have to manage?

## A worked decision: a small web app

Here is a hypothetical example. A student club wants a small web application where members sign up for events. It will be written in Python, store members in a database, and have light, uneven traffic. Nobody in the club is a system administrator.

```mermaid
flowchart TD
    Q1{"Does a finished product<br/>already do this?"} -->|"Yes, and it fits"| S["Use SaaS"]
    Q1 -->|"No or poor fit"| Q2{"Need unusual system<br/>software or settings?"}
    Q2 -->|"Yes"| I["Use IaaS"]
    Q2 -->|"No"| P["Use PaaS"]
```

The diagram is a short decision path. Start at the top and follow your answers.

Step one: does a finished product already do this? Event sign-up tools exist, and if one meets the club's needs, SaaS wins: no code, no servers. Suppose the club wants custom rules that no tool supports, so the answer is no.

Step two: does it need unusual system software? A standard Python web app with a normal database does not. So the answer is PaaS.

## Weighing the three options

Compare what each choice costs the club in effort.

With **IaaS** the club would rent a virtual machine, install a web server, Python, and a database, set up a firewall, arrange backups, and keep patching the operating system forever. It works, but one volunteer becomes the unpaid administrator, and an unpatched machine becomes a risk.

With **PaaS** the club uploads its code to a managed application platform and attaches a managed database. The provider patches the operating system and runtime, restarts failed processes, and can add capacity if sign-ups spike. The club's work is the application itself.

With **SaaS**, if a suitable tool existed, the work would shrink to configuration.

The sensible choice is PaaS. It gives control over the code, which the club needs, without the maintenance, which it cannot afford. The decision would change if requirements changed: a need for special software would push toward IaaS; a perfect existing product would push toward SaaS. Requirements, not fashion, decide.

## The idea of "as a service"

The "as a service" pattern is bigger than three letters. The idea: instead of buying and running something, you consume it as a service that someone else operates, delivered over the network and billed by use.

```mermaid
mindmap
  root(("As a service"))
    Infrastructure
      "Virtual machines"
      "Storage"
    Platform
      "App hosting"
      "Managed databases"
    Software
      "Email"
      "Office tools"
    Related styles
      "Functions as a service"
      "Backend as a service"
      "Containers as a service"
```

The mind map groups the three classic models and shows related styles that follow the same pattern. Functions, containers, and backend services appear in the next lesson, where they sit between IaaS and PaaS.

People also write XaaS, meaning "anything as a service", and you will see labels such as database as a service or security as a service. These are marketing-friendly names for the same pattern: the provider runs a particular capability so you do not have to.

When you meet a new "as a service" product, ask the standard question: what exactly do I manage, and what does the provider manage?

## Common mistakes

- **Picking IaaS by default.** It feels most powerful, but you inherit patching, backups, and monitoring. Choose the highest layer that meets your needs.
- **Assuming SaaS means no responsibility.** You still own your data, your users, and your permission settings.
- **Treating the labels as exact.** Real services blur the lines. Always check which layers a product manages.
- **Ignoring portability.** The higher the layer, the more provider-specific the service tends to be. Decide how much that matters.
- **Choosing by familiarity alone.** Compare the options against your requirements and your team's skills.

## Quick check

1. Under IaaS, who patches the operating system?

**Answer:** You do. The provider manages hardware and virtualization only.

2. What do you supply under PaaS?

**Answer:** Your application and its data, plus configuration. The provider manages the runtime, operating system, and everything below.

3. A company uses a hosted email service. Which model is it and what do they still manage?

**Answer:** SaaS. They manage their users, permissions, and data.

4. Why is "choose the highest layer that meets your needs" a good rule?

**Answer:** Each higher layer removes maintenance work. Moving down only makes sense when you need control the higher layer cannot offer.

5. Name one situation where IaaS is the right choice.

**Answer:** When you must run unusual software or a custom system setup that a managed platform does not support.

## Key takeaways

- A stack has six layers from hardware to data, and every layer must be managed by someone.
- IaaS rents virtual machines, storage, and networks; you manage from the operating system up.
- PaaS rents a managed runtime; you manage the application and data.
- SaaS delivers a finished application; you manage your data, users, and settings.
- Data and settings are the customer's responsibility in every model.
- Choose the highest layer that meets your needs; move down only for control you require.
- "As a service" means someone else runs a capability for you, delivered over the network and billed by use.
