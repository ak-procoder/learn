---
title: "Virtualization Technologies"
summary: "Comprehensive study of hypervisors, containers, virtual machines, and virtualization platforms"
duration: 300
order: 4
---

# Virtualization Technologies

## Introduction to Virtualization

### What is Virtualization?

**Definition**: Technology that allows creating multiple simulated environments or dedicated resources from a single physical hardware system

**Core Concept**: Abstraction layer between physical hardware and the software running on it

### Why Virtualization Matters

**Before Virtualization**:
- One application per physical server
- Low resource utilization (10-15%)
- High hardware costs
- Physical space requirements
- Complex deployment
- Difficult disaster recovery

**After Virtualization**:
- Multiple virtual machines per server
- Higher utilization (60-70%+)
- Reduced hardware costs
- Better space efficiency
- Rapid deployment
- Easy backup and recovery

### Key Benefits

### Resource Efficiency
- Better hardware utilization
- Consolidate multiple workloads
- Reduce energy consumption
- Lower cooling requirements

### Operational Benefits
- Rapid provisioning
- Easy cloning and templating
- Simplified backup/restore
- Hardware independence
- Live migration
- Simplified disaster recovery

### Cost Savings
- Fewer physical servers
- Reduced power and cooling
- Less physical space
- Lower management overhead

### Flexibility
- Test environments
- Development isolation
- Legacy application support
- Multiple OS support

### Types of Virtualization

### Server Virtualization
Running multiple virtual servers on one physical server

### Desktop Virtualization
Virtual desktop infrastructure (VDI)

### Application Virtualization
Applications run in isolated environments

### Network Virtualization
Software-defined networking (SDN)

### Storage Virtualization
Virtual storage pools from multiple devices

### Containerization
Lightweight application virtualization

### Foundation of Cloud Computing

**Cloud depends on virtualization**:
- Multi-tenancy
- Resource pooling
- Rapid elasticity
- On-demand self-service

**Evolution**: Traditional virtualization → Cloud IaaS → Containers → Serverless

### Historical Context

- **1960s**: IBM mainframe virtualization
- **1998**: VMware founded
- **2000s**: x86 virtualization mainstream
- **2010s**: Containers emerge (Docker 2013)
- **2014**: Kubernetes released
- **Present**: Hybrid virtualization and container orchestration

---

## Hypervisors - The Foundation

### What is a Hypervisor?

**Definition**: Software that creates and runs virtual machines by sitting between hardware and operating system

**Also Called**: Virtual Machine Monitor (VMM)

**Role**: Manages allocation of physical resources to virtual machines

### Type 1 Hypervisors (Bare Metal)

**Architecture**: Runs directly on physical hardware

**Characteristics**:
- Better performance
- Lower overhead
- More efficient
- Enterprise-grade
- Higher security

**Examples**:

**VMware ESXi**:
- Industry leader
- Enterprise features
- vCenter management
- High availability

**Microsoft Hyper-V**:
- Built into Windows Server
- Azure integration
- Good performance
- Cost-effective

**KVM (Kernel-based Virtual Machine)**:
- Open source
- Built into Linux kernel
- Used by many cloud providers
- Excellent performance

**Citrix Hypervisor (XenServer)**:
- Open source
- Desktop virtualization focus
- Good scalability

**Oracle VM**:
- Oracle workload optimization
- Enterprise features

### Type 2 Hypervisors (Hosted)

**Architecture**: Runs on top of an existing operating system

**Characteristics**:
- Easier to set up
- Better for desktop use
- Lower performance
- Development/testing focus
- More overhead

**Examples**:

**VMware Workstation**:
- Professional development tool
- Snapshot and cloning
- Network simulation

**VMware Fusion** (macOS):
- Mac development
- Windows on Mac
- Good integration

**Oracle VirtualBox**:
- Free and open source
- Cross-platform
- Extension packs
- Good for learning

**Parallels Desktop** (macOS):
- Excellent Mac integration
- High performance
- Commercial product

### Type 1 vs Type 2 Comparison

| Feature | Type 1 (Bare Metal) | Type 2 (Hosted) |
|---------|-------------------|----------------|
| **Performance** | Excellent | Good |
| **Use Case** | Production, Enterprise | Development, Testing |
| **Resource Overhead** | Minimal | Higher |
| **Setup Complexity** | More complex | Easier |
| **Cost** | Often commercial | Often free |
| **Scalability** | High | Limited |
| **Security** | Better isolation | Depends on host OS |

### How Hypervisors Work

### Resource Allocation
- CPU scheduling
- Memory management
- Storage provisioning
- Network virtualization

### Hardware Abstraction
- Presents virtual hardware to VMs
- Translates VM requests to physical hardware
- Isolates VMs from each other

### Key Technologies

**Hardware-Assisted Virtualization**:
- Intel VT-x
- AMD-V
- Required for modern virtualization

**Memory Virtualization**:
- Intel EPT (Extended Page Tables)
- AMD RVI (Rapid Virtualization Indexing)

**I/O Virtualization**:
- SR-IOV (Single Root I/O Virtualization)
- Para-virtualized devices

### Choosing a Hypervisor

**Considerations**:
- Performance requirements
- Budget
- Existing skills and infrastructure
- Scalability needs
- Support requirements
- Feature requirements
- Integration with cloud

**Enterprise**: VMware ESXi, Hyper-V, KVM

**Development**: VirtualBox, VMware Workstation

**Cloud**: KVM (AWS, GCP), Hyper-V (Azure)

---

## Virtual Machines - Deep Dive

### Virtual Machine Architecture

**Definition**: Software emulation of a physical computer

**Components**:

### Virtual Hardware
- **Virtual CPU (vCPU)**: Scheduled on physical CPUs
- **Virtual Memory (vRAM)**: Allocated from physical RAM
- **Virtual Disk**: Files on physical storage
- **Virtual Network Interface**: Software network adapter
- **Virtual Peripherals**: CD/DVD, USB, etc.

### Guest Operating System
- Full OS installation
- Runs independently
- Unaware it's virtualized
- Windows, Linux, or other OS

### Applications
- Run normally on guest OS
- Isolated from host and other VMs
- Standard application installation

### VM Lifecycle

### Creation
1. Define VM specifications
2. Allocate resources
3. Install operating system
4. Configure network
5. Install applications

### Operations
- **Start/Stop**: Power on/off VM
- **Pause/Resume**: Suspend execution
- **Snapshot**: Save VM state
- **Clone**: Create copy
- **Migrate**: Move to another host

### Maintenance
- Resource adjustments
- Updates and patches
- Backup
- Monitoring

### Decommissioning
- Shutdown
- Data backup
- Resource reclamation
- Deletion

### VM Resource Management

### CPU Allocation

**Oversubscription**:
- More vCPUs than physical cores
- Safe if not all VMs at max usage
- Typical ratio: 4:1 to 8:1

**CPU Shares/Reservations**:
- Guarantee minimum CPU
- Set maximum CPU
- Prioritize critical VMs

### Memory Management

**Techniques**:

**Memory Overcommitment**:
- Allocate more total vRAM than physical
- Works if VMs don't use all allocated memory

**Memory Ballooning**:
- Reclaim unused memory from VMs
- Driver in guest OS
- Dynamic adjustment

**Memory Compression**:
- Compress RAM pages
- Reduce memory pressure

