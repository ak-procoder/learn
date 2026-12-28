---
title: "Containers and Orchestration"
summary: "Explain how containers differ from virtual machines, how images and registries work, and how Kubernetes keeps containerised applications running, scaled and updated."
duration: 20
order: 8
---

# Containers and Orchestration

Virtual machines made it possible to share servers safely, but each one carries a whole operating system. Containers package an application with just what it needs and start in moments. Once you have dozens or thousands of containers, though, you need software to place, connect, heal and update them. That software is called an orchestrator, and Kubernetes is the best-known one.

## What you will learn

- Compare containers and virtual machines, and explain namespaces and cgroups in simple terms.
- Describe images, layers and registries, and follow an image from build to running container.
- Explain why orchestration is needed once an application has many containers.
- Describe pods, deployments, services, scaling, self-healing and rolling updates.
- Read a small Kubernetes manifest and judge when Kubernetes is not the right tool.

## The problem containers solve

Every developer has heard "it works on my machine." An application depends on a specific language runtime, libraries and settings. If the server differs from the developer's laptop in even one of those, the program may break.

A **container** solves this by bundling an application together with its dependencies, such as libraries and runtime, into one package that runs the same way almost anywhere a compatible container engine is present. The package carries its own file system view, so what it sees is the same on a laptop, a test server and a cloud machine.

Think of the shipping container in freight. Cargo of any shape goes inside a standard box, and cranes, trucks and ships can handle the box without caring what is inside. A software container does the same for programs: the platform handles a standard unit instead of a special case for every application.

Containers are also small and quick. Because they do not include a full operating system, they start in seconds or less, and many can run on one host. That makes them well suited to cloud applications that scale up and down often, and to splitting a big program into smaller services that each run in their own container.

## Containers versus virtual machines

A VM virtualizes hardware: each VM has its own guest operating system and kernel. A container virtualizes the operating system: all containers on a host share the **host's kernel**, and each gets an isolated view of it.

```mermaid
flowchart LR
    subgraph VMs["Virtual machines"]
        direction TB
        H1["Hardware"] --> HV["Hypervisor"]
        HV --> G1["Guest OS + app A"]
        HV --> G2["Guest OS + app B"]
    end
    subgraph CTs["Containers"]
        direction TB
        H2["Hardware"] --> OS["Host OS kernel"]
        OS --> CE["Container engine"]
        CE --> C1["App A + libraries"]
        CE --> C2["App B + libraries"]
    end
```

Look at what is missing on the right. There are no guest operating systems, so each container is far lighter. Start-up is quicker and memory use is lower, because there is no second kernel to boot.

The trade-off is isolation strength. Because containers share one kernel, a serious kernel flaw could affect all of them, so the boundary is thinner than a VM's. Containers also need a compatible kernel: Linux containers need a Linux kernel. On macOS and Windows, container tools quietly run a small Linux VM to provide it.

In practice, clouds often combine both. A provider runs VMs for strong customer isolation, and customers run containers inside those VMs. The two technologies complement each other rather than compete.

## Namespaces: what a container can see

How can containers share one kernel yet seem separate? The Linux kernel provides two key features. The first is **namespaces**.

A namespace gives a group of processes their own private view of some system resource. Inside the namespace, the process believes it is alone. Several kinds exist:

- **PID namespace:** the container sees only its own processes, and its first process looks like process number 1.
- **Network namespace:** the container has its own network interfaces, addresses and routing table.
- **Mount namespace:** the container has its own view of the file system.
- **UTS namespace:** the container has its own hostname.
- **User namespace:** user IDs inside can map to different IDs outside, so "root" inside need not be root on the host.
- **IPC namespace:** the container has its own shared-memory and messaging resources.

An analogy: namespaces are like tinted windows and name tags in an office building. Each team sees only its own room and its own members, though everyone is in the same building.

Importantly, a namespace controls visibility, not consumption. It hides things, but by itself it does not stop a container from eating all the memory. For that, we need a second mechanism.

## Cgroups: what a container can use

**Control groups**, or **cgroups**, are the kernel feature that limits and measures how much of a resource a group of processes can consume. You can cap memory, limit CPU time, restrict the number of processes and control disk input and output.

Why is this essential? Without limits, one runaway container could use all the memory or processor of the host and starve its neighbours. Cgroups make sharing fair and predictable. If a container exceeds its memory limit, the kernel can stop one of its processes rather than letting it harm others.

---

