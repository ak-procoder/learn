---
title: "Serverless and Container Services"
summary: "Explain how containers and functions differ from virtual machines, write and test a simple function handler, and decide when serverless fits."
duration: 15
order: 4
---

# Serverless and Container Services

Infrastructure, platform, and software are only three points on a longer line. Between renting a virtual machine and using a finished product sit newer styles of service that let you ship code without thinking about servers at all. They are popular because they remove work, and they are tricky because they come with rules that surprise people who do not know them.

## What you will learn

- Place virtual machines, containers, functions, and finished services on one spectrum
- Explain how containers differ from virtual machines and what a container service does
- Describe how function-as-a-service works: events, statelessness, cold starts, and limits
- Write and run a simple function handler that responds to a simulated event
- Explain backend-as-a-service
- Decide when serverless fits a workload and when it does not

## A spectrum of services

The three classic models are a coarse map. In practice there is a spectrum from "you manage almost everything" to "you manage almost nothing".

```mermaid
flowchart LR
    A["Virtual machine<br/>You manage the OS"] --> B["Container service<br/>You manage the container"]
    B --> C["Platform service<br/>You manage the app"]
    C --> D["Function service<br/>You manage one function"]
    D --> E["Finished software<br/>You manage settings"]
```

Read from left to right. Each step hands more of the work to the provider and asks you to accept more rules. A virtual machine lets you do anything. A function service lets you do one narrow thing very easily.

The word **serverless** is used for the right-hand side of this spectrum. It does not mean there are no servers. Servers still run your code. It means you do not provision, size, patch, or even think about them. You supply code, and the provider decides where and how it runs, and usually bills only while it runs.

## Containers compared with virtual machines

A **virtual machine** (VM) contains a complete guest operating system on top of a hypervisor. It is heavy: starting one means booting a whole operating system.

A **container** packages an application together with the files and libraries it needs, but shares the host's operating system kernel instead of carrying its own. Containers are isolated from each other by features of the operating system, so each sees only its own files and processes. Because they skip the extra operating system, containers are smaller and start much faster.

```mermaid
flowchart TB
    subgraph VMs["Virtual machines"]
        direction TB
        V1["App A + libraries<br/>+ guest OS"]
        V2["App B + libraries<br/>+ guest OS"]
        H["Hypervisor"]
        V1 --> H
        V2 --> H
    end
    subgraph Cont["Containers"]
        direction TB
        C1["App A + libraries"]
        C2["App B + libraries"]
        R["Container runtime"]
        C1 --> R
        C2 --> R
    end
```

The key difference is what each stack repeats. Every VM repeats a whole operating system. Containers share one. The trade-off is isolation strength: VMs are separated by the hypervisor and are generally considered a stronger boundary, while containers share a kernel. Many providers therefore add extra isolation around containers.

## What a container service does

A **container image** is a read-only package that holds your application and its dependencies. Anyone with a container runtime can start a **container** from that image, and it behaves the same on a laptop as in the cloud. That consistency is the main reason containers became popular.

Running one container is easy. Running hundreds is not: something must decide which machine runs each container, restart any that crash, spread traffic between copies, and roll out new versions without downtime. That coordination is called **orchestration**. A widely used open-source orchestrator is Kubernetes.

A **container service** is a managed offering that does this for you. You give it an image and say how many copies you want, and it schedules them and keeps them running. Some container services still ask you to manage the machines the containers run on. Others hide the machines entirely, so you pay for the containers themselves. The second kind is often called serverless containers.

In the service spectrum, containers sit between IaaS and PaaS: more control than a platform, less chore than a bare VM.

## Function as a service

**Function as a service** (FaaS) lets you upload a single function, a small piece of code, and the provider runs it whenever something triggers it. You do not run a server process that waits for requests. The platform starts your function when needed, hands it an input, collects the result, and may stop it afterwards.

Imagine a vending machine rather than a restaurant kitchen. Nothing happens until a customer presses a button; then one specific action runs and finishes. You are billed per action, not per hour of the kitchen being open.

```mermaid
sequenceDiagram
    participant U as User
    participant G as Platform
    participant F as Your function
    U->>G: "Request arrives"
    G->>F: "Start function with event"
    F-->>G: "Return result"
    G-->>U: "Response"
    Note over G,F: "Platform may stop the function when idle"
```

The diagram shows the lifecycle. The platform sits between users and your code, starting the function on demand. You never see a server, and you are charged for execution, typically measured by the number of invocations and the time and memory used. AWS Lambda, Azure Functions, and Google Cloud Functions are well-known examples.

## Events and triggers

A function runs because something happened. That something is an **event**: a small piece of data describing what occurred. The thing that causes the event is a **trigger**.

Common triggers include a web request arriving, a file being uploaded to storage, a message being placed on a queue, a database record changing, and a timer firing at a scheduled moment. This style is called **event-driven**: the system is built from small reactions to events rather than from programs that run continuously.

