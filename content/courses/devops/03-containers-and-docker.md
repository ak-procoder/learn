---
title: Containers and Docker
summary: Describe how containers differ from virtual machines, then build, run, and compose containers with Docker.
duration: 18
order: 3
---

# Containers and Docker

A **container** packages an application together with everything it needs to run. This solves the classic problem of software that works on one machine but fails on another.

## Containers versus virtual machines

A **virtual machine (VM)** emulates a full computer, including its own operating system. A container shares the host's operating system kernel and isolates only the application's processes and files.

```mermaid
flowchart LR
    A[App A] --> B["Guest OS"]
    B --> C[Hypervisor]
    C --> H["Host hardware"]
    D[App B] --> E["Container runtime"]
    E --> G["Host OS"]
    G --> H
```

## Comparison

| Aspect | Virtual machine | Container |
| --- | --- | --- |
| Isolation | Strong, separate OS | Process-level, shared kernel |
| Size | Often gigabytes | Often megabytes to a few hundred |
| Startup | Minutes | Seconds or less |
| Best for | Running different operating systems | Packaging and scaling applications |

Containers are lighter, so you can run many more of them on one machine. VMs still make sense when you need stronger isolation or a different operating system.

## Images and layers

An **image** is a read-only template that contains your application and its dependencies. A **container** is a running instance of an image.

Images are built from **layers**. Each instruction in a build adds a layer, and Docker caches layers it has already built. If a step and everything before it are unchanged, Docker reuses the cached result, which makes rebuilds fast.

Images are stored in a **registry** and identified by a name and a tag, such as `myapp:1.0`.

## A Dockerfile

A **Dockerfile** is a text recipe for building an image. This example packages a small Python web service.

```dockerfile {4-5}
FROM python:3.12-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
EXPOSE 8000
CMD ["python", "app.py"]
```

The requirements file is copied and installed before the rest of the code. Dependencies change rarely, so that layer stays cached while your source code changes.

## Building and running

Build an image with `docker build`, then start a container from it with `docker run`.

```bash
docker build -t myapp:1.0 .
docker run -d --name web -p 8080:8000 myapp:1.0

docker ps
docker logs web
docker stop web
```

The `-d` flag runs the container in the background. `docker ps` lists running containers and `docker logs` shows their output.

## Ports

A container has its own network space. To reach a service inside it, you **publish** a port with `-p host:container`.

In `-p 8080:8000`, traffic to port 8080 on your machine is forwarded to port 8000 inside the container. After that command, a browser at `http://localhost:8080` talks to the app.

The `EXPOSE` line in a Dockerfile only documents which port the app uses. It does not publish anything by itself.

## Volumes

A container's own filesystem is temporary. When the container is removed, its changes disappear. A **volume** stores data outside the container so it survives restarts and replacement.

```bash
docker volume create app-data
docker run -d --name db -v app-data:/var/lib/data myapp:1.0
```

Use volumes for databases and uploads. A **bind mount**, such as `-v ./src:/app`, links a folder from your machine and is handy during development.

## Docker Compose

Real applications use several containers. **Docker Compose** describes them together in one YAML file and starts them with a single command.

```yaml
services:
  web:
    build: .
    ports:
      - "8080:8000"
    depends_on:
      - db
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: example
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
```

Run `docker compose up` to start both services and `docker compose down` to stop them. The password here is for local learning only; never commit real secrets.

## Quick check

What is the difference between an image and a container?

1. An image is a running process; a container is a stored file
2. An image is a read-only template; a container is a running instance of it
3. They are the same thing with different names

**Answer:** Option 2, because you build an image once and can start many containers from it.