Together the two features give you the formula for a container: **namespaces plus cgroups**. Namespaces say what a process can see. Cgroups say how much it can use. A container is not a special object inside the kernel, but an ordinary process, or group of processes, running with those restrictions applied.

Beginners often imagine a container as a tiny VM, and this causes puzzles. For example, if you list processes on the host, you will see the container's processes as normal entries, because they are just processes. Remembering that a container is a restricted process explains many behaviours, including why it starts so fast: nothing is being booted, only a process launched with a limited view.

## Images and layers

A container is created from an **image**, a read-only package that holds the application's files, its dependencies and the instruction for what to run. The image is the recipe and the frozen ingredients. The container is the running dish.

Images are built from **layers**. Each step in the build, such as installing a package or copying your code, adds a layer containing only the changes. Layers are stacked and combined to form the final file system.

```mermaid
flowchart TD
    A["Base layer<br/>minimal Linux files"] --> B["Layer: language runtime"]
    B --> C["Layer: app dependencies"]
    C --> D["Layer: your application code"]
    D --> E["Writable layer<br/>(added when a container runs)"]
```

Read from the bottom of the stack upward. The earlier layers are shared and read-only. When a container starts, a thin writable layer goes on top, where any changes it makes are stored. If the container is deleted, that layer disappears. This is why container data is **ephemeral** by default, and why important data should live on a separate **volume**.

Layering saves space and time. If ten images share the same base, that base is stored and downloaded once. When you rebuild after changing only your code, earlier unchanged layers are reused. A helpful habit is to put things that rarely change, such as dependencies, early in the build, and things that change often, such as your code, last.

## Registries

How does an image get from the developer's machine to production servers? Through a **registry**, a service that stores and distributes images. Public registries host many ready-made images, and cloud providers offer private registries for your own, with access control.

An image is identified by a name and a **tag**, for example a name followed by a colon and a label such as a version. The tag is a movable label, not a guarantee. Someone can publish a different image under the same tag later. For repeatable deployments, you can refer to an image by its **digest**, a cryptographic fingerprint of its content that always points to exactly the same bytes.

```mermaid
sequenceDiagram
    participant Dev as Developer machine
    participant Reg as Registry
    participant Host as Server (container engine)
    Dev->>Dev: Build image from instructions
    Dev->>Reg: Push image
    Host->>Reg: Pull image
    Reg-->>Host: Send layers not already present
    Host->>Host: Start container from image
```

The sequence has four steps: build, push, pull, run. Notice that the host only downloads layers it does not already have, which keeps updates quick. Because everyone pulls the same image, the container that was tested is the one that runs.

Treat images from unknown sources with the same caution as any downloaded software. Prefer trusted publishers, keep images small, and scan them for known vulnerabilities.

## Why orchestration is needed

Starting one container by hand is easy. Running a real application is not. Imagine a shop made of a web front end, a catalogue service, a payment service and a database, each with several copies for capacity and safety, spread over many servers.

---

Now questions pile up. Which server should each container go on? What if a server crashes at night? How do containers find each other when their addresses change every time they restart? How do you add more copies during a sale and remove them afterwards? How do you release a new version without a gap in service? Doing this by hand, or with scripts for each case, does not scale.

An **orchestrator** automates this work. You describe what you want, such as "run three copies of this image and keep them reachable at one name." The orchestrator then makes it so and keeps it so. It handles **scheduling** (placing containers on suitable machines), **networking** and discovery, **scaling**, **health checking** and **updates**.

This style is called **declarative**: you state the desired outcome, not the steps. The system continuously compares the actual state with your desired state and acts to close any gap. Many orchestrators exist, but Kubernetes, often written K8s, has become the common standard, and cloud providers offer managed versions of it.

## Kubernetes architecture

A Kubernetes **cluster** is a group of machines working as one platform. It has two kinds of parts: the control plane and the worker nodes.

```mermaid
flowchart TD
    U["You: kubectl and manifests"] --> API["API server"]
    subgraph CP["Control plane"]
        API --> ETCD["Cluster state store"]
        API --> SCH["Scheduler"]
        API --> CM["Controllers"]
    end
    API --> N1["Worker node 1<br/>kubelet + container runtime"]
    API --> N2["Worker node 2<br/>kubelet + container runtime"]
```

The **control plane** is the brain. The API server is the front door that you and every other component talk to. A state store keeps the record of desired and actual state. The scheduler chooses which node should run each new workload. Controllers watch the state and fix differences.

**Worker nodes** are the machines, physical or virtual, that run your containers. On each node, an agent called the **kubelet** receives instructions and makes sure the right containers are running, using a container runtime to start them.