A photo service shows the pattern. When a user uploads a picture, the storage service emits an event saying "a file was added". A function is attached to that event. It creates a smaller thumbnail and saves it. No server polls for new uploads, and if a thousand photos arrive at once, the platform can start many copies of the function in parallel. If none arrive, nothing runs and nothing is billed.

Events usually arrive as structured data, often in JSON format, containing details such as which file or which request. Your function reads that data and decides what to do.

## A handler you can run

The entry point of a function is called a **handler**. The platform calls it with the event and some context information, and expects a result. Exact names and shapes differ between providers, so the example below is a simplified, provider-neutral handler that simulates an HTTP-style event.

```python
import json

def handler(event, context=None):
    params = event.get("queryStringParameters") or {}
    name = params.get("name", "friend")
    if not name.isalpha():
        return {"statusCode": 400, "body": json.dumps({"error": "name must be letters"})}
    return {"statusCode": 200, "body": json.dumps({"message": f"Hello, {name}!"})}

events = [
    {"queryStringParameters": {"name": "Ada"}},
    {"queryStringParameters": None},
    {"queryStringParameters": {"name": "x1"}},
]
for e in events:
    print(handler(e))
```

```text
{'statusCode': 200, 'body': '{"message": "Hello, Ada!"}'}
{'statusCode': 200, 'body': '{"message": "Hello, friend!"}'}
{'statusCode': 400, 'body': '{"error": "name must be letters"}'}
```

## Reading the handler

The handler is an ordinary function. It reads the event, validates the input, and returns a dictionary describing a response. The loop at the bottom plays the role of the platform by sending three simulated events: a normal one, one with no parameters, and one with invalid input.

Notice what the function does not do. It does not start a web server, listen on a port, or keep a loop running. The platform handles all of that. Your code only turns input into output, which makes it easy to test: you can call it directly with a made-up event on your own computer, exactly as we just did, before any cloud is involved.

Notice also that the function validates its input and handles the missing-parameter case. Events come from the outside world, so a handler should never assume they are well formed. Treat every event as untrusted input, just as you would with a web form.

Writing handlers as plain functions with explicit inputs and outputs is a good habit even outside serverless, because small pure functions are easy to test and reason about.

## Statelessness and cold starts

Functions are **stateless**: they must not rely on memory from a previous call. The platform may run consecutive requests on the same instance, or on different instances, or start a new instance and discard an old one at any time. Anything you need to remember must go to external storage such as a database.

A **cold start** is the extra delay when the platform must create a new instance of your function before running it: allocate resources, load your code, and start the runtime, plus any set-up your code does. A **warm** instance that is already running responds faster. Cold starts happen after idle periods and when traffic grows and new instances are needed.

```python
import time

_cache = None  # lives only as long as this instance

def load_config():
    time.sleep(0.2)  # stands in for slow start-up work
    return {"greeting": "Hello"}

def handler(event, context=None):
    global _cache
    cold = _cache is None
    if cold:
        _cache = load_config()
    return {"cold_start": cold, "message": f"{_cache['greeting']}, {event['name']}!"}

for name in ["Ada", "Linus"]:
    print(handler({"name": name}))

_cache = None  # the platform discarding the instance
print(handler({"name": "Grace"}))
```

```text
{'cold_start': True, 'message': 'Hello, Ada!'}
{'cold_start': False, 'message': 'Hello, Linus!'}
{'cold_start': True, 'message': 'Hello, Grace!'}
```

## What the cold-start example shows

The first call pays the set-up cost and stores the result in a module-level variable. The second call finds it and skips the work. Then we reset the variable to imitate the platform throwing the instance away, and the next call is cold again.

This reveals a pattern and a trap. The pattern: do expensive one-time set-up outside the handler so warm calls reuse it. The trap: treating that variable as reliable storage. It is only a cache. It can vanish at any moment, and different instances have different copies. If you stored a visitor counter there, every instance would count separately and lose its value on restart.

Ways to reduce cold-start pain include keeping your code package small, doing less at start-up, and for latency-sensitive paths, asking the provider to keep some instances ready, which costs extra. For background work, such as processing a file, a short delay rarely matters.

## Limits of functions

Function platforms impose **limits** so that one customer cannot harm others and so that the provider can pack functions efficiently. Typical kinds of limit include a maximum run time per call, a maximum memory size, a maximum size for the code package, a cap on how many instances may run at once, and limits on request and response sizes. Exact values vary by provider and change, so check the documentation instead of memorising numbers.

These limits shape what belongs in a function. A task that runs for hours, such as training a large model or encoding a long video, does not fit a short-lived function. Work that needs a lot of memory or a specialised operating system setup also strains the model.

