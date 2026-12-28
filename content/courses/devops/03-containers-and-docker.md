---
title: "Containers and Docker"
summary: "Explain what containers are and why teams use them, write and build a sound Dockerfile, and apply layer caching, multi-stage builds, volumes, networks and basic security hygiene."
duration: 15
order: 3
---

# Containers and Docker

"It works on my machine" is one of the oldest complaints in software. The code runs for the author but fails on a teammate's laptop or on the server, because something in the environment differs. Containers fix this by packaging an application together with everything it needs, so it runs the same way everywhere.

## What you will learn

- Explain what a container is and how it differs from a virtual machine.
- Distinguish an image from a container and describe how layers and caching work.
- Write a Dockerfile and explain each instruction line by line.
- Build and run a container, and use volumes and networks conceptually.
- Use multi-stage builds to produce small images.
- Apply basic image hygiene and security habits, and describe what Docker Compose does.

## Why containers exist

Applications depend on more than their own code. They need a language runtime, libraries, system tools and configuration. If the server has a different library version than your laptop, the program may behave differently or fail.

A **container** is a running process that is isolated from other processes on the machine and bundled with its own filesystem, containing the application and its dependencies. Because the dependencies travel with the app, the same package runs on a laptop, a test server and production.

Containers help in three ways. They make environments **reproducible**, so builds are consistent. They are **portable**, so they run wherever a container runtime is installed. And they are **lightweight**, so you can run many on one machine and start them in seconds.

## Containers vs virtual machines

A **virtual machine (VM)** emulates a whole computer, including its own full operating system. That gives strong isolation but costs memory, disk and startup time, because each VM carries a complete OS.

Containers share the host machine's operating system kernel. The **kernel** is the core of the OS that manages hardware and processes. Each container gets an isolated view of the system, using features of the Linux kernel, but does not boot its own kernel. That is why containers start quickly and use less space.

```mermaid
flowchart TB
    subgraph vm["Virtual machines"]
        h1["Hardware"] --> hv["Hypervisor"]
        hv --> g1["Guest OS + app A"]
        hv --> g2["Guest OS + app B"]
    end
    subgraph ct["Containers"]
        h2["Hardware"] --> os["Host OS kernel"]
        os --> rt["Container runtime"]
        rt --> c1["App A"]
        rt --> c2["App B"]
    end
```

Read the left side as a stack where each app brings a whole guest OS. On the right, apps sit directly on the shared kernel through a runtime. The trade-off is isolation: containers are isolated but share a kernel, so a kernel weakness affects them all. On macOS and Windows, container tools usually run a small Linux VM in the background to provide that kernel.

## Images vs containers

Two terms are easy to confuse. An **image** is a read-only template that contains the application files, libraries and instructions for how to start. A **container** is a running instance of an image.

A good analogy is a recipe and a meal, or a class and its objects in programming. One image can start many containers, and each container gets its own thin writable layer on top. Deleting a container discards that layer, but the image is unchanged.

Images are identified by a name and a **tag**, such as `myapp:demo`. A tag is a label for a version of the image. Tags can be moved to point at a different image, so for reproducible deployments teams prefer specific version tags over a vague one such as `latest`.

Images are stored in a **registry**, a server that holds images and lets you push and pull them, much as a Git remote holds repositories.

## Layers and caching

An image is built from a stack of **layers**. Each instruction in a Dockerfile that changes the filesystem adds a layer, and each layer records only what changed from the one below it. Layers are read-only and can be shared between images, which saves space and download time.

```mermaid
flowchart TB
    A["Layer 4: copy application code"]
    B["Layer 3: install dependencies"]
    C["Layer 2: install language runtime"]
    D["Layer 1: base operating system files"]
    A --> B --> C --> D
```

The diagram shows the stack from top to bottom, with the most frequently changing layer on top. This ordering matters because of the **build cache**. When you rebuild, the builder reuses a layer if its instruction and inputs are unchanged. But as soon as one layer changes, every layer above it is rebuilt.

So put things that change rarely (the base image, dependency installation) near the bottom and things that change constantly (your source code) near the top. Then most rebuilds reuse the expensive layers and take seconds.

## Writing a Dockerfile

A **Dockerfile** is a text file of instructions that tells Docker how to build an image. Here is a small example for a Python web application.

```dockerfile
FROM python:3-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN useradd --create-home appuser
USER appuser
EXPOSE 8000
CMD ["python", "app.py"]
```

The file reads top to bottom, and each line has a purpose. The next section explains them one at a time. The image tag here is an example only; choose a tag that matches the Python version you actually use.

## The Dockerfile, line by line

- `FROM python:3-slim` picks the **base image**, the starting layers. The `slim` variant is a smaller build of the official Python image.
- `WORKDIR /app` sets the working directory inside the image and creates it if needed. Later instructions run from here.
- `COPY requirements.txt .` copies only the dependency list into the image first.
- `RUN pip install --no-cache-dir -r requirements.txt` runs a command at build time, installing dependencies into a new layer. The flag stops pip keeping download caches that would bloat the image.
- `COPY . .` copies the rest of your source code. This comes after the install so code edits do not invalidate the dependency layer.
- `RUN useradd --create-home appuser` creates an unprivileged user.
- `USER appuser` makes later instructions and the running process use that user instead of root.
- `EXPOSE 8000` documents which port the app listens on. It does not publish the port by itself.
- `CMD ["python", "app.py"]` sets the default command when a container starts.

`RUN` happens at build time, while `CMD` happens at run time. Confusing the two is very common.

## Building and running

The `docker build` command reads the Dockerfile and creates an image. The `docker run` command starts a container from it.