Notice that you never log in to a node and start containers yourself. You send a description to the API server, and the rest of the system carries it out. In a managed service, the provider operates the control plane for you, and you mostly manage the workloads.

## Pods

The smallest unit Kubernetes schedules is not a container but a **pod**. A pod wraps one or more containers that must run together on the same node. The containers in a pod share a network address and can share storage volumes, so they can talk to each other over localhost.

Most pods hold a single container. A second container is added only when two programs are tightly coupled, such as an application and a helper that ships its logs. This is called the sidecar pattern.

Understanding pods means accepting that they are **disposable**. A pod is created, runs, and eventually dies. It is never repaired or moved while running; instead, a new pod replaces it, and the new one usually receives a different IP address. Because of that, you should not create bare pods for real applications. If the node fails, a bare pod is simply gone.

Instead, you describe a higher-level object that creates and replaces pods for you. The most common is the Deployment, which we meet next. The key habit is to treat pods like cattle rather than pets: replaceable and not hand-tended.

## Deployments, scaling and self-healing

A **Deployment** declares how many identical pods you want and which image they run. Behind the scenes, it creates a ReplicaSet that keeps that number of pods alive.

This is a **reconciliation loop**: the controller repeatedly compares desired and actual state and acts on the difference.

```mermaid
flowchart LR
    A["Desired state:<br/>3 pods"] --> B{"Actual state<br/>matches?"}
    B -->|"Yes"| C["Do nothing"]
    B -->|"No, only 2 running"| D["Create 1 new pod"]
    D --> E["Scheduler picks a node"]
    E --> B
    C --> B
```

Read it as a cycle that never ends. If a pod crashes or its node dies, the actual count falls to two, the loop notices, and a replacement is created. That is **self-healing**: nobody pressed a button. Kubernetes can also use health checks called probes to restart containers that hang, or to hold traffic back from pods that are not ready.

**Scaling** works by changing the desired number. You can edit it by hand, or let an autoscaler adjust it from measured load such as processor use. Cloud providers can also add or remove worker nodes to make room.

Self-healing has limits. It replaces lost pods, but it cannot recover data stored only inside them. Applications with important data need persistent volumes or an external database.

## Services

If pods are disposable and their addresses change, how does one part of the application find another? A **Service** gives a group of pods a stable name and a stable virtual address.

A Service chooses its pods by **labels**, which are key-value tags attached to objects. For example, pods labelled app=web are all behind the Service that selects app=web. When a request arrives at the Service, it is forwarded to one of the healthy matching pods, which spreads load between them. As pods come and go, the list updates automatically.

---

Other pods inside the cluster can use the Service's name through the cluster's built-in DNS, so a front end can reach a backend simply by its Service name. To receive traffic from outside the cluster, Services can be exposed through a cloud load balancer, or traffic can be routed by an object called an Ingress that directs web requests by host name and path.

This indirection is one of the most important ideas in Kubernetes: callers depend on a stable name, not on individual pods. The same idea you saw with load balancers across zones applies here, inside the cluster.

Beginners often confuse a Deployment and a Service. A Deployment keeps the right pods running. A Service makes them reachable. You normally need both.

## Rolling updates

Releasing a new version should not mean turning everything off. A Deployment performs a **rolling update** by default: it starts pods with the new image gradually and stops old ones gradually, so that capacity stays available.

```mermaid
flowchart LR
    A["Start: 3 old pods"] --> B["3 old + 1 new"]
    B --> C["2 old + 1 new"]
    C --> D["2 old + 2 new"]
    D --> E["1 old + 2 new"]
    E --> F["1 old + 3 new"]
    F --> G["Done: 3 new pods"]
```

The diagram shows the gradual swap. At each step, the Deployment waits for new pods to report ready before removing old ones. Settings control how many extra pods may exist at once and how many may be unavailable.

The benefit is that users do not see downtime. If the new version fails its health checks, the rollout stalls, and the old pods keep serving traffic. You can then **roll back** to the previous version with one command.

The readiness check is crucial. If you do not define one, Kubernetes may consider a pod ready the moment it starts, before the application has finished loading, and send it traffic too soon. Another point: during a rolling update, old and new versions run side by side briefly, so your application and database changes must tolerate that overlap.

## A small manifest

A **manifest** is a text file, usually YAML, that describes the desired objects. This one defines a Deployment of three copies of a web server. Read the comments, since they explain each field.