**Memory Sharing**:
- Deduplicate identical pages
- Common for many similar VMs

**Memory Swapping**:
- Swap to disk (last resort)
- Performance impact

### Storage

**Virtual Disk Formats**:
- **VMDK** (VMware)
- **VHD/VHDX** (Hyper-V)
- **QCOW2** (KVM/QEMU)
- **VDI** (VirtualBox)

**Storage Types**:

**Thick Provisioned**:
- Full space allocated upfront
- Better performance
- No risk of running out

**Thin Provisioned**:
- Grows as needed
- Better space efficiency
- Risk of storage exhaustion

**Storage Features**:
- Snapshots
- Linked clones
- Storage vMotion (VMware)

### Networking

**Virtual Switch**:
- Software network switch
- Connects VMs to physical network
- VLAN support

**Network Modes**:

**Bridged**:
- VM on same network as host
- Gets own IP address
- Full network access

**NAT**:
- VM shares host's IP
- Outbound access
- Limited inbound access

**Host-Only**:
- VMs communicate with host only
- Isolated network
- Testing scenarios

**Internal**:
- VMs communicate with each other
- No host access

### Advanced VM Features

### Snapshots
- Point-in-time state
- Quick rollback
- Before updates/changes
- Not a backup solution

### Templates
- Pre-configured VM image
- Rapid deployment
- Consistency
- Clone from template

### High Availability
- Automatic restart on failure
- Host failure detection
- VM-level redundancy

### Live Migration
- Move running VM between hosts
- Zero downtime
- Load balancing
- Maintenance flexibility

### Resource Pools
- Group VMs
- Shared resource allocation
- Hierarchical structure
- Priority management

### Performance Optimization