```bash
docker build -t myapp:demo .          # build an image from the current folder
docker images                        # list local images
docker run -d --name web -p 8080:8000 myapp:demo
docker ps                            # list running containers
docker logs web                      # show the container's output
docker stop web                      # stop it
docker rm web                        # remove the stopped container
```

The `-t` flag names and tags the image. The final `.` is the **build context**, the folder whose files Docker can copy from. In `docker run`, `-d` runs in the background (detached), `--name` gives a friendly name, and `-p 8080:8000` **publishes** a port: traffic to port 8080 on your machine is forwarded to port 8000 in the container. A `.dockerignore` file, listing things such as `.git` and local secrets, keeps them out of the build context.

## Volumes and networks

A container's own filesystem layer disappears when the container is removed. That is fine for code, but not for a database's files. A **volume** is storage managed outside the container's lifecycle that you attach at a path inside it. Data written there survives when the container is replaced, so you can upgrade a database image without losing data. A **bind mount** is a related idea that maps a folder from your machine into the container, which is handy for editing code during development.

Containers also need to talk to each other. A **network** is a virtual link between containers. On a user-defined network, containers can reach each other by name, so a web container can connect to a host called `db` without knowing an IP address. Only ports you publish with `-p` are reachable from outside the machine, which keeps internal services such as databases private.

```mermaid
flowchart LR
    user["Browser"] -->|"published port"| web["web container"]
    web -->|"private network"| db["db container"]
    db --- vol[("volume")]
```

Notice that the browser reaches only the web container. The database is reachable only on the private network, and its data lives in a volume.

## Multi-stage builds

Building software often needs tools you do not need to run it, such as compilers. If they stay in the final image, it becomes large and offers more for an attacker to use. A **multi-stage build** uses several `FROM` stages in one Dockerfile and copies only the results you need into the final stage.

```dockerfile
# Stage 1: build with the full toolchain
FROM golang:1 AS builder
WORKDIR /src
COPY . .
RUN go build -o /out/server .

# Stage 2: ship only the compiled program
FROM debian:stable-slim
COPY --from=builder /out/server /usr/local/bin/server
USER nobody
CMD ["server"]
```

The first stage contains the compiler and source. The second stage starts clean and receives only the finished binary through `COPY --from=builder`. Everything else is discarded. The final image is smaller, downloads faster and has fewer parts to patch. The image names above are illustrative; use ones that suit your project.

## Image hygiene and security basics

Containers isolate processes, but they are not magic security boundaries. A few habits cover most risk.

- **Use trusted, minimal base images** and keep them updated, because old base images carry known flaws.
- **Do not run as root.** Create and switch to an unprivileged user so a compromised app has fewer powers.
- **Never bake secrets into images.** Anything you `COPY` or set in the Dockerfile stays in the layers, and anyone with the image can read it. Pass secrets at run time through your platform's secret mechanism.
- **Install only what you need,** and remove build tools with a multi-stage build.
- **Pin versions** of base images and dependencies so builds are repeatable.
- **Scan images** with a vulnerability scanner as part of your pipeline.

Remember that a container can be thrown away and recreated. Treat containers as disposable and keep state in volumes or external services.

## Docker Compose

Real applications are often several containers: a web app, a database and a cache. Starting each by hand with long commands is tedious and error-prone. **Docker Compose** lets you describe a multi-container application in one YAML file and start it all with a single command.

```yaml
services:
  web:
    build: .
    ports:
      - "8080:8000"
    depends_on:
      - db
  db:
    image: postgres   # pin an exact version in real projects
    environment:
      POSTGRES_PASSWORD: example-only-change-me
    volumes:
      - dbdata:/var/lib/postgresql/data
volumes:
  dbdata:
```

You would run it with `docker compose up`. The file declares two services, the ports to publish, a named volume for database data, and that `web` should start after `db`. Compose also puts both services on a shared network, so `web` can reach `db` by that name. The password shown is a placeholder for a throwaway local setup; real passwords belong in a secret store. Compose suits local development and small setups, while larger production systems typically use a container orchestrator.

## Common mistakes

- **Copying all source before installing dependencies.** Every code edit then reinstalls everything. Copy the dependency file first.
- **Running as root and baking in secrets.** Use `USER` and provide secrets at run time.
- **Storing important data inside the container.** Use a volume, or the data disappears with the container.
- **Relying on the `latest` tag.** Pin specific versions so deployments are reproducible.
- **Forgetting that `EXPOSE` does not publish a port.** Use `-p` or a Compose `ports` entry.

## Quick check

1. What is the difference between an image and a container?

**Answer:** An image is a read-only template. A container is a running instance of it, with its own thin writable layer.

2. Why should `COPY . .` come after installing dependencies?

**Answer:** Source changes often. Placing it later keeps the dependency layer cached, so rebuilds are quick.

3. How does a multi-stage build make an image smaller?

**Answer:** Build tools stay in an early stage, and only the needed output is copied into a clean final stage.

4. Why use a volume for a database?

**Answer:** The container's writable layer is lost when it is removed, while a volume keeps data outside the container's lifecycle.

## Key takeaways

- Containers package an app with its dependencies and share the host kernel, so they are lighter than virtual machines.
- An image is a read-only template made of layers; a container is a running instance.
- Order Dockerfile instructions from least to most frequently changing to benefit from the build cache.
- `RUN` executes at build time and `CMD` at run time; `EXPOSE` only documents a port.
- Volumes keep data beyond a container's life, and networks let containers reach each other by name.
- Multi-stage builds, non-root users, pinned versions and keeping secrets out of images improve safety and size.
- Docker Compose describes a multi-container application in one file for local and small setups.