Limits also include concurrency: if a sudden surge tries to start more instances than your cap allows, requests wait or fail. And because functions are stateless and short-lived, you cannot keep a long-lived network connection open for the same stretch of time that a traditional server could, or hold large data in memory between calls.

Designing for serverless means designing within these limits, usually by splitting big jobs into small steps.

## Backend as a service

**Backend as a service** (BaaS) provides ready-made server-side features so you can build an application mostly with front-end code. Instead of writing and running your own server, you call hosted services for the common needs: user sign-up and sign-in, a managed database, file storage, push notifications, and analytics.

Consider a mobile to-do app. The developers want accounts, a place to save tasks, and sync between devices. With BaaS they use the provider's authentication service and database through a software kit, and write almost no server code. When they need a bit of custom logic, such as sending a welcome message after sign-up, they add a function triggered by the sign-up event.

```mermaid
flowchart LR
    A["Mobile or web app"] --> B["Authentication service"]
    A --> C["Managed database"]
    A --> D["File storage"]
    B -.->|"event"| F["Custom function"]
```

The diagram shows an app talking directly to hosted building blocks, with a function attached where custom behaviour is needed. BaaS and FaaS are often used together. The trade-off is dependence: your data shapes and logic become tied to the provider's services, which raises the lock-in question from the economics lesson.

## When serverless fits

Serverless fits best when the work is **event-driven, short, and uneven**. Good examples include:

- Reacting to uploads, such as making thumbnails or scanning files.
- Handling webhooks, which are requests sent by another service when something happens.
- Scheduled jobs that run for a few seconds, such as nightly clean-up.
- Lightweight web back ends and APIs with unpredictable traffic.
- Gluing services together, such as taking a message from a queue and writing to a database.

The common thread is that demand is variable or rare. Because you are billed for execution rather than for waiting, a function that runs a few thousand times a day costs very little compared with a server running all day. Scaling is handled for you, and there are no operating systems to patch.

Serverless is also a good way to start: you can launch an idea with almost no operations work, then move to other services if the workload grows or changes.

## When serverless does not fit

Serverless is a poor match when the workload breaks the model's assumptions.

**Long-running or heavy jobs** run into time and memory limits. **Steady, high, constant traffic** can cost more per request than a continuously running server that is well used, which is the utilization logic from the economics lesson. **Latency-critical paths** may suffer from cold starts. **Stateful or connection-heavy applications**, such as a game server holding thousands of live connections, fight the stateless model. **Special requirements**, such as a particular operating system or hardware, may not be supported.

A final cost is complexity. A system made of many small functions, events, and services can be hard to test, debug, and trace, because no single program shows the whole flow. Good logging and clear event design matter.

```mermaid
flowchart TD
    A{"Work triggered<br/>by events?"} -->|"No, always running"| B["Containers or VMs"]
    A -->|"Yes"| C{"Short and fits<br/>the limits?"}
    C -->|"No"| D["Container service"]
    C -->|"Yes"| E["Functions"]
```

The decision path is a starting point, not a law. Many real systems mix functions, containers, and VMs.

## Common mistakes

- **Believing serverless means no servers.** Servers exist; you just do not manage them. You are still responsible for code quality, security, and cost.
- **Storing state in the function instance.** Memory vanishes between calls and differs between instances. Use a database or storage service.
- **Ignoring limits until production.** Check run-time, memory, and concurrency limits when you choose the design.
- **Trusting event data.** Validate every event as untrusted input.
- **Forcing every workload into functions.** Steady heavy work often fits containers or VMs better.

## Quick check

1. How do containers differ from virtual machines?

**Answer:** Containers share the host operating system kernel and package only the app and its dependencies, so they are smaller and start faster. VMs each carry a full guest operating system.

2. What does a container service do that running one container yourself does not?

**Answer:** It orchestrates: schedules containers across machines, restarts failures, balances traffic, and rolls out updates.

3. Why must a function be stateless?

**Answer:** The platform may run calls on different instances and discard instances at any time, so memory from earlier calls cannot be relied on.

4. What is a cold start?

**Answer:** The delay when the platform creates a new instance, loads code, and runs start-up work before handling a request.

5. Name a workload that fits serverless and one that does not.

**Answer:** Fits: making thumbnails when files are uploaded. Does not fit: a multi-hour video-encoding job or a server holding many long-lived connections.

## Key takeaways

- Services form a spectrum from VMs to containers to functions to finished software; each step trades control for convenience.
- Containers share the host kernel and package an app with its dependencies; container services orchestrate them for you.
- Function as a service runs small handlers in response to events and bills for execution.
- Functions must be stateless; anything to remember belongs in external storage.
- Cold starts add delay when new instances are created; limits on time, memory, and concurrency shape what belongs in a function.
- Backend as a service supplies hosted features such as sign-in, databases, and storage, and often pairs with functions.
- Serverless fits event-driven, short, uneven work; steady, heavy, or stateful work often fits containers or VMs.