**Best Practices**:
- Right-size VMs (don't over-allocate)
- Use VM tools/guest additions
- Enable hardware virtualization
- Use para-virtualized drivers
- Regular monitoring
- Avoid overcommitment of critical resources

---

## Introduction to Containers

### What are Containers?

**Definition**: Lightweight, standalone, executable packages that include everything needed to run software: code, runtime, libraries, and system tools

**Key Concept**: OS-level virtualization, not hardware virtualization

### Containers vs Virtual Machines

### Architecture Differences

**Virtual Machines**:
```
[Application] [Application]
[Guest OS]    [Guest OS]
[Hypervisor]
[Host OS]
[Physical Hardware]
```

**Containers**:
```
[Application] [Application]
[Container Runtime]
[Host OS]
[Physical Hardware]
```

### Comparison

| Aspect | Virtual Machines | Containers |
|--------|-----------------|------------|
| **Size** | GBs | MBs |
| **Startup Time** | Minutes | Seconds |
| **Resource Usage** | Higher | Lower |
| **Isolation** | Complete | Process-level |
| **Portability** | OS Image | Application-focused |
| **Density** | 10s per host | 100s-1000s per host |
| **OS** | Multiple different OS | Share host OS kernel |

### Why Containers?

### Benefits

**Lightweight**:
- No full OS overhead
- Share host kernel
- Minimal resource usage

**Fast**:
- Quick startup (seconds)
- Rapid deployment
- Fast scaling

**Portable**:
- "Build once, run anywhere"
- Consistent across environments
- Development to production parity

**Efficient**:
- High density
- Better resource utilization
- Lower costs

**Isolation**:
- Process and filesystem isolation
- Resource constraints
- Network namespaces

**Microservices**:
- Ideal for microservices architecture
- Independent deployment
- Service scalability

### Use Cases

**Application Deployment**:
- Web applications
- APIs and microservices
- Batch jobs

**Development**:
- Consistent dev environments
- CI/CD pipelines
- Testing isolation

**Cloud-Native Apps**:
- Kubernetes deployments
- Serverless functions
- PaaS platforms

### Container Components

### Container Image

**Definition**: Read-only template for creating containers

**Characteristics**:
- Layered filesystem
- Immutable
- Version controlled
- Shareable

**Image Layers**:
```
[Application Layer]
[Dependency Layer]
[Runtime Layer]
[Base OS Layer]
```

**Image Registries**:
- Docker Hub
- Amazon ECR
- Google Container Registry
- Azure Container Registry
- Private registries

### Container Runtime

**Definition**: Software that executes containers

**Responsibilities**:
- Image management
- Container lifecycle
- Resource isolation
- Networking

**Examples**:
- Docker Engine
- containerd
- CRI-O
- rkt (deprecated)

### Container Orchestration

**Definition**: Automated management of containerized applications

**Functions**:
- Deployment
- Scaling
- Load balancing
- Service discovery
- Health monitoring
- Rolling updates

**Tools**:
- Kubernetes
- Docker Swarm
- Amazon ECS
- Nomad

### Container Technology Foundation

### Linux Namespaces

**Provides isolation for**:
- **PID**: Process IDs
- **NET**: Network stack
- **MNT**: Filesystem mounts
- **UTS**: Hostname
- **IPC**: Inter-process communication
- **USER**: User and group IDs
- **Cgroup**: Control group hierarchy

### Control Groups (cgroups)

**Resource limits**:
- CPU
- Memory
- Disk I/O
- Network bandwidth

**Functions**:
- Resource accounting
- Prioritization
- Control

### Union Filesystems

**Examples**: overlay2, aufs, devicemapper

**Capabilities**:
- Layer images
- Copy-on-write
- Space efficiency

### Container Ecosystem

**Build**: Dockerfile, Buildpacks

**Runtime**: Docker, containerd, CRI-O

**Orchestration**: Kubernetes, Swarm, ECS, EKS

**Registry**: Docker Hub, ECR, GCR, ACR

**Monitoring**: Prometheus, Datadog, New Relic

**Security**: Aqua, Twistlock, Falco

**Networking**: Calico, Flannel, Weave

**Storage**: Portworx, Rook, CSI drivers

### When to Use Containers vs VMs

**Use Containers When**:
- Microservices architecture
- Cloud-native applications
- Need high density
- Rapid scaling requirements
- DevOps/CI/CD environments
- Consistent environments needed

**Use VMs When**:
- Need different operating systems
- Strong isolation requirements
- Legacy applications
- Windows applications (though containers now supported)
- Compliance requirements mandate VM isolation

**Use Both (Common)**:
- Containers on VM infrastructure
- Kubernetes on VMs
- Hybrid approach for different workloads

---

## Docker - Container Platform

### What is Docker?

**Definition**: Platform for developing, shipping, and running applications in containers

**Components**:
- **Docker Engine**: Container runtime
- **Docker CLI**: Command-line interface
- **Docker Desktop**: Desktop application (Windows/Mac)
- **Docker Hub**: Public container registry
- **Docker Compose**: Multi-container applications

### Docker Architecture

### Components

**Docker Daemon (dockerd)**:
- Runs on host
- Manages containers, images, networks, volumes
- Listens for Docker API requests

**Docker Client (docker)**:
- Command-line tool
- Communicates with daemon
- User interface to Docker

**Docker Registry**:
- Stores Docker images
- Public (Docker Hub) or private
- Push and pull images

**Architecture**:
```
[Docker Client] --API--> [Docker Daemon]
                              |
                              +-- [Containers]
                              +-- [Images]
                              +-- [Networks]
                              +-- [Volumes]
                              |
                         [Registry]
```

### Docker Images

### Creating Images

**Dockerfile**: Text file with instructions

**Example Dockerfile**:
```dockerfile
# Base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Expose port
EXPOSE 3000

# Define startup command
CMD ["node", "server.js"]
```

### Dockerfile Instructions

**FROM**: Base image

**WORKDIR**: Set working directory

**COPY/ADD**: Copy files into image

**RUN**: Execute commands (build time)

**CMD**: Default command (runtime)

**ENTRYPOINT**: Configurable command

**EXPOSE**: Document ports

**ENV**: Set environment variables

**ARG**: Build arguments

**VOLUME**: Define mount points

### Image Layers

**Layer Caching**:
- Each instruction creates a layer
- Layers are cached
- Unchanged layers reused
- Order matters for build speed

**Best Practices**:
- Order commands by change frequency
- Combine commands with &&
- Use .dockerignore
- Multi-stage builds

### Multi-Stage Builds

**Purpose**: Smaller final images

**Example**:
```dockerfile
# Build stage
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY package*.json ./
RUN npm ci --only=production
CMD ["node", "dist/server.js"]
```

**Benefits**:
- Smaller images
- Exclude build tools
- Security improvement

### Docker Containers

### Container Lifecycle

**Create**:
```bash
docker create <image>
```

**Start**:
```bash
docker start <container>
```

**Run** (create + start):
```bash
docker run <image>
```

**Stop**:
```bash
docker stop <container>
```

**Remove**:
```bash
docker rm <container>
```

### Common Container Commands

**Run container**:
```bash
docker run -d -p 8080:80 --name myapp nginx
```
- `-d`: Detached mode
- `-p`: Port mapping (host:container)
- `--name`: Container name

**List containers**:
```bash
docker ps        # Running containers
docker ps -a     # All containers
```

**View logs**:
```bash
docker logs <container>
docker logs -f <container>  # Follow
```

**Execute command**:
```bash
docker exec -it <container> /bin/bash
```

**Inspect container**:
```bash
docker inspect <container>
```

**Container stats**:
```bash
docker stats
```

### Docker Networking

### Network Types

**Bridge** (default):
- Private network
- Containers can communicate
- NAT to outside

**Host**:
- Use host network
- No isolation
- Better performance

**None**:
- No networking
- Complete isolation

**Custom Bridge**:
- User-defined networks
- Better isolation
- Service discovery

**Commands**:
```bash
docker network create mynetwork
docker run --network mynetwork myapp
```

### Docker Volumes

### Storage Types

**Volumes** (Recommended):
- Managed by Docker
- Persist data
- Can be shared

**Bind Mounts**:
- Map host directory
- Direct access
- Development use

**tmpfs Mounts**:
- Memory storage
- Temporary data

**Commands**:
```bash
docker volume create mydata
docker run -v mydata:/data myapp
docker run -v /host/path:/container/path myapp
```

### Docker Compose

### Multi-Container Applications

**docker-compose.yml**:
```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "8080:80"
    depends_on:
      - db
    environment:
      - DB_HOST=db
  db:
    image: postgres:15
    volumes:
      - db-data:/var/lib/postgresql/data
    environment:
      - POSTGRES_PASSWORD=secret

volumes:
  db-data:
```

**Commands**:
```bash
docker-compose up -d     # Start services
docker-compose down      # Stop and remove
docker-compose ps        # List services
docker-compose logs      # View logs
```

### Docker Best Practices

**Images**:
- Use official base images
- Keep images small
- Use specific tags (not :latest in prod)
- Scan for vulnerabilities
- Multi-stage builds

**Containers**:
- One process per container
- Don't run as root
- Use read-only filesystems when possible
- Set resource limits
- Health checks

**Security**:
- Regularly update images
- Scan for vulnerabilities
- Use secrets management
- Limit container privileges
- Network segmentation

---

## Introduction to Kubernetes

### What is Kubernetes?

**Definition**: Open-source container orchestration platform for automating deployment, scaling, and management of containerized applications

**Also Called**: K8s (numeronym: K-8 letters-s)

**Origin**: Developed by Google, based on their internal Borg system, released 2014

**Maintained By**: Cloud Native Computing Foundation (CNCF)

### Why Kubernetes?

### Problems Kubernetes Solves

**Manual Container Management**:
- Deploying 100s-1000s of containers manually
- Scaling challenges
- Health monitoring
- Load distribution
- Service discovery

**High Availability**:
- Automatic failover
- Self-healing
- Zero downtime deployments

**Resource Optimization**:
- Efficient resource allocation
- Automatic scaling
- Multitenancy

### Key Benefits

**Automated Operations**:
- Self-healing
- Auto-scaling
- Auto-placement
- Rollback capabilities

**Portability**:
- Run anywhere: on-premises, cloud, hybrid
- Not locked to specific cloud provider
- Consistent across environments

**Declarative Configuration**:
- Describe desired state
- Kubernetes ensures actual state matches
- Infrastructure as Code

**Ecosystem**:
- Huge community
- Rich tooling
- Service mesh, monitoring, CI/CD integration

### Kubernetes Architecture

### Control Plane (Master)

**Components**:

**API Server (kube-apiserver)**:
- Front-end for Kubernetes
- RESTful API
- Authentication and authorization
- Validates and processes requests

**etcd**:
- Distributed key-value store
- Cluster state storage
- Configuration data
- Service discovery

**Scheduler (kube-scheduler)**:
- Assigns Pods to Nodes
- Resource requirements
- Constraints and policies
- Load balancing

**Controller Manager (kube-controller-manager)**:
- Runs controller processes
- Node controller
- Replication controller
- Endpoints controller
- Service account controller

**Cloud Controller Manager**:
- Cloud-specific control logic
- Load balancers
- Storage
- Routing

### Worker Nodes

**Components**:

**Kubelet**:
- Agent on each node
- Ensures containers running
- Communicates with control plane
- Reports node and pod status

**Container Runtime**:
- Runs containers
- Docker, containerd, CRI-O
- Pulls images
- Manages container lifecycle

**Kube-proxy**:
- Network proxy on each node
- Maintains network rules
- Load balancing traffic
- Service abstraction

**Architecture Diagram**:
```
[Control Plane]
  ├── API Server
  ├── etcd
  ├── Scheduler
  └── Controller Manager

[Worker Node 1]         [Worker Node 2]
  ├── Kubelet             ├── Kubelet
  ├── Kube-proxy          ├── Kube-proxy
  ├── Container Runtime   ├── Container Runtime
  └── Pods                └── Pods
```

### Core Concepts

### Pods

**Definition**: Smallest deployable unit in Kubernetes

**Characteristics**:
- One or more containers
- Share network namespace
- Share volumes
- Scheduled together
- Ephemeral (can be destroyed/recreated)

**Use Cases**:
- Single container (most common)
- Tightly coupled containers (sidecar pattern)

### Services

**Definition**: Abstraction to expose Pods

**Types**:

**ClusterIP** (default):
- Internal cluster access only
- Virtual IP for service

**NodePort**:
- Exposes service on each node's IP
- External access via <NodeIP>:<NodePort>

**LoadBalancer**:
- Cloud provider load balancer
- External IP address
- Routes traffic to service

**ExternalName**:
- Maps to DNS name

### Deployments

**Definition**: Declarative updates for Pods

**Features**:
- Desired state specification
- Rolling updates
- Rollback capability
- Scaling
- Self-healing

### Namespaces

**Definition**: Virtual clusters within physical cluster

**Use Cases**:
- Multi-tenancy
- Environment separation (dev, staging, prod)
- Resource isolation
- Team separation

**Default Namespaces**:
- `default`: Default namespace
- `kube-system`: Kubernetes system components
- `kube-public`: Public resources
- `kube-node-lease`: Node heartbeats

### Kubernetes Objects

All Kubernetes objects are defined using YAML (or JSON)

**Pod Example**:
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
  labels:
    app: nginx
spec:
  containers:
  - name: nginx
    image: nginx:1.21
    ports:
    - containerPort: 80
```

**Deployment Example**:
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:1.21
        ports:
        - containerPort: 80
```

### kubectl - Kubernetes CLI

**Basic Commands**:

```bash
# Get cluster info
kubectl cluster-info

# List nodes
kubectl get nodes

# List pods
kubectl get pods
kubectl get pods -n namespace

# Describe resource
kubectl describe pod <pod-name>

# Create resource from YAML
kubectl apply -f deployment.yaml

# Delete resource
kubectl delete -f deployment.yaml
kubectl delete pod <pod-name>

# View logs
kubectl logs <pod-name>

# Execute command in pod
kubectl exec -it <pod-name> -- /bin/bash

# Scale deployment
kubectl scale deployment <name> --replicas=5
```

### When to Use Kubernetes

**Good Fit**:
- Microservices architecture
- Cloud-native applications
- Need high availability
- Frequent deployments
- Variable workloads
- Multi-cloud strategy

**Might Be Overkill**:
- Simple monolithic applications
- Small-scale applications
- Limited team expertise
- Simple deployment needs

### Kubernetes Ecosystem

**Cloud Providers**:
- Amazon EKS
- Azure AKS
- Google GKE
- DigitalOcean Kubernetes

**Service Mesh**:
- Istio
- Linkerd
- Consul

**Monitoring**:
- Prometheus
- Grafana
- Datadog

**CI/CD**:
- Jenkins
- GitLab CI
- Argo CD
- Flux

**Package Management**:
- Helm
- Kustomize

---

## Kubernetes Workloads and Controllers

### Kubernetes Workload Resources

### ReplicaSet

**Purpose**: Maintain stable set of replica Pods

**Features**:
- Ensures specified number of Pods running
- Selects Pods via labels
- Self-healing
- Usually managed by Deployment

**Example**:
```yaml
apiVersion: apps/v1
kind: ReplicaSet
metadata:
  name: frontend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
      - name: nginx
        image: nginx:1.21
```

### Deployment

**Purpose**: Declarative updates for Pods and ReplicaSets

**Key Features**:

**Rolling Updates**:
- Gradual replacement of Pods
- Zero downtime
- Configurable update strategy

**Rollback**:
- View revision history
- Rollback to previous version
- Quick recovery

**Scaling**:
- Horizontal scaling
- Manual or automated
- Update replicas count

**Update Strategies**:

**RollingUpdate** (default):
- MaxSurge: Extra Pods during update
- MaxUnavailable: Pods unavailable during update

**Recreate**:
- Terminate all Pods first
- Then create new ones
- Brief downtime

**Commands**:
```bash
# Create deployment
kubectl create deployment nginx --image=nginx:1.21

# Scale
kubectl scale deployment nginx --replicas=5

# Update image
kubectl set image deployment/nginx nginx=nginx:1.22

# Rollout status
kubectl rollout status deployment/nginx

# Rollback
kubectl rollout undo deployment/nginx

# Rollout history
kubectl rollout history deployment/nginx
```

### StatefulSet

**Purpose**: Manage stateful applications

**Characteristics**:
- Stable, unique network identifiers
- Stable, persistent storage
- Ordered, graceful deployment and scaling
- Ordered, automated rolling updates

**Use Cases**:
- Databases
- Distributed systems
- Applications requiring stable identity

**Differences from Deployment**:
- Ordered Pod creation (0, 1, 2...)
- Stable pod names
- Persistent volumes per Pod

**Example**:
```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: mongodb
spec:
  serviceName: mongodb
  replicas: 3
  selector:
    matchLabels:
      app: mongodb
  template:
    metadata:
      labels:
        app: mongodb
    spec:
      containers:
      - name: mongodb
        image: mongo:5.0
        volumeMounts:
        - name: data
          mountPath: /data/db
  volumeClaimTemplates:
  - metadata:
      name: data
    spec:
      accessModes: ["ReadWriteOnce"]
      resources:
        requests:
          storage: 10Gi
```

### DaemonSet

**Purpose**: Ensure a Pod runs on all (or some) nodes

**Use Cases**:
- Log collection (Fluentd, Logstash)
- Monitoring agents (Node Exporter, Datadog)
- Network plugins
- Storage daemons

**Characteristics**:
- One Pod per node
- Automatically added to new nodes
- Removed when nodes deleted

### Job

**Purpose**: Run tasks to completion

**Characteristics**:
- Creates one or more Pods
- Ensures successful completion
- Retries on failure
- Runs to completion then stops

**Use Cases**:
- Batch processing
- Data migrations
- Backups
- One-time tasks

**Example**:
```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: data-migration
spec:
  template:
    spec:
      containers:
      - name: migration
        image: migration-tool:latest
        command: ["./migrate"]
      restartPolicy: OnFailure
  backoffLimit: 3
```

### CronJob

**Purpose**: Run Jobs on a schedule

**Characteristics**:
- Cron syntax for scheduling
- Creates Jobs on schedule
- Configurable concurrency

**Use Cases**:
- Scheduled backups
- Report generation
- Cleanup tasks
- Periodic data processing

**Example**:
```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: backup
spec:
  schedule: "0 2 * * *"  # 2 AM daily
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: backup
            image: backup-tool:latest
            command: ["./backup.sh"]
          restartPolicy: OnFailure
```

### Choosing the Right Workload

**Deployment**: Stateless applications (web servers, APIs)

**StatefulSet**: Stateful applications (databases, message queues)

**DaemonSet**: Node-level services (monitoring, logging)

**Job**: One-time tasks

**CronJob**: Scheduled recurring tasks

---

## Kubernetes Storage

### Storage in Kubernetes

### Volumes

**Purpose**: Persist data beyond Pod lifecycle

**Problem**: Container filesystems are ephemeral

**Solution**: Volumes mount external storage into Pods

### Volume Types

**emptyDir**:
```yaml
volumes:
- name: cache
  emptyDir: {}
```
- Created when Pod starts
- Deleted when Pod removed
- Shared between containers in Pod
- Use: Temporary storage, cache

**hostPath**:
```yaml
volumes:
- name: logs
  hostPath:
    path: /var/log
    type: Directory
```
- Mounts node filesystem
- Persists beyond Pod lifecycle
- Node-specific (not portable)
- Use: Node logs, Docker socket access

**configMap**:
```yaml
volumes:
- name: config
  configMap:
    name: app-config
```
- Mount configuration data
- Key-value pairs as files
- Updates propagated

**secret**:
```yaml
volumes:
- name: secrets
  secret:
    secretName: db-credentials
```
- Mount sensitive data
- Base64 encoded
- Access control

**persistentVolumeClaim**:
```yaml
volumes:
- name: data
  persistentVolumeClaim:
    claimName: my-pvc
```
- Request persistent storage
- Decoupled from Pod lifecycle

### Persistent Volumes (PV)

**Definition**: Cluster-wide storage resource

**Characteristics**:
- Independent of Pod lifecycle
- Provisioned by administrator or dynamically
- Storage abstraction
- Various backends (NFS, cloud storage, etc.)

**Example PV**:
```yaml
apiVersion: v1
kind: PersistentVolume
metadata:
  name: pv-nfs
spec:
  capacity:
    storage: 10Gi
  accessModes:
    - ReadWriteMany
  persistentVolumeReclaimPolicy: Retain
  nfs:
    path: /exports/data
    server: nfs-server.example.com
```

### Persistent Volume Claims (PVC)

**Definition**: User request for storage

**Characteristics**:
- Requests specific size and access mode
- Binds to suitable PV
- Used by Pods

**Example PVC**:
```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: my-pvc
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi
  storageClassName: fast-ssd
```

**Using PVC in Pod**:
```yaml
apiVersion: v1
kind: Pod
metadata:
  name: app
spec:
  containers:
  - name: app
    image: myapp:latest
    volumeMounts:
    - mountPath: /data
      name: storage
  volumes:
  - name: storage
    persistentVolumeClaim:
      claimName: my-pvc
```

### Access Modes

**ReadWriteOnce (RWO)**:
- Mounted read-write by single node
- Most common
- Block storage (EBS, Azure Disk)

**ReadOnlyMany (ROX)**:
- Mounted read-only by many nodes
- Shared configuration

**ReadWriteMany (RWX)**:
- Mounted read-write by many nodes
- Requires network filesystem (NFS, EFS)
- Shared data across Pods

### Reclaim Policies

**Retain**:
- PV kept when PVC deleted
- Manual cleanup required
- Data preserved

**Delete**:
- PV and storage deleted with PVC
- Automatic cleanup
- Common for cloud storage

**Recycle** (deprecated):
- Basic scrub (`rm -rf`)
- Reuse PV

### Storage Classes

**Purpose**: Define different storage tiers

**Features**:
- Dynamic provisioning
- Parameters for provisioner
- Different performance characteristics

**Example**:
```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast-ssd
provisioner: kubernetes.io/aws-ebs
parameters:
  type: gp3
  iopsPerGB: "100"
  fsType: ext4
```

**Cloud Storage Classes**:

**AWS**:
- gp3 (General Purpose SSD)
- io2 (Provisioned IOPS SSD)
- st1 (Throughput Optimized HDD)

**Azure**:
- Premium_LRS (Premium SSD)
- Standard_LRS (Standard HDD)
- StandardSSD_LRS (Standard SSD)

**GCP**:
- pd-standard (Standard persistent disk)
- pd-ssd (SSD persistent disk)
- pd-balanced (Balanced persistent disk)

### Dynamic Provisioning

**Automatic PV creation**:

1. Define StorageClass
2. PVC references StorageClass
3. Kubernetes creates PV automatically
4. PV bound to PVC

**Example**:
```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: auto-provisioned
spec:
  accessModes:
    - ReadWriteOnce
  storageClassName: fast-ssd
  resources:
    requests:
      storage: 20Gi
```

### ConfigMaps and Secrets

**ConfigMap**: Non-sensitive configuration

**Create from literal**:
```bash
kubectl create configmap app-config \
  --from-literal=database=mydb \
  --from-literal=host=db.example.com
```

**Create from file**:
```bash
kubectl create configmap app-config \
  --from-file=config.yaml
```

**Secret**: Sensitive data

**Types**:
- Opaque (generic)
- kubernetes.io/tls
- kubernetes.io/dockerconfigjson

**Create secret**:
```bash
kubectl create secret generic db-password \
  --from-literal=password=secretpass
```

**Use as environment variable**:
```yaml
env:
- name: DB_PASSWORD
  valueFrom:
    secretKeyRef:
      name: db-password
      key: password
```

**Use as volume**:
```yaml
volumes:
- name: config
  secret:
    secretName: db-password
```

### Storage Best Practices

- Use PVC for persistent data
- Choose appropriate access mode
- Use StorageClass for flexibility
- Don't use hostPath in production
- Backup important data
- Monitor storage usage
- Use Secrets for sensitive data
- Rotate secrets regularly

---

## Kubernetes Networking Fundamentals

# Kubernetes Networking Fundamentals

Kubernetes networking enables communication between containers, pods, and external services.

### Networking Model

Kubernetes implements a flat networking model with these requirements:

- **Pod-to-Pod**: All pods can communicate with each other without NAT
- **Node-to-Pod**: Nodes can communicate with all pods without NAT
- **Pod IP Address**: Each pod gets its own IP address
- **Container Network Interface (CNI)**: Plugins implement the networking model

### Network Types

1. **Container-to-Container**: Within a pod via localhost
2. **Pod-to-Pod**: Across nodes via pod network
3. **Pod-to-Service**: Via cluster IP and DNS
4. **External-to-Service**: Via LoadBalancer or Ingress

### CNI Plugins

Popular CNI plugins include:
- **Calico**: Network policies and security
- **Flannel**: Simple overlay network
- **Weave**: Encrypted mesh network
- **Cilium**: eBPF-based networking

Understanding Kubernetes networking is essential for designing distributed applications.

---

## Kubernetes Services

# Kubernetes Services

Services provide stable networking endpoints for accessing pods.

### Service Types

**ClusterIP** (default):
- Internal cluster access only
- Assigned a virtual IP
- Use for internal microservices

**NodePort**:
- Exposes service on each node's IP
- Port range: 30000-32767
- Use for development/testing

**LoadBalancer**:
- Creates external load balancer
- Requires cloud provider support
- Use for production external access

**ExternalName**:
- Maps service to external DNS name
- No proxying involved

### Service Discovery

```yaml
apiVersion: v1
kind: Service
metadata:
  name: my-service
spec:
  selector:
    app: myapp
  ports:
  - port: 80
    targetPort: 8080
  type: LoadBalancer
```

Services use selectors to find pods and provide load balancing automatically.

---

## Kubernetes Ingress

# Kubernetes Ingress

Ingress manages external HTTP/HTTPS access to services, providing routing, SSL termination, and virtual hosting.

### Ingress Components

**Ingress Resource**:
- Defines routing rules
- Specifies hosts and paths
- Configures TLS/SSL

**Ingress Controller**:
- Implements the rules
- Popular controllers: NGINX, Traefik, HAProxy, Istio

### Ingress Example

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: app-ingress
spec:
  rules:
  - host: myapp.example.com
    http:
      paths:
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: api-service
            port:
              number: 80
  tls:
  - hosts:
    - myapp.example.com
    secretName: tls-secret
```

### Benefits

- Centralized routing
- SSL/TLS termination
- Name-based virtual hosting
- Cost-effective (single load balancer)

---

## Kubernetes Network Policies

# Kubernetes Network Policies

Network Policies control traffic flow between pods, providing security at the network layer.

### Policy Types

**Ingress Policies**: Control incoming traffic to pods
**Egress Policies**: Control outgoing traffic from pods

### Example Network Policy

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-policy
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes:
  - Ingress
  - Egress
  ingress:
  - from:
    - podSelector:
        matchLabels:
          app: frontend
    ports:
    - protocol: TCP
      port: 8080
  egress:
  - to:
    - podSelector:
        matchLabels:
          app: database
    ports:
    - protocol: TCP
      port: 5432
```

### Use Cases

- Zero-trust networking
- Microsegmentation
- Compliance requirements
- Attack surface reduction

Network policies require CNI plugin support (Calico, Cilium, Weave).

---

## Kubernetes ConfigMaps

# Kubernetes ConfigMaps

ConfigMaps store non-confidential configuration data as key-value pairs, separating configuration from container images.

### Creating ConfigMaps

**From literal values**:
```bash
kubectl create configmap app-config \
  --from-literal=database_url=postgres://db:5432 \
  --from-literal=cache_enabled=true
```

**From files**:
```bash
kubectl create configmap app-config \
  --from-file=config.json
```

**From YAML**:
```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  database_url: "postgres://db:5432"
  cache_enabled: "true"
  config.json: |
    {
      "timeout": 30,
      "retries": 3
    }
```

### Using ConfigMaps

**Environment variables**:
```yaml
envFrom:
- configMapRef:
    name: app-config
```

**Volume mounts**:
```yaml
volumes:
- name: config
  configMap:
    name: app-config
```

ConfigMaps enable flexible, environment-specific configuration without rebuilding images.

---

## Kubernetes Secrets

# Kubernetes Secrets

Secrets store sensitive information like passwords, tokens, and keys, providing better security than ConfigMaps.

### Secret Types

- **Opaque**: Arbitrary user-defined data (default)
- **kubernetes.io/service-account-token**: Service account token
- **kubernetes.io/dockerconfigjson**: Docker registry credentials
- **kubernetes.io/tls**: TLS certificate and key

### Creating Secrets

```bash
# From literal
kubectl create secret generic db-secret \
  --from-literal=username=admin \
  --from-literal=password=secretpass

# From file
kubectl create secret generic tls-secret \
  --from-file=tls.crt=./cert.crt \
  --from-file=tls.key=./cert.key
```

### Using Secrets

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: app
spec:
  containers:
  - name: app
    image: myapp:1.0
    env:
    - name: DB_PASSWORD
      valueFrom:
        secretKeyRef:
          name: db-secret
          key: password
```

### Best Practices

- Enable encryption at rest
- Use RBAC to restrict access
- Rotate secrets regularly
- Consider external secret management (Vault, AWS Secrets Manager)

---

## Kubernetes Horizontal Pod Autoscaling

# Kubernetes Horizontal Pod Autoscaling (HPA)

HPA automatically scales the number of pods based on observed metrics like CPU utilization or custom metrics.

### How HPA Works

1. Metrics Server collects resource metrics
2. HPA controller queries metrics periodically (default: 15s)
3. Calculates desired replicas based on target metric
4. Scales deployment/replicaset up or down

### Basic HPA Example

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

### Custom Metrics

```yaml
metrics:
- type: Pods
  pods:
    metric:
      name: http_requests_per_second
    target:
      type: AverageValue
      averageValue: "1000"
```

### Prerequisites

- Metrics Server installed
- Resource requests defined in pods
- Appropriate monitoring infrastructure for custom metrics

---

## Kubernetes Vertical Pod Autoscaling

# Kubernetes Vertical Pod Autoscaling (VPA)

VPA automatically adjusts CPU and memory requests/limits for containers based on usage patterns.

### VPA Components

**Recommender**: Monitors resource usage and provides recommendations
**Updater**: Evicts pods that need to be updated with new resources
**Admission Controller**: Sets resource requests on new pods

### VPA Modes

**Off**: Only provides recommendations
**Initial**: Sets resources on pod creation only
**Recreate**: Updates running pods by recreating them
**Auto**: Automatically applies recommendations (future)

### VPA Example

```yaml
apiVersion: autoscaling.k8s.io/v1
kind: VerticalPodAutoscaler
metadata:
  name: app-vpa
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  updatePolicy:
    updateMode: "Recreate"
  resourcePolicy:
    containerPolicies:
    - containerName: "*"
      minAllowed:
        cpu: 100m
        memory: 128Mi
      maxAllowed:
        cpu: 2
        memory: 2Gi
```

### Use Cases

- Right-sizing applications
- Optimizing resource utilization
- Reducing costs
- Handling unpredictable workloads

**Note**: Do not use VPA with HPA on CPU/memory metrics (use custom metrics for HPA instead).

---

## Kubernetes Cluster Autoscaling

# Kubernetes Cluster Autoscaling

Cluster Autoscaler automatically adjusts the number of nodes in a cluster based on pod resource requirements.

### How It Works

1. Detects pending pods that cannot be scheduled
2. Determines if adding nodes would help
3. Triggers cloud provider to add nodes
4. Scales down underutilized nodes when pods can be rescheduled

### Configuration Example (AWS)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cluster-autoscaler
  namespace: kube-system
spec:
  template:
    spec:
      containers:
      - name: cluster-autoscaler
        image: k8s.gcr.io/autoscaling/cluster-autoscaler:v1.21.0
        command:
        - ./cluster-autoscaler
        - --cloud-provider=aws
        - --namespace=kube-system
        - --nodes=1:10:my-node-group
        - --scale-down-delay-after-add=10m
        - --scale-down-unneeded-time=10m
```

### Best Practices

- Set Pod Disruption Budgets (PDB)
- Use node affinity and taints appropriately
- Configure resource requests accurately
- Monitor scaling events
- Use multiple node pools for different workload types

### Cloud Provider Support

- **AWS**: Auto Scaling Groups
- **GCP**: Managed Instance Groups
- **Azure**: Virtual Machine Scale Sets

---

## Kubernetes Monitoring Fundamentals

# Kubernetes Monitoring Fundamentals

Effective monitoring is essential for maintaining healthy Kubernetes clusters and applications.

### Monitoring Layers

**Infrastructure**:
- Node health and resources
- Network performance
- Storage utilization

**Cluster**:
- Control plane components
- API server performance
- Scheduler efficiency

**Application**:
- Pod metrics
- Container resource usage
- Application-specific metrics

### Key Metrics

**Resource Metrics**:
- CPU usage and throttling
- Memory usage and OOM kills
- Disk I/O and network bandwidth

**Workload Metrics**:
- Pod restart count
- Container status
- Deployment rollout status

**Performance Metrics**:
- Request latency
- Error rates
- Throughput

### Monitoring Stack

**Metrics Server**: Basic resource metrics for autoscaling
**Prometheus**: Time-series metrics collection
**Grafana**: Visualization and dashboards
**Alertmanager**: Alert routing and notification

Comprehensive monitoring provides visibility into cluster health and application performance.

---

## Prometheus and Kubernetes

# Prometheus and Kubernetes

Prometheus is the de facto standard for Kubernetes monitoring, providing powerful metrics collection and querying.

### Prometheus Architecture

**Prometheus Server**: Scrapes and stores metrics
**Exporters**: Expose metrics from applications
**Pushgateway**: For short-lived jobs
**Alertmanager**: Handles alerts

### Service Discovery

Prometheus automatically discovers Kubernetes resources:

```yaml
scrape_configs:
- job_name: 'kubernetes-pods'
  kubernetes_sd_configs:
  - role: pod
  relabel_configs:
  - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
    action: keep
    regex: true
  - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_path]
    action: replace
    target_label: __metrics_path__
    regex: (.+)
```

### Common Queries (PromQL)

```promql
# CPU usage by pod
rate(container_cpu_usage_seconds_total[5m])

# Memory usage
container_memory_usage_bytes

# Pod restart count
kube_pod_container_status_restarts_total

# Request rate
rate(http_requests_total[5m])
```

### Kubernetes Monitoring

- **kube-state-metrics**: Cluster state metrics
- **node-exporter**: Node hardware and OS metrics
- **cAdvisor**: Container resource metrics (built into kubelet)

---

## Kubernetes Logging

# Kubernetes Logging

Centralized logging is crucial for debugging, auditing, and monitoring Kubernetes applications.

### Logging Levels

**Application Logs**: stdout/stderr from containers
**Node Logs**: System logs from nodes
**Cluster Logs**: Control plane component logs
**Audit Logs**: API server audit trail

### Logging Patterns

**Node-level Logging**:
- Logs stored on nodes
- Ephemeral, lost when pod deleted
- Use for development only

**Sidecar Container**:
- Dedicated logging container per pod
- Processes and forwards logs
- Higher resource usage

**Cluster-level Logging**:
- Centralized logging system
- Agent on each node (DaemonSet)
- Production recommended

### EFK Stack

**Elasticsearch**: Stores and indexes logs
**Fluentd/Fluent Bit**: Collects and forwards logs
**Kibana**: Visualizes and searches logs

### Fluentd Configuration Example

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: fluentd-config
data:
  fluent.conf: |
    <source>
      @type tail
      path /var/log/containers/*.log
      tag kubernetes.*
      format json
    </source>
    <match kubernetes.**>
      @type elasticsearch
      host elasticsearch
      port 9200
    </match>
```

Structured logging (JSON) makes log parsing and analysis more efficient.

---

## Helm - Kubernetes Package Manager

# Helm - Kubernetes Package Manager

Helm simplifies deploying and managing Kubernetes applications by packaging them as charts.

### Helm Concepts

**Chart**: Package containing Kubernetes manifests
**Release**: Instance of a chart running in cluster
**Repository**: Collection of charts
**Values**: Configuration parameters for charts

### Chart Structure

```
mychart/
  Chart.yaml          # Chart metadata
  values.yaml         # Default configuration
  charts/             # Dependency charts
  templates/          # Kubernetes manifests
    deployment.yaml
    service.yaml
    _helpers.tpl      # Template helpers
```

### Using Helm

```bash
# Add repository
helm repo add bitnami https://charts.bitnami.com/bitnami

# Search for charts
helm search repo nginx

# Install chart
helm install my-nginx bitnami/nginx

# Custom values
helm install my-nginx bitnami/nginx \
  --set replicaCount=3 \
  --set service.type=LoadBalancer

# Upgrade release
helm upgrade my-nginx bitnami/nginx \
  --values custom-values.yaml

# Rollback
helm rollback my-nginx 1
```

### Benefits

- Reusable application packages
- Version management
- Easy rollbacks
- Configuration templating
- Dependency management

Helm is essential for managing complex Kubernetes applications.

---

## Creating Helm Charts

# Creating Helm Charts

Learn to create custom Helm charts for packaging and deploying your applications.

### Creating a Chart

```bash
# Create chart structure
helm create myapp

# Validate chart
helm lint myapp

# Package chart
helm package myapp

# Install from local chart
helm install myapp-release ./myapp
```

### values.yaml Example

```yaml
replicaCount: 2

image:
  repository: myapp
  tag: "1.0.0"
  pullPolicy: IfNotPresent

service:
  type: ClusterIP
  port: 80

resources:
  limits:
    cpu: 500m
    memory: 512Mi
  requests:
    cpu: 250m
    memory: 256Mi

autoscaling:
  enabled: true
  minReplicas: 2
  maxReplicas: 10
  targetCPUUtilizationPercentage: 80
```

### Template Example

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ include "myapp.fullname" . }}
  labels:
    {{- include "myapp.labels" . | nindent 4 }}
spec:
  replicas: {{ .Values.replicaCount }}
  selector:
    matchLabels:
      {{- include "myapp.selectorLabels" . | nindent 6 }}
  template:
    metadata:
      labels:
        {{- include "myapp.selectorLabels" . | nindent 8 }}
    spec:
      containers:
      - name: {{ .Chart.Name }}
        image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
        ports:
        - containerPort: 8080
        resources:
          {{- toYaml .Values.resources | nindent 12 }}
```

Template functions and helpers make charts flexible and reusable.

---

## Container Security Best Practices

# Container Security Best Practices

Security is critical in containerized environments. Follow these practices to secure your containers.

### Image Security

**Use Official Images**: Start with trusted base images
**Scan for Vulnerabilities**: Use tools like Trivy, Clair, Snyk
**Minimal Base Images**: Use Alpine, distroless, or scratch
**Update Regularly**: Keep images patched and current
**Sign Images**: Use Docker Content Trust or Sigstore

### Runtime Security

**Run as Non-Root**:
```dockerfile
RUN adduser -D appuser
USER appuser
```

**Read-Only Root Filesystem**:
```yaml
securityContext:
  readOnlyRootFilesystem: true
```

**Drop Capabilities**:
```yaml
securityContext:
  capabilities:
    drop:
    - ALL
    add:
    - NET_BIND_SERVICE
```

**Resource Limits**:
```yaml
resources:
  limits:
    cpu: "1"
    memory: 512Mi
```

### Network Security

- Use Network Policies
- Implement service mesh for mTLS
- Encrypt secrets at rest
- Use private registries
- Scan registry for vulnerabilities

### Kubernetes Security

- Enable RBAC
- Use Pod Security Standards
- Implement admission controllers
- Regular security audits
- Monitor for anomalies

---

## Pod Security Standards

# Pod Security Standards

Kubernetes Pod Security Standards define different isolation levels for pods, replacing Pod Security Policies.

### Security Levels

**Privileged**:
- Unrestricted, allows all capabilities
- Use for trusted system workloads
- Default if not specified

**Baseline**:
- Minimally restrictive
- Prevents known privilege escalations
- Good for most applications

**Restricted**:
- Heavily restricted
- Follows pod hardening best practices
- For security-critical applications

### Pod Security Admission

Enforced at namespace level using labels:

```yaml
apiVersion: v1
kind: Namespace
metadata:
  name: production
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/audit: restricted
    pod-security.kubernetes.io/warn: restricted
```

### Modes

**enforce**: Reject non-compliant pods
**audit**: Log violations but allow
**warn**: Warning to user but allow

### Restricted Profile Requirements

- No privileged containers
- No host namespaces (network, PID, IPC)
- No host ports
- Run as non-root
- Drop all capabilities
- Read-only root filesystem recommended
- Allowed volume types restricted
- No privilege escalation

Implementing Pod Security Standards is crucial for production Kubernetes clusters.

---

## Cloud-Native Application Patterns

# Cloud-Native Application Patterns

Cloud-native patterns help build resilient, scalable applications optimized for container platforms.

### 12-Factor App Principles

1. **Codebase**: One codebase in version control
2. **Dependencies**: Explicitly declare dependencies
3. **Config**: Store config in environment
4. **Backing Services**: Treat as attached resources
5. **Build, Release, Run**: Separate stages
6. **Processes**: Execute as stateless processes
7. **Port Binding**: Export services via port binding
8. **Concurrency**: Scale out via process model
9. **Disposability**: Fast startup and graceful shutdown
10. **Dev/Prod Parity**: Keep environments similar
11. **Logs**: Treat logs as event streams
12. **Admin Processes**: Run as one-off processes

### Design Patterns

**Sidecar**: Helper container alongside main container
**Ambassador**: Proxy for external services
**Adapter**: Standardizes output from main container
**Init Containers**: Run before app containers
**Multi-Container Pods**: Tightly coupled containers

### Microservices Patterns

- Service discovery
- Circuit breaker
- API gateway
- Event-driven architecture
- CQRS (Command Query Responsibility Segregation)
- Saga pattern for distributed transactions

Following cloud-native patterns ensures applications run reliably in dynamic container environments.

---

## Serverless Containers

# Serverless Containers

Serverless containers combine the benefits of containerization with the simplicity of serverless computing.

### Serverless Container Platforms

**AWS Fargate**:
- Runs containers without managing servers
- Works with ECS and EKS
- Pay per vCPU and memory usage
- Automatic scaling

**Google Cloud Run**:
- Fully managed container platform
- Scales to zero
- Pay per request
- Supports any language/framework

**Azure Container Instances (ACI)**:
- Fast container startup
- Per-second billing
- No cluster management
- Integration with AKS

**AWS Lambda with containers**:
- Up to 10GB container images
- Same Lambda benefits
- Familiar container tooling

### Use Cases

- **Web applications**: Auto-scaling HTTP services
- **APIs**: RESTful and GraphQL endpoints
- **Batch processing**: Event-driven jobs
- **CI/CD**: Build and test runners
- **Data processing**: ETL pipelines

### Benefits vs Kubernetes

**Pros**:
- No cluster management
- Simpler operations
- Lower minimum cost
- Faster deployment

**Cons**:
- Less control
- Vendor lock-in
- Cold start latency
- Limited customization

Choose serverless containers for simpler workloads; Kubernetes for complex, custom requirements.

---

## Service Mesh Introduction

# Service Mesh Introduction

A service mesh is a dedicated infrastructure layer for managing service-to-service communication in microservices architectures.

### What is a Service Mesh?

A service mesh provides:
- Service discovery
- Load balancing
- Failure recovery
- Metrics and monitoring
- A/B testing and canary deployments
- Access control and authentication

### Architecture

**Data Plane**: Sidecar proxies (Envoy) deployed with each service
**Control Plane**: Manages and configures proxies

### Popular Service Meshes

**Istio**:
- Most feature-rich
- Complex but powerful
- Strong security features
- Multi-cluster support

**Linkerd**:
- Lightweight and simple
- Fast and low-resource
- Great for beginners
- Production-ready

**Consul**:
- Multi-platform support
- Service discovery focus
- HashiCorp ecosystem
- Enterprise features

### Key Features

**Traffic Management**:
- Intelligent routing
- Load balancing algorithms
- Circuit breaking
- Timeouts and retries

**Security**:
- mTLS encryption
- Certificate management
- Access policies
- Identity verification

**Observability**:
- Distributed tracing
- Metrics collection
- Service graphing
- Performance monitoring

Service meshes add operational complexity but provide powerful features for microservices.

---

## Istio Service Mesh

# Istio Service Mesh

Istio is a powerful, feature-rich service mesh that provides traffic management, security, and observability for microservices.

### Core Components

**Istiod**: Control plane combining Pilot, Citadel, and Galley
**Envoy Proxy**: Data plane sidecar for each service
**Ingress/Egress Gateways**: Entry and exit points

### Traffic Management

**Virtual Service**:
```yaml
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: reviews
spec:
  hosts:
  - reviews
  http:
  - match:
    - headers:
        user:
          exact: "jason"
    route:
    - destination:
        host: reviews
        subset: v2
  - route:
    - destination:
        host: reviews
        subset: v1
```

**Destination Rule**:
```yaml
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: reviews
spec:
  host: reviews
  trafficPolicy:
    loadBalancer:
      simple: ROUND_ROBIN
  subsets:
  - name: v1
    labels:
      version: v1
  - name: v2
    labels:
      version: v2
```

### Security Features

- Automatic mTLS
- Certificate rotation
- Authorization policies
- Request authentication

### Observability

- Automatic metrics (Prometheus)
- Distributed tracing (Jaeger)
- Service graph (Kiali)
- Access logs

Istio enables sophisticated traffic management and security without changing application code.

---

## Container Orchestration Best Practices

# Container Orchestration Best Practices

Follow these best practices to run production-grade containerized applications effectively.

### Resource Management

- **Always set resource requests and limits**
- Use VPA to right-size resources
- Monitor resource utilization
- Set appropriate QoS classes
- Use node affinity for workload placement

### High Availability

- Run multiple replicas (minimum 3)
- Distribute across availability zones
- Use Pod Disruption Budgets
- Configure health checks properly
- Implement graceful shutdown

### Configuration Management

- Use ConfigMaps for configuration
- Store secrets securely
- Version your configurations
- Use GitOps for deployment
- Implement CI/CD pipelines

### Security

- Apply Pod Security Standards
- Enable RBAC and minimal permissions
- Use Network Policies
- Scan images regularly
- Implement runtime security
- Encrypt secrets at rest
- Rotate credentials regularly

### Monitoring and Logging

- Centralized logging (EFK stack)
- Metrics collection (Prometheus)
- Distributed tracing
- Set up alerts
- Monitor both application and infrastructure

### Deployment Strategies

- Use rolling updates
- Implement blue-green or canary deployments
- Test in staging environments
- Automate rollbacks
- Version all artifacts

### Cost Optimization

- Right-size resources
- Use autoscaling effectively
- Implement cluster autoscaling
- Use spot instances where appropriate
- Monitor and optimize costs

Following these practices ensures reliable, secure, and cost-effective container operations.

---

## Virtualization and Containers Summary

# Virtualization and Containers Summary

Let's recap the key concepts of virtualization and container orchestration covered in this section.

### Key Takeaways

**Containerization**:
- Lightweight virtualization using Linux namespaces and cgroups
- Containers share the host OS kernel
- Docker is the standard container runtime
- Images are built in layers for efficiency

**Kubernetes Fundamentals**:
- Container orchestration platform
- Declarative configuration
- Self-healing and auto-scaling
- Core resources: Pods, Deployments, Services

**Networking**:
- Flat network model
- Services provide stable endpoints
- Ingress for HTTP routing
- Network Policies for security

**Configuration and Secrets**:
- ConfigMaps for configuration
- Secrets for sensitive data
- Environment variables and volume mounts

**Scaling**:
- HPA for replica scaling
- VPA for resource optimization
- Cluster Autoscaler for node scaling

**Monitoring and Logging**:
- Prometheus for metrics
- EFK stack for logging
- Distributed tracing
- Observability is essential

**Advanced Topics**:
- Helm for package management
- Service mesh for traffic management
- Serverless containers
- Security best practices

### Next Steps

- Practice deploying applications
- Learn about cloud provider managed Kubernetes (EKS, GKE, AKS)
- Explore GitOps with ArgoCD or Flux
- Study for CKA/CKAD certifications
- Implement production-grade clusters

Container orchestration is a fundamental skill for modern cloud computing and DevOps.