```yaml
# Kubernetes manifests have an apiVersion. The right value depends on
# the object kind and your cluster. Check with: kubectl api-resources
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3              # desired number of identical pods
  selector:
    matchLabels:
      app: web             # which pods this Deployment manages
  template:                # the blueprint for each pod
    metadata:
      labels:
        app: web           # must match the selector above
    spec:
      containers:
        - name: web
          image: nginx     # in real use, pin a specific tag or digest
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: "100m"      # scheduler reserves a tenth of a core
              memory: "64Mi"
            limits:
              memory: "128Mi"  # container is stopped if it exceeds this
```

Note the label link: the selector and the pod template label must agree, or the Deployment would not recognise its pods. The resource requests tell the scheduler how much room a pod needs, and the limit becomes a cgroup cap, which ties back to what you learned earlier.

## A Service for the manifest

The second object gives those pods a stable name. Both could be placed in one file separated by a line of three dashes, or kept in separate files.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web         # send traffic to pods with this label
  ports:
    - port: 80       # the port the Service listens on
      targetPort: 80 # the port on the pod's container
```

You would apply and inspect them with a few commands. These assume you have access to a cluster and the kubectl tool installed.

```bash
kubectl apply -f web.yaml
kubectl get pods
kubectl scale deployment web --replicas=5
kubectl rollout status deployment web
```

The first command sends the manifest to the API server, and the second lists the pods. The third changes the desired count, and the fourth waits for a rollout to finish. The workflow is the same each time: change the desired state, apply it, and let the cluster reconcile.

## When not to use Kubernetes

Kubernetes is powerful but not free. It has many concepts to learn, many parts to secure and operate, and a real running cost, even when a provider manages the control plane. For some situations, it is more machinery than the problem deserves.

Consider alternatives when:

- You have a small application, one or a few services, and modest traffic. A single VM or a simple managed platform service may do the job with far less effort.
- Your team is small and has no one with time to learn and maintain a cluster.
- Your workload is a short, event-driven function, where a serverless service handles scaling without any cluster at all.
- You only need to run containers without complex scheduling, and a managed container service from your provider can do that more simply.
- The application is a single, stateful program that cannot be copied, so many of the orchestrator's benefits would not apply.

---

Kubernetes shines when you have many services, several teams, variable load, a need for frequent safe releases, or a wish for a consistent platform across clouds. A good rule is to adopt it when the problems it solves are problems you actually have. Start with the simplest tool that works, and move up when the simple one hurts.

## Common mistakes

- **Thinking a container is a small VM.** It is a restricted process sharing the host kernel. Plan security and isolation accordingly.
- **Storing important data inside a container.** The writable layer disappears with the container. Use volumes or external data services.
- **Relying on the latest image tag.** Tags can move, so deployments become unpredictable. Pin a specific tag or a digest.
- **Running bare pods or editing pods by hand.** Use a Deployment so lost pods are replaced and changes are tracked.
- **Skipping resource requests, limits and readiness checks.** Without them, scheduling is guesswork and rolling updates can send traffic to pods that are not ready.

## Quick check

1. What do namespaces and cgroups each control?

   **Answer:** Namespaces control what a process can see, such as its own processes, network and file system view. Cgroups control how much of a resource it can use, such as memory and CPU.

2. Why do containers usually start faster than virtual machines?

   **Answer:** They share the host kernel and do not boot a guest operating system. Starting one is closer to launching a restricted process.

3. A pod in a Deployment crashes. What happens, and which idea explains it?

   **Answer:** The controller sees fewer pods than desired and creates a replacement. This is the reconciliation loop, which gives self-healing.

4. What is the difference between a Deployment and a Service?

   **Answer:** A Deployment keeps the desired number of pods running and handles updates. A Service gives those pods a stable name and address and spreads traffic between them.

5. Give one situation where Kubernetes is probably too much.

   **Answer:** A small application with one or two services and modest traffic, run by a small team, where a single VM or a managed platform would be simpler.

## Key takeaways

- A container packages an application with its dependencies and shares the host kernel, so it is lighter and faster to start than a VM.
- Namespaces provide isolated views and cgroups enforce resource limits; together they define a container.
- Images are layered, read-only templates distributed through registries, and tags can move while digests do not.
- Orchestration automates scheduling, networking, scaling, health checking and updates using a declarative desired-state model.
- Kubernetes runs pods on worker nodes under a control plane, with Deployments keeping them alive and Services giving them stable names.
- Rolling updates replace pods gradually, relying on readiness checks, and can be rolled back.
- Kubernetes adds real complexity, so use it when you have the problems it solves.
