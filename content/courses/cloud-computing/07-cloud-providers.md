---
title: "Major Cloud Providers"
summary: "Comprehensive overview of AWS, Azure, GCP, and their core services and architectures"
duration: 360
order: 7
---

# Major Cloud Providers

## Cloud Provider Landscape

# Cloud Provider Landscape

The cloud computing market features multiple providers, each with unique strengths and offerings.

### Market Leaders (Hyperscalers)

**Amazon Web Services (AWS)**:
- Market leader (~32% market share)
- First mover advantage
- Broadest	 service portfolio (200+ services)
- Global infrastructure (30+ regions)

**Microsoft Azure**:
- Second largest (~23% market share)
- Strong enterprise integration
- Hybrid cloud focus
- Office 365 and Windows integration

**Google Cloud Platform (GCP)**:
- Third largest (~10% market share)
- Strength in data analytics and AI/ML
- Kubernetes origins
- Global network infrastructure

### Specialized Cloud Providers

**Oracle Cloud**:
- Database workloads
- Enterprise applications
- Autonomous database

**IBM Cloud**:
- Hybrid and multi-cloud
- Red Hat integration
- Enterprise solutions
- Legacy system integration

**Alibaba Cloud**:
- Largest in Asia-Pacific
- Strong in China market
- E-commerce integration

### Niche and Regional Providers

**DigitalOcean**: Developer-focused, simple pricing
**Linode**: Simple cloud hosting
**Vultr**: High-performance compute
**OVHcloud**: European provider
**Tencent Cloud**: China and gaming

### Market Trends

**Growth**: Cloud market growing 20%+ annually
**Consolidation**: Big three capturing most growth
**Specialization**: Niche providers in specialized verticals
**Multi-Cloud**: Organizations using 2.6 clouds average
**Hybrid**: On-premises integration crucial

### Choosing a Provider

Consider:
- Service offerings
- Regional presence
- Pricing model
- Existing investments
- Compliance requirements
- Skills and expertise

Understanding the landscape helps make informed provider selection decisions.

---

## Amazon Web Services (AWS) - Overview

### AWS Introduction

**Launched**: 2006

**Market Position**: Leader in cloud computing, largest market share (~32%)

**Global Infrastructure**:
- 31+ geographic regions
- 99+ availability zones
- 450+ points of presence
- Growing continuously

### Core Value Propositions

**Breadth of Services**:
- 200+ services
- Comprehensive portfolio
- Continuous innovation

**Global Reach**:
- Worldwide infrastructure
- Low latency globally
- Data residency options

**Maturity**:
- Longest track record
- Enterprise-proven
- Extensive documentation

**Ecosystem**:
- Largest partner network
- Marketplace with 1000s of solutions
- Strong community

### AWS Service Categories

### Compute
- EC2 (Virtual servers)
- Lambda (Serverless)
- ECS/EKS (Containers)
- Elastic Beanstalk (PaaS)
- Lightsail (Simple VPS)

### Storage
- S3 (Object storage)
- EBS (Block storage)
- EFS (File storage)
- Glacier (Archival)
- Storage Gateway

### Database
- RDS (Relational)
- DynamoDB (NoSQL)
- Aurora (MySQL/PostgreSQL compatible)
- ElastiCache (In-memory)
- Redshift (Data warehouse)

### Networking
- VPC (Virtual network)
- Route 53 (DNS)
- CloudFront (CDN)
- Direct Connect
- API Gateway

### Security & Identity
- IAM (Access management)
- Cognito (User identity)
- KMS (Key management)
- WAF (Web firewall)
- Shield (DDoS protection)

### Management & Governance
- CloudWatch (Monitoring)
- CloudFormation (IaC)
- Systems Manager
- Config
- Organizations

### Analytics
- Athena
- EMR (Big data)
- Kinesis (Streaming)
- QuickSight
- Glue

### AI/ML
- SageMaker
- Rekognition
- Comprehend
- Translate
- Polly

### Pricing Model

**Pay-as-you-go**:
- No upfront commitment
- Pay for what you use
- Per-second or per-hour billing

**Savings Options**:
- **Reserved Instances**: 1-3 year commitment, up to 72% savings
- **Savings Plans**: Flexible commitment, up to 72% savings
- **Spot Instances**: Unused capacity, up to 90% savings

**Free Tier**:
- 12 months free for many services
- Always free for some services
- Trials for others

### AWS Regions and Availability Zones

**Region**: Geographic area with multiple AZs

**Availability Zone**: One or more data centers

**Design for High Availability**:
- Deploy across multiple AZs
- Automatic failover
- Load balancing
- Data replication

### AWS Management

**Console**: Web-based

**CLI**: Command-line interface

**SDKs**: Multiple languages

**CloudFormation**: Infrastructure as Code

**CDK**: Cloud Development Kit (code-based IaC)

### Certifications

**Foundational**: Cloud Practitioner

**Associate**:
- Solutions Architect
- Developer
- SysOps Administrator

**Professional**:
- Solutions Architect
- DevOps Engineer

**Specialty**: Security, Networking, ML, etc.

---

## AWS EC2 - Elastic Compute Cloud

# AWS EC2 - Elastic Compute Cloud

Amazon Elastic Compute Cloud (EC2) is one of the foundational services of AWS, providing scalable virtual computing resources in the cloud. EC2 allows users to launch and manage virtual servers, known as instances, with complete control over the computing environment.

### What is EC2?

EC2 is a web service that provides secure, resizable compute capacity in the cloud. It is designed to make web-scale cloud computing easier for developers by offering:

- **Virtual Machines**: Launch instances from Amazon Machine Images (AMIs)
- **Scalability**: Scale capacity up or down within minutes
- **Complete Control**: Root access to each instance
- **Flexible Configuration**: Choose instance types, operating systems, and network settings
- **Pay-as-You-Go**: Only pay for compute capacity you actually use

### Instance Types

EC2 offers various instance types optimized for different use cases:

### General Purpose
- **T-Series (T3, T4g)**: Burstable performance for variable workloads
- **M-Series (M6i, M7g)**: Balanced compute, memory, and networking

### Compute Optimized
- **C-Series (C6i, C7g)**: High-performance processors for compute-intensive tasks
- Ideal for batch processing, gaming servers, high-performance web servers

### Memory Optimized
- **R-Series (R6i, R7g)**: Large memory for memory-intensive applications
- **X-Series (X2idn)**: Lowest cost per GiB of memory
- Perfect for databases, in-memory caches, real-time analytics

### Storage Optimized
- **I-Series (I4i)**: High IOPS and storage throughput
- **D-Series (D3)**: Dense storage for data warehousing

### Accelerated Computing
- **P-Series (P4)**: GPU instances for machine learning and HPC
- **Inf-Series (Inf2)**: AWS Inferentia for ML inference
- **G-Series (G5)**: Graphics-intensive applications

### Instance Lifecycle

```plaintext
Pending → Running → Stopping → Stopped → Terminating → Terminated
                ↓
            Rebooting
```

**States Explained**:
- **Pending**: Instance is launching
- **Running**: Instance is operational and billable
- **Stopping**: Instance is shutting down
- **Stopped**: Instance is shut down (not billable for compute, but storage charges apply)
- **Terminated**: Instance is permanently deleted

### Pricing Models

### On-Demand Instances
- Pay by the hour or second
- No long-term commitments
- Ideal for unpredictable workloads

### Reserved Instances
- 1 or 3-year commitment
- Up to 75% discount compared to On-Demand
- Standard, Convertible, and Scheduled Reserved Instances

### Spot Instances
- Bid on spare EC2 capacity
- Up to 90% discount
- Can be interrupted with 2-minute notice
- Perfect for fault-tolerant, flexible applications

### Savings Plans
- Flexible pricing model
- Commitment to consistent usage ($/hour)
- Up to 72% savings

### Dedicated Hosts
- Physical servers dedicated to your use
- Helps meet compliance requirements
- Bring your own licenses (BYOL)

### AMI - Amazon Machine Images

AMIs are pre-configured templates for EC2 instances containing:
- Operating system
- Application server
- Applications and configurations

**AMI Types**:
- **AWS Marketplace AMIs**: Third-party software
- **Community AMIs**: Shared by AWS users
- **Custom AMIs**: Create your own for consistent deployments

### Security Features

### Security Groups
- Virtual firewalls controlling inbound and outbound traffic
- Stateful (return traffic automatically allowed)
- Support for allow rules only

### Key Pairs
- Secure SSH access to Linux instances
- RDP access to Windows instances
- Public-private key cryptography

### IAM Roles
- Assign permissions to EC2 instances
- Secure way to grant access to AWS resources
- No hard-coded credentials needed

### Best Practices

1. **Right-sizing**: Choose appropriate instance types for your workload
2. **Auto Scaling**: Automatically adjust capacity based on demand
3. **Use Latest Generation**: Newer instances offer better price-performance
4. **Regular Backups**: Create AMIs and snapshots regularly
5. **Monitoring**: Use CloudWatch for performance metrics
6. **Security**: Keep security groups restrictive and update regularly
7. **Cost Optimization**: Use Reserved Instances, Spot Instances, or Savings Plans
8. **Tag Resources**: Use tags for organization and cost allocation

### Common Use Cases

- **Web Hosting**: Host websites and web applications
- **Batch Processing**: Process large datasets
- **Development/Testing**: Create temporary environments
- **Gaming Servers**: Host multiplayer game servers
- **Machine Learning**: Train and deploy ML models
- **High-Performance Computing**: Scientific simulations and research

EC2 forms the backbone of many cloud architectures, providing the fundamental compute power needed for virtually any application in the cloud.

---

## AWS S3 and Storage Services

# AWS S3 and Storage Services

Amazon Simple Storage Service (S3) is AWS's flagship object storage service, providing industry-leading scalability, data availability, security, and performance. Along with S3, AWS offers a comprehensive suite of storage services for different use cases.

### Amazon S3 Overview

S3 is an object storage service that stores data as objects within buckets. It's designed to deliver 99.999999999% (11 9's) durability and stores data across multiple facilities.

### Key Features
- **Scalability**: Store unlimited amounts of data
- **Durability**: 99.999999999% annual durability
- **Availability**: 99.99% availability SLA
- **Security**: Encryption at rest and in transit
- **Performance**: Thousands of requests per second
- **Cost-Effective**: Pay only for what you use

### S3 Storage Classes

### S3 Standard
- **Use Case**: Frequently accessed data
- **Availability**: 99.99%
- **Min Storage Duration**: None
- **Retrieval Fee**: None

### S3 Intelligent-Tiering
- **Use Case**: Unknown or changing access patterns
- **Feature**: Automatically moves objects between tiers
- **Tiers**: Frequent, Infrequent, Archive Instant, Archive, Deep Archive
- **Monitoring Fee**: Small monthly fee per object

### S3 Standard-IA (Infrequent Access)
- **Use Case**: Long-lived, infrequently accessed data
- **Availability**: 99.9%
- **Min Storage Duration**: 30 days
- **Lower Cost**: 40% less than S3 Standard

### S3 One Zone-IA
- **Use Case**: Recreatable, infrequently accessed data
- **Availability**: 99.5% (single AZ)
- **Cost**: 20% less than Standard-IA

### S3 Glacier Storage Classes

**S3 Glacier Instant Retrieval**
- Millisecond retrieval
- Minimum 90-day storage
- For data accessed once per quarter

**S3 Glacier Flexible Retrieval**
- Minutes to hours retrieval
- Minimum 90-day storage
- Expedited (1-5 minutes), Standard (3-5 hours), Bulk (5-12 hours)

**S3 Glacier Deep Archive**
- Lowest cost storage
- 12-48 hour retrieval
- Minimum 180-day storage
- For long-term archival

### S3 Features

### Versioning
```plaintext
Bucket: my-bucket
├── document.pdf (Version 3) - Current
├── document.pdf (Version 2) - Previous
└── document.pdf (Version 1) - Original
```

- Keeps multiple versions of objects
- Protects against accidental deletion
- Can restore previous versions

### Lifecycle Policies
```json
{
  "Rules": [{
    "Id": "Move to IA after 30 days",
    "Status": "Enabled",
    "Transitions": [{
      "Days": 30,
      "StorageClass": "STANDARD_IA"
    }, {
      "Days": 90,
      "StorageClass": "GLACIER"
    }],
    "Expiration": {
      "Days": 365
    }
  }]
}
```

### Replication
- **Cross-Region Replication (CRR)**: Replicate across regions
- **Same-Region Replication (SRR)**: Replicate within region
- Use cases: Compliance, latency reduction, disaster recovery

### S3 Object Lock
- Write-Once-Read-Many (WORM) model
- Prevents object deletion for specified retention period
- Compliance and governance modes
- Legal hold capability

### Other AWS Storage Services

### Amazon EBS (Elastic Block Store)
- Block-level storage volumes for EC2
- **Types**:
  - **gp3/gp2**: General Purpose SSD (balanced)
  - **io2/io1**: Provisioned IOPS SSD (high performance)
  - **st1**: Throughput Optimized HDD (big data)
  - **sc1**: Cold HDD (infrequent access)
- Snapshots for backup (stored in S3)
- **Use Case**: Database storage, boot volumes

### Amazon EFS (Elastic File System)
- Fully managed NFS file system
- Scalable, elastic capacity
- Concurrent access from multiple EC2 instances
- **Storage Classes**: Standard, Infrequent Access
- **Performance Modes**: General Purpose, Max I/O
- **Use Case**: Shared file storage, content management

### Amazon FSx
**FSx for Windows File Server**
- Fully managed Windows native file system
- SMB protocol support
- Active Directory integration

**FSx for Lustre**
- High-performance file system
- ML, HPC, media processing
- Sub-millisecond latencies

**FSx for NetApp ONTAP**
- Enterprise storage features
- Multi-protocol support (NFS, SMB, iSCSI)

**FSx for OpenZFS**
- Cost-effective, high-performance storage
- Point-in-time snapshots

### AWS Storage Gateway
- Hybrid cloud storage service
- Connects on-premises applications to cloud storage
- **Types**:
  - **File Gateway**: NFS/SMB interface to S3
  - **Volume Gateway**: iSCSI block storage
  - **Tape Gateway**: Virtual tape library

### AWS Backup
- Centralized backup service
- Automate backup schedules
- Supports EC2, EBS, S3, RDS, DynamoDB, EFS, and more
- Cross-region and cross-account backups

### S3 Security

### Encryption
- **Server-Side Encryption (SSE)**:
  - SSE-S3: AWS managed keys
  - SSE-KMS: AWS KMS managed keys
  - SSE-C: Customer-provided keys
- **Client-Side Encryption**: Encrypt before upload

### Access Control
- **Bucket Policies**: JSON-based access policies
- **IAM Policies**: User/role-based permissions
- **Access Control Lists (ACLs)**: Legacy method
- **S3 Block Public Access**: Prevent public access

### Monitoring and Logging
- **S3 Access Logs**: Detailed record of requests
- **AWS CloudTrail**: API call logging
- **S3 Inventory**: List of objects and metadata

### Best Practices

1. **Use Appropriate Storage Class**: Match class to access patterns
2. **Enable Versioning**: Protect critical data
3. **Implement Lifecycle Policies**: Automate tiering and deletion
4. **Encrypt Data**: Enable encryption by default
5. **Use Bucket Policies**: Control access granularly
6. **Monitor Costs**: Use S3 Storage Class Analysis
7. **Enable MFA Delete**: Extra protection for critical buckets
8. **Tag Resources**: Organize and track costs
9. **Use S3 Transfer Acceleration**: Faster uploads from distant locations
10. **Regular Security Audits**: Review permissions and access patterns

AWS S3 and its ecosystem of storage services provide comprehensive solutions for virtually any storage need, from frequently accessed web content to long-term archival data.

---

## AWS Networking - VPC, Route 53, CloudFront

# AWS Networking - VPC, Route 53, CloudFront

AWS provides a comprehensive suite of networking services that enable you to build secure, scalable, and highly available applications. The core services include VPC for network isolation, Route 53 for DNS management, and CloudFront for content delivery.

### Amazon VPC (Virtual Private Cloud)

VPC lets you provision a logically isolated section of the AWS Cloud where you can launch resources in a virtual network that you define.

### VPC Components

**Subnets**
- Subdivisions of VPC CIDR block
- **Public Subnet**: Has route to Internet Gateway
- **Private Subnet**: No direct internet access
- Distributed across Availability Zones

**Route Tables**
- Control traffic routing within VPC
- Each subnet associated with a route table
- Routes define destination and target

**Internet Gateway (IGW)**
- Horizontally scaled, redundant, highly available
- Allows communication between VPC and internet
- One IGW per VPC

**NAT Gateway/Instance**
- Enables private subnet instances to access internet
- Prevents inbound connections from internet
- NAT Gateway is managed service (preferred)

### VPC Architecture Example

```plaintext
VPC (10.0.0.0/16)
├── Public Subnet 1 (10.0.1.0/24) - AZ 1
│   ├── Web Server
│   └── NAT Gateway
├── Public Subnet 2 (10.0.2.0/24) - AZ 2
│   ├── Web Server
│   └── NAT Gateway
├── Private Subnet 1 (10.0.10.0/24) - AZ 1
│   └── Application Server
└── Private Subnet 2 (10.0.20.0/24) - AZ 2
    └── Database Server
```

### Security in VPC

**Security Groups**
- Virtual firewalls for instances
- Stateful (return traffic automatically allowed)
- Support allow rules only
- Can reference other security groups

**Network ACLs (NACLs)**
- Subnet-level firewalls
- Stateless (must explicitly allow return traffic)
- Support allow and deny rules
- Numbered rules processed in order

**Comparison Table**

| Feature | Security Group | Network ACL |
|---------|---------------|-------------|
| Level | Instance | Subnet |
| State | Stateful | Stateless |
| Rules | Allow only | Allow & Deny |
| Processing | All rules evaluated | Rules in order |
| Assignment | Multiple per instance | One per subnet |

### VPC Connectivity Options

**VPC Peering**
- Direct network connection between two VPCs
- Non-transitive (must peer each VPC directly)
- Can peer across regions and accounts
- No single point of failure

**AWS Transit Gateway**
- Central hub connecting VPCs and on-premises networks
- Simplifies network topology
- Scales to thousands of VPCs
- Regional resource with cross-region peering

**VPN Connection**
- Encrypted connection over internet
- **Site-to-Site VPN**: Connect on-premises to VPC
- **Client VPN**: Remote user access
- Uses IPsec protocol

**AWS Direct Connect**
- Dedicated network connection from premises to AWS
- More consistent network performance
- Reduce bandwidth costs
- Available in 1 Gbps and 10 Gbps
- Private and public virtual interfaces

### VPC Endpoints

Enable private connectivity to AWS services without internet gateway.

**Interface Endpoints (PrivateLink)**
- Powered by AWS PrivateLink
- Elastic Network Interface with private IP
- Supports many AWS services
- Charged per hour and per GB processed

**Gateway Endpoints**
- Target for route table
- Free to use
- Supports S3 and DynamoDB only

### Amazon Route 53

Route 53 is AWS's highly available and scalable DNS web service.

### Key Features

- **Domain Registration**: Register new domains
- **DNS Routing**: Route internet traffic to resources
- **Health Checking**: Monitor endpoint health
- **99.100% availability SLA**
- **Global service** (not region-specific)

### Routing Policies

**Simple Routing**
- Single resource for domain
- No health checks
- Multiple IP addresses returned randomly

**Weighted Routing**
- Distribute traffic across resources
- Assign weights (0-255)
- Useful for A/B testing, gradual migrations

**Latency-Based Routing**
- Route to region with lowest latency
- Based on user location
- Improved user experience globally

**Failover Routing**
- Active-passive failover
- Primary and secondary resources
- Health checks determine failover

**Geolocation Routing**
- Route based on user's geographic location
- Content localization
- Restrict content distribution

**Geoproximity Routing**
- Route based on geographic location of resources
- Bias values shift traffic toward/away from resource

**Multi-Value Answer Routing**
- Return multiple healthy values
- Like simple routing with health checks
- Up to 8 healthy records

### Health Checks

```plaintext
Health Check → Endpoint
- HTTP/HTTPS/TCP
- Monitor every 30s or 10s
- Healthy threshold: 3 consecutive successes
- Unhealthy threshold: 3 consecutive failures
- Can monitor CloudWatch alarms
```

### Amazon CloudFront

CloudFront is AWS's Content Delivery Network (CDN) service that securely delivers data, videos, applications, and APIs globally with low latency.

### Architecture

```plaintext
User Request
    ↓
Edge Location (Cache Check)
    ↓ (Cache Miss)
Origin (S3, EC2, ALB, Custom)
    ↓
Edge Location (Cache)
    ↓
User (Faster subsequent requests)
```

### Key Components

**Edge Locations**
- 400+ Points of Presence globally
- Cache content closer to users
- Can also handle PUT/POST requests

**Regional Edge Caches**
- Sit between origin and edge locations
- Larger cache for less popular content
- Reduce load on origin

**Distributions**
- Collection of edge locations
- **Web Distribution**: Websites, APIs
- **RTMP Distribution**: Media streaming (deprecated)

### Features

**Origin Types**
- S3 buckets (with Origin Access Identity)
- EC2 instances
- Elastic Load Balancers
- Custom origins (any HTTP server)

**Caching Behavior**
- TTL (Time To Live) controls cache duration
- Cache based on query strings, cookies, headers
- Invalidation to remove cached objects
- Lambda@Edge for customization

**Security**
- HTTPS support (SNI and dedicated IP)
- AWS Shield Standard (DDoS protection)
- AWS WAF integration
- Field-level encryption
- Geo-restriction (whitelist/blacklist countries)
- Signed URLs and cookies for private content

**Performance Optimizations**
- Gzip/Brotli compression
- HTTP/2 and HTTP/3 support
- WebSocket support
- Origin connection reuse

### Use Cases

1. **Static Website Hosting**: Serve from S3 with CloudFront
2. **Video Streaming**: On-demand and live streaming
3. **API Acceleration**: Cache API responses
4. **Software Distribution**: Distribute downloads globally
5. **Dynamic Content**: Accelerate with optimized routing

### Best Practices

### VPC
1. **Plan CIDR blocks**: Avoid overlapping with other networks
2. **Multi-AZ deployment**: Distribute resources across AZs
3. **Use private subnets**: Keep sensitive resources private
4. **Security groups over NACLs**: Easier to manage
5. **VPC Flow Logs**: Enable for troubleshooting and security

### Route 53
1. **Alias records**: Use for AWS resources (no charge)
2. **Health checks**: Monitor critical endpoints
3. **TTL management**: Balance between freshness and cost
4. **Use traffic flow**: Visualize complex routing
5. **Enable query logging**: Troubleshoot DNS issues

### CloudFront
1. **Use compression**: Enable for faster delivery
2. **Optimize caching**: Set appropriate TTLs
3. **Origin shield**: Additional caching layer
4. **Monitor metrics**: Use CloudWatch and CloudFront reports
5. **Secure content**: Use HTTPS and origin access identity

These networking services form the foundation of AWS's global infrastructure, enabling secure, fast, and reliable application delivery.

---

## AWS Databases - RDS, DynamoDB, Aurora

# AWS Databases - RDS, DynamoDB, Aurora

AWS offers a comprehensive portfolio of database services optimized for different use cases, from relational databases to NoSQL, in-memory, and graph databases. This slide covers the primary database services: RDS, DynamoDB, and Aurora.

### Amazon RDS (Relational Database Service)

RDS makes it easy to set up, operate, and scale relational databases in the cloud. It provides cost-efficient, resizable capacity while automating time-consuming administration tasks.

### Supported Database Engines

- **MySQL**: Popular open-source database
- **PostgreSQL**: Advanced open-source database
- **MariaDB**: MySQL-compatible database
- **Oracle**: Enterprise database
- **Microsoft SQL Server**: Microsoft's database platform
- **Amazon Aurora**: AWS's cloud-native database

### Key Features

**Automated Management**
- **Automated Backups**: Daily full backup with transaction logs
- **Snapshots**: Manual backups you can retain indefinitely
- **Automated Patching**: Security and database patches
- **Automated Failover**: Multi-AZ deployments

**High Availability**
```plaintext
Multi-AZ Deployment:
Primary AZ          Standby AZ
┌──────────┐       ┌──────────┐
│ Primary  │ sync  │ Standby  │
│ Instance │◄─────►│ Instance │
└──────────┘       └──────────┘
     │
     ▼
Application
```

- Synchronous replication to standby
- Automatic failover (60-120 seconds)
- Different AZ for disaster recovery

**Read Replicas**
- Asynchronous replication from source
- Up to 15 read replicas (Aurora up to 15)
- Can be in different regions
- Promote to standalone database
- Offload read traffic from primary

### Storage Options

**General Purpose SSD (gp3/gp2)**
- Cost-effective storage
- 3 IOPS per GB baseline
- Burstable to 3,000 IOPS

**Provisioned IOPS SSD (io1)**
- High-performance for I/O-intensive workloads
- Up to 64,000 IOPS
- Consistent performance

**Magnetic (Legacy)**
- Backward compatibility only
- Not recommended for new instances

### RDS Proxy

- Pooling and sharing database connections
- Reduces database memory and CPU load
- Serverless, autoscaling, highly available
- Improved security with IAM authentication
- Faster failover times (66% reduction)

### Amazon DynamoDB

DynamoDB is a fully managed NoSQL database service that provides fast and predictable performance with seamless scalability.

### Core Concepts

**Tables, Items, and Attributes**
```json
{
  "UserID": "12345",           // Partition Key
  "Timestamp": "2026-02-16",   // Sort Key
  "Name": "John Doe",
  "Email": "john@example.com",
  "Age": 30
}
```

**Primary Keys**
- **Partition Key**: Single attribute
- **Composite Key**: Partition key + Sort key
- Uniquely identifies each item

### Capacity Modes

**Provisioned Capacity**
- Specify RCUs (Read Capacity Units) and WCUs (Write Capacity Units)
- Predictable workloads
- Auto Scaling available
- More cost-effective for steady traffic

**On-Demand Capacity**
- Pay per request
- No capacity planning needed
- Ideal for unpredictable workloads
- Automatic scaling

### Features

**Global Tables**
- Multi-region, multi-active replication
- <1 second replication latency
- Read and write to any region
- Automatic conflict resolution

**DynamoDB Streams**
- Ordered stream of item modifications
- 24-hour retention
- Lambda triggers for event-driven processing
- Enable change data capture (CDC)

**Indexes**

**Global Secondary Index (GSI)**
- Different partition and sort keys
- Queries across entire table
- Eventually consistent
- Up to 20 GSIs per table

**Local Secondary Index (LSI)**
- Same partition key, different sort key
- Must be created at table creation
- Strongly or eventually consistent
- Up to 5 LSIs per table

**DynamoDB Accelerator (DAX)**
- In-memory cache for DynamoDB
- Microsecond response times
- Fully managed, highly available
- No application code changes needed
- 10x performance improvement

### Consistency Models

**Eventually Consistent Reads** (default)
- Maximum throughput
- Reads might not reflect immediately
- 50% cheaper than strongly consistent

**Strongly Consistent Reads**
- Returns most recent data
- Slower response time
- Consumes more RCUs

### Backup and Recovery

**On-Demand Backups**
- Full backups at any time
- No impact on performance
- Retained until explicitly deleted

**Point-in-Time Recovery (PITR)**
- Continuous backups
- Restore to any second in last 35 days
- No performance impact

### Amazon Aurora

Aurora is AWS's cloud-native relational database that combines the performance of high-end commercial databases with the simplicity and cost-effectiveness of open-source databases.

### Architecture

```plaintext
Application Layer
       │
   Aurora Cluster
   ┌─────────────────┐
   │ Primary Instance│ (Writer)
   └────────┬────────┘
            │
   ┌────────┴────────┬────────────┐
   │                 │            │
Read Replica   Read Replica   Read Replica
(Auto-scaling up to 15 replicas)
   │                 │            │
   └────────┬────────┴────────────┘
            │
    Storage Layer
(6 copies across 3 AZs)
```

### Key Features

**Performance**
- **5x faster** than MySQL
- **3x faster** than PostgreSQL
- Up to 128 TB per database instance
- Up to 64 TB with Aurora Serverless

**Availability and Durability**
- 6 copies of data across 3 AZs
- Continuous backup to S3
- Point-in-time recovery
- Automated failover (<30 seconds)
- Self-healing storage with peer-to-peer replication

**Aurora Serverless**
- Automatically starts, shuts down, and scales capacity
- Pay per second for database capacity used
- Ideal for intermittent, unpredictable workloads
- **Aurora Serverless v2**: Scales in finer increments

**Aurora Global Database**
- Single database spanning multiple regions
- <1 second replication lag
- Up to 5 secondary regions
- Recovery Point Objective (RPO) of 1 second
- Recovery Time Objective (RTO) of <1 minute

**Aurora Multi-Master**
- Multiple read-write instances
- Continuous availability
- Instant failover

### Compatibility

**Aurora MySQL**
- Compatible with MySQL 5.6, 5.7, 8.0
- Drop-in replacement
- Supports MySQL tools and drivers

**Aurora PostgreSQL**
- Compatible with PostgreSQL 11, 12, 13, 14, 15
- Supports PostgreSQL extensions
- PostGIS for geospatial data

### Other AWS Database Services

### Amazon ElastiCache
- In-memory caching
- **Redis**: Advanced data structures, persistence
- **Memcached**: Simple, multi-threaded

### Amazon Neptune
- Fully managed graph database
- Supports Gremlin and SPARQL
- Social networks, fraud detection, knowledge graphs

### Amazon DocumentDB
- MongoDB-compatible document database
- Fully managed, scalable
- Automatic backups and replication

### Amazon Keyspaces
- Apache Cassandra-compatible
- Serverless, scalable
- Single-digit millisecond latency

### Amazon Timestream
- Time series database
- IoT and operational applications
- Automatic data lifecycle management

### Amazon QLDB
- Quantum Ledger Database
- Immutable, transparent, cryptographically verifiable
- Track history of changes

### Database Selection Guide

| Use Case | Recommended Service |
|----------|-------------------|
| Traditional RDBMS | RDS, Aurora |
| High performance RDBMS | Aurora |
| NoSQL key-value | DynamoDB |
| In-memory cache | ElastiCache |
| Graph database | Neptune |
| Document database | DocumentDB |
| Time series data | Timestream |
| Ledger/blockchain | QLDB |
| Data warehouse | Redshift |

### Best Practices

1. **Choose the right database**: Match database type to workload
2. **Enable automatic backups**: Protect against data loss
3. **Use Multi-AZ**: For production workloads
4. **Read replicas**: Offload read traffic
5. **Monitor performance**: Use CloudWatch and Performance Insights
6. **Security**: Encryption at rest and in transit, VPC isolation
7. **Parameter groups**: Optimize database configuration
8. **Tags**: Organize and track costs
9. **Cost optimization**: Use Reserved Instances for predictable workloads
10. **Test failover**: Regularly test disaster recovery procedures

AWS database services provide fully managed, scalable, and reliable solutions for virtually any database workload, from traditional relational databases to modern NoSQL and specialized databases.

---

## AWS Serverless - Lambda and API Gateway

# AWS Serverless - Lambda and API Gateway

AWS serverless services enable you to build and run applications without managing servers. The core serverless compute service is AWS Lambda, often combined with API Gateway to create complete serverless applications.

### AWS Lambda

Lambda is a serverless compute service that runs code in response to events and automatically manages the underlying compute resources.

### Core Concepts

**Function**
- Code package with configuration
- Runtime environment (Python, Node.js, Java, Go, .NET, Ruby, custom)
- Up to 10 GB memory allocation
- Maximum execution duration: 15 minutes
- Ephemeral storage: 512 MB to 10 GB (/tmp)

**Event Sources**
- API Gateway
- S3 events
- DynamoDB Streams
- SQS/SNS messages
- CloudWatch Events/EventBridge
- Direct invocation via SDK

### Lambda Function Structure

```python
import json

def lambda_handler(event, context):
    """
    event: Contains data about the triggering event
    context: Contains runtime information
    """
    
    # Process the event
    name = event.get('name', 'World')
    
    # Return response
    return {
        'statusCode': 200,
        'headers': {
            'Content-Type': 'application/json'
        },
        'body': json.dumps({
            'message': f'Hello, {name}!'
        })
    }
```

### Invocation Types

**Synchronous Invocation**
- Wait for function to complete
- Return result directly
- Used by: API Gateway, SDK invoke
- Errors returned to caller

**Asynchronous Invocation**
- Don't wait for completion
- Event queued for processing
- Used by: S3, SNS, CloudWatch Events
- Automatic retries (2 retries with exponential backoff)

**Event Source Mapping (Polling)**
- Lambda polls event source
- Used by: SQS, DynamoDB Streams, Kinesis
- Batch processing of records

### Lambda Features

**Versions and Aliases**
```plaintext
Function: myFunction
├── $LATEST (mutable)
├── Version 1 (immutable)
├── Version 2 (immutable)
└── Version 3 (immutable)

Aliases:
├── PROD → Version 3
├── STAGING → Version 2
└── DEV → $LATEST
```

**Environment Variables**
- Configure function behavior
- Stored encrypted with AWS KMS
- Access secrets securely

**Layers**
- Package libraries and dependencies
- Share code across functions
- Up to 5 layers per function
- Max unzipped size: 250 MB

**Concurrency**
- **Reserved Concurrency**: Guarantee capacity, set maximum
- **Provisioned Concurrency**: Pre-warmed instances for low latency
- Account limit: 1,000 concurrent executions (default, can increase)

**VPC Integration**
- Access private resources (RDS, ElastiCache)
- ENI (Elastic Network Interface) in VPC subnets
- Hyperplane ENIs for improved performance

**Destinations**
- Route execution results
- On success or failure
- Targets: SQS, SNS, Lambda, EventBridge

### Cold Starts vs Warm Starts

```plaintext
Cold Start (First invocation):
Download Code → Start Runtime → Run Init Code → Run Handler
(~100ms - several seconds)

Warm Start (Subsequent invocations):
Run Handler
(~1-10ms)
```

**Minimize Cold Starts:**
- Use provisioned concurrency
- Keep functions small
- Minimize initialization code
- Use compiled languages (Go, Java with GraalVM)

### Amazon API Gateway

API Gateway is a fully managed service for creating, publishing, maintaining, monitoring, and securing APIs at any scale.

### API Types

**REST APIs**
- RESTful API development
- Resource-based model
- Support for request/response transformation
- API keys, usage plans, throttling

**HTTP APIs**
- Lower cost (70% cheaper than REST APIs)
- Lower latency
- Simpler feature set
- JWT authorizers, CORS support
- Best for simple proxy to Lambda or HTTP backends

**WebSocket APIs**
- Two-way communication
- Real-time applications
- Persistent connections
- Chat apps, live dashboards, gaming

### REST API Components

**Resources and Methods**
```plaintext
/users
  ├── GET (list users)
  ├── POST (create user)
  └── /{id}
      ├── GET (get user)
      ├── PUT (update user)
      └── DELETE (delete user)
```

**Integration Types**
- **Lambda Function**: Invoke Lambda
- **HTTP**: Proxy to HTTP endpoint
- **AWS Service**: Integrate with AWS services (S3, DynamoDB)
- **Mock**: Return response without backend
- **VPC Link**: Access private resources

**Stages**
- Named references to deployment
- Example: dev, staging, prod
- Each stage has unique URL
- Stage variables for environment-specific configuration

**Request/Response Transformation**
```plaintext
Client Request
    ↓
Method Request (validation)
    ↓
Integration Request (transform)
    ↓
Backend
    ↓
Integration Response (transform)
    ↓
Method Response (validation)
    ↓
Client Response
```

### Authorization and Security

**IAM Authentication**
- AWS Signature Version 4
- For AWS service-to-service calls
- Use credentials for access

**Amazon Cognito**
- User pools for authentication
- Identity pools for authorization
- OAuth 2.0 and SAML support

**Lambda Authorizers**
- Custom authorization logic
- Token-based or request-based
- Cache authorization decisions

**API Keys**
- Simple usage tracking
- Usage plans and throttling
- Not recommended for authentication alone

### API Gateway Features

**Caching**
- Cache endpoint responses
- 0.5 GB to 237 GB cache size
- TTL: 0 to 3600 seconds
- Reduce backend load
- Improve latency

**Throttling**
- **Account-level**: 10,000 RPS soft limit
- **Method-level**: Custom limits per method
- **Usage Plans**: Throttle by API key
- Token bucket algorithm

**CORS (Cross-Origin Resource Sharing)**
- Enable browser-based applications
- Configure allowed origins, methods, headers
- Preflight OPTIONS requests

**Request Validation**
- Validate request parameters
- Validate request body against JSON schema
- Return 400 error for invalid requests
- Reduce backend load

### Monitoring and Logging

**CloudWatch Metrics**
- API calls count
- Latency
- Error rates (4XX, 5XX)
- Cache hit/miss

**CloudWatch Logs**
- Execution logs
- Access logs (who, when, what)
- Debug API execution

**AWS X-Ray**
- Trace requests through system
- Identify performance bottlenecks
- Visualize service map

### Serverless Application Architecture

```plaintext
Client (Web/Mobile)
        ↓
    CloudFront
        ↓
    API Gateway
        ↓
   AWS Lambda ←→ DynamoDB
        ↓
       S3 / SQS / SNS
```

### Example: Serverless REST API

```python
# Lambda function for user management
import json
import boto3

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Users')

def lambda_handler(event, context):
    http_method = event['httpMethod']
    path = event['path']
    
    if http_method == 'GET' and path == '/users':
        # List users
        response = table.scan()
        return {
            'statusCode': 200,
            'body': json.dumps(response['Items'])
        }
    
    elif http_method == 'POST' and path == '/users':
        # Create user
        body = json.loads(event['body'])
        table.put_item(Item=body)
        return {
            'statusCode': 201,
            'body': json.dumps({'message': 'User created'})
        }
    
    return {
        'statusCode': 404,
        'body': json.dumps({'error': 'Not found'})
    }
```

### Best Practices

### Lambda
1. **Separate handler from logic**: Easier to test
2. **Minimize package size**: Faster cold starts
3. **Reuse connections**: Database, HTTP clients
4. **Use environment variables**: Configuration
5. **Set appropriate timeout**: Avoid unnecessary costs
6. **Monitor with CloudWatch**: Track performance and errors
7. **Use layers**: Share code and dependencies
8. **Implement error handling**: Dead letter queues, destinations

### API Gateway
1. **Enable caching**: Reduce latency and costs
2. **Use custom domain names**: Better branding
3. **Implement throttling**: Protect backend
4. **Enable CORS properly**: Secure browser access
5. **Use stages**: Separate environments
6. **Request validation**: Validate before backend
7. **Monitor and log**: Track usage and debug
8. **Use HTTP APIs**: When features suffice (cost savings)

### Use Cases

- **Web APIs**: RESTful microservices
- **Real-time Processing**: File processing, image transformation
- **Data Processing**: ETL jobs, log analysis
- **Chatbots**: Serverless chatbot backends
- **IoT Backends**: Process device data
- **Scheduled Tasks**: Cron jobs in the cloud
- **Event-driven Applications**: Respond to AWS service events

AWS Lambda and API Gateway together form a powerful serverless platform for building scalable, cost-effective applications without managing infrastructure.

---

## AWS Containers - ECS, EKS, Fargate

# AWS Containers - ECS, EKS, Fargate

AWS provides comprehensive container orchestration services that enable you to run, scale, and manage containerized applications. The primary services include ECS (Elastic Container Service), EKS (Elastic Kubernetes Service), and Fargate for serverless container execution.

### Container Fundamentals on AWS

Containers package application code with dependencies, enabling consistent deployment across environments. AWS offers multiple ways to run containers based on your orchestration needs.

### AWS Container Service Comparison

| Feature | ECS | EKS | Fargate |
|---------|-----|-----|---------|
| Orchestration | AWS proprietary | Kubernetes | Serverless (ECS/EKS) |
| Learning Curve | Lower | Higher | Lowest |
| Control Plane Cost | Free | $0.10/hour/cluster | Free |
| Kubernetes API | No | Yes | Yes (with EKS) |
| Flexibility | AWS-specific | Portable | Limited control |

### Amazon ECR (Elastic Container Registry)

Before discussing orchestration, let's cover container storage.

**Features:**
- Fully managed Docker container registry
- Integrated with ECS and EKS
- Encrypted at rest
- Vulnerability scanning
- Lifecycle policies for image cleanup
- Cross-region and cross-account replication

```bash
# ECR workflow
aws ecr create-repository --repository-name my-app
aws ecr get-login-password | docker login --username AWS --password-stdin <account-id>.dkr.ecr.<region>.amazonaws.com
docker build -t my-app .
docker tag my-app:latest <account-id>.dkr.ecr.<region>.amazonaws.com/my-app:latest
docker push <account-id>.dkr.ecr.<region>.amazonaws.com/my-app:latest
```

### Amazon ECS (Elastic Container Service)

ECS is AWS's fully managed container orchestration service that makes it easy to run, stop, and manage Docker containers.

### ECS Architecture

```plaintext
ECS Cluster
├── ECS Service (maintains desired count)
│   └── Task Definition (blueprint)
│       └── Container Definitions
├── EC2 Launch Type
│   └── EC2 Instances (you manage)
└── Fargate Launch Type
    └── Serverless (AWS manages)
```

### Key Components

**Cluster**
- Logical grouping of tasks or services
- Can span multiple AZs
- Mix of EC2 and Fargate launch types

**Task Definition**
```json
{
  "family": "web-app",
  "containerDefinitions": [{
    "name": "web",
    "image": "nginx:latest",
    "memory": 512,
    "cpu": 256,
    "portMappings": [{
      "containerPort": 80,
      "protocol": "tcp"
    }],
    "environment": [{
      "name": "ENV",
      "value": "production"
    }]
  }],
  "requiresCompatibilities": ["FARGATE"],
  "networkMode": "awsvpc",
  "cpu": "256",
  "memory": "512"
}
```

**Task**
- Running instance of task definition
- Containers run on same host
- Share resources and networking

**Service**
- Maintains desired number of tasks
- Integrated with load balancers
- Auto scaling support
- Rolling deployments

### Launch Types

**EC2 Launch Type**
- You manage EC2 instances
- More control over infrastructure
- Use Reserved Instances or Spot for cost savings
- Install ECS agent on instances

**Fargate Launch Type**
- Serverless compute for containers
- No infrastructure management
- Pay for vCPU and memory resources
- Simplified operations

### ECS Service Auto Scaling

**Target Tracking**
- Scale based on CloudWatch metrics
- Example: CPU utilization > 70%

**Step Scaling**
- Scale in steps based on alarm
- Different scaling increments

**Scheduled Scaling**
- Predictable load patterns
- Time-based scaling

### Networking Modes

**awsvpc (recommended)**
- Each task gets its own ENI
- Task-level security groups
- Required for Fargate

**bridge**
- Default Docker bridge
- Port mapping required
- Multiple containers share host port space

**host**
- Container uses host's network
- Better performance
- Port conflicts possible

### Amazon EKS (Elastic Kubernetes Service)

EKS is a fully managed Kubernetes service that makes it easy to run Kubernetes on AWS without managing the control plane.

### EKS Architecture

```plaintext
EKS Cluster
├── Control Plane (AWS managed)
│   ├── API Server
│   ├── etcd
│   └── Controller Manager
└── Data Plane (Worker Nodes)
    ├── Managed Node Groups
    ├── Self-Managed Nodes
    └── Fargate Pods
```

### Key Components

**Control Plane**
- Fully managed by AWS
- Multi-AZ for high availability
- Automatic updates and patching
- $0.10 per hour per cluster

**Worker Nodes**

**Managed Node Groups**
- AWS manages EC2 instance provisioning
- Automated updates with one click
- Based on EKS-optimized AMIs
- Auto Scaling group integration

**Self-Managed Nodes**
- Full control over EC2 instances
- Custom AMIs and configurations
- More operational overhead

**Fargate for EKS**
- Serverless compute for pods
- No node management
- Define which pods run on Fargate via profiles

### Kubernetes on EKS

```yaml
# Example Deployment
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
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
# Service
apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  type: LoadBalancer
  selector:
    app: nginx
  ports:
  - port: 80
    targetPort: 80
```

### EKS Add-ons

**AWS Load Balancer Controller**
- Manage ALB and NLB from Kubernetes
- Ingress and Service resources

**Amazon EBS CSI Driver**
- Persistent volumes with EBS
- Dynamic volume provisioning

**Amazon EFS CSI Driver**
- Shared file storage
- ReadWriteMany volumes

**CoreDNS**
- Service discovery
- DNS-based service resolution

**kube-proxy**
- Network proxy
- Service abstraction

**VPC CNI**
- Native VPC networking
- Each pod gets VPC IP address

### EKS Best Practices

1. **Use managed node groups**: Simplified operations
2. **IRSA (IAM Roles for Service Accounts)**: Fine-grained permissions
3. **Cluster Autoscaler**: Automatic node scaling
4. **Horizontal Pod Autoscaler**: Scale pods based on metrics
5. **Network policies**: Secure pod-to-pod communication
6. **Secrets management**: AWS Secrets Manager or Parameter Store
7. **Monitoring**: Container Insights, Prometheus, Grafana

### AWS Fargate

Fargate is a serverless compute engine for containers that works with both ECS and EKS.

### Benefits

**No Server Management**
- No EC2 instances to provision
- No patching or scaling infrastructure
- Focus on applications, not infrastructure

**Right-Sized Resources**
- Specify exact CPU and memory
- Granular pricing
- No over-provisioning

**Secure Isolation**
- Each task/pod runs in its own kernel
- Enhanced security boundary
- No shared resources with other customers

**Integrated with AWS**
- VPC networking
- IAM for authentication
- CloudWatch for monitoring
- Application Load Balancer integration

### Fargate Task Sizing

**CPU Options:** 0.25 vCPU, 0.5 vCPU, 1 vCPU, 2 vCPU, 4 vCPU, 8 vCPU, 16 vCPU

**Memory Options:** Based on CPU selection
- 0.25 vCPU: 0.5 GB to 2 GB
- 0.5 vCPU: 1 GB to 4 GB
- 1 vCPU: 2 GB to 8 GB
- 2 vCPU: 4 GB to 16 GB
- 4 vCPU: 8 GB to 30 GB

### Fargate Pricing

```plaintext
Price = (CPU hours × CPU price) + (Memory hours × Memory price)

Example (us-east-1):
- CPU: $0.04048 per vCPU per hour
- Memory: $0.004445 per GB per hour

Task: 1 vCPU, 2 GB, running 1 hour
= (1 × $0.04048) + (2 × $0.004445)
= $0.04048 + $0.00889
= $0.04937 per hour
```

### Container Deployment Strategies

### Blue/Green Deployment
```plaintext
Blue (Current)        Green (New)
    v1.0                 v2.0
     ↓                    ↓
Load Balancer switches traffic
```

- Deploy new version alongside old
- Test before switching traffic
- Quick rollback

### Rolling Deployment
```plaintext
Update instances gradually:
v1.0  v1.0  v1.0  v1.0
  ↓
v2.0  v1.0  v1.0  v1.0
  ↓
v2.0  v2.0  v1.0  v1.0
  ↓
v2.0  v2.0  v2.0  v2.0
```

- Gradual replacement
- No downtime
- Slower rollback

### Canary Deployment
```plaintext
90% traffic → v1.0
10% traffic → v2.0 (test)

If successful:
100% traffic → v2.0
```

- Test with small traffic percentage
- Monitor metrics
- Gradual rollout

### Monitoring and Logging

**CloudWatch Container Insights**
- Cluster, service, task metrics
- CPU, memory, network utilization
- Performance monitoring dashboard

**AWS X-Ray**
- Distributed tracing
- Request flow visualization
- Performance bottleneck identification

**AWS App Mesh**
- Service mesh for microservices
- Traffic management
- Observability and debugging

### Use Cases

- **Microservices**: Independently deployable services
- **Batch Processing**: Parallel job execution
- **CI/CD**: Build and test environments
- **Machine Learning**: Training and inference workloads
- **Web Applications**: Scalable web hosting
- **Data Processing**: ETL and analytics pipelines

### Best Practices

1. **Right-size containers**: Match resources to workload
2. **Use health checks**: Ensure container reliability
3. **Implement logging**: Centralized log aggregation
4. **Security scanning**: Scan images for vulnerabilities
5. **Use secrets management**: Never hardcode credentials
6. **Tag resources**: Cost allocation and organization
7. **Multi-AZ deployment**: High availability
8. **Auto scaling**: Handle variable load
9. **CI/CD integration**: Automate deployments
10. **Monitor costs**: Track and optimize spending

AWS container services provide flexible, scalable, and managed solutions for running containerized applications, from simple workloads on ECS to complex Kubernetes deployments on EKS, with Fargate offering serverless simplicity for both.

---

## AWS Security Services

# AWS Security Services

AWS provides a comprehensive suite of security services and features to protect your applications, data, and infrastructure. Security is a shared responsibility between AWS and customers, with AWS offering tools to help you meet your security and compliance requirements.

### AWS Shared Responsibility Model

```plaintext
Customer Responsibility (Security IN the Cloud):
- Customer Data
- Platform, Applications, IAM
- Operating System, Network, Firewall
- Client-side Encryption
- Server-side Encryption
- Network Traffic Protection

AWS Responsibility (Security OF the Cloud):
- Software (Compute, Storage, Database, Networking)
- Hardware/AWS Global Infrastructure
- Regions, Availability Zones, Edge Locations
```

### Identity and Access Management (IAM)

IAM enables secure control over access to AWS resources through authentication and authorization.

### Core Components

**Users**
- Individual identities
- Long-term credentials
- Access keys for programmatic access
- Password for console access

**Groups**
- Collection of users
- Simplify permission management
- Users inherit group permissions

**Roles**
- Temporary security credentials
- Assumed by users, applications, or services
- No long-term credentials
- Cross-account access

**Policies**
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": [
      "s3:GetObject",
      "s3:PutObject"
    ],
    "Resource": "arn:aws:s3:::my-bucket/*",
    "Condition": {
      "IpAddress": {
        "aws:SourceIp": "203.0.113.0/24"
      }
    }
  }]
}
```

**Policy Types:**
- **Identity-based**: Attached to users, groups, roles
- **Resource-based**: Attached to resources (S3 buckets, SNS topics)
- **Permission boundaries**: Maximum permissions for identity
- **Service control policies (SCPs)**: Organization-level controls

### IAM Best Practices

1. **Enable MFA**: Multi-factor authentication for all users
2. **Principle of least privilege**: Grant minimum required permissions
3. **Use roles**: Prefer roles over long-term credentials
4. **Rotate credentials**: Regular key rotation
5. **Use policy conditions**: Add constraints to permissions
6. **Monitor with CloudTrail**: Track API calls
7. **Use IAM Access Analyzer**: Identify unintended access
8. **Password policy**: Enforce strong passwords

### AWS Organizations

Centrally manage and govern multiple AWS accounts.

### Features

**Organizational Units (OUs)**
```plaintext
Root
├── Production OU
│   ├── Account A
│   └── Account B
├── Development OU
│   ├── Account C
│   └── Account D
└── Security OU
    └── Account E
```

**Service Control Policies (SCPs)**
- Define maximum permissions
- Applied at OU or account level
- Override IAM permissions

**Consolidated Billing**
- Single payment method
- Volume discounts
- Cost allocation by account

**AWS Control Tower**
- Automated account setup
- Guardrails for governance
- Compliant multi-account environment

### Network Security

### Security Groups

Stateful virtual firewalls for instances.

```plaintext
Inbound Rules:
| Type  | Protocol | Port | Source      |
|-------|----------|------|-------------|
| HTTP  | TCP      | 80   | 0.0.0.0/0   |
| HTTPS | TCP      | 443  | 0.0.0.0/0   |
| SSH   | TCP      | 22   | 10.0.0.0/16 |

Outbound Rules:
| Type        | Protocol | Port | Destination |
|-------------|----------|------|-------------|
| All traffic | All      | All  | 0.0.0.0/0   |
```

**Features:**
- Allow rules only (no deny rules)
- Stateful (return traffic automatically allowed)
- Evaluate all rules
- Default: deny all inbound, allow all outbound

### Network ACLs (NACLs)

Stateless subnet-level firewalls.

**Differences from Security Groups:**
- Stateless (must allow return traffic)
- Support allow and deny rules
- Rules processed in number order
- Apply to entire subnet

### AWS WAF (Web Application Firewall)

Protect web applications from common exploits.

**Features:**
- SQL injection protection
- Cross-site scripting (XSS) prevention
- Rate-based rules
- Geo-blocking
- IP reputation lists
- Bot control

**Deployment:**
- CloudFront distributions
- Application Load Balancers
- API Gateway
- AWS AppSync

```json
{
  "Name": "RateLimitRule",
  "Priority": 1,
  "Statement": {
    "RateBasedStatement": {
      "Limit": 2000,
      "AggregateKeyType": "IP"
    }
  },
  "Action": {
    "Block": {}
  }
}
```

### AWS Shield

DDoS protection service.

**AWS Shield Standard**
- Free for all AWS customers
- Protection against common layer 3/4 attacks
- SYN/UDP floods, reflection attacks
- Automatic protection

**AWS Shield Advanced**
- $3,000/month
- Enhanced DDoS protection
- 24/7 DDoS Response Team (DRT)
- Cost protection (credits for scaling)
- Advanced attack diagnostics
- Integration with WAF

### Data Protection

### AWS KMS (Key Management Service)

Managed service for creating and controlling encryption keys.

**Features:**
- Centralized key management
- Encryption for AWS services
- Audit key usage with CloudTrail
- FIPS 140-2 validated
- Automatic key rotation

**Key Types:**
- **AWS managed keys**: Created and managed by AWS
- **Customer managed keys**: You create and manage
- **AWS owned keys**: Used by AWS services

```python
import boto3

# Encrypt data
kms = boto3.client('kms')
response = kms.encrypt(
    KeyId='arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012',
    Plaintext='sensitive data'
)
ciphertext = response['CiphertextBlob']

# Decrypt data
response = kms.decrypt(CiphertextBlob=ciphertext)
plaintext = response['Plaintext']
```

### AWS CloudHSM

Hardware security module for cryptographic operations.

**Use Cases:**
- Meet compliance requirements (FIPS 140-2 Level 3)
- Dedicated hardware
- Single-tenant access
- Custom key management

**vs KMS:**
| Feature | KMS | CloudHSM |
|---------|-----|----------|
| Management | Fully managed | Customer managed |
| Multi-tenancy | Yes | No (dedicated) |
| Compliance | FIPS 140-2 L2 | FIPS 140-2 L3 |
| Integration | Native AWS | Manual integration |
| Cost | Lower | Higher |

### AWS Secrets Manager

Store, retrieve, and rotate secrets.

**Features:**
- Automatic secret rotation
- Fine-grained access control
- Audit with CloudTrail
- Encrypt with KMS
- Cross-region replication

```python
import boto3

secrets = boto3.client('secretsmanager')

# Store secret
secrets.create_secret(
    Name='prod/db/password',
    SecretString='MySecretPassword123!'
)

# Retrieve secret
response = secrets.get_secret_value(SecretId='prod/db/password')
password = response['SecretString']
```

### AWS Certificate Manager (ACM)

Provision and manage SSL/TLS certificates.

**Features:**
- Free public certificates
- Automatic renewal
- Integration with ELB, CloudFront, API Gateway
- Private certificate authority

### Monitoring and Compliance

### AWS CloudTrail

Records API calls and account activity.

**Features:**
- 90-day history (free)
- Create trails for long-term storage
- Multi-region and multi-account trails
- Integration with CloudWatch Logs
- Event history search

**Use Cases:**
- Security analysis
- Compliance auditing
- Operational troubleshooting
- Risk auditing

### Amazon GuardDuty

Intelligent threat detection service.

**Detection Types:**
- Unusual API calls
- Compromised instances
- Reconnaissance attacks
- Account compromise
- Cryptocurrency mining

**Data Sources:**
- VPC Flow Logs
- CloudTrail logs
- DNS logs
- Kubernetes audit logs

**Features:**
- Machine learning powered
- Threat intelligence feeds
- Automated response with EventBridge
- Centralized across accounts

### AWS Security Hub

Centralized security and compliance dashboard.

**Features:**
- Aggregate findings from multiple services
- Automated compliance checks
- Security standards (CIS, PCI-DSS)
- Integration with GuardDuty, Inspector, Macie
- Automated remediation

**Security Standards:**
- AWS Foundational Security Best Practices
- CIS AWS Foundations Benchmark
- PCI DSS
- ISO 27001
- HIPAA

### Amazon Macie

Data security and privacy service using machine learning.

**Features:**
- Discover and classify sensitive data
- PII (Personally Identifiable Information) detection
- Financial data identification
- Automated data discovery
- Data access patterns

### AWS Config

Track resource configurations and changes.

**Features:**
- Resource inventory
- Configuration history
- Change notifications
- Compliance auditing
- Remediation actions

**Config Rules:**
```plaintext
Rule: encrypted-volumes
Trigger: Configuration change
Resource: EC2::Volume
Compliance: All EBS volumes must be encrypted
```

### Amazon Inspector

Automated security assessment service.

**Features:**
- Vulnerability scanning
- Network reachability analysis
- Package vulnerabilities (CVEs)
- Continuously assess workloads
- Integration with Systems Manager

### Incident Response

### AWS Systems Manager Incident Manager

Automated incident response.

**Features:**
- Incident response plans
- Automated runbooks
- Team engagement
- Post-incident analysis
- Integration with SNS, EventBridge

### Compliance

### Compliance Programs

AWS supports numerous compliance programs:
- **HIPAA**: Healthcare data
- **PCI DSS**: Payment card data
- **SOC 1/2/3**: Service organization controls
- **ISO 27001**: Information security
- **FedRAMP**: US government
- **GDPR**: EU data protection

### AWS Artifact

Self-service portal for compliance reports.

**Features:**
- On-demand access to compliance reports
- Agreements (BAA, GDPR DPA)
- Third-party attestations
- SOC reports, ISO certifications

### Best Practices

1. **Defense in depth**: Multiple security layers
2. **Least privilege**: Minimum permissions required
3. **Enable MFA**: All accounts, especially root
4. **Encrypt data**: At rest and in transit
5. **Enable logging**: CloudTrail, VPC Flow Logs
6. **Automate security**: Security Hub, Config rules
7. **Regular audits**: IAM Access Analyzer, Trusted Advisor
8. **Incident response plan**: Prepare for security events
9. **Security training**: Educate team members
10. **Stay updated**: AWS security bulletins and advisories

AWS security services provide comprehensive tools to protect your cloud infrastructure, from identity management to threat detection, encryption, and compliance monitoring. Proper implementation of these services is crucial for maintaining a secure cloud environment.

---

## AWS Management Tools

# AWS Management Tools

AWS provides comprehensive management and governance tools to help you organize, monitor, and optimize your cloud resources. These tools enable efficient operations, cost control, automation, and compliance across your AWS infrastructure.

### AWS CloudWatch

CloudWatch is a monitoring and observability service for AWS resources and applications.

### Core Features

**Metrics**
- Collect and track metrics from AWS services
- Custom metrics from applications
- Default metrics at 5-minute intervals
- Detailed monitoring at 1-minute intervals
- Metric retention up to 15 months

**Common Metrics:**
- EC2: CPUUtilization, NetworkIn/Out, DiskReadOps
- RDS: DatabaseConnections, ReadLatency, WriteLatency
- Lambda: Invocations, Duration, Errors, Throttles
- ELB: RequestCount, TargetResponseTime, HealthyHostCount

**CloudWatch Alarms**
```plaintext
Alarm States:
- OK: Metric within threshold
- ALARM: Metric breached threshold
- INSUFFICIENT_DATA: Not enough data

Actions:
- SNS notification
- Auto Scaling action
- EC2 action (stop, terminate, reboot, recover)
- Systems Manager action
```

**CloudWatch Logs**
```plaintext
Log Hierarchy:
Log Groups
  └── Log Streams
      └── Log Events
```

Features:
- Centralized log storage
- Real-time monitoring
- Log retention policies
- Metric filters
- Insights for querying logs
- Export to S3
- Stream to Lambda, Elasticsearch

**CloudWatch Insights**

*Container Insights*
- Metrics and logs from containers
- ECS, EKS, Kubernetes
- Performance monitoring dashboard

*Lambda Insights*
- Metrics, logs, and traces for Lambda
- Cold start detection
- Memory leaks identification

*Application Insights*
- Automatic dashboards for applications
- Anomaly detection
- Root cause analysis

**CloudWatch Dashboards**
- Customizable monitoring views
- Multiple regions in single dashboard
- Shareable with team
- Automatic refresh

### CloudWatch Events / EventBridge

Event-driven workflows for AWS services.

```json
{
  "source": ["aws.ec2"],
  "detail-type": ["EC2 Instance State-change Notification"],
  "detail": {
    "state": ["terminated"]
  }
}
```

**Use Cases:**
- Respond to state changes
- Schedule automated tasks
- Application integration
- SaaS integrations

### AWS CloudFormation

Infrastructure as Code (IaC) service for provisioning AWS resources.

### Template Structure

```yaml
AWSTemplateFormatVersion: '2010-09-09'
Description: 'Sample CloudFormation Template'

Parameters:
  InstanceType:
    Type: String
    Default: t3.micro
    AllowedValues:
      - t3.micro
      - t3.small
      - t3.medium
    Description: EC2 instance type

Resources:
  MyEC2Instance:
    Type: AWS::EC2::Instance
    Properties:
      InstanceType: !Ref InstanceType
      ImageId: ami-0c55b159cbfafe1f0
      Tags:
        - Key: Name
          Value: MyServer
  
  MyS3Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: my-unique-bucket-name
      VersioningConfiguration:
        Status: Enabled

Outputs:
  InstanceId:
    Description: Instance ID
    Value: !Ref MyEC2Instance
  BucketName:
    Description: S3 Bucket Name
    Value: !Ref MyS3Bucket
```

### Key Concepts

**Stacks**
- Collection of resources managed as a single unit
- Create, update, delete operations
- Rollback on failure
- Stack policies prevent updates

**Change Sets**
- Preview changes before execution
- See which resources will be modified
- Approve or reject changes

**StackSets**
- Deploy stacks across multiple accounts and regions
- Centralized management
- Automatic deployment to new accounts

**Drift Detection**
- Identify manual changes to resources
- Compare actual vs expected configuration
- Maintain compliance

### Best Practices

1. **Use version control**: Store templates in Git
2. **Modular templates**: Nested stacks, reusable components
3. **Parameters and mappings**: Flexible configurations
4. **Cross-stack references**: Share outputs between stacks
5. **Use intrinsic functions**: Dynamic references
6. **Validate templates**: AWS CLI validation
7. **Test in dev first**: Before production deployment

### AWS Systems Manager

Unified interface for operational data and automation.

### Parameter Store

Secure storage for configuration data and secrets.

```python
import boto3

ssm = boto3.client('ssm')

# Store parameter
ssm.put_parameter(
    Name='/app/database/password',
    Value='MySecretPassword',
    Type='SecureString',  # Encrypted with KMS
    Tier='Standard'
)

# Retrieve parameter
response = ssm.get_parameter(
    Name='/app/database/password',
    WithDecryption=True
)
password = response['Parameter']['Value']
```

**Tiers:**
- **Standard**: 10,000 parameters, free, 4KB size
- **Advanced**: 100,000+ parameters, charges apply, 8KB size

### Session Manager

Browser-based shell access to EC2 instances.

**Benefits:**
- No SSH keys or bastion hosts
- IAM-based access control
- Audit with CloudTrail
- Session logging
- Port forwarding

### Run Command

Execute commands across multiple instances.

**Use Cases:**
- Install software
- Update configurations
- Run scripts
- Security patches

### Patch Manager

Automate OS and software patching.

**Features:**
- Patch baselines
- Maintenance windows
- Compliance reporting
- Pre-approved patches

### State Manager

Maintain consistent configuration.

**Features:**
- Define desired state
- Automatic remediation
- Compliance tracking
- Bootstrap new instances

### Automation

Automate common maintenance tasks.

```yaml
schemaVersion: '0.3'
description: Stop EC2 instances
parameters:
  InstanceIds:
    type: StringList
mainSteps:
  - name: stopInstances
    action: 'aws:changeInstanceState'
    inputs:
      InstanceIds: '{{ InstanceIds }}'
      DesiredState: stopped
```

### AWS Trusted Advisor

Automated recommendations for optimization.

### Check Categories

**Cost Optimization**
- Idle resources
- Underutilized instances
- Unattached EBS volumes
- Reserved Instance recommendations

**Performance**
- Service limits approaching threshold
- High utilization instances
- CloudFront optimizations

**Security**
- Open security groups
- IAM use
- MFA on root account
- S3 bucket permissions

**Fault Tolerance**
- Multi-AZ deployments
- RDS backups
- ELB configuration

**Service Limits**
- Track usage against limits
- Proactive alerts

### Support Plans

- **Basic/Developer**: Core checks (7 checks)
- **Business/Enterprise**: All checks (115+ checks)
- Programmatic access via AWS Support API

### AWS Service Catalog

Create and manage approved IT service catalogs.

**Features:**
- Pre-approved products
- Self-service provisioning
- Version control
- Tag-based access control
- Enforce compliance

**Use Cases:**
- Standardized deployments
- Governance and compliance
- Cost control
- Accelerate provisioning

### AWS Config

Track resource configurations and compliance.

### Components

**Configuration Recorder**
- Records resource configurations
- Captures changes
- Stores in S3

**Config Rules**
```plaintext
Rule: required-tags
Resource: All resources
Compliance: Must have tags: Environment, Owner
```

**Built-in Rules:**
- encrypted-volumes
- rds-multi-az-support
- s3-bucket-public-read-prohibited
- iam-password-policy

**Custom Rules:**
- Lambda-based evaluation
- Custom compliance logic

**Conformance Packs**
- Collection of Config rules
- Pre-built templates
- Security frameworks (CIS, PCI-DSS)

### Remediation

Automated actions for non-compliant resources.

```yaml
RemediationAction:
  TargetType: SSM Document
  TargetIdentifier: AWS-PublishSNSNotification
  Parameters:
    TopicArn: arn:aws:sns:us-east-1:123456789012:SecurityAlerts
```

### AWS Control Tower

Set up and govern secure multi-account environments.

**Features:**
- Landing zone automation
- Account factory
- Guardrails (preventive and detective)
- Dashboard for visibility
- Integrated with AWS Organizations

**Guardrails:**
- **Preventive**: SCPs that prevent actions
- **Detective**: Config rules that detect violations

### AWS License Manager

Manage software licenses across AWS and on-premises.

**Features:**
- License tracking
- Usage limits enforcement
- BYOL (Bring Your Own License)
- Integration with Systems Manager
- Automated discovery

### AWS Well-Architected Tool

Review workloads against best practices.

**Six Pillars:**
1. **Operational Excellence**
2. **Security**
3. **Reliability**
4. **Performance Efficiency**
5. **Cost Optimization**
6. **Sustainability**

**Process:**
- Define workload
- Answer questions for each pillar
- Review recommendations
- Generate improvement plan
- Track progress

### AWS Personal Health Dashboard

Personalized view of AWS service health.

**Features:**
- Service event notifications
- Proactive notifications
- Remediation guidance
- Integration with CloudWatch Events
- Organizational view (Enterprise Support)

### AWS Cost Management

### AWS Cost Explorer

Visualize and analyze costs.

**Features:**
- Historical cost data
- Forecast future costs
- Filter and group by service, tag, account
- Reserved Instance recommendations
- Savings Plans recommendations

### AWS Budgets

Set custom cost and usage budgets.

```plaintext
Budget Types:
- Cost budgets
- Usage budgets
- Reservation budgets
- Savings Plans budgets

Actions:
- Email alerts
- SNS notifications
- IAM policy attachment (restrict actions)
- SCPs (prevent spending)
```

### Cost Allocation Tags

Track costs by project, department, or environment.

```plaintext
Tags:
- User-defined tags
- AWS-generated tags

Example:
Environment: Production
Project: WebApp
CostCenter: Engineering
```

### Savings Plans

Flexible pricing model for compute usage.

**Types:**
- **Compute Savings Plans**: Up to 66% savings
- **EC2 Instance Savings Plans**: Up to 72% savings
- **SageMaker Savings Plans**: Up to 64% savings

### Best Practices

1. **Automate monitoring**: CloudWatch alarms for critical metrics
2. **Use IaC**: CloudFormation or Terraform for consistency
3. **Enable Config**: Track configuration changes
4. **Regular reviews**: Trusted Advisor recommendations
5. **Tag everything**: Consistent tagging strategy
6. **Cost monitoring**: Set budgets and alerts
7. **Security checks**: Automated compliance scanning
8. **Centralize logs**: CloudWatch Logs for all services
9. **Automate operations**: Systems Manager automation
10. **Document architecture**: Keep diagrams updated

AWS management tools provide comprehensive capabilities for monitoring, automating, optimizing, and governing your cloud infrastructure, enabling efficient operations at scale.

---

## AWS AI/ML Services

# AWS AI/ML Services

AWS offers a comprehensive suite of artificial intelligence and machine learning services that enable developers and data scientists to build intelligent applications. These services range from no-code AI services to deep learning frameworks for custom model development.

### AI Service Layers

```plaintext
AI Service Stack:

┌─────────────────────────────────────────┐
│   AI Services (Pre-trained Models)      │ ← Easiest
│   Rekognition, Translate, Comprehend    │
├─────────────────────────────────────────┤
│   ML Services (Build, Train, Deploy)    │
│   SageMaker                              │
├─────────────────────────────────────────┤
│   ML Frameworks & Infrastructure        │ ← Most Flexible
│   TensorFlow, PyTorch, MXNet on EC2/ECS │
└─────────────────────────────────────────┘
```

### Amazon SageMaker

Fully managed machine learning service for building, training, and deploying ML models at scale.

### SageMaker Components

**SageMaker Studio**
- Integrated development environment
- Jupyter notebooks
- Visual workflow designer
- Experiment tracking
- Model registry

**SageMaker Notebooks**
- Managed Jupyter notebooks
- Pre-configured ML environments
- Git integration
- Collaboration features

**Built-in Algorithms**
- Linear Learner
- XGBoost
- K-Means
- Principal Component Analysis (PCA)
- Factorization Machines
- Neural Topic Model
- Image Classification
- Object Detection
- Semantic Segmentation
- BlazingText (text classification)

### ML Workflow with SageMaker

```python
import sagemaker
from sagemaker import get_execution_role
from sagemaker.estimator import Estimator

# Initialize
role = get_execution_role()
sess = sagemaker.Session()

# Prepare data
train_input = sess.upload_data('train.csv', key_prefix='data/train')
test_input = sess.upload_data('test.csv', key_prefix='data/test')

# Configure training
estimator = Estimator(
    image_uri='<algorithm-image>',
    role=role,
    instance_count=1,
    instance_type='ml.m5.xlarge',
    output_path='s3://my-bucket/output'
)

# Train model
estimator.fit({
    'train': train_input,
    'test': test_input
})

# Deploy model
predictor = estimator.deploy(
    initial_instance_count=1,
    instance_type='ml.t2.medium'
)

# Make predictions
result = predictor.predict(data)
```

### Advanced SageMaker Features

**SageMaker Autopilot**
- Automated machine learning (AutoML)
- Automatically builds, trains, and tunes models
- Generates model notebooks
- No code required

**SageMaker Data Wrangler**
- Visual data preparation tool
- 300+ built-in transformations
- Data quality insights
- Export to SageMaker Pipeline

**SageMaker Feature Store**
- Centralized repository for ML features
- Offline and online stores
- Feature versioning
- Consistent features across training and inference

**SageMaker Pipelines**
- CI/CD for ML workflows
- Orchestrate ML workflows
- Version control
- Reproducible experiments

**SageMaker Model Monitor**
- Detect data drift
- Model quality monitoring
- Automated alerts
- Capture inference data

**SageMaker Clarify**
- Detect bias in data and models
- Explain model predictions
- Feature importance
- Responsible AI

**SageMaker Neo**
- Optimize models for edge devices
- 2x faster inference
- Reduce model size
- Support for various hardware

**SageMaker Edge Manager**
- Deploy and manage models on edge devices
- Fleet management
- Model updates over-the-air

### Amazon Rekognition

Computer vision service for image and video analysis.

### Image Analysis

**Object and Scene Detection**
```python
import boto3

rekognition = boto3.client('rekognition')

response = rekognition.detect_labels(
    Image={'S3Object': {
        'Bucket': 'my-bucket',
        'Name': 'photo.jpg'
    }},
    MaxLabels=10,
    MinConfidence=75
)

for label in response['Labels']:
    print(f"{label['Name']}: {label['Confidence']:.2f}%")
```

**Facial Analysis**
- Face detection
- Facial attributes (age, gender, emotions)
- Face comparison
- Celebrity recognition

**Text in Images**
- Detect text in images
- Extract text (OCR)
- Scene text recognition

**Content Moderation**
- Detect inappropriate content
- Adult content detection
- Violence detection
- Custom moderation

### Video Analysis

**Features:**
- Person tracking
- Activity detection
- Face detection in video
- Celebrity recognition
- Text detection
- Content moderation

**Video Processing:**
```python
# Start video analysis
response = rekognition.start_label_detection(
    Video={'S3Object': {
        'Bucket': 'my-bucket',
        'Name': 'video.mp4'
    }}
)

job_id = response['JobId']

# Get results
result = rekognition.get_label_detection(JobId=job_id)
```

### Custom Labels

Train custom image classification and object detection models.

**Use Cases:**
- Defect detection in manufacturing
- Brand logo detection
- Custom object identification

### Amazon Comprehend

Natural language processing (NLP) service.

### Features

**Sentiment Analysis**
```python
comprehend = boto3.client('comprehend')

response = comprehend.detect_sentiment(
    Text='I love this product! It works great.',
    LanguageCode='en'
)

print(response['Sentiment'])  # POSITIVE, NEGATIVE, NEUTRAL, MIXED
print(response['SentimentScore'])
```

**Entity Recognition**
- Person names
- Locations
- Organizations
- Dates
- Quantities
- Custom entities

**Key Phrase Extraction**
- Important phrases from text
- Main topics identification

**Language Detection**
- Identify language of text
- 100+ languages supported

**Syntax Analysis**
- Parts of speech
- Grammatical structure

**Topic Modeling**
- Identify topics in document collection
- Unsupervised learning

### Comprehend Medical

Specialized NLP for medical text.

**Entities:**
- Medications
- Medical conditions
- Tests and procedures
- Anatomy
- Protected Health Information (PHI)

**HIPAA eligible**

### Amazon Translate

Neural machine translation service.

**Features:**
- 75+ languages
- Real-time and batch translation
- Custom terminology
- Active Custom Translation (custom models)

```python
translate = boto3.client('translate')

response = translate.translate_text(
    Text='Hello, how are you?',
    SourceLanguageCode='en',
    TargetLanguageCode='es'
)

print(response['TranslatedText'])  # Hola, ¿cómo estás?
```

### Amazon Polly

Text-to-speech service.

**Features:**
- 60+ voices
- 30+ languages
- Neural TTS for natural speech
- Custom lexicons
- Speech marks (timing information)
- SSML support

**Voice Types:**
- Standard voices
- Neural voices (more natural)
- Long-form voices (news reading)

```python
polly = boto3.client('polly')

response = polly.synthesize_speech(
    Text='Hello, welcome to AWS Polly',
    OutputFormat='mp3',
    VoiceId='Joanna',
    Engine='neural'
)

# Save audio
with open('speech.mp3', 'wb') as file:
    file.write(response['AudioStream'].read())
```

### Amazon Transcribe

Automatic speech recognition (ASR) service.

**Features:**
- Real-time and batch transcription
- Speaker identification
- Custom vocabulary
- Automatic punctuation
- Content redaction (PII)
- Multi-language support

**Transcribe Medical:**
- Medical terminology
- Clinical documentation
- HIPAA eligible

```python
transcribe = boto3.client('transcribe')

transcribe.start_transcription_job(
    TranscriptionJobName='my-job',
    Media={'MediaFileUri': 's3://bucket/audio.mp3'},
    MediaFormat='mp3',
    LanguageCode='en-US',
    OutputBucketName='my-output-bucket'
)
```

### Amazon Lex

Build conversational interfaces (chatbots).

**Features:**
- Natural language understanding
- Speech recognition
- Integration with Lambda
- Multi-turn conversations
- Slot filling
- Pre-built integrations (Facebook, Slack, Twilio)

**Components:**
- **Bot**: Conversational interface
- **Intent**: Action user wants to perform
- **Slot**: Information needed to fulfill intent
- **Utterance**: Example phrases users might say

```plaintext
Intent: BookHotel
Slots:
  - CheckInDate
  - CheckOutDate
  - RoomType
  - Location

Utterances:
  - "Book a hotel"
  - "I need a room for {CheckInDate}"
  - "Find me a {RoomType} in {Location}"
```

### Amazon Kendra

Intelligent enterprise search service.

**Features:**
- Natural language search
- ML-powered relevance
- Incremental learning
- Document ranking
- Connectors (S3, SharePoint, Salesforce, ServiceNow)
- FAQ support

**Use Cases:**
- Enterprise knowledge base
- Customer support
- Document search
- Research and development

### Amazon Personalize

Managed recommendation engine.

**Features:**
- Real-time personalization
- Batch recommendations
- Similar items
- Personalized rankings
- User segmentation

**Recipes (Algorithms):**
- User Personalization
- Similar Items
- Personalized Ranking
- Popularity Count
- Trending Now

**Use Cases:**
- Product recommendations
- Content recommendations
- Personalized search
- Email marketing

### Amazon Forecast

Time series forecasting service.

**Features:**
- Automated machine learning
- Multiple forecasting algorithms
- Handles missing data
- Incorporates related data

**Use Cases:**
- Demand forecasting
- Resource planning
- Financial planning
- Inventory optimization

### Amazon Fraud Detector

Managed fraud detection service.

**Features:**
- Pre-built fraud detection models
- Custom models
- Real-time fraud detection
- Account takeover prevention
- Online payment fraud

### Amazon Textract

Extract text and data from documents.

**Features:**
- OCR for printed and handwritten text
- Form extraction (key-value pairs)
- Table extraction
- ID document analysis
- Invoice and receipt processing

```python
textract = boto3.client('textract')

response = textract.detect_document_text(
    Document={'S3Object': {
        'Bucket': 'my-bucket',
        'Name': 'document.pdf'
    }}
)

for item in response['Blocks']:
    if item['BlockType'] == 'LINE':
        print(item['Text'])
```

### Best Practices

1. **Start with managed services**: Use AI services before building custom
2. **Use SageMaker for custom models**: Comprehensive ML platform
3. **Ground Truth for labeling**: High-quality training data
4. **Feature Store**: Centralize feature management
5. **Model monitoring**: Detect drift and quality issues
6. **Cost optimization**: Use Spot instances for training
7. **Security**: Encryption, VPC, IAM roles
8. **Version control**: Track models and experiments
9. **A/B testing**: Test model performance
10. **Responsible AI**: Use Clarify for bias detection

AWS AI/ML services democratize artificial intelligence, making it accessible to developers and organizations of all sizes, from simple API calls for common tasks to sophisticated custom model development.

---

## AWS Pricing and Billing

# AWS Pricing and Billing

Understanding AWS pricing and billing is crucial for optimizing costs and managing cloud expenses effectively. AWS offers flexible pricing models, detailed billing tools, and cost optimization services.

### AWS Pricing Principles

### Pay-As-You-Go
- No upfront costs or long-term contracts
- Pay only for what you use
- Stop using, stop paying
- Ideal for unpredictable workloads

### Save When You Commit
- Reserved Instances (1 or 3-year terms)
- Savings Plans (flexible commitment)
- Up to 75% savings compared to On-Demand

### Pay Less by Using More
- Volume-based discounts
- Tiered pricing (S3, data transfer)
- More usage = lower per-unit cost

### Free Tier
- Always Free (DynamoDB 25GB, Lambda 1M requests/month)
- 12 Months Free (EC2 750 hours/month t2.micro)
- Trials (SageMaker, Redshift)

### Service Pricing Models

### EC2 Pricing

**On-Demand Instances**
```plaintext
t3.medium in us-east-1:
- Linux: $0.0416/hour
- Windows: $0.0834/hour

Annual cost (24/7):
- Linux: $0.0416 × 24 × 365 = $364.42
- Windows: $0.0834 × 24 × 365 = $730.58
```

**Reserved Instances**
| Term | Payment | Discount |
|------|---------|----------|
| 1 Year | All Upfront | 40% |
| 1 Year | Partial Upfront | 38% |
| 1 Year | No Upfront | 35% |
| 3 Year | All Upfront | 60% |
| 3 Year | Partial Upfront | 58% |
| 3 Year | No Upfront | 54% |

**Spot Instances**
- Up to 90% discount
- Variable pricing based on supply/demand
- Can be interrupted with 2-minute notice
- Best for fault-tolerant workloads

**Savings Plans**
```plaintext
Compute Savings Plans:
- Commitment: $10/hour for 1 or 3 years
- Flexibility: Any instance, region, OS
- Discount: Up to 66%

EC2 Instance Savings Plans:
- Commitment: Specific instance family in region
- Discount: Up to 72%
- Less flexible than Compute
```

### S3 Pricing

**Storage Costs (us-east-1)**
| Storage Class | First 50 TB/month |
|---------------|-------------------|
| S3 Standard | $0.023/GB |
| S3 Standard-IA | $0.0125/GB |
| S3 One Zone-IA | $0.01/GB |
| S3 Glacier Instant Retrieval | $0.004/GB |
| S3 Glacier Flexible Retrieval | $0.0036/GB |
| S3 Glacier Deep Archive | $0.00099/GB |

**Additional Costs**
- **Requests**: PUT/COPY/POST/LIST $0.005/1,000 requests
- **Data Retrieval**: Varies by storage class
- **Data Transfer Out**: $0.09/GB (first 10 TB/month)

**Example Calculation**
```plaintext
Scenario: 100 GB in S3 Standard
- Storage: 100 GB × $0.023 = $2.30/month
- PUT requests: 10,000 × $0.005/1,000 = $0.05
- GET requests: 100,000 × $0.0004/1,000 = $0.04
- Data transfer out: 50 GB × $0.09 = $4.50

Total: $8.89/month
```

### RDS Pricing

**Components:**
- **Instance hours**: Based on instance type
- **Database storage**: Per GB per month
- **Backup storage**: Exceeding database size
- **Data transfer**: Inter-region and internet
- **IOPS**: For provisioned IOPS

**Example: db.t3.medium MySQL**
```plaintext
- Instance: $0.068/hour × 730 hours = $49.64/month
- Storage: 100 GB × $0.115 = $11.50/month
- Backup: 50 GB × $0.095 = $4.75/month
- Total: $65.89/month

With 1-year Reserved Instance (all upfront):
- Instance: $0.041/hour × 730 = $29.93/month
- 40% savings on compute
```

### Lambda Pricing

**Request Pricing**
- First 1 million requests/month: Free
- $0.20 per 1 million requests thereafter

**Duration Pricing**
- $0.0000166667 per GB-second
- 400,000 GB-seconds free per month

**Example Calculation**
```plaintext
Function: 512 MB memory, 100ms execution
Monthly invocations: 10 million

Requests: (10M - 1M free) × $0.20/1M = $1.80
Duration: 
- GB-seconds: 10M × 0.1s × 0.5GB = 500,000 GB-seconds
- Cost: (500,000 - 400,000) × $0.0000166667 = $1.67
Total: $3.47/month
```

### Data Transfer Pricing

**General Rules:**
- **Inbound**: Free (data into AWS)
- **Within same region**: Free (most cases)
- **Between regions**: $0.01-0.02/GB
- **Outbound to internet**: Tiered pricing

**Internet Data Transfer Out**
| Volume | Price/GB |
|--------|----------|
| First 10 TB | $0.09 |
| Next 40 TB | $0.085 |
| Next 100 TB | $0.07 |
| Next 350 TB | $0.05 |
| Over 500 TB | $0.05 |

**CloudFront reduces costs**: $0.085/GB for first 10 TB

### Cost Management Tools

### AWS Cost Explorer

**Features:**
- Visualize spending patterns
- Forecast future costs
- Filter by service, region, tag
- Monthly and daily granularity
- Custom reports

**Use Cases:**
- Identify cost anomalies
- Track Reserved Instance utilization
- Analyze spending trends
- Create cost allocation reports

**API Access:**
```python
import boto3
from datetime import datetime, timedelta

ce = boto3.client('ce')

end = datetime.now().date()
start = end - timedelta(days=30)

response = ce.get_cost_and_usage(
    TimePeriod={
        'Start': str(start),
        'End': str(end)
    },
    Granularity='DAILY',
    Metrics=['UnblendedCost'],
    GroupBy=[
        {'Type': 'DIMENSION', 'Key': 'SERVICE'}
    ]
)
```

### AWS Budgets

Set custom cost and usage budgets with alerts.

**Budget Types:**
1. **Cost Budget**: Track spending
2. **Usage Budget**: Track service usage
3. **Reservation Budget**: RI utilization
4. **Savings Plans Budget**: SP utilization

**Budget Actions:**
```plaintext
Alert Thresholds:
- 80% of budget → Email notification
- 100% of budget → SNS notification
- 120% of budget → Apply IAM policy (restrict actions)
```

**Example Budget:**
```json
{
  "BudgetName": "Monthly-EC2-Budget",
  "BudgetLimit": {
    "Amount": "1000",
    "Unit": "USD"
  },
  "TimeUnit": "MONTHLY",
  "BudgetType": "COST",
  "CostFilters": {
    "Service": ["Amazon Elastic Compute Cloud - Compute"]
  }
}
```

### Cost Allocation Tags

Organize and track costs by project, department, or environment.

**Tag Types:**
- **User-Defined Tags**: Custom tags you create
- **AWS-Generated Tags**: Automatically applied

**Best Practices:**
```plaintext
Tagging Strategy:
- Environment: Production, Staging, Development
- Project: ProjectName
- CostCenter: Finance, Engineering, Marketing
- Owner: TeamName or Email
- Application: AppName
```

**Cost Allocation Report:**
```csv
Service,Environment,Project,Cost
EC2,Production,WebApp,$500
RDS,Production,WebApp,$200
S3,Development,DataPipeline,$50
```

### AWS Cost Anomaly Detection

AI-powered anomaly detection for unusual spending.

**Features:**
- Machine learning analysis
- Automatic anomaly detection
- Root cause analysis
- Custom monitors
- Alert configuration

```plaintext
Anomaly Detected:
Service: Amazon EC2
Expected: $100/day
Actual: $500/day
Impact: $400 over expected
Potential Cause: New t3.large instances launched
```

### Reserved Instances and Savings Plans

### Reserved Instance Marketplace

- Sell unused Reserved Instances
- Buy third-party RIs at lower prices
- Flexibility for changing needs

### Convertible Reserved Instances

- Exchange for different instance types
- Maintain discount benefits
- Adapt to changing requirements

### Savings Plans Flexibility

**Compute Savings Plans:**
```plaintext
Commitment: $10/hour

Can be used for:
- EC2 (any instance, any region, any OS)
- Fargate
- Lambda

Automatically applies to lowest cost usage first
```

### Billing and Payment

### Consolidated Billing

**AWS Organizations Feature:**
- Single payment method
- Combined usage for volume discounts
- Detailed cost reports per account
- Cost allocation by account or OU

**Volume Discount Example:**
```plaintext
Account A: 8 TB S3 transfer = $0.09/GB
Account B: 5 TB S3 transfer = $0.09/GB
Combined: 13 TB = First 10 TB @ $0.09, Next 3 TB @ $0.085

Savings from volume discount
```

### AWS Billing Dashboard

**Features:**
- Month-to-date spending
- Forecast for month-end
- Previous month comparison
- Service breakdown
- Free tier usage tracking

### AWS Cost and Usage Report

Most detailed billing report available.

**Features:**
- Hourly, daily, or monthly data
- Line-item detail
- Resource IDs
- Reserved Instance details
- Savings Plans information
- Delivered to S3

**Use Cases:**
- Custom analytics
- Showback/chargeback
- Integration with third-party tools
- Detailed audit trail

### Cost Optimization Strategies

### Compute Optimization

1. **Right-sizing**: Match instance size to workload
2. **Auto Scaling**: Scale based on demand
3. **Spot Instances**: Fault-tolerant workloads
4. **Graviton Instances**: ARM-based, 40% better price-performance
5. **Lambda**: Serverless for intermittent workloads

### Storage Optimization

1. **S3 Lifecycle Policies**: Transition to cheaper storage classes
2. **S3 Intelligent-Tiering**: Automatic optimization
3. **Delete unused snapshots**: Regular cleanup
4. **EBS optimization**: Delete unattached volumes
5. **Compression**: Reduce storage requirements

### Database Optimization

1. **Reserved Instances**: For production databases
2. **Aurora Serverless**: Variable workloads
3. **Read Replicas**: Offload read traffic
4. **Right-sizing**: Adjust instance size
5. **Backup retention**: Optimize retention policies

### Network Optimization

1. **CloudFront**: Cache content, reduce data transfer
2. **S3 Transfer Acceleration**: Optimize long-distance transfers
3. **VPC Endpoints**: Avoid internet gateway charges
4. **Regional deployments**: Minimize cross-region traffic
5. **Direct Connect**: Predictable, consistent data transfer

### AWS Cost Optimization Tools

**AWS Compute Optimizer**
- ML-powered recommendations
- Right-sizing for EC2, Auto Scaling, EBS, Lambda
- Historical resource usage analysis

**AWS Trusted Advisor**
- Idle and underutilized resources
- Reserved Instance recommendations
- Savings opportunities

### Best Practices

1. **Track spending regularly**: Use Cost Explorer daily
2. **Set budgets**: Create alerts for overspending
3. **Tag everything**: Consistent tagging strategy
4. **Use Reserved Instances**: For steady-state workloads
5. **Monitor unused resources**: Regular cleanup
6. **Leverage the free tier**: Maximize free tier usage
7. **Choose the right region**: Consider pricing differences
8. **Optimize data transfer**: Minimize cross-region and internet transfers
9. **Review monthly**: Regular cost reviews and optimization
10. **Educate team**: Ensure team understands cost implications

### Common Pitfalls

1. **Leaving resources running**: Unused EC2 instances, databases
2. **Ignoring data transfer costs**: Can be significant
3. **Not using Reserved Instances**: Missing 40-75% savings
4. **Unattached EBS volumes**: Paying for unused storage
5. **Old snapshots**: Accumulating storage costs
6. **Development in production**: Using expensive resources for dev/test
7. **No budget alerts**: Surprise bills
8. **Missing tags**: Unable to track costs by project
9. **Ignoring recommendations**: Trusted Advisor, Compute Optimizer
10. **One-size-fits-all**: Not right-sizing resources

Understanding AWS pricing and implementing cost management practices is essential for running cost-effective cloud operations. Regular monitoring, optimization, and leveraging AWS cost tools can significantly reduce your cloud expenses.

---

## Microsoft Azure - Overview

# Microsoft Azure - Overview

Microsoft Azure is a comprehensive cloud computing platform offering over 200 products and services for building, deploying, and managing applications across a global network of Microsoft-managed data centers.

### Azure Introduction

Azure was launched in 2010 as Windows Azure and rebranded to Microsoft Azure in 2014. It has become one of the leading cloud platforms alongside AWS and Google Cloud Platform.

### Key Strengths

- **Enterprise Integration**: Seamless integration with Microsoft products (Windows Server, SQL Server, Active Directory, Office 365)
- **Hybrid Cloud**: Strong hybrid cloud capabilities with Azure Arc and Azure Stack
- **Global Presence**: 60+ regions worldwide (more than any cloud provider)
- **Compliance**: 90+ compliance certifications
- **Developer Tools**: Integration with Visual Studio, GitHub, Azure DevOps

### Azure Global Infrastructure

### Regions and Geographies

**Geography**
- Discrete market preserving data residency and compliance boundaries
- Example: United States, Europe, Asia Pacific

**Region**
- Set of data centers within a geography
- Connected through low-latency network
- Example: East US, West Europe, Southeast Asia

**Availability Zones**
- Physically separate locations within a region
- Each zone has independent power, cooling, networking
- Minimum 3 zones in enabled regions
- 99.99% SLA for multi-zone deployments

**Region Pairs**
- Each region paired with another within same geography
- Minimum 300 miles separation
- Sequential updates (one at a time)
- Priority recovery in outages

```plaintext
Examples:
East US ↔ West US
North Europe ↔ West Europe
Southeast Asia ↔ East Asia
```

### Azure Edge Locations

- **Azure CDN**: Content delivery network with 130+ edge locations
- **Azure Front Door**: Global routing and load balancing
- **Azure Stack Edge**: Extend Azure to on-premises edge locations

### Azure Services Overview

### Compute Services

- **Virtual Machines**: IaaS compute on Windows/Linux
- **App Service**: PaaS for web apps and APIs
- **Azure Functions**: Serverless compute
- **Azure Kubernetes Service (AKS)**: Managed Kubernetes
- **Container Instances**: Serverless containers
- **Azure Batch**: Large-scale job scheduling
- **Virtual Machine Scale Sets**: Auto-scaling VM groups

### Storage Services

- **Azure Blob Storage**: Object storage for unstructured data
- **Azure Files**: Managed file shares (SMB, NFS)
- **Azure Queue Storage**: Message queuing
- **Azure Table Storage**: NoSQL key-value store
- **Azure Disk Storage**: Block storage for VMs
- **Azure Data Lake Storage**: Big data analytics storage

### Networking Services

- **Virtual Network (VNet)**: Isolated network in Azure
- **Load Balancer**: Layer 4 load balancing
- **Application Gateway**: Layer 7 load balancing with WAF
- **VPN Gateway**: Site-to-site and point-to-site VPN
- **ExpressRoute**: Dedicated private connection to Azure
- **Azure DNS**: Domain name system hosting
- **Traffic Manager**: DNS-based traffic routing
- **Azure Firewall**: Managed network security

### Database Services

- **Azure SQL Database**: Managed SQL Server
- **Azure Cosmos DB**: Globally distributed NoSQL
- **Azure Database for MySQL**: Managed MySQL
- **Azure Database for PostgreSQL**: Managed PostgreSQL
- **Azure Database for MariaDB**: Managed MariaDB
- **Azure Cache for Redis**: In-memory cache
- **Azure Synapse Analytics**: Data warehouse

### AI and Machine Learning

- **Azure Machine Learning**: End-to-end ML platform
- **Cognitive Services**: Pre-built AI APIs
- **Azure Bot Service**: Intelligent chatbots
- **Azure Databricks**: Apache Spark analytics
- **Azure Cognitive Search**: AI-powered search

### Identity and Security

- **Azure Active Directory**: Identity and access management
- **Azure Key Vault**: Secrets management
- **Azure Security Center**: Unified security management
- **Azure Sentinel**: Cloud-native SIEM
- **Azure DDoS Protection**: DDoS mitigation
- **Azure Bastion**: Secure RDP/SSH access

### Developer Tools

- **Azure DevOps**: CI/CD pipelines, repos, boards
- **GitHub Actions**: Workflow automation
- **Visual Studio Code**: Lightweight IDE
- **Azure CLI**: Command-line interface
- **Azure PowerShell**: PowerShell modules for Azure
- **Azure Cloud Shell**: Browser-based shell

### Management and Governance

- **Azure Portal**: Web-based management interface
- **Azure Resource Manager (ARM)**: Deployment and management
- **Azure Monitor**: Monitoring and diagnostics
- **Azure Policy**: Governance and compliance
- **Azure Blueprints**: Environment templates
- **Azure Cost Management**: Cost tracking and optimization

### Azure Account Structure

```plaintext
Azure Account Hierarchy:

Management Groups
    ├── Subscription 1
    │   ├── Resource Group A
    │   │   ├── Virtual Machine
    │   │   ├── Storage Account
    │   │   └── Virtual Network
    │   └── Resource Group B
    │       ├── Web App
    │       └── SQL Database
    └── Subscription 2
        └── Resource Group C
            └── Resources
```

### Management Groups

- Container for managing access, policy, and compliance
- Support up to 6 levels of depth
- Apply policies across multiple subscriptions

### Subscriptions

- Billing boundary
- Access control boundary
- Resource limits and quotas
- Types: Free, Pay-As-You-Go, Enterprise Agreement, CSP

### Resource Groups

- Logical container for resources
- All resources must be in a resource group
- Resources can interact across groups
- Lifecycle management (delete all resources together)
- RBAC at resource group level
- Cannot be nested

### Resources

- Manageable items in Azure
- Examples: VMs, storage accounts, web apps, databases

### Azure Resource Manager (ARM)

Deployment and management service for Azure.

### ARM Template Example

```json
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "storageAccountName": {
      "type": "string",
      "metadata": {
        "description": "Name of the storage account"
      }
    }
  },
  "resources": [
    {
      "type": "Microsoft.Storage/storageAccounts",
      "apiVersion": "2021-04-01",
      "name": "[parameters('storageAccountName')]",
      "location": "[resourceGroup().location]",
      "sku": {
        "name": "Standard_LRS"
      },
      "kind": "StorageV2",
      "properties": {
        "supportsHttpsTrafficOnly": true
      }
    }
  ]
}
```

### Bicep

Declarative language for ARM templates (simpler syntax).

```bicep
param storageAccountName string
param location string = resourceGroup().location

resource storageAccount 'Microsoft.Storage/storageAccounts@2021-04-01' = {
  name: storageAccountName
  location: location
  sku: {
    name: 'Standard_LRS'
  }
  kind: 'StorageV2'
  properties: {
    supportsHttpsTrafficOnly: true
  }
}
```

### Azure Active Directory (Azure AD)

Microsoft's cloud-based identity and access management service.

### Features

**Identity Management**
- User and group management
- Self-service password reset
- Multi-factor authentication
- Conditional access

**Application Integration**
- Single sign-on (SSO)
- Thousands of pre-integrated SaaS apps
- Custom application integration

**B2B and B2C**
- **Azure AD B2B**: Collaborate with external users
- **Azure AD B2C**: Customer identity management

**Hybrid Identity**
- Azure AD Connect: Sync on-premises AD
- Seamless SSO
- Password hash synchronization or federation

### Azure Pricing

### Pricing Models

**Pay-As-You-Go**
- No upfront costs
- Pay for what you use
- Cancel anytime

**Reserved Instances**
- 1 or 3-year commitment
- Up to 72% savings
- For VMs, SQL Database, Cosmos DB, etc.

**Azure Hybrid Benefit**
- Use existing Windows Server and SQL Server licenses
- Up to 40% savings on VMs
- Up to 55% savings on SQL Database

**Spot VMs**
- Use excess Azure capacity
- Up to 90% discount
- Can be evicted with 30-second notice

### Free Services

**Always Free**
- App Service (10 web apps)
- Functions (1 million requests/month)
- Cosmos DB (25 GB storage, 1000 RU/s)
- Event Grid (100,000 operations/month)

**12 Months Free**
- Virtual Machines (750 hours B1S Linux and Windows)
- Managed Disks (64 GB × 2)
- Blob Storage (5 GB)
- SQL Database (250 GB)

### Azure Support Plans

| Plan | Cost | Scope | Response Time |
|------|------|-------|---------------|
| Basic | Free | Billing support | N/A |
| Developer | $29/month | Dev/test | <8 hours |
| Standard | $100/month | Production | <1 hour (critical) |
| Professional Direct | $1,000/month | Business-critical | <1 hour + advisory |
| Premier | Custom | Enterprise | <15 minutes + TAM |

### Azure Tools and Interfaces

### Azure Portal
- Web-based GUI
- Customizable dashboards
- Resource management
- Monitoring and diagnostics

### Azure CLI
```bash
# Login
az login

# Create resource group
az group create --name myResourceGroup --location eastus

# Create VM
az vm create \
  --resource-group myResourceGroup \
  --name myVM \
  --image UbuntuLTS \
  --admin-username azureuser \
  --generate-ssh-keys
```

### Azure PowerShell
```powershell
# Connect
Connect-AzAccount

# Create resource group
New-AzResourceGroup -Name myResourceGroup -Location EastUS

# Create VM
New-AzVM `
  -ResourceGroupName myResourceGroup `
  -Name myVM `
  -Image UbuntuLTS `
  -Credential (Get-Credential)
```

### Azure Cloud Shell
- Browser-based shell (Bash or PowerShell)
- Pre-installed tools
- 5 GB persistent storage
- No local installation required

### Azure vs AWS Terminology

| Azure | AWS |
|-------|-----|
| Resource Group | Tag |
| Virtual Network | VPC |
| Virtual Machine | EC2 Instance |
| Azure Blob Storage | S3 |
| Azure Files | EFS |
| Azure SQL Database | RDS |
| Azure Cosmos DB | DynamoDB |
| Azure Functions | Lambda |
| Azure Kubernetes Service | EKS |
| App Service | Elastic Beanstalk |
| Application Gateway | ALB |
| Azure Active Directory | IAM |
| ExpressRoute | Direct Connect |

### Best Practices

1. **Use Resource Groups**: Organize resources logically
2. **Naming Convention**: Consistent, descriptive names
3. **Tagging Strategy**: Track costs and ownership
4. **RBAC**: Principle of least privilege
5. **Azure Policy**: Enforce organizational standards
6. **Cost Management**: Set budgets and alerts
7. **Security Center**: Enable for recommendations
8. **Backup Strategy**: Azure Backup for critical resources
9. **High Availability**: Use Availability Zones
10. **Monitoring**: Azure Monitor for all resources

Microsoft Azure offers a comprehensive cloud platform with strong enterprise integration, hybrid capabilities, and global reach, making it an excellent choice for organizations already invested in the Microsoft ecosystem or seeking robust hybrid cloud solutions.

---

## Azure Compute Services

# Azure Compute Services

Azure offers a comprehensive range of compute services to meet diverse workload requirements, from traditional virtual machines to serverless computing and container orchestration. This slide covers Azure's compute offerings in detail.

### Azure Virtual Machines

Azure VMs provide on-demand, scalable computing resources with support for Windows and Linux.

### VM Series and Sizes

**General Purpose** (B, D, DC, DS series)
- Balanced CPU-to-memory ratio
- Ideal for testing, development, small-medium databases
- **B-series**: Burstable performance for variable workloads

**Compute Optimized** (F, FS series)
- High CPU-to-memory ratio
- Good for web servers, batch processing, application servers
- Up to 64 vCPUs

**Memory Optimized** (E, ES, M, MS series)
- High memory-to-CPU ratio
- In-memory databases, caching, analytics
- Up to 4 TB RAM (M-series)

**Storage Optimized** (L, LS series)
- High disk throughput and I/O
- Big data, SQL, NoSQL databases
- Local NVMe storage

**GPU** (NC, ND, NV series)
- Graphics rendering and acceleration
- Machine learning, AI workloads
- NVIDIA Tesla GPUs

**High Performance Compute** (H, HB, HC series)
- HPC workloads
- MPI support
- InfiniBand networking

### VM Availability Options

**Availability Sets**
```plaintext
Availability Set (99.95% SLA)
├── Fault Domain 1
│   └── VM 1
├── Fault Domain 2
│   └── VM 2
└── Fault Domain 3
    └── VM 3

Update Domains: Separate maintenance events
Fault Domains: Separate physical infrastructure
```

**Availability Zones**
- Physically separate data centers within region
- 99.99% SLA for multi-zone deployments
- Protection against data center failures

**Virtual Machine Scale Sets**
- Auto-scaling groups of VMs
- Up to 1,000 VM instances
- Load balancer integration
- Automatic OS updates

### Managed Disks

**Disk Types:**

**Ultra Disk**
- Highest performance
- Sub-millisecond latency
- Up to 160,000 IOPS
- Use with mission-critical workloads

**Premium SSD**
- High performance, low latency
- Production workloads
- Up to 20,000 IOPS
- 99.9% SLA

**Standard SSD**
- Cost-effective solid state
- Web servers, dev/test
- Up to 6,000 IOPS
- 99.9% SLA

**Standard HDD**
- Lowest cost
- Infrequent access
- Backup, non-critical workloads
- No SLA

### Azure CLI VM Management

```bash
# Create VM
az vm create \
  --resource-group myResourceGroup \
  --name myVM \
  --image UbuntuLTS \
  --size Standard_D2s_v3 \
  --admin-username azureuser \
  --generate-ssh-keys \
  --public-ip-sku Standard \
  --zone 1

# Start/Stop VMs
az vm start --resource-group myResourceGroup --name myVM
az vm stop --resource-group myResourceGroup --name myVM
az vm deallocate --resource-group myResourceGroup --name myVM

# Resize VM
az vm resize \
  --resource-group myResourceGroup \
  --name myVM \
  --size Standard_D4s_v3
```

### Azure App Service

Platform as a Service (PaaS) for hosting web applications and APIs.

### App Service Plans

**Pricing Tiers:**

| Tier | Use Case | Features |
|------|----------|----------|
| Free (F1) | Dev/Test | 1 GB RAM, 1 GB storage |
| Shared (D1) | Low traffic | Custom domains |
| Basic (B1-B3) | Small apps | Manual scaling, SSL |
| Standard (S1-S3) | Production | Auto-scaling, staging slots |
| Premium (P1v3-P3v3) | Enterprise | Enhanced performance, VNet |
| Isolated (I1-I3) | Mission-critical | Dedicated environment, ASE |

### Features

**Deployment Slots**
- Test changes before production
- Swap with zero downtime
- Automatic rollback capability
- Warm-up configuration

**Auto-scaling**
```plaintext
Scale Rules:
- CPU > 70% → Scale out +1 instance
- CPU < 30% → Scale in -1 instance
- Time-based: Scale out at 8 AM, scale in at 6 PM
```

**Continuous Deployment**
- GitHub, Azure DevOps, Bitbucket
- Docker containers
- Drop FTP/manual uploads

**Built-in Authentication**
- Azure AD
- Microsoft Account
- Google, Facebook, Twitter
- Custom providers

### Supported Platforms

- **.NET** (Core and Framework)
- **Java** (SE, Spring Boot, Tomcat)
- **Node.js**
- **Python**
- **PHP**
- **Ruby**
- **Containers** (Docker)

### Example: Deploy Node.js App

```bash
# Create App Service Plan
az appservice plan create \
  --name myPlan \
  --resource-group myResourceGroup \
  --sku B1 \
  --is-linux

# Create Web App
az webapp create \
  --name myUniqueAppName \
  --resource-group myResourceGroup \
  --plan myPlan \
  --runtime "NODE|14-lts"

# Deploy from GitHub
az webapp deployment source config \
  --name myUniqueAppName \
  --resource-group myResourceGroup \
  --repo-url https://github.com/user/repo \
  --branch main \
  --manual-integration
```

### Azure Functions

Serverless compute service for event-driven applications.

### Hosting Plans

**Consumption Plan**
- Pay per execution
- Automatic scaling
- 5-minute timeout (default)
- 10-minute maximum timeout

**Premium Plan**
- Pre-warmed instances (no cold start)
- VNet connectivity
- Unlimited execution duration
- Advanced scaling options

**Dedicated Plan**
- Run on App Service Plan
- Predictable billing
- Long-running functions

### Triggers and Bindings

**Common Triggers:**
- HTTP requests
- Timer (CRON schedule)
- Azure Storage (Blob, Queue, Table)
- Azure Cosmos DB
- Event Hub
- Service Bus
- Event Grid

**Example Function (C#):**
```csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.WebJobs;
using Microsoft.Extensions.Logging;

public static class HttpTriggerFunction
{
    [FunctionName("HttpTrigger")]
    public static IActionResult Run(
        [HttpTrigger(AuthorizationLevel.Function, "get", "post")] HttpRequest req,
        ILogger log)
    {
        log.LogInformation("C# HTTP trigger function processed a request.");
        
        string name = req.Query["name"];
        
        return new OkObjectResult($"Hello, {name}!");
    }
}
```

**Example Function (Python):**
```python
import azure.functions as func
import logging

def main(req: func.HttpRequest) -> func.HttpResponse:
    logging.info('Python HTTP trigger function processed a request.')
    
    name = req.params.get('name')
    
    if not name:
        return func.HttpResponse(
            "Please pass a name on the query string",
            status_code=400
        )
    else:
        return func.HttpResponse(
            f"Hello, {name}!",
            status_code=200
        )
```

### Durable Functions

Stateful workflows in serverless environment.

**Patterns:**
- Function chaining
- Fan-out/fan-in
- Async HTTP APIs
- Monitoring
- Human interaction

```csharp
[FunctionName("OrderProcessing")]
public static async Task<object> Run(
    [OrchestrationTrigger] IDurableOrchestrationContext context)
{
    var orderId = context.GetInput<string>();
    
    await context.CallActivityAsync("ValidateOrder", orderId);
    await context.CallActivityAsync("ProcessPayment", orderId);
    await context.CallActivityAsync("ShipOrder", orderId);
    
    return new { status = "completed", orderId };
}
```

### Azure Container Instances (ACI)

Run containers without managing servers.

**Features:**
- Fastest way to run containers
- Per-second billing
- Public IP and DNS name
- Linux and Windows containers
- Persistent storage with Azure Files

```bash
# Run container
az container create \
  --resource-group myResourceGroup \
  --name mycontainer \
  --image mcr.microsoft.com/azuredocs/aci-helloworld \
  --dns-name-label aci-demo \
  --ports 80

# Check status
az container show \
  --resource-group myResourceGroup \
  --name mycontainer \
  --query instanceView.state
```

### Azure Kubernetes Service (AKS)

Managed Kubernetes orchestration service.

### Key Features

- **Managed Control Plane**: Free, Azure-managed
- **Automatic Updates**: Kubernetes version upgrades
- **Scaling**: Cluster and pod autoscaling
- **Integration**: Azure CNI, Azure Monitor, Azure Policy
- **Virtual Nodes**: ACI integration for burst scaling

### AKS Architecture

```plaintext
AKS Cluster
├── Control Plane (Azure Managed)
│   ├── API Server
│   ├── etcd
│   └── Scheduler
└── Node Pools
    ├── System Node Pool (required)
    │   └── System pods (CoreDNS, metrics-server)
    └── User Node Pools
        └── Application pods
```

### Create AKS Cluster

```bash
# Create AKS cluster
az aks create \
  --resource-group myResourceGroup \
  --name myAKSCluster \
  --node-count 3 \
  --enable-managed-identity \
  --generate-ssh-keys \
  --enable-addons monitoring \
  --network-plugin azure

# Get credentials
az aks get-credentials \
  --resource-group myResourceGroup \
  --name myAKSCluster

# Deploy application
kubectl apply -f deployment.yaml
```

### Azure Batch

Large-scale parallel and HPC job scheduling.

**Use Cases:**
- Image rendering
- Financial risk modeling
- Video transcoding
- Scientific simulations

**Components:**
- **Pool**: Collection of compute nodes
- **Job**: Collection of tasks
- **Task**: Unit of computation

### Azure Service Fabric

Distributed systems platform for microservices.

**Features:**
- Stateful and stateless services
- High availability and scalability
- Built-in health monitoring
- Rolling upgrades
- Supports .NET, Java, containers

### Comparison and Selection Guide

| Service | Use When | Billing Model |
|---------|----------|---------------|
| Virtual Machines | IaaS, full control | Per hour |
| App Service | PaaS web apps, APIs | Per hour (plan) |
| Functions | Event-driven, serverless | Per execution |
| Container Instances | Quick container deployment | Per second |
| AKS | Container orchestration | Per VM node |
| Batch | Parallel processing | Per compute hour |

### Best Practices

1. **Right-sizing**: Choose appropriate VM sizes
2. **Auto-scaling**: Enable for variable workloads
3. **Availability Zones**: Use for high availability
4. **Reserved Instances**: Save costs for steady workloads
5. **Monitoring**: Azure Monitor for all compute resources
6. **Managed Disks**: Use instead of unmanaged
7. **Deploy slots**: Test before production (App Service)
8. **Security**: NSGs, Azure Firewall, private endpoints
9. **Backup**: Azure Backup for VMs
10. **Tags**: Organize resources and track costs

Azure's diverse compute offerings provide flexibility to choose the right service for your workload, from infrastructure control with VMs to serverless simplicity with Functions.

---

## Azure Storage Services

# Azure Storage Services

Azure Storage provides highly available, secure, durable, scalable, and redundant storage solutions. It offers multiple storage services to handle different data types and access patterns.

### Azure Storage Account

A storage account provides a unique namespace for your Azure Storage data that's accessible from anywhere via HTTP or HTTPS.

### Storage Account Types

| Type | Supported Services | Use Case |
|------|-------------------|----------|
| Standard General-purpose v2 | Blob, Queue, Table, Files | Most scenarios |
| Premium Block blobs | Block blobs only | High transaction rates |
| Premium File shares | Files only | Enterprise file shares |
| Premium Page blobs | Page blobs only | Premium VM disks |

### Performance Tiers

**Standard**
- HDD-backed storage
- Cost-effective
- Good for bulk storage

**Premium**
- SSD-backed storage
- Low latency
- High throughput
- Better for databases, VMs

### Replication Options

**Locally Redundant Storage (LRS)**
- 11 nines (99.999999999%) durability
- 3 copies within single datacenter
- Lowest cost
- Protection against disk/rack failures

**Zone-Redundant Storage (ZRS)**
- 12 nines durability
- 3 copies across availability zones
- Protection against datacenter failures
- Available in select regions

**Geo-Redundant Storage (GRS)**
- 16 nines durability
- 6 copies (3 local + 3 in secondary region)
- Protection against regional disasters
- Read access to secondary (RA-GRS)

**Geo-Zone-Redundant Storage (GZRS)**
- ZRS + GRS combined
- Highest durability and availability
- Read access to secondary (RA-GZRS)

```plaintext
Replication Comparison:

LRS:  ███ (single zone)
ZRS:  ███ ███ ███ (3 zones)
GRS:  ███ (primary region) → ███ (secondary region)
GZRS: ███ ███ ███ (primary) → ███ (secondary)
```

### Azure Blob Storage

Object storage for unstructured data (images, videos, documents, backups).

### Blob Types

**Block Blobs**
- Optimized for uploading large amounts of data
- Up to 190.7 TiB
- Ideal for images, videos, documents
- Supports parallel upload

**Append Blobs**
- Optimized for append operations
- Logging scenarios
- Up to 195 GiB

**Page Blobs**
- Optimized for random read/write
- Azure VM disks
- Up to 8 TiB

### Access Tiers

**Hot**
- Frequently accessed data
- Highest storage cost
- Lowest access cost
- Online access

**Cool**
- Infrequently accessed (minimum 30 days)
- Lower storage cost
- Higher access cost
- Online access

**Archive**
- Rarely accessed (minimum 180 days)
- Lowest storage cost
- Highest access cost
- Offline (hours to retrieve)

### Blob Storage Pricing Example

```plaintext
Hot Tier (per GB/month): $0.0184
Cool Tier (per GB/month): $0.0100
Archive Tier (per GB/month): $0.00099

1 TB for 1 month:
Hot: 1024 × $0.0184 = $18.84
Cool: 1024 × $0.0100 = $10.24
Archive: 1024 × $0.00099 = $1.01
```

### Lifecycle Management

```json
{
  "rules": [
    {
      "name": "moveToCool",
      "enabled": true,
      "type": "Lifecycle",
      "definition": {
        "filters": {
          "blobTypes": ["blockBlob"],
          "prefixMatch": ["logs/"]
        },
        "actions": {
          "baseBlob": {
            "tierToCool": {
              "daysAfterModificationGreaterThan": 30
            },
            "tierToArchive": {
              "daysAfterModificationGreaterThan": 90
            },
            "delete": {
              "daysAfterModificationGreaterThan": 365
            }
          }
        }
      }
    }
  ]
}
```

### Blob Storage Operations

```python
from azure.storage.blob import BlobServiceClient

# Connect to storage account
connection_string = "DefaultEndpointsProtocol=https;AccountName=..."
blob_service_client = BlobServiceClient.from_connection_string(connection_string)

# Create container
container_client = blob_service_client.create_container("mycontainer")

# Upload blob
blob_client = blob_service_client.get_blob_client(
    container="mycontainer",
    blob="myfile.txt"
)
with open("local_file.txt", "rb") as data:
    blob_client.upload_blob(data)

# Download blob
with open("downloaded_file.txt", "wb") as download_file:
    download_file.write(blob_client.download_blob().readall())

# List blobs
container_client = blob_service_client.get_container_client("mycontainer")
blob_list = container_client.list_blobs()
for blob in blob_list:
    print(f"Name: {blob.name}")
```

### Azure Files

Fully managed file shares in the cloud accessible via SMB and NFS protocols.

### Features

- **SMB 3.0 and 2.1 support**
- **NFS 4.1 support** (preview)
- **Cloud and on-premises access**
- **Lift-and-shift applications**
- **Shared application data**
- **Diagnostic logs and metrics**

### Performance Tiers

**Standard (HDD-backed)**
- Cost-effective
- General-purpose file shares
- Transaction-based pricing

**Premium (SSD-backed)**
- High-performance, low-latency
- Provisioned capacity
- IO-intensive workloads

### Azure File Sync

Sync on-premises file servers with Azure Files.

```plaintext
On-Premises File Server
         ↕ (sync)
    Azure File Sync
         ↕
    Azure Files
         ↕
   Other Servers (cached)
```

**Benefits:**
- Centralized file services in Azure
- Multi-site access and sync
- Cloud tiering for rarely used files
- Backup and disaster recovery

### Creating File Share

```bash
# Create storage account
az storage account create \
  --name mystorageaccount \
  --resource-group myResourceGroup \
  --location eastus \
  --sku Standard_LRS

# Create file share
az storage share create \
  --name myfileshare \
  --account-name mystorageaccount \
  --quota 100

# Mount on Windows
net use Z: \\mystorageaccount.file.core.windows.net\myfileshare /u:AZURE\mystorageaccount <storage-key>

# Mount on Linux
sudo mount -t cifs //mystorageaccount.file.core.windows.net/myfileshare /mnt/myfileshare -o vers=3.0,username=mystorageaccount,password=<storage-key>,dir_mode=0777,file_mode=0777
```

### Azure Queue Storage

Message queuing for asynchronous communication between application components.

### Features

- Store millions of messages
- Each message up to 64 KB
- Access via HTTP/HTTPS
- Time-to-live for messages
- FIFO within best effort

### Use Cases

- Decouple application components
- Load leveling
- Asynchronous processing
- Task queues

```python
from azure.storage.queue import QueueClient

# Create queue
queue_client = QueueClient.from_connection_string(
    connection_string,
    queue_name="myqueue"
)
queue_client.create_queue()

# Send message
queue_client.send_message("Hello, Queue!")

# Receive messages
messages = queue_client.receive_messages(messages_per_page=10)
for message in messages:
    print(message.content)
    queue_client.delete_message(message)
```

### Azure Table Storage

NoSQL key-value store for semi-structured data.

### Features

- Schema-less design
- Automatic indexing
- OData queries
- Up to 500 TB per account
- Fast queries on partition and row keys

### Data Structure

```plaintext
Table: Customers
┌──────────────┬────────┬──────┬───────┬────────┐
│ PartitionKey │ RowKey │ Name │ Email │ Phone  │
├──────────────┼────────┼──────┼───────┼────────┤
│ USA          │ 001    │ John │ ...   │ ...    │
│ USA          │ 002    │ Jane │ ...   │ ...    │
│ UK           │ 001    │ Bob  │ ...   │ ...    │
└──────────────┴────────┴──────┴───────┴────────┘

PartitionKey: Logical grouping (determines physical distribution)
RowKey: Unique within partition
```

```python
from azure.data.tables import TableServiceClient

# Create table
table_service_client = TableServiceClient.from_connection_string(connection_string)
table_client = table_service_client.create_table_if_not_exists("Customers")

# Insert entity
entity = {
    'PartitionKey': 'USA',
    'RowKey': '001',
    'Name': 'John Doe',
    'Email': 'john@example.com'
}
table_client.create_entity(entity)

# Query entities
entities = table_client.query_entities("PartitionKey eq 'USA'")
for entity in entities:
    print(entity['Name'])
```

### Azure Disk Storage

Block-level storage volumes for Azure VMs.

### Managed Disks

**Advantages:**
- No storage account management
- High availability (99.999%)
- Role-based access control
- Snapshots and images
- Encryption at rest

**Disk Types:**
- **Ultra Disk**: Sub-ms latency, up to 160,000 IOPS
- **Premium SSD**: Production workloads, up to 20,000 IOPS
- **Standard SSD**: Web servers, dev/test, up to 6,000 IOPS
- **Standard HDD**: Backup, non-critical, up to 500 IOPS

### Disk Encryption

**Azure Disk Encryption (ADE)**
- BitLocker for Windows
- DM-Crypt for Linux
- Integrates with Azure Key Vault

**Encryption at Host**
- End-to-end encryption
- Includes temporary disk and cache
- No performance impact

### Azure Data Lake Storage Gen2

Optimized for big data analytics.

### Features

- Hierarchical namespace
- Hadoop compatible
- Fine-grained access control
- Massive scale (exabytes)
- Azure Blob Storage features

### Comparison: Blob vs Data Lake

| Feature | Blob Storage | Data Lake Gen2 |
|---------|--------------|----------------|
| Namespace | Flat | Hierarchical |
| Directory operations | Emulated | Native |
| ACLs | Container level | File/directory level |
| Hadoop | Via WASB | Native ABFS |
| Analytics | Good | Optimized |

### Azure Storage Security

### Authentication Methods

**Shared Key**
- Storage account keys
- Full access to account
- Not recommended for applications

**Shared Access Signatures (SAS)**
```plaintext
SAS Types:
1. Account SAS: Multiple services
2. Service SAS: Single service
3. User delegation SAS: Azure AD credentials

Permissions: Read, Write, Delete, List, Add, Create
Expiration: Time-bound access
IP restrictions: Allowed IP ranges
```

**Azure Active Directory (Azure AD)**
- Role-based access control
- Managed identities
- Recommended method

### Encryption

**Encryption at Rest**
- Automatic for all data
- Microsoft-managed keys (default)
- Customer-managed keys (Azure Key Vault)

**Encryption in Transit**
- HTTPS/TLS
- SMB 3.0 encryption (Azure Files)
- Require secure transfer option

### Network Security

**Firewalls and Virtual Networks**
- Restrict access to specific networks
- Service endpoints
- Private endpoints

```bash
# Configure firewall
az storage account update \
  --name mystorageaccount \
  --resource-group myResourceGroup \
  --default-action Deny

az storage account network-rule add \
  --account-name mystorageaccount \
  --resource-group myResourceGroup \
  --ip-address 203.0.113.0/24
```

### Best Practices

1. **Choose the right redundancy**: Match to availability requirements
2. **Use lifecycle management**: Automate tier transitions
3. **Enable soft delete**: Protection against accidental deletion
4. **Versioning**: Track blob changes
5. **Use Azure AD**: Preferred authentication method
6. **Network security**: Private endpoints for sensitive data
7. **Monitor and alert**: Azure Monitor integration
8. **Optimize costs**: Right-tier for access patterns
9. **Backup critical data**: Azure Backup integration
10. **Tag resources**: Cost tracking and organization

Azure Storage provides flexible, secure, and highly available storage solutions for diverse data types and access patterns, from low-cost archive storage to high-performance premium disks.

---

## Azure Networking

# Azure Networking

Azure provides comprehensive networking services to connect cloud resources, on-premises infrastructures, and end users. These services enable secure, reliable, and high-performance network connectivity.

### Azure Virtual Network (VNet)

VNet is the fundamental building block for your private network in Azure, providing isolation, segmentation, and communication between Azure resources.

### VNet Components

**Address Space**
- Private IP address range (RFC 1918)
- CIDR notation
- Example: 10.0.0.0/16 (65,536 addresses)

**Subnets**
- Logical subdivisions of VNet
- Segment address space
- Apply security policies per subnet
- Example: 10.0.1.0/24 (256 addresses)

```plaintext
VNet: 10.0.0.0/16
├── Subnet 1 (Web): 10.0.1.0/24
├── Subnet 2 (App): 10.0.2.0/24
├── Subnet 3 (Data): 10.0.3.0/24
└── Subnet 4 (Management): 10.0.4.0/24
```

### Reserved IP Addresses

Azure reserves first 4 and last 1 IP in each subnet:

```plaintext
Subnet: 10.0.1.0/24
- 10.0.1.0: Network address
- 10.0.1.1: Default gateway
- 10.0.1.2: Azure DNS
- 10.0.1.3: Azure DNS
- 10.0.1.255: Broadcast
Usable: 10.0.1.4 to 10.0.1.254 (251 addresses)
```

### Creating VNet

```bash
# Create Virtual Network
az network vnet create \
  --resource-group myResourceGroup \
  --name myVNet \
  --address-prefixes 10.0.0.0/16 \
  --subnet-name mySubnet \
  --subnet-prefixes 10.0.1.0/24
```

```powershell
# PowerShell
New-AzVirtualNetwork `
  -ResourceGroupName myResourceGroup `
  -Location EastUS `
  -Name myVNet `
  -AddressPrefix 10.0.0.0/16
```

### Network Security Groups (NSGs)

Filter network traffic to and from Azure resources.

### NSG Rules

```plaintext
Priority: 100-4096 (lower = higher priority)
Action: Allow or Deny
Protocol: TCP, UDP, ICMP, Any
Source/Destination: IP address, CIDR, Service Tag, ASG
Port: Single port, range, or *
```

**Example NSG Rules:**

| Priority | Name | Direction | Action | Protocol | Source | Destination | Port |
|----------|------|-----------|--------|----------|--------|-------------|------|
| 100 | AllowHTTP | Inbound | Allow | TCP | Internet | Any | 80 |
| 110 | AllowHTTPS | Inbound | Allow | TCP | Internet | Any | 443 |
| 120 | AllowSSH | Inbound | Allow | TCP | MyIP | Any | 22 |
| 1000 | DenyAll | Inbound | Deny | Any | Any | Any | Any |

**Service Tags:**
- **Internet**: Public internet
- **VirtualNetwork**: All VNet addresses
- **AzureLoadBalancer**: Azure infrastructure
- **Storage**: Azure Storage service
- **Sql**: Azure SQL service

**Application Security Groups (ASG):**
```plaintext
ASG-WebServers
├── VM-Web1
└── VM-Web2

ASG-DatabaseServers
├── VM-DB1
└── VM-DB2

NSG Rule: Allow ASG-WebServers → ASG-DatabaseServers on port 1433
```

```bash
# Create NSG
az network nsg create \
  --resource-group myResourceGroup \
  --name myNSG

# Add rule
az network nsg rule create \
  --resource-group myResourceGroup \
  --nsg-name myNSG \
  --name AllowHTTP \
  --priority 100 \
  --direction Inbound \
  --access Allow \
  --protocol Tcp \
  --destination-port-ranges 80
```

### Azure Load Balancer

Distribute network traffic across multiple resources.

### Load Balancer Types

**Public Load Balancer**
- Internet-facing
- Distribute incoming internet traffic
- Public IP address

**Internal Load Balancer**
- Within VNet only
- Distribute traffic between VMs in VNet
- Private IP address

### SKUs

| Feature | Basic | Standard |
|---------|-------|----------|
| Price | Free | Paid |
| Backend pool size | 300 | 1000 |
| Health probes | HTTP, TCP | HTTP, HTTPS, TCP |
| Availability Zones | No | Yes |
| SLA | No | 99.99% |
| Secure by default | No | Yes (closed to inbound) |

### Load Balancer Components

```plaintext
Internet/VNet
      ↓
Frontend IP Configuration
      ↓
Load Balancing Rules
      ↓
Backend Pool
  ↓   ↓   ↓
VM1 VM2 VM3
```

**Health Probes**
- Monitor backend pool health
- HTTP, HTTPS, TCP
- Unhealthy instances removed from rotation

**Load Balancing Rules**
- Define traffic distribution
- Port mapping
- Session persistence (source IP, source IP + protocol)

```bash
# Create public load balancer
az network lb create \
  --resource-group myResourceGroup \
  --name myLoadBalancer \
  --sku Standard \
  --public-ip-address myPublicIP \
  --frontend-ip-name myFrontEnd \
  --backend-pool-name myBackEndPool

# Create health probe
az network lb probe create \
  --resource-group myResourceGroup \
  --lb-name myLoadBalancer \
  --name myHealthProbe \
  --protocol tcp \
  --port 80

# Create load balancing rule
az network lb rule create \
  --resource-group myResourceGroup \
  --lb-name myLoadBalancer \
  --name myHTTPRule \
  --protocol tcp \
  --frontend-port 80 \
  --backend-port 80 \
  --frontend-ip-name myFrontEnd \
  --backend-pool-name myBackEndPool \
  --probe-name myHealthProbe
```

### Azure Application Gateway

Layer 7 (HTTP/HTTPS) load balancer with web application firewall.

### Features

**URL-based Routing**
```plaintext
example.com/images/* → Image Server Pool
example.com/video/* → Video Server Pool
example.com/api/* → API Server Pool
```

**Multi-site Hosting**
```plaintext
site1.com → Pool 1
site2.com → Pool 2
site3.com → Pool 3
```

**SSL/TLS Termination**
- Offload encryption/decryption
- End-to-end SSL (re-encrypt to backend)
- Centralized certificate management

**Web Application Firewall (WAF)**
- OWASP Core Rule Set
- SQL injection protection
- Cross-site scripting prevention
- Custom rules
- Bot protection

**Autoscaling**
- Scale based on traffic
- Minimum and maximum instances

**Session Affinity**
- Cookie-based affinity
- Route user to same backend server

### Application Gateway Components

```plaintext
Client
  ↓
Frontend IP (Public/Private)
  ↓
Listener (Port 80, 443)
  ↓
Routing Rules
  ↓
Backend Pools
  ↓
Backend Servers
```

### Azure VPN Gateway

Establish encrypted connections between Azure and on-premises networks.

### VPN Types

**Site-to-Site (S2S)**
- Connect on-premises network to Azure VNet
- IPsec/IKE VPN tunnel
- Requires VPN device on-premises

**Point-to-Site (P2S)**
- Individual client to Azure VNet
- SSTP, IKEv2, or OpenVPN
- Remote workers, mobile users

**VNet-to-VNet**
- Connect Azure VNets
- Different regions or subscriptions
- Encrypted over Microsoft backbone

### VPN Gateway SKUs

| SKU | S2S Tunnels | P2S Connections | Bandwidth |
|-----|-------------|-----------------|-----------|
| Basic | 10 | 128 | 100 Mbps |
| VpnGw1 | 30 | 250 | 650 Mbps |
| VpnGw2 | 30 | 500 | 1 Gbps |
| VpnGw3 | 30 | 1000 | 1.25 Gbps |

### Creating VPN Gateway

```bash
# Create VPN Gateway (takes 30-45 minutes)
az network vnet-gateway create \
  --resource-group myResourceGroup \
  --name myVPNGateway \
  --vnet myVNet \
  --gateway-type Vpn \
  --vpn-type RouteBased \
  --sku VpnGw1 \
  --public-ip-address myGatewayIP

# Create local network gateway (on-premises)
az network local-gateway create \
  --resource-group myResourceGroup \
  --name myLocalGateway \
  --gateway-ip-address 203.0.113.1 \
  --local-address-prefixes 192.168.0.0/16

# Create connection
az network vpn-connection create \
  --resource-group myResourceGroup \
  --name myConnection \
  --vnet-gateway1 myVPNGateway \
  --local-gateway2 myLocalGateway \
  --shared-key "MySharedKey123"
```

### Azure ExpressRoute

Dedicated private connection to Azure.

### Features

- **Not over public internet**
- **Predictable performance**
- **Higher bandwidth** (50 Mbps to 100 Gbps)
- **Lower latency**
- **SLA available**

### ExpressRoute Models

**CloudExchange Co-location**
- Facility with ExpressRoute exchange
- Virtual cross-connections to Azure

**Point-to-Point Ethernet**
- Dedicated connection to Azure
- Telecommunications provider

**Any-to-Any (IPVPN)**
- Integrate Azure with WAN
- MPLS VPN

### ExpressRoute Peering

**Private Peering**
- Connect to VNets
- Azure VMs, cloud services

**Microsoft Peering**
- Connect to Microsoft services
- Office 365, Dynamics 365, public Azure services

### Azure Traffic Manager

DNS-based global load balancer.

### Routing Methods

**Priority**
- Failover routing
- Primary with backup endpoints

**Weighted**
- Distribute traffic by weight
- A/B testing, gradual migrations

**Performance**
- Route to closest endpoint
- Based on DNS resolver location

**Geographic**
- Route based on user's location
- Data sovereignty, localization

**Multivalue**
- Return multiple healthy endpoints
- Client chooses

**Subnet**
- Route based on client subnet
- IP address range mapping

```bash
# Create Traffic Manager profile
az network traffic-manager profile create \
  --resource-group myResourceGroup \
  --name myProfile \
  --routing-method Performance \
  --unique-dns-name myapp-tm \
  --ttl 30

# Add endpoint
az network traffic-manager endpoint create \
  --resource-group myResourceGroup \
  --profile-name myProfile \
  --name myEndpoint \
  --type azureEndpoints \
  --target-resource-id /subscriptions/.../resourceGroups/.../providers/Microsoft.Network/publicIPAddresses/myIP
```

### Azure Front Door

Global, scalable entry point using Microsoft's global network.

### Features

- **Global HTTP load balancing**
- **SSL offload**
- **URL-based routing**
- **Session affinity**
- **Caching**
- **Web Application Firewall**
- **DDoS protection**

### Architecture

```plaintext
Users Worldwide
       ↓
Azure Front Door (Edge Locations)
       ↓
Backend Pools (Multi-region)
  ├── Region 1: Web App
  ├── Region 2: Web App
  └── Region 3: Web App
```

### Azure DNS

Reliable, secure DNS hosting using Azure infrastructure.

### Features

- **Anycast network**: Fast resolution
- **RBAC**: Role-based access control
- **Activity logs**: Audit DNS changes
- **Private DNS zones**: Internal name resolution

### DNS Zone Example

```bash
# Create public DNS zone
az network dns zone create \
  --resource-group myResourceGroup \
  --name example.com

# Add A record
az network dns record-set a add-record \
  --resource-group myResourceGroup \
  --zone-name example.com \
  --record-set-name www \
  --ipv4-address 203.0.113.10

# Create private DNS zone
az network private-dns zone create \
  --resource-group myResourceGroup \
  --name internal.example.com

# Link to VNet
az network private-dns link vnet create \
  --resource-group myResourceGroup \
  --zone-name internal.example.com \
  --name myDNSLink \
  --virtual-network myVNet \
  --registration-enabled true
```

### VNet Peering

Connect VNets directly.

### Features

- **Low latency**: Private Microsoft backbone
- **No downtime**: No gateway required
- **Cross-region**: Global VNet peering
- **Cross-subscription**: Different subscriptions

```bash
# Create peering from VNet1 to VNet2
az network vnet peering create \
  --resource-group myResourceGroup \
  --name VNet1-to-VNet2 \
  --vnet-name VNet1 \
  --remote-vnet /subscriptions/.../resourceGroups/.../providers/Microsoft.Network/virtualNetworks/VNet2 \
  --allow-vnet-access

# Create reverse peering
az network vnet peering create \
  --resource-group myResourceGroup \
  --name VNet2-to-VNet1 \
  --vnet-name VNet2 \
  --remote-vnet /subscriptions/.../resourceGroups/.../providers/Microsoft.Network/virtualNetworks/VNet1 \
  --allow-vnet-access
```

### Best Practices

1. **Plan address space**: Avoid overlapping with on-premises
2. **Use NSGs**: Implement defense in depth
3. **Service endpoints**: Direct access to Azure services
4. **Private endpoints**: Keep traffic on Microsoft network
5. **DDoS protection**: Enable standard for critical resources
6. **Monitor network**: Network Watcher, flow logs
7. **Hub-spoke topology**: Centralized connectivity
8. **ExpressRoute for production**: Dedicated, reliable connection
9. **Use Traffic Manager**: Multi-region resilience
10. **Tag resources**: Organization and cost tracking

Azure networking services provide comprehensive connectivity, security, and performance optimization capabilities for building robust cloud architectures.

---

## Azure Databases

# Azure Databases

Azure offers a comprehensive portfolio of fully managed database services supporting relational, NoSQL, in-memory, and analytical workloads. These services eliminate the complexity of database management while providing enterprise-grade performance, security, and availability.

### Azure SQL Database

Fully managed relational database service based on Microsoft SQL Server.

### Service Tiers

**DTU-Based (Database Transaction Units)**

| Tier | Use Case | Max DTUs | Max Storage |
|------|----------|----------|-------------|
| Basic | Development, small apps | 5 | 2 GB |
| Standard | Most workloads | 3000 | 1 TB |
| Premium | IO-intensive | 4000 | 4 TB |

**vCore-Based (Virtual Cores)**

*General Purpose*
- Balanced compute and memory
- Remote storage
- 99.99% SLA
- 2-80 vCores
- Up to 4 TB

*Business Critical*
- High IOPS requirements
- Local SSD storage
- 99.99% SLA with failover
- Built-in read replicas
- 2-80 vCores
- Up to 4 TB

*Hyperscale*
- Highly scalable storage
- Up to 100 TB
- Fast backup and restore
- Multiple read replicas
- Rapid scale up/down

### Deployment Options

**Single Database**
- Isolated database
- Dedicated resources
- Individual management

**Elastic Pool**
- Share resources among multiple databases
- Variable workloads
- Cost-effective for many databases

**Managed Instance**
- Near 100% SQL Server compatibility
- Native VNet integration
- Instance-scoped features
- Lift-and-shift migrations

### High Availability

**Geo-Replication**
```plaintext
Primary Database (Read-Write)
    ├── Secondary 1 (Read-Only) - Region 1
    ├── Secondary 2 (Read-Only) - Region 2
    └── Secondary 3 (Read-Only) - Region 3

Up to 4 readable secondaries
Asynchronous replication
Manual or automatic failover
```

**Auto-Failover Groups**
- Multiple databases failover together
- Read-write and read-only listener endpoints
- Automatic failover policies

### Creating SQL Database

```bash
# Create SQL Server
az sql server create \
  --resource-group myResourceGroup \
  --name myserver \
  --location eastus \
  --admin-user sqladmin \
  --admin-password P@ssw0rd123!

# Create database
az sql db create \
  --resource-group myResourceGroup \
  --server myserver \
  --name myDatabase \
  --service-objective S0 \
  --zone-redundant false

# Configure firewall
az sql server firewall-rule create \
  --resource-group myResourceGroup \
  --server myserver \
  --name AllowMyIP \
  --start-ip-address 203.0.113.1 \
  --end-ip-address 203.0.113.1
```

### Connection String

```csharp
Server=tcp:myserver.database.windows.net,1433;
Database=myDatabase;
User ID=sqladmin;
Password={your_password};
Encrypt=True;
TrustServerCertificate=False;
Connection Timeout=30;
```

### Azure Cosmos DB

Globally distributed, multi-model NoSQL database.

### API Options

**Core (SQL) API**
- Document database
- SQL-like query syntax
- JSON documents

**MongoDB API**
- MongoDB wire protocol compatibility
- Use existing MongoDB tools and drivers

**Cassandra API**
- Column-family storage
- CQL query language

**Gremlin API**
- Graph database
- Gremlin query language

**Table API**
- Azure Table Storage evolution
- Premium features

### Key Features

**Global Distribution**
```plaintext
Write Region: East US
Read Regions:
  ├── West US
  ├── North Europe
  ├── Southeast Asia
  └── Australia East

Multi-region writes (for specific consistency levels)
```

**Turnkey global distribution**
- Add/remove regions with button click
- Automatic multi-master replication
- <10ms read latency (P99)
- <10ms write latency (P99)

### Consistency Levels

```plaintext
Strong ←→→→→→→→→→→→→→→→→→ Eventual
  ↓
Bounded Staleness
  ↓
Session (default)
  ↓
Consistent Prefix
  ↓
Eventual
```

1. **Strong**: Linearizability guarantee
2. **Bounded Staleness**: Reads lag behind writes by K versions or T time
3. **Session**: Consistent within a client session
4. **Consistent Prefix**: Reads never see out-of-order writes
5. **Eventual**: No ordering guarantee

### Request Units (RUs)

Normalized measure of cost for database operations.

```plaintext
Examples:
- Read 1 KB document: 1 RU
- Write 1 KB document: ~5 RUs
- Query complexity affects RU consumption

Provisioned Throughput:
- 400 RU/s minimum
- Autoscale: 400 to 100,000 RU/s
- Serverless: Pay per request (preview)
```

### Creating Cosmos DB

```bash
# Create Cosmos DB account
az cosmosdb create \
  --resource-group myResourceGroup \
  --name mycosmosdb \
  --kind GlobalDocumentDB \
  --locations regionName=eastus failoverPriority=0 \
  --locations regionName=westus failoverPriority=1 \
  --default-consistency-level Session

# Create database
az cosmosdb sql database create \
  --account-name mycosmosdb \
  --resource-group myResourceGroup \
  --name myDatabase

# Create container
az cosmosdb sql container create \
  --account-name mycosmosdb \
  --database-name myDatabase \
  --resource-group myResourceGroup \
  --name myContainer \
  --partition-key-path "/userId" \
  --throughput 400
```

### Code Example (SQL API)

```python
from azure.cosmos import CosmosClient

# Connect
client = CosmosClient(url, credential=key)
database = client.get_database_client("myDatabase")
container = database.get_container_client("myContainer")

# Create item
item = {
    'id': '1',
    'userId': 'user123',
    'name': 'John Doe',
    'email': 'john@example.com'
}
container.create_item(body=item)

# Query items
query = "SELECT * FROM c WHERE c.userId = 'user123'"
items = list(container.query_items(
    query=query,
    enable_cross_partition_query=True
))
```

### Azure Database for MySQL

Fully managed MySQL database service.

### Service Tiers

**Basic**
- Development and testing
- Up to 2 vCores
- Up to 1 TB storage

**General Purpose**
- Most workloads
- Up to 64 vCores
- Up to 16 TB storage
- Geo-redundant backup

**Memory Optimized**
- High-performance databases
- Up to 32 vCores
- Memory-intensive workloads

### High Availability

**Zone-Redundant HA**
- Synchronous replication
- Automatic failover
- Different availability zones
- 99.99% SLA

### MySQL Flexible Server

Next-generation deployment option with:
- Same-zone and zone-redundant HA
- Configurable maintenance windows
- Burstable SKUs for dev/test
- Better price-performance

```bash
# Create MySQL server
az mysql server create \
  --resource-group myResourceGroup \
  --name mymysqlserver \
  --location eastus \
  --admin-user myadmin \
  --admin-password P@ssw0rd123! \
  --sku-name GP_Gen5_2 \
  --version 5.7
```

### Azure Database for PostgreSQL

Fully managed PostgreSQL database service.

### Deployment Options

**Single Server**
- Basic, General Purpose, Memory Optimized tiers
- PostgreSQL 9.6, 10, 11
- Built-in HA
- Automated backups

**Flexible Server**
- Zone-redundant HA
- Custom maintenance windows
- PostgreSQL 11, 12, 13
- Better performance and flexibility

**Hyperscale (Citus)**
- Distributed PostgreSQL
- Horizontal scaling
- Multi-tenant applications
- Real-time analytics

```plaintext
Hyperscale Architecture:
Coordinator Node
    ├── Worker Node 1 (Shard 1, 2)
    ├── Worker Node 2 (Shard 3, 4)
    └── Worker Node 3 (Shard 5, 6)
```

```bash
# Create PostgreSQL server
az postgres server create \
  --resource-group myResourceGroup \
  --name mypostgresserver \
  --location eastus \
  --admin-user myadmin \
  --admin-password P@ssw0rd123! \
  --sku-name GP_Gen5_2 \
  --version 11
```

### Azure Cache for Redis

Fully managed, in-memory data store based on Redis.

### Tiers

| Tier | Use Case | Features |
|------|----------|----------|
| Basic | Dev/test | Single node, no SLA |
| Standard | Production | 2 nodes, 99.9% SLA |
| Premium | Enterprise | Clustering, persistence, VNet |
| Enterprise | Mission-critical | Redis Enterprise, 99.999% SLA |

### Features

**Data Persistence**
- RDB snapshots
- AOF (Append-Only File)
- Premium tier only

**Clustering**
- Horizontal scaling
- Up to 10 shards
- Premium tier only

**Geo-Replication**
- Active replication
- Disaster recovery
- Premium tier only

```bash
# Create Redis cache
az redis create \
  --resource-group myResourceGroup \
  --name myrediscache \
  --location eastus \
  --sku Standard \
  --vm-size c1

# Get connection string
az redis list-keys \
  --resource-group myResourceGroup \
  --name myrediscache
```

```python
import redis

# Connect to Redis
r = redis.StrictRedis(
    host='myrediscache.redis.cache.windows.net',
    port=6380,
    password='your_access_key',
    ssl=True
)

# Set value
r.set('mykey', 'Hello, Redis!')

# Get value
value = r.get('mykey')
print(value.decode('utf-8'))
```

### Azure Synapse Analytics

Unified analytics platform (formerly SQL Data Warehouse).

### Components

**Synapse SQL**
- Serverless SQL pool (on-demand)
- Dedicated SQL pool (data warehouse)
- T-SQL queries

**Apache Spark**
- Spark pools
- Support for Python, Scala, .NET, R
- Integration with notebooks

**Synapse Pipelines**
- Data integration (ETL/ELT)
- Similar to Azure Data Factory

**Synapse Studio**
- Unified web interface
- Develop, manage, monitor

### Use Cases

- Enterprise data warehousing
- Big data analytics
- Real-time analytics
- Data lake exploration

### Azure Database Migration Service

Facilitate database migrations to Azure.

### Supported Sources

- SQL Server (on-premises, Azure VM, RDS)
- MySQL
- PostgreSQL
- MongoDB
- Oracle (preview)

### Migration Types

**Offline Migration**
- Downtime required
- Full data copy
- Simpler process

**Online Migration**
- Minimal downtime
- Continuous replication
- Cutover at convenient time

```bash
# Create DMS instance
az dms create \
  --resource-group myResourceGroup \
  --name myDMS \
  --location eastus \
  --sku-name Premium_4vCores \
  --subnet /subscriptions/.../subnets/default
```

### Database Security

### Network Security

**Firewall Rules**
- IP-based access control
- VNet rules
- Private endpoints

**Service Endpoints**
- Direct access from VNet
- Traffic stays on Microsoft backbone

**Private Link**
- Private IP in your VNet
- No public internet exposure

### Data Encryption

**Encryption at Rest**
- Transparent Data Encryption (TDE)
- Automatic for Azure SQL, PostgreSQL, MySQL
- Customer-managed keys option

**Encryption in Transit**
- TLS/SSL connections
- Enforce encrypted connections

### Authentication & Authorization

**Azure AD Authentication**
- Centralized identity management
- Managed identities for applications
- Conditional access policies

**Dynamic Data Masking**
- Hide sensitive data from non-privileged users
- Email, credit card patterns

**Row-Level Security (SQL)**
- Control access to rows in table
- Based on user identity

**Advanced Threat Protection**
- Detect anomalous activities
- Potential SQL injection
- Unusual access patterns

### Best Practices

1. **Choose the right service**: Match database to workload
2. **Use managed instances**: Reduce operational overhead
3. **Enable high availability**: Multi-zone or geo-replication
4. **Optimize costs**: Right-size resources, use reservations
5. **Implement security**: Private endpoints, Azure AD auth
6. **Regular backups**: Automated backups, test restores
7. **Monitor performance**: Query Performance Insight, metrics
8. **Connection pooling**: Efficient connection management
9. **Index optimization**: Improve query performance
10. **Scaling strategy**: Plan for growth, use elastic pools

Azure database services provide robust, scalable, and fully managed solutions for diverse data storage and processing needs, from traditional relational databases to modern NoSQL and analytical platforms.

---

## Azure Serverless and Containers

# Azure Serverless and Containers

Azure provides comprehensive serverless and container services that enable developers to build and deploy applications without managing infrastructure. These services range from event-driven serverless functions to full container orchestration platforms.

### Azure Functions (Revisited)

Serverless compute service for event-driven applications.

### Advanced Features

**Durable Functions**
- Stateful workflows in serverless
- Function chaining
- Fan-out/fan-in patterns
- Long-running orchestrations

**Durable Patterns:**

```csharp
// Function Chaining
[FunctionName("Chaining")]
public static async Task<object> Run(
    [OrchestrationTrigger] IDurableOrchestrationContext context)
{
    var result1 = await context.CallActivityAsync<string>("Step1", null);
    var result2 = await context.CallActivityAsync<string>("Step2", result1);
    var result3 = await context.CallActivityAsync<string>("Step3", result2);
    
    return result3;
}

// Fan-out/Fan-in
[FunctionName("FanOut")]
public static async Task Run(
    [OrchestrationTrigger] IDurableOrchestrationContext context)
{
    var parallelTasks = new List<Task<int>>();
    
    for (int i = 0; i < 10; i++)
    {
        Task<int> task = context.CallActivityAsync<int>("ProcessItem", i);
        parallelTasks.Add(task);
    }
    
    await Task.WhenAll(parallelTasks);
    
    var sum = parallelTasks.Sum(t => t.Result);
    return sum;
}
```

### Function App Configuration

**Application Settings**
```bash
# Set application setting
az functionapp config appsettings set \
  --name myFunctionApp \
  --resource-group myResourceGroup \
  --settings "MyKey=MyValue"

# Enable managed identity
az functionapp identity assign \
  --name myFunctionApp \
  --resource-group myResourceGroup
```

**Deployment**
```bash
# Deploy from local directory
func azure functionapp publish myFunctionApp

# Deploy from ZIP
az functionapp deployment source config-zip \
  --resource-group myResourceGroup \
  --name myFunctionApp \
  --src app.zip
```

### Function Bindings

**Input Bindings:**
- Azure Storage (Blob, Queue, Table)
- Cosmos DB
- Event Hubs
- Service Bus
- HTTP

**Output Bindings:**
- Same as input bindings
- Multiple output bindings per function

```csharp
[FunctionName("ProcessOrder")]
public static async Task Run(
    [QueueTrigger("orders")] string orderJson,
    [CosmosDB(
        databaseName: "OrderDB",
        collectionName: "Orders",
        ConnectionStringSetting = "CosmosDBConnection")] out dynamic document,
    [SendGrid(ApiKey = "SendGridKey")] IAsyncCollector<SendGridMessage> messages,
    ILogger log)
{
    var order = JsonConvert.DeserializeObject<Order>(orderJson);
    
    // Save to Cosmos DB
    document = new {
        id = order.Id,
        customerId = order.CustomerId,
        total = order.Total
    };
    
    // Send email
    var message = new SendGridMessage();
    message.AddTo(order.CustomerEmail);
    message.SetSubject("Order Confirmation");
    message.AddContent("text/plain", $"Your order {order.Id} has been received.");
    await messages.AddAsync(message);
}
```

### Azure Logic Apps

Serverless workflow orchestration service.

### Key Features

- **Visual Designer**: Low-code/no-code development
- **400+ Connectors**: SaaS apps, Azure services, on-premises systems
- **Built-in Triggers**: Schedule, HTTP, events
- **Control Flow**: Conditions, loops, switch, scope
- **Enterprise Integration**: B2B messaging, EDI

### Logic App Components

```plaintext
Trigger (When something happens)
    ↓
Actions (Do something)
    ├── Condition
    ├── Loop (For Each)
    ├── HTTP Request
    ├── Send Email
    └── Create Database Record
```

### Example Logic App (JSON)

```json
{
  "definition": {
    "$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
    "triggers": {
      "When_a_new_email_arrives": {
        "type": "ApiConnection",
        "inputs": {
          "host": {
            "connection": {
              "name": "@parameters('$connections')['office365']['connectionId']"
            }
          },
          "method": "get",
          "path": "/Mail/OnNewEmail"
        }
      }
    },
    "actions": {
      "Parse_JSON": {
        "type": "ParseJson",
        "inputs": {
          "content": "@triggerBody()",
          "schema": {}
        }
      },
      "Condition": {
        "type": "If",
        "expression": {
          "contains": ["@body('Parse_JSON')?['subject']", "urgent"]
        },
        "actions": {
          "Send_notification": {
            "type": "ApiConnection",
            "inputs": {
              "host": {
                "connection": {
                  "name": "@parameters('$connections')['teams']['connectionId']"
                }
              },
              "method": "post",
              "path": "/v3/teams/@{encodeURIComponent('teamId')}/channels/@{encodeURIComponent('channelId')}/messages"
            }
          }
        }
      }
    }
  }
}
```

### Use Cases

- **Email Processing**: Parse, route, archive emails
- **Social Media Monitoring**: Track mentions, sentiment
- **File Processing**: Move, convert, analyze files
- **Business Processes**: Approval workflows, notifications
- **Integration**: Connect cloud and on-premises systems

### Azure Container Registry (ACR)

Managed Docker registry service for storing and managing container images.

### Features

**Image Storage**
- Docker images
- Helm charts
- OCI artifacts
- Unlimited storage (pay per GB)

**Geo-Replication**
- Replicate to multiple regions
- Low-latency local pulls
- Single management interface

**Security**
- Azure AD integration
- RBAC
- Content trust
- Image vulnerability scanning

**Tiering:**
| Tier | Features | Webhooks | Geo-replication |
|------|----------|----------|-----------------|
| Basic | 10 GB storage | 2 | No |
| Standard | 100 GB storage | 10 | No |
| Premium | 500 GB storage | 500 | Yes |

### ACR Operations

```bash
# Create container registry
az acr create \
  --resource-group myResourceGroup \
  --name myContainerRegistry \
  --sku Standard \
  --location eastus

# Login to ACR
az acr login --name myContainerRegistry

# Tag image
docker tag myapp:latest mycontainerregistry.azurecr.io/myapp:v1

# Push image
docker push mycontainerregistry.azurecr.io/myapp:v1

# List images
az acr repository list \
  --name myContainerRegistry \
  --output table

# Enable admin account (for development only)
az acr update \
  --name myContainerRegistry \
  --admin-enabled true

# Get credentials
az acr credential show \
  --name myContainerRegistry
```

### ACR Tasks

Build, test, and push images in the cloud.

```bash
# Quick build
az acr build \
  --registry myContainerRegistry \
  --image myapp:v1 \
  --file Dockerfile \
  .

# Create task for automated builds
az acr task create \
  --registry myContainerRegistry \
  --name buildTask \
  --image myapp:{{.Run.ID}} \
  --context https://github.com/user/repo.git \
  --file Dockerfile \
  --git-access-token <token>

# Trigger task on git commit
az acr taskrun create \
  --registry myContainerRegistry \
  --task buildTask
```

### Azure Container Instances (ACI) (Revisited)

### Multi-Container Groups

Deploy multiple containers together (pod-like).

```yaml
apiVersion: 2019-12-01
location: eastus
name: myContainerGroup
properties:
  containers:
  - name: web
    properties:
      image: myregistry.azurecr.io/web:latest
      resources:
        requests:
          cpu: 1
          memoryInGb: 1.5
      ports:
      - port: 80
        protocol: TCP
  - name: sidecar
    properties:
      image: myregistry.azurecr.io/logger:latest
      resources:
        requests:
          cpu: 0.5
          memoryInGb: 0.5
  osType: Linux
  ipAddress:
    type: Public
    ports:
    - protocol: TCP
      port: 80
  imageRegistryCredentials:
  - server: myregistry.azurecr.io
    username: myregistry
    password: <password>
type: Microsoft.ContainerInstance/containerGroups
```

### Volume Mounting

```bash
# Create file share
az storage share create \
  --name myshare \
  --account-name mystorageaccount

# Deploy container with volume
az container create \
  --resource-group myResourceGroup \
  --name mycontainer \
  --image nginx \
  --azure-file-volume-account-name mystorageaccount \
  --azure-file-volume-account-key <key> \
  --azure-file-volume-share-name myshare \
  --azure-file-volume-mount-path /data
```

### Azure Kubernetes Service (AKS) (Revisited)

### Advanced AKS Features

**Virtual Nodes**
- Serverless Kubernetes
- Powered by Azure Container Instances
- Burst capacity
- Second-scale startup

```bash
# Enable virtual nodes
az aks enable-addons \
  --resource-group myResourceGroup \
  --name myAKSCluster \
  --addons virtual-node \
  --subnet-name mySubnet
```

**Azure Policy for AKS**
- Enforce organizational standards
- Pod security policies
- Resource limits
- Image sources

**GitOps with Flux**
```bash
# Enable GitOps
az k8s-configuration create \
  --cluster-name myAKSCluster \
  --resource-group myResourceGroup \
  --name cluster-config \
  --operator-instance-name cluster-config \
  --operator-namespace cluster-config \
  --repository-url https://github.com/user/gitops-repo \
  --scope cluster \
  --cluster-type managedClusters
```

**Azure Monitor for Containers**
- Container insights
- Live log streaming
- Performance metrics
- Prometheus integration

### AKS Networking

**kubenet (Basic)**
- Azure assigns IP from subnet to nodes
- Pods use different address space
- NAT for pod traffic

**Azure CNI (Advanced)**
- Pods get IP from VNet
- Direct connectivity
- More IP address consumption

```bash
# Create AKS with Azure CNI
az aks create \
  --resource-group myResourceGroup \
  --name myAKSCluster \
  --network-plugin azure \
  --vnet-subnet-id <subnet-id> \
  --docker-bridge-address 172.17.0.1/16 \
  --dns-service-ip 10.2.0.10 \
  --service-cidr 10.2.0.0/24
```

### AKS Authentication

**Azure AD Integration**
```bash
# Create AKS with Azure AD
az aks create \
  --resource-group myResourceGroup \
  --name myAKSCluster \
  --enable-aad \
  --aad-admin-group-object-ids <admin-group-id>
```

**Kubernetes RBAC**
```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: dev-user-binding
  namespace: development
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: ClusterRole
  name: edit
subjects:
- kind: Group
  name: <azure-ad-group-id>
  apiGroup: rbac.authorization.k8s.io
```

### Azure Service Fabric

Distributed systems platform for packaging, deploying, and managing microservices.

### Features

- **Stateful and Stateless Services**
- **Built-in Health Monitoring**
- **Automatic Scaling**
- **Rolling Upgrades**
- **Self-Healing**

### Programming Models

**Reliable Services**
- Stateless or stateful
- .NET Core or Java

**Reliable Actors**
- Virtual actor pattern
- Automatic lifecycle management

**Guest Executables**
- Any executable
- Node.js, Python, etc.

**Containers**
- Windows and Linux containers
- Docker Compose support

### Comparison Table

| Service | Use Case | Abstraction Level | Pricing |
|---------|----------|-------------------|---------|
| Functions | Event-driven tasks | Function | Per execution |
| Logic Apps | Workflow orchestration | Workflow | Per action |
| ACI | Quick container deployment | Container | Per second |
| AKS | Container orchestration | Pod | Per VM node |
| Service Fabric | Microservices platform | Service | Per VM node |

### Best Practices

### Serverless
1. **Idempotent functions**: Handle retries gracefully
2. **Stateless design**: Store state externally
3. **Optimize cold starts**: Keep functions lightweight
4. **Use managed identities**: Secure authentication
5. **Monitor and alert**: Application Insights integration

### Containers
1. **Multi-stage builds**: Smaller images
2. **Non-root users**: Security best practice
3. **Health checks**: Liveness and readiness probes
4. **Resource limits**: CPU and memory constraints
5. **Image scanning**: Vulnerability detection
6. **Secrets management**: Azure Key Vault
7. **Network policies**: Restrict pod communication
8. **Auto-scaling**: HPA and cluster autoscaler
9. **Regular updates**: Keep images updated
10. **Monitoring**: Container insights, logs

Azure's serverless and container services provide flexible deployment options for modern applications, from simple event-driven functions to complex orchestrated microservices architectures.

---

## Azure Security and Identity

# Azure Security and Identity

Azure provides comprehensive security and identity management services to protect applications, data, and infrastructure. These services help organizations implement defense-in-depth strategies and maintain compliance with regulatory requirements.

### Azure Active Directory (Azure AD)

Cloud-based identity and access management service.

### Core Features

**User Management**
- Cloud-only identities
- Synchronized on-premises identities
- Guest users (B2B)
- Self-service password reset
- Multi-factor authentication

**Application Integration**
- Single sign-on (SSO)
- 4000+ pre-integrated SaaS applications
- Custom application integration
- OAuth 2.0, OpenID Connect, SAML support

### Azure AD Editions

| Feature | Free | Premium P1 | Premium P2 |
|---------|------|------------|------------|
| User/group management | ✓ | ✓ | ✓ |
| SSO (10 apps) | ✓ | ✓ | ✓ |
| MFA | ✓ | ✓ | ✓ |
| Conditional Access | | ✓ | ✓ |
| Identity Protection | | | ✓ |
| PIM | | | ✓ |
| Access Reviews | | | ✓ |

### Multi-Factor Authentication (MFA)

**Authentication Methods:**
- Microsoft Authenticator app
- SMS text message
- Phone call
- OATH hardware tokens
- FIDO2 security keys

```bash
# Enable MFA for a user
az ad user update \
  --id user@domain.com \
  --force-change-password-next-sign-in true

# Configure MFA settings (via portal)
```

### Conditional Access

Policy-based access control.

**Policy Components:**
- **Users**: Who the policy applies to
- **Cloud apps**: Which applications
- **Conditions**: When to enforce
- **Access controls**: What to enforce

**Example Policy:**
```plaintext
If:
  User: All users
  Cloud app: Office 365
  Condition: Sign-in from untrusted location
Then:
  Require: MFA + Compliant device
```

**Common Conditions:**
- Sign-in risk
- Device platform (iOS, Android, Windows)
- Location
- Client apps
- Device state

### Azure AD B2B (Business-to-Business)

Collaborate with external users.

**Features:**
- Invite external users
- Guest access to resources
- Self-service sign-up
- No separate directory needed

```bash
# Invite guest user
az ad user create \
  --display-name "John External" \
  --user-principal-name john@external.com \
  --user-type Guest \
  --invitation-message-text "Welcome to our tenant"
```

### Azure AD B2C (Business-to-Consumer)

Customer identity and access management.

**Features:**
- Support millions of users
- Social identity providers (Google, Facebook, Microsoft)
- Custom branding
- Self-service account management
- User journeys and policies

**User Flow Example:**
```plaintext
Sign-up Flow:
1. User enters email
2. Email verification code sent
3. User creates password
4. User provides profile info
5. Account created
```

### Azure AD Domain Services

Managed domain services (LDAP, Kerberos, NTLM).

**Features:**
- Compatible with Windows Server AD
- No domain controllers to manage
- Synchronizes from Azure AD
- Support legacy applications

**Use Cases:**
- Lift-and-shift of legacy apps
- LDAP-dependent applications
- Kerberos/NTLM authentication

### Managed Identities

Automatic identity management for Azure resources.

**System-Assigned Managed Identity**
```bash
# Enable for VM
az vm identity assign \
  --resource-group myResourceGroup \
  --name myVM

# Get access token (from within VM)
curl 'http://169.254.169.254/metadata/identity/oauth2/token?api-version=2018-02-01&resource=https://management.azure.com/' \
  -H Metadata:true
```

**User-Assigned Managed Identity**
```bash
# Create identity
az identity create \
  --resource-group myResourceGroup \
  --name myIdentity

# Assign to VM
az vm identity assign \
  --resource-group myResourceGroup \
  --name myVM \
  --identities myIdentity
```

**Code Example (C#):**
```csharp
using Azure.Identity;
using Azure.Security.KeyVault.Secrets;

var client = new SecretClient(
    new Uri("https://myvault.vault.azure.net/"),
    new DefaultAzureCredential());

KeyVaultSecret secret = await client.GetSecretAsync("MySecret");
Console.WriteLine(secret.Value);
```

### Azure Key Vault

Secure storage for secrets, keys, and certificates.

### Features

**Secrets Management**
- Store connection strings, passwords, API keys
- Versioning
- Soft delete and purge protection

**Key Management**
- Cryptographic keys for encryption/decryption
- Hardware Security Module (HSM) backed
- Key rotation

**Certificate Management**
- SSL/TLS certificates
- Automatic renewal
- Integration with CAs

### Key Vault Operations

```bash
# Create Key Vault
az keyvault create \
  --resource-group myResourceGroup \
  --name myKeyVault \
  --location eastus \
  --enable-soft-delete \
  --enable-purge-protection

# Set secret
az keyvault secret set \
  --vault-name myKeyVault \
  --name "DatabasePassword" \
  --value "P@ssw0rd123!"

# Get secret
az keyvault secret show \
  --vault-name myKeyVault \
  --name "DatabasePassword"

# Create key
az keyvault key create \
  --vault-name myKeyVault \
  --name "MyKey" \
  --protection software

# Import certificate
az keyvault certificate import \
  --vault-name myKeyVault \
  --name "MyCert" \
  --file certificate.pfx \
  --password "CertPassword"
```

### Access Policies

```bash
# Grant access to user
az keyvault set-policy \
  --name myKeyVault \
  --upn user@domain.com \
  --secret-permissions get list set delete

# Grant access to managed identity
az keyvault set-policy \
  --name myKeyVault \
  --object-id <managed-identity-id> \
  --secret-permissions get
```

### Azure Security Center

Unified security management and advanced threat protection.

### Features

**Secure Score**
- Security posture assessment
- Improvement recommendations
- Track over time

**Security Recommendations**
- Apply system updates
- Enable encryption
- Configure network security groups
- Enable MFA

**Advanced Threat Protection**
- Detect unusual activity
- Malware detection
- Network attack detection
- Integration with Microsoft Defender

### Security Tiers

**Free Tier**
- Continuous assessment
- Security recommendations
- Azure resources only

**Standard Tier** (now Defender plans)
- Advanced threat detection
- Just-in-time VM access
- Adaptive application controls
- File integrity monitoring
- Support for hybrid cloud

### Microsoft Defender for Cloud

Evolution of Security Center with multiple workload-specific plans:

- **Defender for Servers**: VM protection
- **Defender for App Service**: Web app protection
- **Defender for Storage**: Storage threat protection
- **Defender for SQL**: Database security
- **Defender for Kubernetes**: AKS security
- **Defender for Container Registries**: Image scanning
- **Defender for Key Vault**: Key vault monitoring

```bash
# Enable Defender for cloud subscription
az security pricing create \
  --name VirtualMachines \
  --tier Standard
```

### Azure Sentinel

Cloud-native Security Information and Event Management (SIEM).

### Key Capabilities

**Data Collection**
- Collect data from all users, devices, applications
- On-premises and multi-cloud
- 100+ built-in connectors

**Threat Detection**
- AI and machine learning
- Built-in analytics rules
- Custom detection rules

**Investigation**
- Investigation graph
- Entity behavior analytics
- Notebook integration (Jupyter)

**Response**
- Automated workflows (Logic Apps)
- Playbooks for remediation
- Integration with SOAR platforms

### Sentinel Architecture

```plaintext
Data Sources
  ├── Azure Services
  ├── Microsoft 365
  ├── Third-party services
  └── On-premises systems
        ↓
Azure Sentinel (Log Analytics Workspace)
  ├── Data Connectors
  ├── Analytics Rules
  ├── Workbooks
  ├── Hunting Queries
  └── Playbooks
```

### KQL Queries

```kusto
// Failed sign-in attempts
SigninLogs
| where ResultType != 0
| where TimeGenerated > ago(1h)
| summarize FailedAttempts=count() by UserDisplayName
| where FailedAttempts > 5
| order by FailedAttempts desc

// Suspicious file downloads
let SuspiciousExtensions = dynamic([".exe", ".dll", ".ps1", ".bat"]);
FileAccessEvent
| where ActionType == "Download"
| where FileName has_any (SuspiciousExtensions)
| where InitiatingProcessAccountName != "SYSTEM"
```

### Azure DDoS Protection

Defense against Distributed Denial of Service attacks.

### Tiers

**Basic**
- Automatically enabled
- Free for all Azure customers
- Always-on monitoring
- Real-time mitigation

**Standard**
- Additional mitigation features
- Adaptive tuning
- Attack analytics and metrics
- DDoS Rapid Response support
- Cost protection

```bash
# Create DDoS protection plan
az network ddos-protection create \
  --resource-group myResourceGroup \
  --name myDdosPlan

# Associate with VNet
az network vnet update \
  --resource-group myResourceGroup \
  --name myVNet \
  --ddos-protection-plan myDdosPlan \
  --enable-ddos-protection true
```

### Azure Firewall

Managed, cloud-based network security service.

### Features

**Stateful Firewall**
- Application and network-level filtering
- Built-in high availability
- Unrestricted cloud scalability

**Threat Intelligence**
- Microsoft Cyber Security feed
- Alert and deny traffic from malicious IPs/domains

**Rule Types:**

**Application Rules**
```plaintext
Allow access to:
- *.microsoft.com
- *.azure.com
From: 10.0.1.0/24
```

**Network Rules**
```plaintext
Source: 10.0.1.0/24
Destination: Any
Protocol: TCP, UDP
Port: 80, 443
Action: Allow
```

**NAT Rules**
```plaintext
Destination address: Public IP
Service port: 3389
Translate to: 10.0.1.4:3389
```

```bash
# Create Azure Firewall
az network firewall create \
  --resource-group myResourceGroup \
  --name myFirewall \
  --location eastus

# Create public IP for firewall
az network public-ip create \
  --resource-group myResourceGroup \
  --name myFirewallIP \
  --allocation-method Static \
  --sku Standard

# Configure firewall
az network firewall ip-config create \
  --firewall-name myFirewall \
  --resource-group myResourceGroup \
  --name myFirewallConfig \
  --public-ip-address myFirewallIP \
  --vnet-name myVNet
```

### Azure Information Protection

Classify and protect documents and emails.

### Classification Labels

**Sensitivity Labels:**
- Public
- Internal
- Confidential
- Highly Confidential

**Protection Actions:**
- Encryption
- Visual markings (watermarks)
- Access restrictions
- Tracking and revocation

### Best Practices

### Identity
1. **Enable MFA**: For all users, especially admins
2. **Use Conditional Access**: Risk-based access control
3. **Least privilege**: Grant minimum required permissions
4. **Managed identities**: Eliminate credentials in code
5. **Regular access reviews**: Review and revoke unused access

### Security
1. **Security Center**: Enable and monitor recommendations
2. **Just-in-time access**: Limit VM exposure
3. **Network segmentation**: Use NSGs and subnets
4. **Encrypt data**: At rest and in transit
5. **Key Vault**: Store all secrets centrally
6. **Regular updates**: Patch systems promptly
7. **Monitor and alert**: Azure Sentinel for threat detection
8. **Backup**: Regular backups with retention
9. **DDoS protection**: Enable for critical workloads
10. **Compliance**: Use Azure Policy for enforcement

Azure's comprehensive security and identity services provide the tools and capabilities needed to protect cloud resources, manage identities effectively, and maintain regulatory compliance across your organization.

---

## Azure DevOps and Management

# Azure DevOps and Management

Azure provides comprehensive DevOps and management tools to automate software delivery, manage infrastructure, and monitor applications. These services enable continuous integration, continuous deployment, and efficient operations.

### Azure DevOps Services

Comprehensive suite of development tools for planning, developing, delivering, and maintaining software.

### Azure Boards

Agile project management with work item tracking.

**Features:**
- Kanban boards
- Backlogs and sprints
- Customizable work item types
- Dashboards and reporting
- Integration with GitHub

**Work Item Types:**
- Epic → Feature → User Story → Task
- Bug tracking
- Custom types

### Azure Repos

Git repositories for source control.

**Features:**
- Unlimited private Git repos
- Pull requests with code review
- Branch policies
- Git LFS support
- Integration with IDEs

**Branch Policies:**
```plaintext
Required reviewers: 2+ approvals
Build validation: Must pass CI
Comment resolution: All comments resolved
Work item linking: Must link to work item
```

### Azure Pipelines

CI/CD platform supporting any language, platform, and cloud.

**YAML Pipeline Example:**
```yaml
trigger:
  branches:
    include:
    - main
    - develop

pool:
  vmImage: 'ubuntu-latest'

variables:
  buildConfiguration: 'Release'

stages:
- stage: Build
  jobs:
  - job: BuildJob
    steps:
    - task: UseDotNet@2
      inputs:
        version: '6.x'
    
    - task: DotNetCoreCLI@2
      displayName: 'Restore packages'
      inputs:
        command: 'restore'
        projects: '**/*.csproj'
    
    - task: DotNetCoreCLI@2
      displayName: 'Build solution'
      inputs:
        command: 'build'
        projects: '**/*.csproj'
        arguments: '--configuration $(buildConfiguration)'
    
    - task: DotNetCoreCLI@2
      displayName: 'Run tests'
      inputs:
        command: 'test'
        projects: '**/*Tests.csproj'
        arguments: '--configuration $(buildConfiguration) --collect:"XPlat Code Coverage"'
    
    - task: PublishCodeCoverageResults@1
      inputs:
        codeCoverageTool: 'Cobertura'
        summaryFileLocation: '$(Agent.TempDirectory)/**/*coverage.cobertura.xml'

- stage: Deploy
  dependsOn: Build
  condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'))
  jobs:
  - deployment: DeployToAzure
    environment: 'production'
    strategy:
      runOnce:
        deploy:
          steps:
          - task: AzureWebApp@1
            inputs:
              azureSubscription: 'MyAzureSubscription'
              appName: 'myWebApp'
              package: '$(Pipeline.Workspace)/**/*.zip'
```

**Pipeline Features:**
- Multi-stage pipelines
- Deployment gates and approvals
- Service connections
- Secret management
- Parallel jobs
- Matrix builds
- Container jobs

### Azure Test Plans

Manual and exploratory testing tools.

**Features:**
- Test case management
- Exploratory testing
- Test execution
- Progress tracking
- Traceability

### Azure Artifacts

Package management for NuGet, npm, Maven, Python, and Universal packages.

```bash
# Create feed
az artifacts universal publish \
  --organization https://dev.azure.com/myorg \
  --project myproject \
  --feed myfeed \
  --name mypackage \
  --version 1.0.0 \
  --path ./package

# Restore packages
az artifacts universal download \
  --organization https://dev.azure.com/myorg \
  --project myproject \
  --feed myfeed \
  --name mypackage \
  --version 1.0.0 \
  --path ./download
```

### GitHub Actions for Azure

Automate workflows directly from GitHub.

### Example Workflow

```yaml
name: Deploy to Azure

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

env:
  AZURE_WEBAPP_NAME: myapp
  AZURE_WEBAPP_PACKAGE_PATH: '.'
  NODE_VERSION: '16.x'

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Node.js
      uses: actions/setup-node@v2
      with:
        node-version: ${{ env.NODE_VERSION }}
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build --if-present
    
    - name: Run tests
      run: npm test
    
    - name: Login to Azure
      uses: azure/login@v1
      with:
        creds: ${{ secrets.AZURE_CREDENTIALS }}
    
    - name: Deploy to Azure Web App
      uses: azure/webapps-deploy@v2
      with:
        app-name: ${{ env.AZURE_WEBAPP_NAME }}
        package: ${{ env.AZURE_WEBAPP_PACKAGE_PATH }}
    
    - name: Logout from Azure
      run: az logout
```

### Azure Resource Manager (ARM) Templates

Infrastructure as Code for Azure resources.

### ARM Template Structure

```json
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "location": {
      "type": "string",
      "defaultValue": "[resourceGroup().location]"
    },
    "vmSize": {
      "type": "string",
      "defaultValue": "Standard_D2s_v3",
      "allowedValues": [
        "Standard_D2s_v3",
        "Standard_D4s_v3"
      ]
    }
  },
  "variables": {
    "vnetName": "myVNet",
    "subnetName": "mySubnet",
    "nicName": "myNIC",
    "vmName": "myVM"
  },
  "resources": [
    {
      "type": "Microsoft.Network/virtualNetworks",
      "apiVersion": "2021-02-01",
      "name": "[variables('vnetName')]",
      "location": "[parameters('location')]",
      "properties": {
        "addressSpace": {
          "addressPrefixes": [
            "10.0.0.0/16"
          ]
        },
        "subnets": [
          {
            "name": "[variables('subnetName')]",
            "properties": {
              "addressPrefix": "10.0.1.0/24"
            }
          }
        ]
      }
    }
  ],
  "outputs": {
    "vnetId": {
      "type": "string",
      "value": "[resourceId('Microsoft.Network/virtualNetworks', variables('vnetName'))]"
    }
  }
}
```

### Deploying ARM Templates

```bash
# Create deployment
az deployment group create \
  --resource-group myResourceGroup \
  --template-file azuredeploy.json \
  --parameters azuredeploy.parameters.json

# Validate template
az deployment group validate \
  --resource-group myResourceGroup \
  --template-file azuredeploy.json

# What-if deployment
az deployment group what-if \
  --resource-group myResourceGroup \
  --template-file azuredeploy.json
```

### Bicep

Domain-specific language for deploying Azure resources (simpler than ARM).

### Bicep Example

```bicep
@description('Location for all resources')
param location string = resourceGroup().location

@description('VM size')
@allowed([
  'Standard_D2s_v3'
  'Standard_D4s_v3'
])
param vmSize string = 'Standard_D2s_v3'

@description('Admin username')
param adminUsername string

@secure()
@description('Admin password')
param adminPassword string

var vnetName = 'myVNet'
var subnetName = 'mySubnet'
var nicName = 'myNIC'
var vmName = 'myVM'
var osDiskName = '${vmName}-osdisk'

resource vnet 'Microsoft.Network/virtualNetworks@2021-02-01' = {
  name: vnetName
  location: location
  properties: {
    addressSpace: {
      addressPrefixes: [
        '10.0.0.0/16'
      ]
    }
    subnets: [
      {
        name: subnetName
        properties: {
          addressPrefix: '10.0.1.0/24'
        }
      }
    ]
  }
}

resource nic 'Microsoft.Network/networkInterfaces@2021-02-01' = {
  name: nicName
  location: location
  properties: {
    ipConfigurations: [
      {
        name: 'ipconfig1'
        properties: {
          subnet: {
            id: vnet.properties.subnets[0].id
          }
          privateIPAllocationMethod: 'Dynamic'
        }
      }
    ]
  }
}

resource vm 'Microsoft.Compute/virtualMachines@2021-03-01' = {
  name: vmName
  location: location
  properties: {
    hardwareProfile: {
      vmSize: vmSize
    }
    osProfile: {
      computerName: vmName
      adminUsername: adminUsername
      adminPassword: adminPassword
    }
    storageProfile: {
      imageReference: {
        publisher: 'Canonical'
        offer: 'UbuntuServer'
        sku: '18.04-LTS'
        version: 'latest'
      }
      osDisk: {
        name: osDiskName
        createOption: 'FromImage'
        managedDisk: {
          storageAccountType: 'Premium_LRS'
        }
      }
    }
    networkProfile: {
      networkInterfaces: [
        {
          id: nic.id
        }
      ]
    }
  }
}

output vmId string = vm.id
output vnetId string = vnet.id
```

```bash
# Deploy Bicep
az deployment group create \
  --resource-group myResourceGroup \
  --template-file main.bicep \
  --parameters adminUsername=azureuser adminPassword='P@ssw0rd123!'
```

### Terraform on Azure

Popular third-party IaC tool.

### Terraform Configuration

```hcf
terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.0"
    }
  }
}

provider "azurerm" {
  features {}
}

resource "azurerm_resource_group" "example" {
  name     = "myResourceGroup"
  location = "East US"
}

resource "azurerm_virtual_network" "example" {
  name                = "myVNet"
  address_space       = ["10.0.0.0/16"]
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
}

resource "azurerm_subnet" "example" {
  name                 = "mySubnet"
  resource_group_name  = azurerm_resource_group.example.name
  virtual_network_name = azurerm_virtual_network.example.name
  address_prefixes     = ["10.0.1.0/24"]
}

resource "azurerm_network_interface" "example" {
  name                = "myNIC"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  ip_configuration {
    name                          = "internal"
    subnet_id                     = azurerm_subnet.example.id
    private_ip_address_allocation = "Dynamic"
  }
}

resource "azurerm_linux_virtual_machine" "example" {
  name                = "myVM"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location
  size                = "Standard_D2s_v3"
  admin_username      = "azureuser"

  network_interface_ids = [
    azurerm_network_interface.example.id,
  ]

  admin_ssh_key {
    username   = "azureuser"
    public_key = file("~/.ssh/id_rsa.pub")
  }

  os_disk {
    caching              = "ReadWrite"
    storage_account_type = "Premium_LRS"
  }

  source_image_reference {
    publisher = "Canonical"
    offer     = "UbuntuServer"
    sku       = "18.04-LTS"
    version   = "latest"
  }
}
```

### Azure Monitor

Comprehensive monitoring solution for applications and infrastructure.

### Components

**Metrics**
- Time-series data
- Near real-time
- Auto-collected for Azure resources
- Custom metrics

**Logs**
- Log Analytics workspace
- KQL (Kusto Query Language)
- Retention policies
- Cross-resource queries

**Application Insights**
- Application performance monitoring
- Distributed tracing
- Live metrics
- Availability tests
- Usage analytics

### KQL Query Examples

```kusto
// CPU usage over time
AzureMetrics
| where ResourceProvider == "MICROSOFT.COMPUTE"
| where MetricName == "Percentage CPU"
| summarize avg(Average) by bin(TimeGenerated, 5m)
| render timechart

// Failed requests
requests
| where success == false
| summarize FailedRequests=count() by operation_Name
| order by FailedRequests desc
| take 10

// Application exceptions
exceptions
| where timestamp > ago(1d)
| summarize ExceptionCount=count() by type
| order by ExceptionCount desc
```

### Alerts

```bash
# Create metric alert
az monitor metrics alert create \
  --name HighCPU \
  --resource-group myResourceGroup \
  --scopes /subscriptions/.../resourceGroups/myResourceGroup/providers/Microsoft.Compute/virtualMachines/myVM \
  --condition "avg Percentage CPU > 80" \
  --window-size 5m \
  --evaluation-frequency 1m \
  --action email user@example.com
```

### Application Insights Integration

```csharp
// .NET Core
using Microsoft.ApplicationInsights;

public class HomeController : Controller
{
    private readonly TelemetryClient _telemetry;

    public HomeController(TelemetryClient telemetry)
    {
        _telemetry = telemetry;
    }

    public IActionResult Index()
    {
        _telemetry.TrackEvent("PageView", new Dictionary<string, string>
        {
            { "Page", "Home" },
            { "User", User.Identity.Name }
        });

        return View();
    }
}
```

### Azure Automation

Automate frequent, time-consuming tasks.

### Runbooks

```powershell
# PowerShell Runbook
param(
    [Parameter(Mandatory=$true)]
    [string]$ResourceGroupName
)

try {
    # Authenticate with managed identity
    Connect-AzAccount -Identity

    # Get all stopped VMs
    $vms = Get-AzVM -ResourceGroupName $ResourceGroupName -Status | 
           Where-Object {$_.PowerState -eq 'VM deallocated'}

    foreach ($vm in $vms) {
        Write-Output "Starting VM: $($vm.Name)"
        Start-AzVM -ResourceGroupName $ResourceGroupName -Name $vm.Name
    }
}
catch {
    Write-Error "An error occurred: $_"
    throw
}
```

### Update Management

- Assess update compliance
- Schedule update deployments
- View deployment results
- Windows and Linux support

### Azure Policy

Governance tool for enforcing organizational standards.

### Policy Definition

```json
{
  "properties": {
    "displayName": "Require tag on resources",
    "policyType": "Custom",
    "mode": "Indexed",
    "description": "Enforces existence of a tag. Does not apply to resource groups.",
    "parameters": {
      "tagName": {
        "type": "String",
        "metadata": {
          "displayName": "Tag Name",
          "description": "Name of the tag, such as 'Environment'"
        }
      }
    },
    "policyRule": {
      "if": {
        "field": "[concat('tags[', parameters('tagName'), ']')]",
        "exists": "false"
      },
      "then": {
        "effect": "deny"
      }
    }
  }
}
```

### Best Practices

1. **CI/CD pipelines**: Automate builds and deployments
2. **Infrastructure as Code**: Version control infrastructure
3. **GitOps**: Git as single source of truth
4. **Automated testing**: Unit, integration, performance tests
5. **Blue-green deployments**: Zero-downtime deployments
6. **Feature flags**: Decouple deployment from release
7. **Monitoring**: Comprehensive observability
8. **Alerting**: Proactive issue detection
9. **Log aggregation**: Centralized logging
10. **Security scanning**: Automated vulnerability detection
11. **Cost management**: Track and optimize costs
12. **Documentation**: Keep infrastructure documented
13. **Backup automation**: Regular automated backups
14. **Disaster recovery**: Test DR procedures
15. **Policy enforcement**: Use Azure Policy for compliance

Azure DevOps and management tools provide end-to-end capabilities for modern software delivery, from planning and development to deployment and operations, enabling organizations to deliver value faster and more reliably.

---

## Azure AI/ML Services

# Azure AI/ML Services

Azure offers comprehensive AI and machine learning services that enable developers and data scientists to build intelligent applications and custom ML models. These services range from pre-built cognitive APIs to full machine learning platforms.

### Azure Machine Learning

Comprehensive platform for building, training, and deploying machine learning models.

### Key Components

**Azure ML Studio**
- Web-based IDE
- Visual designer (drag-and-drop)
- Notebook integration (Jupyter)
- Experiment tracking
- Model management

**Compute Targets**
- **Compute Instance**: Development workstation
- **Compute Cluster**: Scalable training clusters
- **Inference Cluster**: AKS for deployment
- **Attached Compute**: Link existing compute (HDInsight, VMs)

**Datasets and Datastores**
- Connect to data (Azure Storage, SQL, Data Lake)
- Version datasets
- Monitor data drift
- Create snapshots

### ML Workflow

```python
from azure ml.core import Workspace, Experiment, Dataset, ScriptRunConfig
from azureml.core.compute import ComputeTarget, AmlCompute

# Connect to workspace
ws = Workspace.from_config()

# Get/create compute target
compute_name = "ml-cluster"
if compute_name not in ws.compute_targets:
    compute_config = AmlCompute.provisioning_configuration(
        vm_size='STANDARD_D2_V2',
        max_nodes=4
    )
    compute = ComputeTarget.create(ws, compute_name, compute_config)
    compute.wait_for_completion(show_output=True)
else:
    compute = ws.compute_targets[compute_name]

# Get dataset
dataset = Dataset.get_by_name(ws, 'sales-data')

# Create experiment
experiment = Experiment(ws, 'sales-forecasting')

# Configure training run
config = ScriptRunConfig(
    source_directory='./src',
    script='train.py',
    arguments=['--data-path', dataset.as_named_input('input').as_mount()],
    compute_target=compute,
    environment=ws.environments['sklearn-env']
)

# Submit run
run = experiment.submit(config)
run.wait_for_completion(show_output=True)

# Register model
model = run.register_model(
    model_name='sales-forecast-model',
    model_path='outputs/model.pkl'
)
```

### Automated ML (AutoML)

Automatically try different algorithms and hyperparameters.

```python
from azureml.train.automl import AutoMLConfig

automl_config = AutoMLConfig(
    task='classification',
    training_data=train_dataset,
    label_column_name='target',
    primary_metric='AUC_weighted',
    n_cross_validations=5,
    enable_early_stopping=True,
    max_concurrent_iterations=4,
    experiment_timeout_hours=1,
    enable_onnx_compatible_models=True
)

# Submit AutoML run
automl_run = experiment.submit(automl_config)
best_run, fitted_model = automl_run.get_output()
```

### Model Deployment

```python
from azureml.core.model import InferenceConfig
from azureml.core.webservice import AciWebservice

# Create inference configuration
inference_config = InferenceConfig(
    entry_script='score.py',
    environment=ws.environments['sklearn-env']
)

# Configure deployment
deployment_config = AciWebservice.deploy_configuration(
    cpu_cores=1,
    memory_gb=1,
    auth_enabled=True
)

# Deploy model
service = Model.deploy(
    workspace=ws,
    name='sales-forecast-service',
    models=[model],
    inference_config=inference_config,
    deployment_config=deployment_config
)

service.wait_for_deployment(show_output=True)

# Test service
import json
test_data = json.dumps({'data': [[1, 2, 3, 4, 5]]})
result = service.run(test_data)
print(result)
```

### MLOps with Azure ML

**CI/CD for ML:**
- Version control (Git)
- Automated training pipelines
- Model validation
- Deployment automation
- Monitoring and retraining

```yaml
# Azure Pipeline for ML
trigger:
  branches:
    include:
    - main

pool:
  vmImage: 'ubuntu-latest'

steps:
- task: UsePythonVersion@0
  inputs:
    versionSpec: '3.8'

- script: pip install azureml-sdk
  displayName: 'Install Azure ML SDK'

- task: AzureCLI@2
  displayName: 'Train Model'
  inputs:
    azureSubscription: 'MySubscription'
    scriptType: 'bash'
    scriptLocation: 'inlineScript'
    inlineScript: |
      python train.py

- task: AzureCLI@2
  displayName: 'Deploy Model'
  inputs:
    azureSubscription: 'MySubscription'
    scriptType: 'bash'
    scriptLocation: 'inlineScript'
    inlineScript: |
      python deploy.py
```

### Azure Cognitive Services

Pre-built AI capabilities accessible via REST APIs.

### Vision Services

**Computer Vision**
```python
from azure.cognitiveservices.vision.computervision import ComputerVisionClient
from msrest.authentication import CognitiveServicesCredentials

# Initialize client
credentials = CognitiveServicesCredentials(subscription_key)
client = ComputerVisionClient(endpoint, credentials)

# Analyze image
image_url = "https://example.com/image.jpg"
features = ["categories", "description", "color", "tags", "objects"]

result = client.analyze_image(image_url, visual_features=features)

# Print results
print("Description:", result.description.captions[0].text)
print("Tags:", [tag.name for tag in result.tags])
print("Objects:", [obj.object_property for obj in result.objects])
```

**Face API**
- Detect faces
- Face verification
- Find similar faces
- Person identification
- Emotion detection

**Custom Vision**
- Train custom image classification models
- Object detection
- No ML expertise required

### Language Services

**Text Analytics**
```python
from azure.ai.textanalytics import TextAnalyticsClient
from azure.core.credentials import AzureKeyCredential

client = TextAnalyticsClient(endpoint, AzureKeyCredential(key))

documents = [
    "I love this product! It's amazing.",
    "This is terrible. Very disappointed.",
    "It's okay, nothing special."
]

# Sentiment analysis
result = client.analyze_sentiment(documents)
for doc in result:
    print(f"Sentiment: {doc.sentiment} (confidence: {doc.confidence_scores})")

# Key phrase extraction
result = client.extract_key_phrases(documents)
for doc in result:
    print(f"Key phrases: {doc.key_phrases}")

# Entity recognition
text = "Microsoft was founded by Bill Gates in Seattle."
result = client.recognize_entities([text])
for entity in result[0].entities:
    print(f"{entity.text} - {entity.category}")
```

**Translator**
```python
from azure.ai.translation.text import TextTranslationClient
from azure.core.credentials import AzureKeyCredential

client = TextTranslationClient(endpoint, AzureKeyCredential(key))

# Translate text
input_text = [{"text": "Hello, world!"}]
result = client.translate(
    content=input_text,
    to=["es", "fr", "de"]
)

for translation in result[0].translations:
    print(f"{translation.to}: {translation.text}")
```

**Language Understanding (LUIS)**
- Natural language understanding
- Intent recognition
- Entity extraction
- Conversational AI

### Speech Services

**Speech-to-Text**
```python
import azure.cognitiveservices.speech as speechsdk

# Configure speech service
speech_config = speechsdk.SpeechConfig(
    subscription=subscription_key,
    region=region
)

# Create recognizer
audio_config = speechsdk.audio.AudioConfig(filename="audio.wav")
recognizer = speechsdk.SpeechRecognizer(
    speech_config=speech_config,
    audio_config=audio_config
)

# Recognize speech
result = recognizer.recognize_once()

if result.reason == speechsdk.ResultReason.RecognizedSpeech:
    print(f"Recognized: {result.text}")
else:
    print(f"Error: {result.reason}")
```

**Text-to-Speech**
```python
speech_config = speechsdk.SpeechConfig(
    subscription=subscription_key,
    region=region
)
speech_config.speech_synthesis_voice_name = "en-US-AriaNeural"

synthesizer = speechsdk.SpeechSynthesizer(speech_config=speech_config)

text = "Hello, this is a test of Azure text to speech."
result = synthesizer.speak_text_async(text).get()

if result.reason == speechsdk.ResultReason.SynthesizingAudioCompleted:
    print("Speech synthesized successfully")
```

**Speech Translation**
- Real-time translation
- Multi-language support
- Custom models

### Decision Services

**Anomaly Detector**
- Univariate and multivariate anomaly detection
- Batch and streaming detection
- Automatic parameter selection

**Personalizer**
- Reinforcement learning
- Content personalization
- Real-time recommendations

**Content Moderator**
- Text, image, video moderation
- Custom moderation lists
- Human review workflows

### Azure OpenAI Service

Access OpenAI models including GPT-4, GPT-3.5, Codex, and DALL-E through Azure.

### Features

- **Enterprise-grade security**: Azure security and compliance
- **Private networking**: VNet integration
- **Managed identity**: Azure AD authentication
- **SLA**: Azure service level agreements
- **Regional availability**: Deploy in Azure regions

```python
import openai

openai.api_type = "azure"
openai.api_base = "https://myresource.openai.azure.com/"
openai.api_version = "2023-05-15"
openai.api_key = api_key

# Chat completion
response = openai.ChatCompletion.create(
    engine="gpt-4",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Explain quantum computing in simple terms."}
    ],
    temperature=0.7,
    max_tokens=500
)

print(response.choices[0].message.content)

# Image generation (DALL-E)
response = openai.Image.create(
    prompt="A futuristic city with flying cars",
    n=1,
    size="1024x1024"
)

image_url = response['data'][0]['url']
```

### Azure Bot Service

Build intelligent conversational bots.

### Bot Framework SDK

```csharp
using Microsoft.Bot.Builder;
using Microsoft.Bot.Schema;

public class EchoBot : ActivityHandler
{
    protected override async Task OnMessageActivityAsync(
        ITurnContext<IMessageActivity> turnContext,
        CancellationToken cancellationToken)
    {
        var userMessage = turnContext.Activity.Text;
        
        // Process message (integrate with LUIS, QnA Maker, etc.)
        var replyText = $"Echo: {userMessage}";
        
        await turnContext.SendActivityAsync(
            MessageFactory.Text(replyText),
            cancellationToken);
    }

    protected override async Task OnMembersAddedAsync(
        IList<ChannelAccount> membersAdded,
        ITurnContext<IConversationUpdateActivity> turnContext,
        CancellationToken cancellationToken)
    {
        foreach (var member in membersAdded)
        {
            if (member.Id != turnContext.Activity.Recipient.Id)
            {
                await turnContext.SendActivityAsync(
                    MessageFactory.Text("Welcome! How can I help you?"),
                    cancellationToken);
            }
        }
    }
}
```

### Channels

- Microsoft Teams
- Slack
- Facebook Messenger
- Telegram
- Web Chat
- Direct Line

### Azure Cognitive Search

AI-powered cloud search service.

**Features:**
- Full-text search
- AI enrichment
- Semantic ranking
- Vector search
- Faceted navigation

```python
from azure.search.documents import SearchClient
from azure.core.credentials import AzureKeyCredential

client = SearchClient(
    endpoint=endpoint,
    index_name="hotels",
    credential=AzureKeyCredential(api_key)
)

# Search documents
results = client.search(
    search_text="luxury hotel near beach",
    select=["Name", "Description", "Rating"],
    top=10,
    order_by=["Rating desc"]
)

for result in results:
    print(f"{result['Name']}: {result['Rating']}")
```

### Azure Databricks

Apache Spark-based analytics platform optimized for Azure.

**Features:**
- Collaborative notebooks
- Optimized Spark runtime
- MLflow integration
- Delta Lake
- AutoML

```python
# PySpark in Databricks
from pyspark.sql import SparkSession
from pyspark.ml.feature import VectorAssembler
from pyspark.ml.regression import RandomForestRegressor

# Load data
df = spark.read.format("delta").load("/mnt/data/sales")

# Feature engineering
assembler = VectorAssembler(
    inputCols=["feature1", "feature2", "feature3"],
    outputCol="features"
)

# Train model
rf = RandomForestRegressor(featuresCol="features", labelCol="target")
model = rf.fit(assembled_data)

# Save model
model.save("/mnt/models/sales_model")
```

### Best Practices

1. **Use managed services**: Start with Cognitive Services before custom models
2. **Version models**: Track model versions and experiments
3. **Monitor performance**: Data drift, model accuracy
4. **Secure endpoints**: Authentication and encryption
5. **Cost optimization**: Right-size compute, use spot instances
6. **Responsible AI**: Test for bias, ensure fairness
7. **A/B testing**: Compare model versions
8. **Automated retraining**: Keep models updated
9. **Explainability**: Use interpretability tools
10. **Compliance**: Meet regulatory requirements (GDPR, HIPAA)

Azure AI/ML services provide comprehensive tools for building intelligent applications, from simple API calls for common AI tasks to sophisticated custom machine learning platforms for data scientists.

---

## Azure Pricing

# Azure Pricing

Understanding Azure pricing is essential for optimizing cloud costs and managing budgets effectively. Azure offers flexible pricing models, cost management tools, and various ways to reduce expenses while maintaining performance.

### Azure Pricing Models

### Pay-As-You-Go

**Characteristics:**
- No upfront costs
- No termination fees
- Pay by the minute or hour
- Ideal for unpredictable workloads

**When to Use:**
- Development and testing
- Variable workloads
- Short-term projects
- Proof of concepts

### Reserved Instances

Commit to 1 or 3-year terms for significant savings.

**Savings:**
- **1 Year:** Up to 40% off pay-as-you-go
- **3 Year:** Up to 72% off pay-as-you-go

**Payment Options:**
- All upfront
- Monthly payments
- No upfront

**Supported Services:**
- Virtual Machines
- SQL Database
- Cosmos DB
- Synapse Analytics
- App Service
- Azure VMware Solution

```plaintext
Example: Standard D2s v3 VM (East US)
Pay-As-You-Go: $0.096/hour = $840.96/year

Reserved Instance (1 year, all upfront):
$504.00/year (40% savings = $336.96)

Reserved Instance (3 year, all upfront):
$302.40/year (64% savings = $537.56)
```

### Azure Hybrid Benefit

Leverage existing on-premises licenses.

**Benefits:**
- Use existing Windows Server licenses
- Use existing SQL Server licenses
- Up to 85% savings on compute costs

**Requirements:**
- Active Software Assurance or equivalent subscription
- Windows Server Datacenter or Standard
- SQL Server Enterprise or Standard

```plaintext
Example: SQL Database (8 vCores, Business Critical)
Pay-As-You-Go: $2.90/hour

With Hybrid Benefit: $1.16/hour
Savings: 60% = $15,254/year
```

### Spot Virtual Machines

Use excess Azure capacity at significant discounts.

**Characteristics:**
- Up to 90% discount
- Can be evicted with 30-second notice
- Best for fault-tolerant workloads

**Use Cases:**
- Batch processing
- Dev/test environments
- Data analysis
- CI/CD workloads
- Rendering

```bash
# Create Spot VM
az vm create \
  --resource-group myResourceGroup \
  --name mySpotVM \
  --image UbuntuLTS \
  --priority Spot \
  --max-price 0.05 \
  --eviction-policy Deallocate
```

### Azure Savings Plans

Flexible pricing model with commitment to consistent usage.

**Types:**

**Compute Savings Plan:**
- Commitment: $/hour for 1 or 3 years
- Applies to: VM, App Service, Container Instances, Functions Premium
- Flexibility: Any instance family, region, OS
- Savings: Up to 65%

**Example:**
```plaintext
Hourly Commitment: $10/hour (1 year)
Annual Cost: $87,600
vs. Pay-As-You-Go: ~$146,000
Savings: ~ $58,400 (40%)
```

### Service-Specific Pricing

### Virtual Machines

**Pricing Components:**
- **Compute:** Based on VM size and usage time
- **Storage:** Managed disks attached
- **Networking:** Bandwidth egress
- **IP Address:** Public IP addresses

**Example Calculation:**
```plaintext
Standard D2s v3 (2 vCPU, 8 GB RAM) - East US
Compute: $0.096/hour × 730 hours = $70.08
OS Disk (128 GB Premium SSD): $19.71
Public IP: $3.65
Bandwidth (100 GB): $8.70

Monthly Total: $102.14
```

### Azure Storage

**Blob Storage Pricing (Hot tier, East US):**
```plaintext
Storage: $0.0184/GB/month
Write operations: $0.05 per 10,000
Read operations: $0.004 per 10,000
Data transfer (first 100 GB): Free
Data transfer (100 GB - 10 TB): $0.087/GB

Example (1 TB storage, 100K writes, 1M reads, 500 GB egress):
Storage: 1,024 × $0.0184 = $18.84
Writes: (100,000 / 10,000) × $0.05 = $0.50
Reads: (1,000,000 / 10,000) × $0.004 = $0.40
Transfer: 400 GB × $0.087 = $34.80

Monthly Total: $54.54
```

### Azure SQL Database

**vCore Model (General Purpose, 4 vCores, East US):**
```plaintext
Compute: $0.542/hour × 730 hours = $395.66
Storage: 100 GB × $0.115 = $11.50
Backup (50 GB): 50 GB × $0.095 = $4.75

Monthly Total: $411.91

With 1-year Reserved:
Compute: $0.325/hour × 730 = $237.25
Monthly Total: $253.50 (38% savings)
```

### Azure Kubernetes Service (AKS)

**Pricing:**
- Control plane: FREE
- Worker nodes: Standard VM pricing
- OS disks: Managed disk pricing
- Load balancer: Standard Load Balancer pricing

```plaintext
Example: 3-node cluster (Standard D2s v3)
Nodes: 3 × $70.08 = $210.24
OS Disks: 3 × $19.71 = $59.13
Load Balancer: $39.42

Monthly Total: $308.79
```

### Azure App Service

**Pricing Tiers:**

| Tier | vCPU | RAM | Price/month | Use Case |
|------|------|-----|-------------|----------|
| Free | Shared | 1 GB | Free | Dev/test |
| Basic B1 | 1 | 1.75 GB | $54.75 | Small apps |
| Standard S1 | 1 | 1.75 GB | $73 | Production |
| Premium P1v3 | 2 | 8 GB | $219 | Enterprise |

### Bandwidth Pricing

**Data Transfer:**

```plaintext
Inbound: FREE (data coming into Azure)

Outbound (Internet):
- First 100 GB/month: FREE
- 100 GB - 10 TB: $0.087/GB
- 10 TB - 50 TB: $0.083/GB
- 50 TB - 150 TB: $0.07/GB
- 150 TB - 500 TB: $0.05/GB
- Over 500 TB: Contact sales

Same Region: FREE
Between Regions: $0.02/GB
```

### Azure Cost Management

### Cost Analysis

View and analyze costs.

```bash
# Get current month costs
az costmanagement query \
  --type Usage \
  --dataset-granularity Daily \
  --timeframe MonthToDate \
  --dataset-aggregation "totalCost=sum(PreTaxCost)"
```

**Features:**
- Cost by service, resource group, tag
- Forecasting
- Historical trends
- Export data

### Budgets and Alerts

```bash
# Create budget
az consumption budget create \
  --resource-group myResourceGroup \
  --budget-name MonthlyBudget \
  --amount 1000 \
  --time-grain Monthly \
  --start-date 2026-01-01 \
  --end-date 2026-12-31 \
  --time-period Q1
```

**Alert Thresholds:**
- 80% of budget
- 100% of budget
- Forecasted to exceed budget

### Tags for Cost Tracking

```bash
# Apply tags to resources
az resource tag \
  --tags Environment=Production CostCenter=Engineering Project=WebApp \
  --ids /subscriptions/{subscription-id}/resourceGroups/{resource-group}/providers/Microsoft.Compute/virtualMachines/{vm-name}
```

**Common Tagging Strategy:**
- **Environment:** Production, Staging, Development
- **CostCenter:** Department or team
- **Project:** Project name
- **Owner:** Email of responsible person
- **BusinessUnit:** Business division

### Azure Advisor Cost Recommendations

**Common Recommendations:**
- Resize or shutdown underutilized VMs
- Delete unattached disks
- Reserve instances for steady workloads
- Use Standard HDD instead of Premium SSD
- Right-size databases
- Delete idle resources

```bash
# Get cost recommendations
az advisor recommendation list \
  --category Cost \
  --output table
```

### Azure Pricing Calculator

Web-based tool to estimate Azure costs:

**URL:** https://azure.microsoft.com/pricing/calculator/

**Features:**
- Add multiple services
- Configure settings
- See monthly estimates
- Save and share estimates
- Export to Excel

**Example Estimate:**
```plaintext
Services Added:
- 2 × Virtual Machines (D2s v3): $140.16
- Azure SQL Database (4 vCores): $395.66
- Azure Storage (500 GB): $27.27
- Application Gateway: $146.88

Estimated Monthly Cost: $709.97
With Reserved Instances: $504.32 (29% savings)
```

### Total Cost of Ownership (TCO) Calculator

Compare on-premises vs. Azure costs:

**URL:** https://azure.microsoft.com/pricing/tco/calculator/

**Inputs:**
- Current infrastructure (servers, storage, networking)
- Workload characteristics
- Labor costs
- Data center costs
- Electricity and cooling

**Outputs:**
- 5-year cost comparison
- Savings breakdown
- Detailed report

### Cost Optimization Strategies

### Compute Optimization

1. **Right-sizing:**
   - Monitor CPU/memory utilization
   - Resize VMs to match workload
   - Use Azure Advisor recommendations

2. **Auto-scaling:**
   - Scale out during peak hours
   - Scale in during off-hours
   - Use VM Scale Sets

3. **Dev/Test Pricing:**
   - Special discounted rates
   - Up to 55% off enterprise subscriptions
   - For non-production workloads

4. **Start/Stop Automation:**
   ```powershell
   # Start VMs during business hours
   $RG = "myResourceGroup"
   $VMs = Get-AzVM -ResourceGroupName $RG
   
   if ((Get-Date).Hour -eq 8) {
       foreach ($VM in $VMs) {
           Start-AzVM -ResourceGroupName $RG -Name $VM.Name
       }
   }
   
   # Stop VMs after hours
   if ((Get-Date).Hour -eq 18) {
       foreach ($VM in $VMs) {
           Stop-AzVM -ResourceGroupName $RG -Name $VM.Name -Force
       }
   }
   ```

### Storage Optimization

1. **Lifecycle Management:**
   - Move to cool tier after 30 days
   - Move to archive tier after 90 days
   - Delete after 365 days

2. **Delete Snapshots:**
   - Remove old snapshots
   - Keep only required retention

3. **Compression:**
   - Compress data before upload
   - Reduce storage costs

### Database Optimization

1. **Elastic Pools:**
   - Share resources among databases
   - Save up to 70%

2. **Serverless Tier:**
   - Auto-pause during inactivity
   - Pay only for compute used

3. **Reserved Capacity:**
   - Commit for savings
   - Up to 65% off

### Network Optimization

1. **Content Delivery Network (CDN):**
   - Reduce origin bandwidth
   - Cache static content

2. **ExpressRoute:**
   - Predictable data transfer costs
   - Can be cheaper at scale

3. **VNet Peering:**
   - Lower than VPN Gateway costs
   - Better performance

### Free Tier Services

**Always Free:**
- App Service (10 web apps)
- Functions (1M requests/month)
- Cosmos DB (25 GB, 1000 RU/s)
- Blob Storage (5 GB locally redundant)
- File Storage (5 GB)
- Managed Disks (2 × 64 GB)

**12 Months Free:**
- Virtual Machines (750 hours B1s Linux + Windows)
- Managed Disks (2 × 64 GB + 2 × 128 GB)
- Blob Storage (5 GB LRS hot)
- SQL Database (250 GB)
- Azure Cosmos DB (25 GB)

### Best Practices

1. **Monitor costs regularly**: Daily reviews in early stages
2. **Set budgets and alerts**: Prevent surprise bills
3. **Use tags consistently**: Track and allocate costs
4. **Leverage reservations**: For predictable workloads
5. **Delete unused resources**: Regular cleanup
6. **Use Azure Hybrid Benefit**: Maximize license value
7. **Optimize storage tiers**: Match to access patterns
8. **Review Advisor recommendations**: Weekly reviews
9. **Use Dev/Test subscriptions**: For non-production
10. **Scale appropriately**: Not too big, not too small
11. **Automate shutdowns**: For non-24/7 resources
12. **Choose the right region**: Prices vary by region
13. **Use serverless**: Pay only for what you use
14. **Monitor bandwidth**: Can be significant cost
15. **Regular architecture reviews**: Continuous optimization

Understanding Azure pricing and implementing cost optimization strategies can significantly reduce cloud expenses while maintaining performance and reliability.

---

## Google Cloud Platform - Overview

# Google Cloud Platform - Overview

Google Cloud Platform (GCP) is Google's comprehensive cloud computing platform offering infrastructure, platform, and software services. Launched in 2008, GCP leverages Google's massive global infrastructure and expertise in distributed systems, data analytics, and machine learning.

### GCP Introduction

### Key Strengths

- **Data Analytics and Big Data**: BigQuery, Dataflow, Dataproc
- **Machine Learning**: TensorFlow, Vertex AI, AutoML
- **Kubernetes**: GKE (Google created Kubernetes)
- **Global Network**: Premium Tier network with extensive fiber optic cables
- **Open Source**: Strong commitment to open-source technologies
- **Live Migration**: VMs can be migrated without downtime
- **Pricing**: Per-second billing, sustained use discounts

### Market Position

- **Third-largest** cloud provider (after AWS and Azure)
- **Strong in**: Analytics, ML, containers, developer tools
- **Notable customers**: Spotify, Snapchat, Twitter, PayPal
- **Growing rapidly** in enterprise segment

### GCP Global Infrastructure

### Regions and Zones

**Regions:** 38+ regions worldwide
- North America: 11 regions
- South America: 2 regions
- Europe: 11 regions
- Asia Pacific: 12 regions
- Middle East: 2 regions

**Zones:** 3+ zones per region
- Independent failure domains
- Low-latency connectivity within region
- High-bandwidth connections

```plaintext
Example Region: us-central1 (Iowa)
├── us-central1-a
├── us-central1-b
├── us-central1-c
└── us-central1-f
```

### Network

**Premium Tier**
- Traffic routed through Google's global network
- Lower latency, better performance
- Single global IP anycast

**Standard Tier**
- Traffic routed via public internet
- Lower cost
- Regional IP addresses

### Points of Presence (PoPs)

- 140+ edge network locations
- Cloud CDN caching
- Reduced latency for users worldwide

### GCP Services Overview

### Compute Services

- **Compute Engine**: Virtual machines (IaaS)
- **App Engine**: Platform as a Service (PaaS)
- **Cloud Functions**: Serverless functions (FaaS)
- **Google Kubernetes Engine (GKE)**: Managed Kubernetes
- **Cloud Run**: Serverless containers
- **Bare Metal Solution**: Physical servers

### Storage Services

- **Cloud Storage**: Object storage (like S3)
- **Persistent Disk**: Block storage for VMs
- **Filestore**: Fully managed NFS file storage
- **Cloud Storage for Firebase**: Mobile/web app storage

### Database Services

- **Cloud SQL**: Managed MySQL, PostgreSQL, SQL Server
- **Cloud Spanner**: Globally distributed relational database
- **Cloud Bigtable**: NoSQL wide-column database
- **Firestore**: Document database
- **Firebase Realtime Database**: NoSQL mobile database
- **Memorystore**: Managed Redis and Memcached

### Networking Services

- **Virtual Private Cloud (VPC)**: Software-defined networking
- **Cloud Load Balancing**: Global load distribution
- **Cloud CDN**: Content delivery network
- **Cloud Interconnect**: Dedicated connectivity
- **Cloud VPN**: Secure VPN connections
- **Cloud DNS**: Managed DNS service
- **Cloud Armor**: DDoS protection and WAF

### Big Data and Analytics

- **BigQuery**: Serverless data warehouse
- **Dataflow**: Stream and batch data processing
- **Dataproc**: Managed Hadoop and Spark
- **Pub/Sub**: Messaging and event ingestion
- **Data Fusion**: Data integration service
- **Looker**: Business intelligence platform

### AI and Machine Learning

- **Vertex AI**: Unified ML platform
- **AutoML**: Custom ML models without coding
- **Pre-trained APIs**: Vision, Natural Language, Translation, Speech
- **TensorFlow Enterprise**: Managed TensorFlow
- **AI Platform Notebooks**: Jupyter notebooks

### Developer Tools

- **Cloud Build**: CI/CD platform
- **Cloud Source Repositories**: Git repositories
- **Container Registry**: Docker image storage
- **Artifact Registry**: Universal package manager
- **Cloud Deployment Manager**: Infrastructure as Code

### Management Tools

- **Cloud Console**: Web UI
- **Cloud Shell**: Browser-based shell
- **Cloud SDK (gcloud)**: Command-line tools
- **Cloud APIs**: Programmatic access
- **Cloud Monitoring (Stackdriver)**: Monitoring and logging
- **Cloud Logging**: Log management
- **Cloud Trace**: Application performance
- **Cloud Profiler**: CPU and memory profiling

### GCP Resource Hierarchy

```plaintext
Organization
    ├── Folder: Production
    │   ├── Project: prod-web
    │   │   ├── Compute Engine VMs
    │   │   └── Cloud Storage Buckets
    │   └── Project: prod-data
    │       └── BigQuery Datasets
    └── Folder: Development
        └── Project: dev-environment
            └── Resources
```

### Organization

- Root node of hierarchy
- Linked to Google Workspace or Cloud Identity domain
- Centralized policy management

### Folders

- Grouping mechanism for projects
- Map to organizational structure
- Hierarchical permissions

### Projects

- Fundamental organizing entity
- Resources belong to projects
- Billing, quota, and IAM boundaries
- Project ID (globally unique)

### Resources

- Individual services (VMs, databases, storage)
- Belong to exactly one project

### Identity and Access Management (IAM)

### IAM Components

**Who:** Identity
- Google account
- Service account
- Google group
- Cloud Identity domain

**Can do what:** Role
- **Primitive roles**: Owner, Editor, Viewer
- **Predefined roles**: Fine-grained, service-specific
- **Custom roles**: User-defined permissions

**On which resource:** Resource
- Organization, folder, project, or specific resource

### IAM Policy

```yaml
bindings:
- role: roles/storage.objectViewer
  members:
  - user:alice@example.com
  - group:developers@example.com
  - serviceAccount:myapp@project.iam.gserviceaccount.com
  
- role: roles/storage.objectAdmin
  members:
  - user:bob@example.com
  
- role: roles/owner
  members:
  - user:admin@example.com
  condition:
    title: "Expires 2026-12-31"
    expression: "request.time < timestamp('2026-12-31T23:59:59Z')"
```

### Service Accounts

Machine accounts for applications.

```bash
# Create service account
gcloud iam service-accounts create myapp-sa \
  --display-name "My Application Service Account"

# Grant role
gcloud projects add-iam-policy-binding myproject \
  --member serviceAccount:myapp-sa@myproject.iam.gserviceaccount.com \
  --role roles/storage.objectViewer

# Create and download key
gcloud iam service-accounts keys create key.json \
  --iam-account myapp-sa@myproject.iam.gserviceaccount.com
```

### GCP Pricing

### Pricing Models

**Pay-As-You-Go**
- Per-second billing (minimum 1 minute)
- No upfront costs
- Automatic discounts

**Sustained Use Discounts**
- Automatic up to 30% discount
- For VMs running >25% of month
- No commitment required

**Committed Use Discounts**
- 1 or 3-year commitment
- Up to 57% discount for VMs
- Up to 70% for memory-optimized

**Preemptible VMs**
- Up to 80% discount
- Can be terminated by GCP
- Maximum 24-hour runtime

### Free Tier

**Always Free:**
- Compute Engine: 1 f1-micro VM/month (US regions)
- Cloud Storage: 5 GB standard storage
- BigQuery: 1 TB queries/month, 10 GB storage
- Cloud Functions: 2M invocations/month
- Cloud Shell: 5 GB storage

**90-Day Trial:**
- $300 credit
- Valid for 90 days
- Access to all services

### GCP Tools

### Cloud Console

Web-based management interface at https://console.cloud.google.com

**Features:**
- Visual resource management
- Cloud Shell integration
- Performance monitoring
- Cost tracking
- API explorer

### gcloud CLI

```bash
# Initialize gcloud
gcloud init

# Set project
gcloud config set project myproject

# Create VM
gcloud compute instances create myvm \
  --zone us-central1-a \
  --machine-type e2-medium \
  --image-family debian-11 \
  --image-project debian-cloud

# List VMs
gcloud compute instances list

# Deploy App Engine app
gcloud app deploy

# Build container
gcloud builds submit --tag gcr.io/myproject/myapp:v1

# Authenticate with docker
gcloud auth configure-docker
```

### Cloud Shell

Browser-based shell with pre-installed tools:
- gcloud CLI
- kubectl
- docker
- terraform
- git
- python, node, go
- 5 GB persistent storage

### GCP vs AWS vs Azure Terminology

| GCP | AWS | Azure |
|-----|-----|-------|
| Project | Account | Subscription |
| Compute Engine | EC2 | Virtual Machines |
| Cloud Storage | S3 | Blob Storage |
| Cloud SQL | RDS | SQL Database |
| Cloud Spanner | Aurora (global) | Cosmos DB |
| BigQuery | Redshift/Athena | Synapse Analytics |
| Cloud Functions | Lambda | Functions |
| GKE | EKS | AKS |
| Cloud Run | Fargate | Container Instances |
| App Engine | Elastic Beanstalk | App Service |
| VPC | VPC | VNet |
| Cloud Load Balancing | ELB/ALB | Load Balancer |
| Cloud CDN | CloudFront | CDN |
| IAM | IAM | Azure AD + RBAC |
| Cloud Interconnect | Direct Connect | ExpressRoute |

### GCP Certifications

**Associate Level:**
- Cloud Engineer

**Professional Level:**
- Cloud Architect
- Data Engineer
- Cloud Developer
- Cloud DevOps Engineer
- Cloud Security Engineer
- Cloud Network Engineer
- Collaboration Engineer
- Machine Learning Engineer

### Best Practices

1. **Use the resource hierarchy**: Organize with folders and projects
2. **Implement IAM properly**: Least privilege principle
3. **Enable Cloud Audit Logs**: Track all API calls
4. **Use service accounts**: For application authentication
5. **Tag resources**: Labels for organization and billing
6. **Monitor costs**: Use budgets and alerts
7. **Choose right region**: Consider latency and data residency
8. **Leverage sustained use discounts**: Automatic savings
9. **Use committed use discounts**: For predictable workloads
10. **Implement security best practices**: VPC Service Controls, Cloud Armor

### Unique GCP Features

### Live Migration

VMs can be migrated between hosts without downtime during maintenance.

### Custom Machine Types

Create VMs with exact CPU and memory specifications.

```bash
gcloud compute instances create myvm \
  --custom-cpu 6 \
  --custom-memory 20GB
```

### Sole-Tenant Nodes

Dedicated physical servers for your workloads.

### Anthos

Hybrid and multi-cloud platform to modernize applications.

### Beyond Corp

Zero-trust security model.

Google Cloud Platform offers powerful infrastructure, advanced data analytics capabilities, and leading-edge machine learning tools, making it an excellent choice for data-intensive and ML-focused applications, as well as organizations committed to open-source technologies and Kubernetes.

---

## Google Cloud Platform - Compute Services

# Google Cloud Platform - Compute Services

GCP provides a comprehensive range of compute options, from traditional VMs to cutting-edge serverless containers. Understanding these services helps you choose the right compute model for your applications.

### Compute Engine (IaaS)

### Virtual Machine Instances

Compute Engine provides scalable, high-performance VMs running on Google's infrastructure.

**Machine Types:**

```plaintext
General Purpose:
├── E2: Cost-optimized, shared-core to 32 vCPUs
├── N2: Balanced, 2-128 vCPUs, up to 864 GB RAM
├── N2D: AMD-based, 2-224 vCPUs
├── N1: Previous generation, 1-96 vCPUs
└── Tau T2D: Scale-out workloads, 1-60 vCPUs

Compute-Optimized:
├── C2: Ultra-high performance, 4-60 vCPUs
└── C2D: AMD-based, 2-112 vCPUs

Memory-Optimized:
├── M2: Ultra-high memory, up to 12 TB RAM
└── M1: High memory, up to 4 TB RAM

Accelerator-Optimized:
└── A2: NVIDIA A100 GPUs, ML and HPC
```

**Custom Machine Types:**
Define exact CPU and memory:

```bash
# Create custom VM: 6 vCPUs, 20 GB RAM
gcloud compute instances create custom-vm \
  --custom-cpu 6 \
  --custom-memory 20GB \
  --zone us-central1-a \
  --image-family debian-11 \
  --image-project debian-cloud
```

### Creating VMs

**Using gcloud:**

```bash
# Basic VM
gcloud compute instances create myvm \
  --zone us-central1-a \
  --machine-type e2-medium \
  --image-family ubuntu-2204-lts \
  --image-project ubuntu-os-cloud \
  --boot-disk-size 20GB \
  --boot-disk-type pd-standard

# VM with startup script
gcloud compute instances create web-server \
  --zone us-central1-a \
  --machine-type n2-standard-2 \
  --tags http-server,https-server \
  --metadata startup-script='#!/bin/bash
    apt-get update
    apt-get install -y nginx
    systemctl start nginx'

# VM with service account
gcloud compute instances create app-server \
  --zone us-central1-a \
  --machine-type e2-medium \
  --service-account myapp@myproject.iam.gserviceaccount.com \
  --scopes cloud-platform
```

**Using Python Client Library:**

```python
from google.cloud import compute_v1

def create_instance(project_id, zone, instance_name):
    """Create a VM instance."""
    instance_client = compute_v1.InstancesClient()
    
    # Define the instance
    instance = compute_v1.Instance()
    instance.name = instance_name
    instance.machine_type = f"zones/{zone}/machineTypes/e2-medium"
    
    # Boot disk
    disk = compute_v1.AttachedDisk()
    initialize_params = compute_v1.AttachedDiskInitializeParams()
    initialize_params.source_image = (
        "projects/debian-cloud/global/images/family/debian-11"
    )
    initialize_params.disk_size_gb = 20
    disk.initialize_params = initialize_params
    disk.auto_delete = True
    disk.boot = True
    instance.disks = [disk]
    
    # Network interface
    network_interface = compute_v1.NetworkInterface()
    network_interface.name = "global/networks/default"
    access = compute_v1.AccessConfig()
    access.name = "External NAT"
    access.type_ = "ONE_TO_ONE_NAT"
    network_interface.access_configs = [access]
    instance.network_interfaces = [network_interface]
    
    # Create
    operation = instance_client.insert(
        project=project_id,
        zone=zone,
        instance_resource=instance
    )
    
    return operation

# Usage
create_instance("myproject", "us-central1-a", "myvm")
```

### Preemptible and Spot VMs

**Preemptible VMs:**
- Up to 80% discount
- Can be terminated anytime
- Maximum 24-hour runtime
- 30-second shutdown warning

**Spot VMs:**
- Similar to Preemptible
- No maximum runtime
- Modern replacement for Preemptible

```bash
# Create Spot VM
gcloud compute instances create spot-vm \
  --zone us-central1-a \
  --machine-type e2-medium \
  --provisioning-model SPOT \
  --instance-termination-action DELETE
```

### VM Features

**Live Migration:**
VMs automatically migrated during host maintenance without downtime.

**Automatic Restart:**
VMs restarted if they crash.

**Shielded VMs:**
Enhanced security with secure boot, vTPM, and integrity monitoring.

```bash
# Create shielded VM
gcloud compute instances create secure-vm \
  --zone us-central1-a \
  --machine-type e2-medium \
  --shielded-secure-boot \
  --shielded-vtpm \
  --shielded-integrity-monitoring
```

**GPU Attachment:**

```bash
# Create VM with GPU
gcloud compute instances create gpu-vm \
  --zone us-west1-b \
  --machine-type n1-standard-8 \
  --accelerator type=nvidia-tesla-t4,count=1 \
  --maintenance-policy TERMINATE \
  --metadata install-nvidia-driver=True
```

### Instance Groups

**Managed Instance Groups (MIG):**
Identical VMs based on instance template, with autoscaling and load balancing.

```bash
# Create instance template
gcloud compute instance-templates create web-template \
  --machine-type e2-medium \
  --image-family debian-11 \
  --image-project debian-cloud \
  --metadata startup-script='#!/bin/bash
    apt-get update
    apt-get install -y nginx'

# Create managed instance group
gcloud compute instance-groups managed create web-group \
  --base-instance-name web \
  --template web-template \
  --size 3 \
  --zone us-central1-a

# Configure autoscaling
gcloud compute instance-groups managed set-autoscaling web-group \
  --zone us-central1-a \
  --max-num-replicas 10 \
  --min-num-replicas 2 \
  --target-cpu-utilization 0.75
```

### App Engine (PaaS)

Fully managed platform for deploying applications without managing infrastructure.

### Environments

**Standard Environment:**
- Preconfigured runtimes: Python, Java, Node.js, PHP, Ruby, Go
- Automatic scaling, including to zero
- Free tier available
- Fast startup
- Restricted system access

**Flexible Environment:**
- Custom runtimes via Docker
- SSH access
- Runs in Compute Engine VMs
- More configuration options
- Minimum 1 instance always running

### Deploying to App Engine

**app.yaml (Standard):**

```yaml
runtime: python39
entrypoint: gunicorn -b :$PORT main:app

automatic_scaling:
  target_cpu_utilization: 0.65
  min_instances: 1
  max_instances: 10
  
handlers:
- url: /static
  static_dir: static
  
- url: /.*
  script: auto
```

**Python App:**

```python
# main.py
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello from App Engine!'

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
```

**Deploy:**

```bash
gcloud app deploy

# View app
gcloud app browse

# View logs
gcloud app logs tail -s default

# Deploy specific version without routing traffic
gcloud app deploy --no-promote --version v2
```

### Traffic Splitting

```bash
# Split traffic between versions
gcloud app services set-traffic default \
  --splits v1=0.9,v2=0.1

# Gradual rollout
gcloud app services set-traffic default \
  --splits v2=1.0 \
  --migrate
```

### Cloud Functions (FaaS)

Event-driven serverless functions.

### Generations

**1st Gen:**
- Simpler configuration
- Limited to 540 seconds
- HTTP and event triggers

**2nd Gen:**
- Built on Cloud Run
- Up to 60 minutes runtime
- More instance sizes
- Concurrency support
- Enhanced networking

### Creating Functions

**Python Function (2nd Gen):**

```python
# main.py
import functions_framework
from flask import Request

@functions_framework.http
def hello_http(request: Request):
    """HTTP Cloud Function."""
    name = request.args.get('name', 'World')
    return f'Hello, {name}!'

@functions_framework.cloud_event
def hello_pubsub(cloud_event):
    """Pub/Sub Cloud Function."""
    import base64
    
    message = base64.b64decode(cloud_event.data["message"]["data"]).decode()
    print(f"Received: {message}")
```

**Deploy:**

```bash
# HTTP function
gcloud functions deploy hello-http \
  --gen2 \
  --runtime python311 \
  --trigger-http \
  --entry-point hello_http \
  --allow-unauthenticated \
  --region us-central1

# Pub/Sub function
gcloud functions deploy hello-pubsub \
  --gen2 \
  --runtime python311 \
  --trigger-topic my-topic \
  --entry-point hello_pubsub \
  --region us-central1

# Cloud Storage trigger
gcloud functions deploy process-upload \
  --gen2 \
  --runtime python311 \
  --trigger-bucket my-bucket \
  --entry-point process_file \
  --region us-central1
```

### Google Kubernetes Engine (GKE)

Managed Kubernetes service.

### GKE Modes

**Autopilot:**
- Fully managed
- Per-pod billing
- Optimized for cost
- Limited customization

**Standard:**
- More control
- Node-level management
- Per-node billing
- Full Kubernetes features

### Creating GKE Cluster

```bash
# Autopilot cluster
gcloud container clusters create-auto my-autopilot-cluster \
  --region us-central1

# Standard cluster
gcloud container clusters create my-cluster \
  --zone us-central1-a \
  --num-nodes 3 \
  --machine-type e2-medium \
  --enable-autoscaling \
  --min-nodes 1 \
  --max-nodes 10 \
  --enable-autorepair \
  --enable-autoupgrade

# Get credentials
gcloud container clusters get-credentials my-cluster \
  --zone us-central1-a

# Deploy application
kubectl create deployment nginx --image=nginx:latest
kubectl expose deployment nginx --port=80 --type=LoadBalancer
```

### Cloud Run

Serverless platform for running containers.

**Features:**
- Fully managed
- Automatic scaling to zero
- Pay per use (100ms increments)
- HTTPS endpoints
- Any language/binary
- Up to 60 minutes per request

### Deploying to Cloud Run

```bash
# Deploy from source
gcloud run deploy myapp \
  --source . \
  --region us-central1 \
  --allow-unauthenticated

# Deploy from container image
gcloud run deploy myapp \
  --image gcr.io/myproject/myapp:v1 \
  --region us-central1 \
  --cpu 2 \
  --memory 1Gi \
  --max-instances 100 \
  --concurrency 80 \
  --set-env-vars "DB_HOST=10.1.2.3" \
  --allow-unauthenticated
```

**Dockerfile:**

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD exec gunicorn --bind :$PORT --workers 1 --threads 8 main:app
```

### Compute Service Comparison

| Feature | Compute Engine | App Engine | Cloud Functions | GKE | Cloud Run |
|---------|----------------|------------|-----------------|-----|-----------|
| **Management** | IaaS | PaaS | FaaS | CaaS | Serverless Containers |
| **Scaling** | Manual/Auto | Automatic | Automatic | Manual/Auto | Automatic |
| **Min instances** | 1 | 0 or 1 | 0 | 1+ | 0 |
| **Max runtime** | Unlimited | Unlimited | 60 min | Unlimited | 60 min |
| **Cold start** | None | Low | Medium | None | Low |
| **Billing** | Per second | Per instance-hour | Per 100ms | Per node | Per 100ms |
| **Containers** | Supported | Flex only | No | Yes | Yes |
| **Custom runtimes** | Full control | Flexible | Limited | Full | Full |

Choose based on your needs: Compute Engine for full control, App Engine for simple apps, Cloud Functions for event-driven, GKE for containers, Cloud Run for stateless containers.

---

## Google Cloud Platform - Storage Services

# Google Cloud Platform - Storage Services

GCP offers diverse storage solutions for different data types and access patterns, from object storage to high-performance block storage and managed file systems.

### Cloud Storage (Object Storage)

GCP's object storage service similar to AWS S3 and Azure Blob Storage.

### Storage Classes

| Class | Availability | Min Storage | Use Case | Price/GB/month |
|-------|--------------|-------------|----------|----------------|
| **Standard** | >99.99% | None | Hot data, frequently accessed | $0.020-0.023 |
| **Nearline** | 99.9% | 30 days | Backups, accessed monthly | $0.010 |
| **Coldline** | 99.9% | 90 days | Disaster recovery, accessed quarterly | $0.004 |
| **Archive** | 99.9% | 365 days | Long-term archival, rarely accessed | $0.0012 |

**Autoclass:**
Automatically moves objects to appropriate storage class based on access patterns.

### Bucket Operations

**Create and Configure Bucket:**

```bash
# Create bucket
gsutil mb -c STANDARD -l US gs://my-bucket

# Create multi-region bucket with versioning
gsutil mb -c STANDARD -l US gs://my-versioned-bucket
gsutil versioning set on gs://my-versioned-bucket

# Set lifecycle policy
cat > lifecycle.json << EOF
{
  "lifecycle": {
    "rule": [
      {
        "action": {"type": "SetStorageClass", "storageClass": "NEARLINE"},
        "condition": {"age": 30, "matchesStorageClass": ["STANDARD"]}
      },
      {
        "action": {"type": "SetStorageClass", "storageClass": "COLDLINE"},
        "condition": {"age": 90, "matchesStorageClass": ["NEARLINE"]}
      },
      {
        "action": {"type": "Delete"},
        "condition": {"age": 365, "isLive": false}
      }
    ]
  }
}
EOF

gsutil lifecycle set lifecycle.json gs://my-bucket

# Enable autoclass
gsutil autoclass set on gs://my-bucket
```

### Object Operations

```bash
# Upload file
gsutil cp file.txt gs://my-bucket/
gsutil cp -r folder/ gs://my-bucket/

# Upload with metadata
gsutil -h "Content-Type:application/json" \
       -h "Cache-Control:public, max-age=3600" \
       cp data.json gs://my-bucket/

# Download file
gsutil cp gs://my-bucket/file.txt .

# List objects
gsutil ls gs://my-bucket/
gsutil ls -l -h gs://my-bucket/**

# Delete object
gsutil rm gs://my-bucket/file.txt

# Make object public
gsutil acl ch -u AllUsers:R gs://my-bucket/public-file.txt

# Sync directories
gsutil rsync -r local_dir/ gs://my-bucket/remote_dir/
```

### Python Client Library

```python
from google.cloud import storage

def upload_blob(bucket_name, source_file, destination_blob):
    """Upload file to Cloud Storage."""
    client = storage.Client()
    bucket = client.bucket(bucket_name)
    blob = bucket.blob(destination_blob)
    
    # Upload with metadata
    blob.metadata = {
        'uploaded-by': 'python-script',
        'environment': 'production'
    }
    blob.upload_from_filename(source_file)
    
    print(f"File {source_file} uploaded to {destination_blob}")

def download_blob(bucket_name, source_blob, destination_file):
    """Download file from Cloud Storage."""
    client = storage.Client()
    bucket = client.bucket(bucket_name)
    blob = bucket.blob(source_blob)
    blob.download_to_filename(destination_file)
    
    print(f"Downloaded {source_blob} to {destination_file}")

def list_blobs(bucket_name, prefix=None):
    """List objects in bucket."""
    client = storage.Client()
    blobs = client.list_blobs(bucket_name, prefix=prefix)
    
    for blob in blobs:
        print(f"{blob.name} - {blob.size} bytes - {blob.time_created}")

def set_blob_storage_class(bucket_name, blob_name, storage_class):
    """Change object storage class."""
    client = storage.Client()
    bucket = client.bucket(bucket_name)
    blob = bucket.blob(blob_name)
    
    blob.update_storage_class(storage_class)
    print(f"Updated {blob_name} to {storage_class}")

# Usage
upload_blob("my-bucket", "local-file.txt", "remote-file.txt")
download_blob("my-bucket", "remote-file.txt", "downloaded-file.txt")
list_blobs("my-bucket", prefix="logs/")
set_blob_storage_class("my-bucket", "old-data.csv", "NEARLINE")
```

### Signed URLs

Generate temporary access URLs:

```python
from google.cloud import storage
from datetime import timedelta

def generate_signed_url(bucket_name, blob_name):
    """Generate signed URL for temporary access."""
    client = storage.Client()
    bucket = client.bucket(bucket_name)
    blob = bucket.blob(blob_name)
    
    # URL valid for 1 hour
    url = blob.generate_signed_url(
        version="v4",
        expiration=timedelta(hours=1),
        method="GET"
    )
    
    return url

# Upload signed URL (valid for 15 minutes)
def generate_upload_signed_url(bucket_name, blob_name):
    """Generate signed URL for uploading."""
    client = storage.Client()
    bucket = client.bucket(bucket_name)
    blob = bucket.blob(blob_name)
    
    url = blob.generate_signed_url(
        version="v4",
        expiration=timedelta(minutes=15),
        method="PUT",
        content_type="application/octet-stream"
    )
    
    return url
```

### Advanced Features

**Object Holds and Retention:**

```bash
# Set retention policy (3 years)
gsutil retention set 3y gs://my-bucket

# Lock retention policy (irreversible)
gsutil retention lock gs://my-bucket

# Event-based hold
gsutil retention event-default set gs://my-bucket
gsutil retention event gs://my-bucket/file.txt
```

**Customer-Managed Encryption Keys (CMEK):**

```bash
# Create encryption key in Cloud KMS
gcloud kms keyrings create my-keyring --location us

gcloud kms keys create my-key \
  --location us \
  --keyring my-keyring \
  --purpose encryption

# Upload with CMEK
gsutil -o "GSUtil:encryption_key=projects/PROJECT/locations/us/keyRings/my-keyring/cryptoKeys/my-key" \
  cp encrypted-file.txt gs://my-bucket/
```

**Requester Pays:**

```bash
# Enable requester pays
gsutil requesterpays set on gs://my-bucket

# Access with billing project
gsutil -u billing-project ls gs://requester-pays-bucket
```

### Persistent Disk

Block storage for Compute Engine VMs.

### Disk Types

| Type | Performance | Use Case | Price/GB/month |
|------|-------------|----------|----------------|
| **Standard (pd-standard)** | Sequential: 120 MB/s read, 90 MB/s write | Batch processing, dev | $0.040 |
| **Balanced (pd-balanced)** | Sequential: 240 MB/s, IOPS: 6000 | General purpose | $0.100 |
| **SSD (pd-ssd)** | Sequential: 1200 MB/s, IOPS: 100,000 | High-performance databases | $0.170 |
| **Extreme (pd-extreme)** | Customizable IOPS up to 120,000 | Mission-critical apps | $0.125 + IOPS |

### Managing Persistent Disks

```bash
# Create disk
gcloud compute disks create my-disk \
  --size 100GB \
  --type pd-balanced \
  --zone us-central1-a

# Create snapshot
gcloud compute disks snapshot my-disk \
  --snapshot-names my-snapshot \
  --zone us-central1-a

# Create disk from snapshot
gcloud compute disks create restored-disk \
  --source-snapshot my-snapshot \
  --zone us-central1-a

# Attach disk to VM
gcloud compute instances attach-disk myvm \
  --disk my-disk \
  --zone us-central1-a

# Detach disk
gcloud compute instances detach-disk myvm \
  --disk my-disk \
  --zone us-central1-a

# Resize disk (can only increase)
gcloud compute disks resize my-disk \
  --size 200GB \
  --zone us-central1-a
```

### Regional Persistent Disks

Replicated across two zones for high availability:

```bash
# Create regional disk
gcloud compute disks create my-regional-disk \
  --size 100GB \
  --type pd-balanced \
  --region us-central1 \
  --replica-zones us-central1-a,us-central1-b
```

### Filestore

Fully managed NFS file server.

### Tiers

| Tier | Capacity | Throughput | IOPS | Use Case |
|------|----------|------------|------|----------|
| **Basic HDD** | 1-63.9 TB | 180 MB/s | 3,000 | General purpose |
| **Basic SSD** | 2.5-63.9 TB | 1,200 MB/s | 100,000 | High performance |
| **High Scale SSD** | 10-100 TB | 2,400 MB/s | 200,000 | Enterprise apps |
| **Enterprise** | 1-10 TB | Up to 1,200 MB/s | 100,000 | Regional HA |

### Creating Filestore Instance

```bash
# Create Filestore instance
gcloud filestore instances create my-filestore \
  --tier BASIC_HDD \
  --file-share name=share1,capacity=1TB \
  --network name=default \
  --zone us-central1-a

# Mount on VM (run on VM)
sudo apt-get install -y nfs-common
sudo mkdir /mnt/filestore
sudo mount <FILESTORE_IP>:/share1 /mnt/filestore

# Add to /etc/fstab for automatic mounting
echo '<FILESTORE_IP>:/share1 /mnt/filestore nfs defaults 0 0' | sudo tee -a /etc/fstab
```

### Local SSD

High-performance local block storage attached to VM.

**Characteristics:**
- 375 GB per device (up to 24 devices)
- Very high IOPS and throughput
- Ephemeral (data lost if VM stops)
- Lower cost than Persistent Disk SSD

```bash
# Create VM with Local SSD
gcloud compute instances create vm-with-local-ssd \
  --zone us-central1-a \
  --machine-type n2-standard-8 \
  --local-ssd interface=nvme \
  --local-ssd interface=nvme
```

### Cloud Storage for Firebase

Object storage for mobile and web apps with Firebase SDK.

```javascript
// JavaScript SDK
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

const storage = getStorage();
const storageRef = ref(storage, 'images/photo.jpg');

// Upload file
uploadBytes(storageRef, file).then((snapshot) => {
  console.log('Uploaded file!');
});

// Get download URL
getDownloadURL(storageRef).then((url) => {
  console.log('File URL:', url);
});
```

### Storage Transfer Service

Migrate data to Cloud Storage from other cloud providers or on-premises.

```bash
# Create transfer job from AWS S3
gcloud transfer jobs create s3://source-bucket \
  gs://destination-bucket \
  --source-creds-file=/path/to/aws-credentials.json
```

### Storage Comparison

| Storage Type | Access Method | Use Case | Performance | Persistence |
|--------------|---------------|----------|-------------|-------------|
| **Cloud Storage** | Object API, gsutil | Unstructured data, backups, media | Moderate | Durable |
| **Persistent Disk** | Block device | VM boot/data disks | High | Durable |
| **Local SSD** | Block device | Temporary cache, scratch space | Very high | Ephemeral |
| **Filestore** | NFS mount | Shared file system | High | Durable |
| **Memory** | In-memory | Application state | Extreme | Ephemeral |

### Best Practices

1. **Choose right storage class**: Use Autoclass or lifecycle policies
2. **Use regional/multi-regional buckets**: For high availability
3. **Enable versioning**: For important data
4. **Use CMEK for sensitive data**: Customer-managed encryption
5. **Set appropriate IAM policies**: Principle of least privilege
6. **Use signed URLs**: For temporary access
7. **Monitor costs**: Set up budgets and alerts
8. **Use labels**: For organization and billing tracking
9. **Enable audit logs**: Track access and modifications
10. **Optimize persistent disk type**: Match workload requirements

GCP's storage services provide flexible, scalable, and performant options for all your data storage needs, from object storage to high-performance block and file storage.

---

## Google Cloud Platform - Networking

# Google Cloud Platform - Networking

GCP's networking services leverage Google's premium global network infrastructure, providing low-latency, highly available connectivity for your cloud resources.

### Virtual Private Cloud (VPC)

Software-defined networking for GCP resources.

### VPC Characteristics

- **Global resource**: Single VPC spans all regions
- **Subnets are regional**: Can span multiple zones in a region
- **No cross-region charges**: Free traffic between regions in same VPC
- **Shared VPC**: Share network across multiple projects
- **VPC Peering**: Connect VPCs privately

### Creating VPC Networks

**Auto Mode VPC:**
Automatically creates one subnet per region.

```bash
# Create auto mode VPC
gcloud compute networks create my-auto-vpc --subnet-mode auto
```

**Custom Mode VPC:**
You define subnets manually.

```bash
# Create custom VPC
gcloud compute networks create my-custom-vpc \
  --subnet-mode custom

# Create subnets
gcloud compute networks subnets create subnet-us-central \
  --network my-custom-vpc \
  --region us-central1 \
  --range 10.0.1.0/24

gcloud compute networks subnets create subnet-us-east \
  --network my-custom-vpc \
  --region us-east1 \
  --range 10.0.2.0/24

gcloud compute networks subnets create subnet-europe \
  --network my-custom-vpc \
  --region europe-west1 \
  --range 10.0.3.0/24
```

### Subnet Expansion

```bash
# Expand subnet CIDR
gcloud compute networks subnets expand-ip-range subnet-us-central \
  --region us-central1 \
  --prefix-length 20
```

### Secondary IP Ranges

For GKE pods and services:

```bash
# Create subnet with secondary ranges
gcloud compute networks subnets create gke-subnet \
  --network my-vpc \
  --region us-central1 \
  --range 10.0.0.0/20 \
  --secondary-range pods=10.4.0.0/14 \
  --secondary-range services=10.8.0.0/20
```

### Firewall Rules

### Default Firewall Rules

Every VPC has implicit rules:
- **Egress**: All outbound traffic allowed
- **Ingress**: All inbound traffic denied (except from same VPC)

### Creating Firewall Rules

```bash
# Allow SSH
gcloud compute firewall-rules create allow-ssh \
  --network my-vpc \
  --allow tcp:22 \
  --source-ranges 0.0.0.0/0 \
  --description "Allow SSH from anywhere"

# Allow HTTP/HTTPS for tagged instances
gcloud compute firewall-rules create allow-web \
  --network my-vpc \
  --allow tcp:80,tcp:443 \
  --source-ranges 0.0.0.0/0 \
  --target-tags web-server

# Allow internal traffic
gcloud compute firewall-rules create allow-internal \
  --network my-vpc \
  --allow tcp:1-65535,udp:1-65535,icmp \
  --source-ranges 10.0.0.0/8

# Deny specific traffic (higher priority)
gcloud compute firewall-rules create deny-database \
  --network my-vpc \
  --action deny \
  --rules tcp:3306 \
  --source-ranges 10.0.1.0/24 \
  --priority 900

# Allow from service account
gcloud compute firewall-rules create allow-from-sa \
  --network my-vpc \
  --allow tcp:443 \
  --source-service-accounts app@myproject.iam.gserviceaccount.com
```

### Firewall Priorities

- **Lower number = higher priority** (0-65535)
- Default priority: 1000
- Rules are evaluated by priority
- If match, action taken (allow/deny)
- If no match, implicit deny

### Cloud Load Balancing

Global load balancing with single anycast IP.

### Load Balancer Types

| Type | Layer | Scope | Use Case |
|------|-------|-------|----------|
| **HTTP(S) Load Balancer** | L7 | Global | Web apps, content-based routing |
| **SSL Proxy Load Balancer** | L4 | Global | Non-HTTP(S) SSL traffic |
| **TCP Proxy Load Balancer** | L4 | Global | Non-SSL TCP traffic |
| **Network Load Balancer** | L4 | Regional | High-performance TCP/UDP |
| **Internal HTTP(S) Load Balancer** | L7 | Regional | Internal microservices |
| **Internal TCP/UDP Load Balancer** | L4 | Regional | Internal apps |

### Creating HTTP(S) Load Balancer

```bash
# Create instance template
gcloud compute instance-templates create web-template \
  --machine-type e2-medium \
  --tags web-server \
  --metadata startup-script='#!/bin/bash
    apt-get update
    apt-get install -y nginx
    echo "Hello from $(hostname)" > /var/www/html/index.html'

# Create managed instance group
gcloud compute instance-groups managed create web-group \
  --base-instance-name web \
  --template web-template \
  --size 3 \
  --zones us-central1-a,us-central1-b,us-central1-c

# Configure autoscaling
gcloud compute instance-groups managed set-autoscaling web-group \
  --max-num-replicas 10 \
  --target-cpu-utilization 0.75 \
  --cool-down-period 60 \
  --region us-central1

# Create health check
gcloud compute health-checks create http web-health \
  --port 80 \
  --check-interval 10s \
  --timeout 5s \
  --healthy-threshold 2 \
  --unhealthy-threshold 3

# Create backend service
gcloud compute backend-services create web-backend \
  --protocol HTTP \
  --health-checks web-health \
  --global

# Add instance group to backend
gcloud compute backend-services add-backend web-backend \
  --instance-group web-group \
  --instance-group-region us-central1 \
  --balancing-mode UTILIZATION \
  --max-utilization 0.8 \
  --global

# Create URL map
gcloud compute url-maps create web-url-map \
  --default-service web-backend

# Create target HTTP proxy
gcloud compute target-http-proxies create web-proxy \
  --url-map web-url-map

# Create forwarding rule (gets the external IP)
gcloud compute forwarding-rules create web-lb \
  --global \
  --target-http-proxy web-proxy \
  --ports 80

# Get load balancer IP
gcloud compute forwarding-rules describe web-lb --global --format="value(IPAddress)"
```

### HTTPS Load Balancer with SSL

```bash
# Create SSL certificate
gcloud compute ssl-certificates create my-cert \
  --certificate=/path/to/cert.pem \
  --private-key=/path/to/key.pem \
  --global

# Or use Google-managed certificate
gcloud compute ssl-certificates create my-managed-cert \
  --domains=example.com,www.example.com \
  --global

# Create target HTTPS proxy
gcloud compute target-https-proxies create web-https-proxy \
  --url-map web-url-map \
  --ssl-certificates my-cert

# Create HTTPS forwarding rule
gcloud compute forwarding-rules create web-https-lb \
  --global \
  --target-https-proxy web-https-proxy \
  --ports 443
```

### Content-Based Routing

```python
# URL map with path-based routing
gcloud compute url-maps create advanced-map \
  --default-service=default-backend

gcloud compute url-maps add-path-matcher advanced-map \
  --path-matcher-name=api-matcher \
  --default-service=default-backend \
  --backend-service-path-rules='/api/*=api-backend,/static/*=static-backend'
```

### Cloud CDN

Content Delivery Network integrated with HTTP(S) Load Balancer.

```bash
# Enable Cloud CDN on backend service
gcloud compute backend-services update web-backend \
  --enable-cdn \
  --cache-mode CACHE_ALL_STATIC \
  --default-ttl 3600 \
  --max-ttl 86400 \
  --global

# Invalidate cache
gcloud compute url-maps invalidate-cdn-cache web-url-map \
  --path "/*"
```

### Cloud DNS

Managed DNS service.

```bash
# Create DNS zone
gcloud dns managed-zones create my-zone \
  --dns-name="example.com." \
  --description="My domain"

# Add A record
gcloud dns record-sets create www.example.com. \
  --zone=my-zone \
  --type=A \
  --ttl=300 \
  --rrdatas=203.0.113.1

# Add CNAME record
gcloud dns record-sets create blog.example.com. \
  --zone=my-zone \
  --type=CNAME \
  --ttl=300 \
  --rrdatas=www.example.com.

# View nameservers
gcloud dns managed-zones describe my-zone --format="value(nameServers)"
```

### Cloud VPN

Secure connection between your network and GCP.

### HA VPN (Recommended)

```bash
# Create HA VPN gateway
gcloud compute vpn-gateways create my-vpn-gateway \
  --network my-vpc \
  --region us-central1

# Create Cloud Router
gcloud compute routers create my-router \
  --region us-central1 \
  --network my-vpc \
  --asn 65001

# Create peer VPN gateway (for on-prem side)
gcloud compute external-vpn-gateways create on-prem-gateway \
  --interfaces 0=<ON_PREM_IP_1>,1=<ON_PREM_IP_2>

# Create VPN tunnels
gcloud compute vpn-tunnels create tunnel-1 \
  --peer-gcp-gateway my-vpn-gateway \
  --region us-central1 \
  --ike-version 2 \
  --shared-secret <SHARED_SECRET> \
  --router my-router \
  --vpn-gateway my-vpn-gateway \
  --interface 0

# Configure BGP
gcloud compute routers add-interface my-router \
  --interface-name if-tunnel-1 \
  --vpn-tunnel tunnel-1 \
  --region us-central1

gcloud compute routers add-bgp-peer my-router \
  --peer-name bgp-peer-1 \
  --interface if-tunnel-1 \
  --peer-ip-address 169.254.1.1 \
  --peer-asn 65002 \
  --region us-central1
```

### Cloud Interconnect

Dedicated physical connection to GCP.

**Types:**
- **Dedicated Interconnect**: 10 Gbps or 100 Gbps direct connection
- **Partner Interconnect**: Connect through service provider

**Use cases:**
- High-bandwidth requirements (>1 Gbps)
- Low-latency needs
- Hybrid cloud architectures
- Regulatory compliance

### VPC Peering

Connect two VPC networks privately.

```bash
# Create peering from VPC-A to VPC-B
gcloud compute networks peerings create vpc-a-to-vpc-b \
  --network vpc-a \
  --peer-project project-b \
  --peer-network vpc-b \
  --auto-create-routes

# Create reverse peering from VPC-B to VPC-A
gcloud compute networks peerings create vpc-b-to-vpc-a \
  --network vpc-b \
  --peer-project project-a \
  --peer-network vpc-a \
  --auto-create-routes
```

### Shared VPC

Share VPC network across multiple projects in an organization.

```bash
# Enable host project
gcloud compute shared-vpc enable host-project

# Attach service project
gcloud compute shared-vpc associated-projects add service-project \
  --host-project host-project

# Grant permissions
gcloud projects add-iam-policy-binding host-project \
  --member=serviceAccount:service-account@service-project.iam.gserviceaccount.com \
  --role=roles/compute.networkUser
```

### Private Google Access

Allow VMs without external IPs to access Google APIs.

```bash
# Enable Private Google Access on subnet
gcloud compute networks subnets update subnet-us-central \
  --region us-central1 \
  --enable-private-ip-google-access
```

### Cloud NAT

Network Address Translation for instances without external IPs.

```bash
# Create Cloud Router (if not exists)
gcloud compute routers create nat-router \
  --network my-vpc \
  --region us-central1

# Create Cloud NAT
gcloud compute routers nats create my-nat \
  --router nat-router \
  --region us-central1 \
  --nat-all-subnet-ip-ranges \
  --auto-allocate-nat-external-ips
```

### Network Tiers

**Premium Tier** (Default):
- Google's global network
- Lower latency
- Single global IP
- Higher cost

**Standard Tier**:
- Public internet routing
- Regional IPs
- Lower cost

```bash
# Create address with Standard tier
gcloud compute addresses create my-standard-ip \
  --region us-central1 \
  --network-tier STANDARD
```

### Cloud Armor

DDoS protection and Web Application Firewall.

```bash
# Create security policy
gcloud compute security-policies create my-policy \
  --description "Security policy for web app"

# Add rule to block specific IP range
gcloud compute security-policies rules create 1000 \
  --security-policy my-policy \
  --expression "origin.ip == '203.0.113.0/24'" \
  --action "deny-403"

# Rate limiting rule
gcloud compute security-policies rules create 2000 \
  --security-policy my-policy \
  --expression "true" \
  --action "rate-based-ban" \
  --rate-limit-threshold-count 100 \
  --rate-limit-threshold-interval-sec 60

# Attach to backend service
gcloud compute backend-services update web-backend \
  --security-policy my-policy \
  --global
```

### Network Best Practices

1. **Use custom VPC mode**: Better control over IP ranges
2. **Plan IP addressing**: Avoid overlapping ranges
3. **Use firewall tags**: Instead of IP-based rules
4. **Enable VPC Flow Logs**: For network troubleshooting
5. **Use Cloud NAT**: For outbound internet without external IPs
6. **Implement Cloud Armor**: For DDoS protection
7. **Use Premium Tier**: For latency-sensitive apps
8. **Enable Private Google Access**: Reduce external IPs
9. **Use Cloud CDN**: For static content delivery
10. **Monitor with Cloud Monitoring**: Track network metrics

GCP's networking services provide robust, global, and highly performant connectivity for your cloud infrastructure, with advanced features like content-based routing, Cloud CDN, and integrated security.

---

## Google Cloud Platform - Database Services

# Google Cloud Platform - Database Services

GCP offers a comprehensive portfolio of managed database services for relational, NoSQL, in-memory, and specialized workloads.

### Cloud SQL

Fully managed relational database service for MySQL, PostgreSQL, and SQL Server.

### Supported Engines

| Engine | Versions | Max Storage | Max RAM |
|--------|----------|-------------|---------|
| **MySQL** | 5.6, 5.7, 8.0 | 64 TB | 624 GB |
| **PostgreSQL** | 9.6, 10-15 | 64 TB | 624 GB |
| **SQL Server** | 2017, 2019, 2022 | 64 TB | 624 GB |

### Creating Cloud SQL Instance

```bash
# Create MySQL instance
gcloud sql instances create mysql-instance \
  --database-version=MYSQL_8_0 \
  --tier=db-n1-standard-2 \
  --region=us-central1 \
  --root-password=<PASSWORD> \
  --backup-start-time=03:00 \
  --enable-bin-log \
  --database-flags=max_connections=200

# Create PostgreSQL instance with HA
gcloud sql instances create postgres-instance \
  --database-version=POSTGRES_15 \
  --tier=db-custom-4-16384 \
  --region=us-central1 \
  --root-password=<PASSWORD> \
  --availability-type=REGIONAL \
  --enable-point-in-time-recovery

# Create database
gcloud sql databases create mydb --instance=mysql-instance

# Create user
gcloud sql users create appuser \
  --instance=mysql-instance \
  --password=<USER_PASSWORD>
```

### Connecting to Cloud SQL

**From Compute Engine:**

```bash
# Get connection name
gcloud sql instances describe mysql-instance --format="value(connectionName)"

# Download Cloud SQL Proxy
wget https://dl.google.com/cloudsql/cloud_sql_proxy.linux.amd64 -O cloud_sql_proxy
chmod +x cloud_sql_proxy

# Run proxy
./cloud_sql_proxy -instances=PROJECT:REGION:INSTANCE=tcp:3306
```

**Python Application:**

```python
import sqlalchemy
import pymysql

# Create connection pool
def create_pool():
    """Create connection pool for Cloud SQL."""
    pool = sqlalchemy.create_engine(
        sqlalchemy.engine.url.URL.create(
            drivername="mysql+pymysql",
            username="appuser",
            password="password",
            database="mydb",
            query={
                "unix_socket": "/cloudsql/{}".format(
                    "project:region:instance"
                )
            },
        ),
        pool_size=5,
        max_overflow=2,
        pool_timeout=30,
        pool_recycle=1800,
    )
    return pool

pool = create_pool()

# Query database
def get_users():
    """Get users from database."""
    with pool.connect() as conn:
        result = conn.execute(
            sqlalchemy.text("SELECT * FROM users")
        )
        return [dict(row) for row in result]

# Insert data
def insert_user(name, email):
    """Insert user into database."""
    with pool.connect() as conn:
        conn.execute(
            sqlalchemy.text(
                "INSERT INTO users (name, email) VALUES (:name, :email)"
            ),
            {"name": name, "email": email}
        )
        conn.commit()
```

### Backup and Recovery

```bash
# Create on-demand backup
gcloud sql backups create --instance=mysql-instance

# List backups
gcloud sql backups list --instance=mysql-instance

# Restore from backup
gcloud sql backups restore <BACKUP_ID> \
  --instance=mysql-instance

# Clone instance
gcloud sql instances clone mysql-instance mysql-clone
```

### High Availability

```bash
# Enable HA (requires restart)
gcloud sql instances patch mysql-instance \
  --availability-type=REGIONAL

# Failover to standby
gcloud sql instances failover mysql-instance
```

### Cloud Spanner

Globally distributed, horizontally scalable relational database.

### Features

- **Global strong consistency**: ACID transactions across regions
- **Horizontal scaling**: Auto-sharding
- **High availability**: 99.999% SLA (multi-region)
- **SQL support**: ANSI 2011 with extensions
- **No planned downtime**: For schema changes

### Creating Spanner Instance

```bash
# Create instance (regional)
gcloud spanner instances create my-spanner \
  --config=regional-us-central1 \
  --nodes=1 \
  --description="My Spanner instance"

# Create instance (multi-region)
gcloud spanner instances create global-spanner \
  --config=nam-eur-asia1 \
  --processing-units=100 \
  --description="Global Spanner"

# Create database
gcloud spanner databases create mydb \
  --instance=my-spanner \
  --ddl='CREATE TABLE Users (
    UserId INT64 NOT NULL,
    Name STRING(100),
    Email STRING(100),
    CreatedAt TIMESTAMP NOT NULL OPTIONS (allow_commit_timestamp=true)
  ) PRIMARY KEY (UserId)'

# Add table
gcloud spanner databases ddl update mydb \
  --instance=my-spanner \
  --ddl='CREATE TABLE Orders (
    OrderId INT64 NOT NULL,
    UserId INT64 NOT NULL,
    Amount FLOAT64,
    CreatedAt TIMESTAMP NOT NULL OPTIONS (allow_commit_timestamp=true),
    FOREIGN KEY (UserId) REFERENCES Users (UserId)
  ) PRIMARY KEY (OrderId)'
```

### Using Spanner with Python

```python
from google.cloud import spanner

# Create client
client = spanner.Client()
instance = client.instance('my-spanner')
database = instance.database('mydb')

# Insert data
def insert_users(users):
    """Insert users with transaction."""
    with database.batch() as batch:
        batch.insert(
            table='Users',
            columns=('UserId', 'Name', 'Email', 'CreatedAt'),
            values=users
        )

# Insert with commit timestamp
import datetime
insert_users([
    (1, 'Alice', 'alice@example.com', spanner.COMMIT_TIMESTAMP),
    (2, 'Bob', 'bob@example.com', spanner.COMMIT_TIMESTAMP),
])

# Query data
def get_users():
    """Query users."""
    with database.snapshot() as snapshot:
        results = snapshot.execute_sql(
            'SELECT UserId, Name, Email FROM Users ORDER BY Name'
        )
        return [(row[0], row[1], row[2]) for row in results]

# Transaction
def transfer_amount(from_user, to_user, amount):
    """Transfer amount between users."""
    def update_balances(transaction):
        # Read current balances
        rows = list(transaction.execute_sql(
            'SELECT UserId, Balance FROM Accounts WHERE UserId IN (@user1, @user2)',
            params={'user1': from_user, 'user2': to_user},
            param_types={'user1': spanner.param_types.INT64, 
                        'user2': spanner.param_types.INT64}
        ))
        
        # Update balances
        transaction.update(
            table='Accounts',
            columns=('UserId', 'Balance'),
            values=[
                (from_user, rows[0][1] - amount),
                (to_user, rows[1][1] + amount)
            ]
        )
    
    database.run_in_transaction(update_balances)

# Interleaved tables (parent-child)
ddl_interleaved = """
CREATE TABLE Albums (
  SingerId INT64 NOT NULL,
  AlbumId INT64 NOT NULL,
  AlbumTitle STRING(100)
) PRIMARY KEY (SingerId, AlbumId),
  INTERLEAVE IN PARENT Singers ON DELETE CASCADE
"""
```

### Cloud Bigtable

NoSQL wide-column database for large analytical and operational workloads.

### Features

- **Low latency**: Single-digit millisecond
- **High throughput**: Millions of ops/sec
- **Horizontal scaling**: Petabyte-scale
- **HBase API**: Compatible with Apache HBase
- **Integration**: BigQuery, Dataflow, Dataproc

### Creating Bigtable Instance

```bash
# Create instance
gcloud bigtable instances create my-bigtable \
  --cluster=my-cluster \
  --cluster-zone=us-central1-a \
  --cluster-num-nodes=3 \
  --display-name="My Bigtable"

# Create table with column family
cbt -project=myproject -instance=my-bigtable createtable users
cbt -project=myproject -instance=my-bigtable createfamily users profile
cbt -project=myproject -instance=my-bigtable createfamily users metrics
```

### Using Bigtable with Python

```python
from google.cloud import bigtable
from google.cloud.bigtable import column_family, row_filters

# Create client
client = bigtable.Client(project='myproject', admin=True)
instance = client.instance('my-bigtable')

# Create table
table_id = 'users'
table = instance.table(table_id)

# Create column families
max_versions_rule = column_family.MaxVersionsGCRule(2)
column_family_id = 'profile'
column_families = {column_family_id: max_versions_rule}

if not table.exists():
    table.create(column_families=column_families)

# Write data
def write_user(user_id, name, email):
    """Write user data."""
    row_key = f"user#{user_id}".encode()
    row = table.direct_row(row_key)
    
    row.set_cell('profile', 'name', name)
    row.set_cell('profile', 'email', email)
    row.set_cell('metrics', 'login_count', str(0))
    
    row.commit()

# Read data
def read_user(user_id):
    """Read user data."""
    row_key = f"user#{user_id}".encode()
    row = table.read_row(row_key)
    
    if row:
        name = row.cells['profile']['name'][0].value.decode()
        email = row.cells['profile']['email'][0].value.decode()
        return {'name': name, 'email': email}
    return None

# Scan rows
def scan_users(start_key='user#', end_key='user#~'):
    """Scan user rows."""
    rows = table.read_rows(
        start_key=start_key.encode(),
        end_key=end_key.encode()
    )
    
    users = []
    for row in rows:
        users.append({
            'id': row.row_key.decode(),
            'name': row.cells['profile']['name'][0].value.decode(),
            'email': row.cells['profile']['email'][0].value.decode()
        })
    return users

# Increment counter
def increment_login_count(user_id):
    """Increment login counter."""
    row_key = f"user#{user_id}".encode()
    row = table.direct_row(row_key)
    row.increment_cell_value('metrics', 'login_count', 1)
    row.commit()
```

### Firestore

Serverless NoSQL document database.

### Modes

**Native Mode:**
- Serverless, automatic scaling
- Real-time updates
- Strong consistency
- ACID transactions
- Mobile/web SDK

**Datastore Mode:**
- Backwards compatible with Datastore
- Server applications
- Strong consistency
- ACID transactions

### Using Firestore

```python
from google.cloud import firestore

# Create client
db = firestore.Client()

# Add document
def add_user(user_id, data):
    """Add user document."""
    doc_ref = db.collection('users').document(user_id)
    doc_ref.set(data)

add_user('user1', {
    'name': 'Alice',
    'email': 'alice@example.com',
    'age': 30,
    'created': firestore.SERVER_TIMESTAMP
})

# Get document
def get_user(user_id):
    """Get user document."""
    doc_ref = db.collection('users').document(user_id)
    doc = doc_ref.get()
    
    if doc.exists:
        return doc.to_dict()
    return None

# Query
def get_adult_users():
    """Query users over 18."""
    users_ref = db.collection('users')
    query = users_ref.where('age', '>=', 18).order_by('age')
    
    return [doc.to_dict() for doc in query.stream()]

# Transaction
@firestore.transactional
def update_balance(transaction, user_ref, amount):
    """Update user balance in transaction."""
    snapshot = user_ref.get(transaction=transaction)
    current_balance = snapshot.get('balance')
    
    transaction.update(user_ref, {
        'balance': current_balance + amount
    })

# Real-time listener
def listen_to_user(user_id, callback):
    """Listen to user document changes."""
    doc_ref = db.collection('users').document(user_id)
    
    def on_snapshot(doc_snapshot, changes, read_time):
        for doc in doc_snapshot:
            callback(doc.to_dict())
    
    doc_watch = doc_ref.on_snapshot(on_snapshot)
    return doc_watch  # Call doc_watch.unsubscribe() to stop listening
```

### Memorystore

Fully managed in-memory data store (Redis and Memcached).

### Redis

```bash
# Create Redis instance
gcloud redis instances create my-redis \
  --size=1 \
  --region=us-central1 \
  --tier=basic \
  --redis-version=redis_7_0

# Create HA instance
gcloud redis instances create redis-ha \
  --size=5 \
  --region=us-central1 \
  --tier=standard \
  --redis-version=redis_7_0 \
  --replica-count=1

# Get instance details
gcloud redis instances describe my-redis --region=us-central1
```

**Python with Redis:**

```python
import redis

# Connect to Memorystore Redis
r = redis.StrictRedis(
    host='<REDIS_HOST>',
    port=6379,
    decode_responses=True
)

# Set value
r.set('user:1:name', 'Alice')
r.setex('session:abc123', 3600, 'user_data')  # Expire in 1 hour

# Get value
name = r.get('user:1:name')

# Hash operations
r.hset('user:1', mapping={'name': 'Alice', 'email': 'alice@example.com'})
user = r.hgetall('user:1')

# Lists
r.lpush('queue:tasks', 'task1', 'task2')
task = r.rpop('queue:tasks')

# Pub/Sub
pubsub = r.pubsub()
pubsub.subscribe('notifications')

for message in pubsub.listen():
    if message['type'] == 'message':
        print(message['data'])
```

### Database Comparison

| Database | Type | Scale | Consistency | Use Case |
|----------|------|-------|-------------|----------|
| **Cloud SQL** | Relational | Vertical | Strong | Traditional apps, OLTP |
| **Cloud Spanner** | Relational | Horizontal | Strong | Global apps, mission-critical |
| **Bigtable** | Wide-column | Horizontal | Eventual | Time-series, analytics, IoT |
| **Firestore** | Document | Horizontal | Strong | Mobile/web apps, real-time |
| **Memorystore** | In-memory | Vertical | Strong | Caching, sessions, real-time |

### Best Practices

1. **Choose the right database**: Match to workload requirements
2. **Enable automated backups**: Cloud SQL, Spanner
3. **Use read replicas**: For read-heavy workloads
4. **Implement connection pooling**: Reduce overhead
5. **Monitor performance**: Cloud Monitoring metrics
6. **Secure access**: Private IP, IAM, VPC Service Controls
7. **Use indexes wisely**: Optimize query performance
8. **Plan schema carefully**: Especially for Spanner and Bigtable
9. **Use caching**: Memorystore for frequently accessed data
10. **Test disaster recovery**: Regular backup/restore testing

GCP's database services provide flexible, scalable, and fully managed solutions for diverse data storage and processing needs.

---

## GCP - Serverless, Containers, and DevOps

# GCP - Serverless, Containers, and DevOps

GCP provides comprehensive serverless and container orchestration services, along with robust DevOps tools for building, deploying, and managing applications.

### Serverless Services Overview

### Comparison Matrix

| Service | Runtime | Max Duration | Concurrency | Scaling | State |
|---------|---------|--------------|-------------|---------|-------|
| **Cloud Functions** | Functions | 60 min | Per instance | Automatic | Stateless |
| **Cloud Run** | Containers | 60 min | 1-1000/instance | Automatic | Stateless |
| **App Engine** | App framework | Unlimited | Multiple | Automatic | Can be stateful |

### Cloud Functions Deep Dive

### Function Types

**HTTP Functions:**
```python
import functions_framework
from flask import Request, jsonify

@functions_framework.http
def api_endpoint(request: Request):
    """HTTP endpoint."""
    if request.method == 'POST':
        data = request.get_json()
        return jsonify({
            'status': 'success',
            'data': data
        }), 200
    
    return jsonify({'error': 'Method not allowed'}), 405
```

**Cloud Event Functions:**
```python
import functions_framework
from cloudevents.http import CloudEvent

@functions_framework.cloud_event
def process_storage(cloud_event: CloudEvent):
    """Triggered by Cloud Storage upload."""
    data = cloud_event.data
    
    bucket = data['bucket']
    name = data['name']
    
    print(f"File {name} uploaded to {bucket}")
    
    # Process file
    from google.cloud import storage
    client = storage.Client()
    bucket = client.bucket(bucket)
    blob = bucket.blob(name)
    content = blob.download_as_text()
    
    # Do something with content
    processed = content.upper()
    
    # Save result
    output_blob = bucket.blob(f"processed/{name}")
    output_blob.upload_from_string(processed)
```

**Pub/Sub Functions:**
```python
import base64
import json
import functions_framework

@functions_framework.cloud_event
def process_message(cloud_event):
    """Process Pub/Sub message."""
    # Decode message
    message_data = base64.b64decode(cloud_event.data["message"]["data"])
    message_dict = json.loads(message_data)
    
    print(f"Processing: {message_dict}")
    
    # Process message
    process_order(message_dict)

def process_order(order):
    """Process order data."""
    # Implementation
    pass
```

### Deployment Options

```bash
# Deploy HTTP function
gcloud functions deploy my-function \
  --gen2 \
  --runtime=python311 \
  --region=us-central1 \
  --source=. \
  --entry-point=api_endpoint \
  --trigger-http \
  --allow-unauthenticated \
  --max-instances=100 \
  --memory=512MB \
  --timeout=300s \
  --set-env-vars=ENV=production,DEBUG=false

# Deploy Storage trigger
gcloud functions deploy process-upload \
  --gen2 \
  --runtime=python311 \
  --region=us-central1 \
  --source=. \
  --entry-point=process_storage \
  --trigger-bucket=my-upload-bucket \
  --service-account=processor@project.iam.gserviceaccount.com

# Deploy Pub/Sub trigger
gcloud functions deploy process-messages \
  --gen2 \
  --runtime=python311 \
  --region=us-central1 \
  --source=. \
  --entry-point=process_message \
  --trigger-topic=orders \
  --retry
```

### Cloud Run Advanced

### Service Configuration

```yaml
# service.yaml
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: my-service
spec:
  template:
    metadata:
      annotations:
        autoscaling.knative.dev/minScale: "1"
        autoscaling.knative.dev/maxScale: "100"
        autoscaling.knative.dev/target: "70"
    spec:
      containerConcurrency: 80
      timeoutSeconds: 300
      serviceAccountName: my-service-sa@project.iam.gserviceaccount.com
      containers:
      - image: gcr.io/project/my-service:v1
        ports:
        - containerPort: 8080
        resources:
          limits:
            memory: 1Gi
            cpu: "2"
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: url
```

### Cloud Run with FastAPI

```python
# main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import uvicorn
import os

app = FastAPI()

class Item(BaseModel):
    id: int
    name: str
    price: float

@app.get("/")
def read_root():
    return {"Hello": "Cloud Run"}

@app.get("/items/{item_id}")
def read_item(item_id: int):
    # Fetch from database
    return {"item_id": item_id, "name": "Sample Item"}

@app.post("/items/")
def create_item(item: Item):
    # Save to database
    return item

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run(app, host="0.0.0.0", port=port)
```

```dockerfile
# Dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD exec uvicorn main:app --host 0.0.0.0 --port $PORT
```

```bash
# Deploy to Cloud Run
gcloud run deploy my-api \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --cpu 2 \
  --memory 1Gi \
  --min-instances 1 \
  --max-instances 10 \
  --concurrency 80 \
  --set-env-vars "ENV=production" \
  --set-secrets "DB_PASSWORD=db-password:latest" \
  --vpc-connector my-connector \
  --ingress all
```

### Cloud Run Jobs

Batch processing workflows:

```bash
# Deploy job
gcloud run jobs create data-processor \
  --image gcr.io/project/processor:v1 \
  --region us-central1 \
  --memory 2Gi \
  --cpu 2 \
  --max-retries 3 \
  --task-timeout 1h \
  --set-env-vars "MODE=batch"

# Execute job
gcloud run jobs execute data-processor --region us-central1

# Schedule with Cloud Scheduler
gcloud scheduler jobs create http process-daily \
  --location us-central1 \
  --schedule "0 2 * * *" \
  --uri "https://us-central1-run.googleapis.com/apis/run.googleapis.com/v1/namespaces/PROJECT_ID/jobs/data-processor:run" \
  --http-method POST \
  --oauth-service-account-email invoker@project.iam.gserviceaccount.com
```

### Google Kubernetes Engine (GKE) Advanced

### Autopilot vs Standard

**Autopilot:**
- Fully managed node and cluster operations
- Optimized resource allocation
- Per-pod billing
- Pre-configured best practices
- Limited node customization

**Standard:**
- Full control over nodes
- Custom machine types
- Node pools with different configs
- Per-node billing
- More flexibility

### Creating Production GKE Cluster

```bash
# Standard cluster with multiple node pools
gcloud container clusters create production-cluster \
  --region us-central1 \
  --num-nodes 1 \
  --machine-type n2-standard-4 \
  --disk-size 100 \
  --disk-type pd-ssd \
  --enable-autoscaling \
  --min-nodes 1 \
  --max-nodes 10 \
  --enable-autorepair \
  --enable-autoupgrade \
  --maintenance-window-start "2023-01-01T00:00:00Z" \
  --maintenance-window-duration 4h \
  --maintenance-window-recurrence "FREQ=WEEKLY;BYDAY=SU" \
  --enable-stackdriver-kubernetes \
  --enable-ip-alias \
  --network my-vpc \
  --subnetwork my-subnet \
  --cluster-secondary-range-name pods \
  --services-secondary-range-name services \
  --enable-shielded-nodes \
  --shielded-secure-boot \
  --shielded-integrity-monitoring \
  --workload-pool=PROJECT.svc.id.goog \
  --enable-network-policy \
  --addons HorizontalPodAutoscaling,HttpLoadBalancing,GcePersistentDiskCsiDriver

# Add GPU node pool
gcloud container node-pools create gpu-pool \
  --cluster production-cluster \
  --region us-central1 \
  --machine-type n1-standard-4 \
  --accelerator type=nvidia-tesla-t4,count=1 \
  --num-nodes 0 \
  --min-nodes 0 \
  --max-nodes 5 \
  --enable-autoscaling \
  --node-taints nvidia.com/gpu=present:NoSchedule
```

### Deploying Application on GKE

```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web-app
  labels:
    app: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      serviceAccountName: web-app-sa
      containers:
      - name: web
        image: gcr.io/project/web-app:v1
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 5
        env:
        - name: ENV
          value: "production"
        - name: DB_HOST
          valueFrom:
            configMapKeyRef:
              name: app-config
              key: db_host
        - name: DB_PASSWORD
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: password
---
apiVersion: v1
kind: Service
metadata:
  name: web-service
spec:
  type: LoadBalancer
  selector:
    app: web
  ports:
  - port: 80
    targetPort: 8080
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: web-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: web-app
  minReplicas: 3
  maxReplicas: 100
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

```bash
# Apply configuration
kubectl apply -f deployment.yaml
```

### GKE Workload Identity

Link Kubernetes service accounts to GCP service accounts:

```bash
# Create GCP service account
gcloud iam service-accounts create web-app-sa \
  --display-name "Web App Service Account"

# Grant permissions
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member "serviceAccount:web-app-sa@PROJECT_ID.iam.gserviceaccount.com" \
  --role "roles/storage.objectViewer"

# Allow Kubernetes SA to impersonate GCP SA
gcloud iam service-accounts add-iam-policy-binding \
  web-app-sa@PROJECT_ID.iam.gserviceaccount.com \
  --role roles/iam.workloadIdentityUser \
  --member "serviceAccount:PROJECT_ID.svc.id.goog[default/web-app-sa]"

# Annotate Kubernetes service account
kubectl annotate serviceaccount web-app-sa \
  iam.gke.io/gcp-service-account=web-app-sa@PROJECT_ID.iam.gserviceaccount.com
```

### Cloud Build

CI/CD service for building containers and deploying applications.

### Cloud Build Configuration

```yaml
# cloudbuild.yaml
steps:
# Build container
- name: 'gcr.io/cloud-builders/docker'
  args: ['build', '-t', 'gcr.io/$PROJECT_ID/myapp:$SHORT_SHA', '.']

# Run tests
- name: 'gcr.io/$PROJECT_ID/myapp:$SHORT_SHA'
  entrypoint: 'python'
  args: ['-m', 'pytest', 'tests/']

# Push to registry
- name: 'gcr.io/cloud-builders/docker'
  args: ['push', 'gcr.io/$PROJECT_ID/myapp:$SHORT_SHA']

# Deploy to Cloud Run
- name: 'gcr.io/cloud-builders/gcloud'
  args:
  - 'run'
  - 'deploy'
  - 'myapp'
  - '--image=gcr.io/$PROJECT_ID/myapp:$SHORT_SHA'
  - '--region=us-central1'
  - '--platform=managed'
  - '--allow-unauthenticated'

# Deploy to GKE
- name: 'gcr.io/cloud-builders/kubectl'
  args:
  - 'set'
  - 'image'
  - 'deployment/myapp'
  - 'myapp=gcr.io/$PROJECT_ID/myapp:$SHORT_SHA'
  env:
  - 'CLOUDSDK_COMPUTE_REGION=us-central1'
  - 'CLOUDSDK_CONTAINER_CLUSTER=production-cluster'

images:
- 'gcr.io/$PROJECT_ID/myapp:$SHORT_SHA'
- 'gcr.io/$PROJECT_ID/myapp:latest'

options:
  machineType: 'N1_HIGHCPU_8'
  logging: CLOUD_LOGGING_ONLY

timeout: 1200s
```

```bash
# Trigger build manually
gcloud builds submit --config cloudbuild.yaml

# Create trigger from GitHub
gcloud builds triggers create github \
  --name=myapp-trigger \
  --repo-name=myrepo \
  --repo-owner=myorg \
  --branch-pattern="^main$" \
  --build-config=cloudbuild.yaml
```

### Artifact Registry

Store and manage container images and artifacts.

```bash
# Create repository
gcloud artifacts repositories create my-repo \
  --repository-format=docker \
  --location=us-central1 \
  --description="Docker repository"

# Configure docker authentication
gcloud auth configure-docker us-central1-docker.pkg.dev

# Tag and push image
docker tag myapp:v1 us-central1-docker.pkg.dev/PROJECT/my-repo/myapp:v1
docker push us-central1-docker.pkg.dev/PROJECT/my-repo/myapp:v1
```

### Binary Authorization

Enforce deployment policies for container images.

```bash
# Create policy
cat > policy.yaml << EOF
admissionWhitelistPatterns:
- namePattern: gcr.io/google_containers/*
- namePattern: gcr.io/google-containers/*
defaultAdmissionRule:
  requireAttestationsBy:
  - projects/PROJECT/attestors/prod-attestor
  enforcementMode: ENFORCED_BLOCK_AND_AUDIT_LOG
name: projects/PROJECT/policy
EOF

# Apply policy
gcloud container binauthz policy import policy.yaml
```

### Best Practices

### Serverless
1. **Design for statelessness**: Store state externally
2. **Use environment variables**: For configuration
3. **Implement health checks**: Readiness and liveness
4. **Set appropriate timeouts**: Balance cost and functionality
5. **Use concurrency wisely**: Optimize for your workload

### Containers
1. **Use minimal base images**: Reduce attack surface
2. **Scan for vulnerabilities**: Use Container Analysis
3. **Implement resource limits**: Prevent resource exhaustion
4. **Use health and readiness probes**: Ensure availability
5. **Enable autoscaling**: Handle traffic variations

### DevOps
1. **Automate everything**: Build, test, deploy
2. **version control configuration**: GitOps approach
3. **Implement blue-green deployments**: Zero-downtime updates
4. **Monitor and alert**: Track key metrics
5. **Practice disaster recovery**: Regular backup and restore testing

GCP's serverless and container services provide powerful, flexible options for deploying modern cloud applications with robust DevOps tooling for automation and management.

---

## GCP - Security, IAM, and Compliance

# GCP - Security, IAM, and Compliance

GCP provides comprehensive security services and features to protect your data, applications, and infrastructure with defense-in-depth approach.

### Identity and Access Management (IAM)

### IAM Model

**Who + What + Which Resource**

- **Who (Identity)**: User, service account, group, domain
- **What (Role)**: Collection of permissions
- **Which Resource**: Project, folder, organization, specific resource

### Role Types

**Primitive Roles** (Legacy, avoid in production):
- **Owner**: Full access, billing, IAM management
- **Editor**: Modify access, cannot manage IAM/billing
- **Viewer**: Read-only access

**Predefined Roles**:
Fine-grained, service-specific roles managed by Google.

```bash
# List predefined roles for a service
gcloud iam roles list --filter="name:roles/compute.*"

# View role permissions
gcloud iam roles describe roles/compute.instanceAdmin.v1
```

**Custom Roles**:
Create roles with specific permissions.

```bash
# Create custom role
gcloud iam roles create customComputeRole \
  --project=PROJECT_ID \
  --title="Custom Compute Role" \
  --description="Custom role for compute operations" \
  --permissions=compute.instances.get,compute.instances.list,compute.instances.start,compute.instances.stop \
  --stage=ALPHA

# Update custom role
gcloud iam roles update customComputeRole \
  --project=PROJECT_ID \
  --add-permissions=compute.instances.reset

# Delete custom role
gcloud iam roles delete customComputeRole --project=PROJECT_ID
```

### Granting IAM Permissions

```bash
# Grant role at project level
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member=user:alice@example.com \
  --role=roles/compute.instanceAdmin.v1

# Grant role to service account
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member=serviceAccount:myapp@PROJECT_ID.iam.gserviceaccount.com \
  --role=roles/storage.objectViewer

# Grant role to group
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member=group:developers@example.com \
  --role=roles/editor

# Grant role at resource level (bucket)
gsutil iam ch user:bob@example.com:objectViewer gs://my-bucket

# Remove binding
gcloud projects remove-iam-policy-binding PROJECT_ID \
  --member=user:alice@example.com \
  --role=roles/compute.instanceAdmin.v1
```

### Conditional IAM Policies

Grant temporary or conditional access:

```bash
# Grant access with expiration condition
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member=user:contractor@example.com \
  --role=roles/compute.viewer \
  --condition='expression=request.time < timestamp("2025-12-31T23:59:59Z"),title=Expires end of 2025'

# Grant access based on resource tag
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member=user:alice@example.com \
  --role=roles/compute.instanceAdmin.v1 \
  --condition='expression=resource.matchTag("environment", "development"),title=Dev environment only'
```

### Policy Troubleshooter

```bash
# Check if user has permission
gcloud policy-troubleshoot iam PROJECT_ID \
  --principal-email=alice@example.com \
  --permission=compute.instances.create \
  --resource=//compute.googleapis.com/projects/PROJECT_ID
```

### Service Accounts

Machine accounts for applications and services.

### Creating Service Accounts

```bash
# Create service account
gcloud iam service-accounts create app-backend \
  --display-name="Application Backend Service Account" \
  --description="Service account for backend application"

# Grant permissions to service account
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member=serviceAccount:app-backend@PROJECT_ID.iam.gserviceaccount.com \
  --role=roles/storage.objectAdmin

# Grant user permission to impersonate service account
gcloud iam service-accounts add-iam-policy-binding \
  app-backend@PROJECT_ID.iam.gserviceaccount.com \
  --member=user:developer@example.com \
  --role=roles/iam.serviceAccountUser

# Create and download key (avoid if possible)
gcloud iam service-accounts keys create key.json \
  --iam-account=app-backend@PROJECT_ID.iam.gserviceaccount.com
```

### Service Account Best Practices

**Do:**
- Use Workload Identity for GKE
- Use service account impersonation
- Rotate keys regularly (if using keys)
- Use short-lived credentials
- Grant minimum permissions

**Don't:**
- Download service account keys (use alternatives)
- Share keys between environments
- Grant primitive roles
- Use default service accounts

### Service Account Impersonation

```bash
# Impersonate service account for one command
gcloud compute instances list \
  --impersonate-service-account=app-backend@PROJECT_ID.iam.gserviceaccount.com

# Set default
gcloud config set auth/impersonate_service_account \
  app-backend@PROJECT_ID.iam.gserviceaccount.com
```

### Short-Lived Credentials

```python
from google.auth import impersonated_credentials
from google.auth.transport import requests
from google.cloud import storage

# Target service account to impersonate
target_scopes = ['https://www.googleapis.com/auth/cloud-platform']
target_service_account = 'target-sa@project.iam.gserviceaccount.com'

# Get credentials
credentials = impersonated_credentials.Credentials(
    source_credentials=source_credentials,
    target_principal=target_service_account,
    target_scopes=target_scopes,
    lifetime=3600  # 1 hour
)

# Use credentials
client = storage.Client(credentials=credentials)
buckets = list(client.list_buckets())
```

### Cloud KMS (Key Management Service)

Manage cryptographic keys for encryption.

### Creating Keys

```bash
# Create key ring
gcloud kms keyrings create my-keyring \
  --location=us-central1

# Create symmetric encryption key
gcloud kms keys create my-key \
  --location=us-central1 \
  --keyring=my-keyring \
  --purpose=encryption

# Create asymmetric signing key
gcloud kms keys create signing-key \
  --location=us-central1 \
  --keyring=my-keyring \
  --purpose=asymmetric-signing \
  --default-algorithm=rsa-sign-pss-2048-sha256

# Create key version
gcloud kms keys versions create \
  --location=us-central1 \
  --keyring=my-keyring \
  --key=my-key
```

### Encrypting and Decrypting

```bash
# Encrypt file
gcloud kms encrypt \
  --location=us-central1 \
  --keyring=my-keyring \
  --key=my-key \
  --plaintext-file=secret.txt \
  --ciphertext-file=secret.txt.enc

# Decrypt file
gcloud kms decrypt \
  --location=us-central1 \
  --keyring=my-keyring \
  --key=my-key \
  --ciphertext-file=secret.txt.enc \
  --plaintext-file=decrypted.txt
```

### Using KMS in Python

```python
from google.cloud import kms

def encrypt_data(project_id, location, keyring, key_name, plaintext):
    """Encrypt data using KMS."""
    client = kms.KeyManagementServiceClient()
    
    key_name = client.crypto_key_path(project_id, location, keyring, key_name)
    
    # Convert plaintext to bytes
    plaintext_bytes = plaintext.encode('utf-8')
    
    # Encrypt
    response = client.encrypt(
        request={'name': key_name, 'plaintext': plaintext_bytes}
    )
    
    return response.ciphertext

def decrypt_data(project_id, location, keyring, key_name, ciphertext):
    """Decrypt data using KMS."""
    client = kms.KeyManagementServiceClient()
    
    key_name = client.crypto_key_path(project_id, location, keyring, key_name)
    
    # Decrypt
    response = client.decrypt(
        request={'name': key_name, 'ciphertext': ciphertext}
    )
    
    return response.plaintext.decode('utf-8')
```

### Automatic Key Rotation

```bash
# Set rotation period (90 days)
gcloud kms keys update my-key \
  --location=us-central1 \
  --keyring=my-keyring \
  --rotation-period=90d \
  --next-rotation-time=2025-01-01T00:00:00Z
```

### Secret Manager

Store and manage sensitive information.

```bash
# Create secret
gcloud secrets create db-password \
  --replication-policy=automatic

# Add secret version
echo -n "super-secret-password" | \
  gcloud secrets versions add db-password --data-file=-

# Access secret
gcloud secrets versions access latest --secret=db-password

# Grant access to service account
gcloud secrets add-iam-policy-binding db-password \
  --member=serviceAccount:app@PROJECT_ID.iam.gserviceaccount.com \
  --role=roles/secretmanager.secretAccessor
```

### Python Secret Manager Client

```python
from google.cloud import secretmanager

def access_secret(project_id, secret_id, version_id="latest"):
    """Access secret from Secret Manager."""
    client = secretmanager.SecretManagerServiceClient()
    
    name = f"projects/{project_id}/secrets/{secret_id}/versions/{version_id}"
    response = client.access_secret_version(request={"name": name})
    
    return response.payload.data.decode('UTF-8')

def create_secret(project_id, secret_id, secret_data):
    """Create new secret."""
    client = secretmanager.SecretManagerServiceClient()
    
    parent = f"projects/{project_id}"
    
    # Create secret
    secret = client.create_secret(
        request={
            "parent": parent,
            "secret_id": secret_id,
            "secret": {"replication": {"automatic": {}}},
        }
    )
    
    # Add version
    response = client.add_secret_version(
        request={
            "parent": secret.name,
            "payload": {"data": secret_data.encode('UTF-8')},
        }
    )
    
    return response

# Usage
db_password = access_secret("my-project", "db-password")
```

### VPC Service Controls

Create security perimeters around GCP resources.

```bash
# Create access policy
gcloud access-context-manager policies create \
  --organization=ORG_ID \
  --title="My Access Policy"

# Create access level
gcloud access-context-manager levels create high_trust_level \
  --policy=POLICY_ID \
  --basic-level-spec=conditions.yaml

# conditions.yaml
cat > conditions.yaml << EOF
- ipSubnetworks:
  - 192.0.2.0/24
  members:
  - user:alice@example.com
  regions:
  - US
EOF

# Create service perimeter
gcloud access-context-manager perimeters create production_perimeter \
  --policy=POLICY_ID \
  --title="Production Perimeter" \
  --resources=projects/123,projects/456 \
  --restricted-services=storage.googleapis.com,bigquery.googleapis.com \
  --access-levels=high_trust_level
```

### Security Command Center

Centralized security and risk management.

**Features:**
- Asset discovery and inventory
- Vulnerability scanning
- Threat detection
- Compliance monitoring
- Security Health Analytics
- Web Security Scanner

```bash
# List findings
gcloud scc findings list ORG_ID

# Create notification config
gcloud scc notifications create my-notifications \
  --organization=ORG_ID \
  --pubsub-topic=projects/PROJECT_ID/topics/security-findings \
  --filter="state=\"ACTIVE\""
```

### Cloud Armor

DDoS protection and WAF (Web Application Firewall).

```bash
# Create security policy
gcloud compute security-policies create web-policy \
  --description="Security policy for web applications"

# Block specific countries
gcloud compute security-policies rules create 1000 \
  --security-policy=web-policy \
  --expression="origin.region_code == 'CN' || origin.region_code == 'RU'" \
  --action="deny-403" \
  --description="Block specific countries"

# Rate limiting
gcloud compute security-policies rules create 2000 \
  --security-policy=web-policy \
  --expression="true" \
  --action="rate-based-ban" \
  --rate-limit-threshold-count=100 \
  --rate-limit-threshold-interval-sec=60 \
  --ban-duration-sec=600 \
  --enforce-on-key=IP \
  --description="Rate limit: 100 requests per minute"

# SQL injection protection
gcloud compute security-policies rules create 3000 \
  --security-policy=web-policy \
  --expression="evaluatePreconfiguredExpr('sqli-stable')" \
  --action="deny-403" \
  --description="SQL injection protection"

# XSS protection
gcloud compute security-policies rules create 4000 \
  --security-policy=web-policy \
  --expression="evaluatePreconfiguredExpr('xss-stable')" \
  --action="deny-403" \
  --description="XSS protection"

# Attach to backend service
gcloud compute backend-services update web-backend \
  --security-policy=web-policy \
  --global
```

### Binary Authorization

Ensure only trusted container images are deployed.

```bash
# Create attestor
gcloud container binauthz attestors create prod-attestor \
  --attestation-authority-note=prod-note \
  --attestation-authority-note-project=PROJECT_ID

# Enable on GKE cluster
gcloud container clusters update my-cluster \
  --enable-binauthz \
  --zone=us-central1-a
```

### Cloud Audit Logs

Track who did what, where, and when.

**Log Types:**
- **Admin Activity**: Configuration changes (always enabled)
- **Data Access**: Read/write operations (must enable)
- **System Events**: GCP system operations
- **Policy Denied**: Access denials

```bash
# Enable Data Access logs
cat > audit-config.yaml << EOF
auditConfigs:
- auditLogConfigs:
  - logType: ADMIN_READ
  - logType: DATA_READ
  - logType: DATA_WRITE
  service: storage.googleapis.com
EOF

# Apply configuration
gcloud projects set-iam-policy PROJECT_ID audit-config.yaml

# Query logs
gcloud logging read "resource.type=gcs_bucket AND protoPayload.methodName=storage.objects.get" \
  --limit 50 \
  --format json
```

### Compliance and Certifications

GCP compliance certifications:
- **ISO 27001, 27017, 27018**
- **SOC 2/3**
- **PCI DSS**
- **HIPAA**
- **FedRAMP** (Moderate, High)
- **GDPR** compliant
- **CSA STAR**

### Compliance resources
```bash
# Access Transparency logs (Premium feature)
gcloud logging read "logName:\"cloudaudit.googleapis.com%2Faccess_transparency\""

# Assured Workloads (for regulated workloads)
# Create workload
gcloud assured workloads create \
  --compliance-regime=FEDRAMP_HIGH \
  --display-name="FedRAMP High Workload" \
  --location=us-central1 \
  --organization=ORG_ID
```

### Security Best Practices

1. **Principle of least privilege**: Grant minimum necessary permissions
2. **Use service accounts**: Not user accounts for applications
3. **Enable MFA**: Multi-factor authentication for all users
4. **Rotate keys regularly**: Service account keys and KMS keys
5. **Enable audit logging**: Track all activity
6. **Use VPC Service Controls**: Protect sensitive data
7. **Encrypt data**: At rest and in transit
8. **Scan for vulnerabilities**: Container images and dependencies
9. **Implement Cloud Armor**: Protect public-facing apps
10. **Monitor continuously**: Security Command Center, Cloud Monitoring

GCP provides comprehensive security services and features to protect your cloud resources with defense-in-depth approach, enabling you to meet stringent security and compliance requirements.

---

## GCP - AI/ML and Data Analytics

# GCP - AI/ML and Data Analytics

GCP offers a comprehensive suite of AI, machine learning, and big data services, leveraging Google's expertise in data processing and artificial intelligence.

### Vertex AI

Unified platform for building, deploying, and managing ML models.

### Vertex AI Features

- **AutoML**: Train custom models without code
- **Custom Training**: Use your own ML framework
- **Prediction**: Deploy models for inference
- **Pipelines**: Orchestrate ML workflows
- **Feature Store**: Centralized feature  management
- **Model Monitoring**: Track model performance
- **Experiments**: Track and compare training runs

### AutoML Training

```python
from google.cloud import aiplatform

# Initialize
aiplatform.init(project='my-project', location='us-central1')

# Create dataset
dataset = aiplatform.TabularDataset.create(
    display_name="customer-churn",
    gcs_source=['gs://my-bucket/data/train.csv']
)

# Train AutoML model
job = aiplatform.AutoMLTabularTrainingJob(
    display_name="churn-prediction",
    optimization_prediction_type="classification",
    optimization_objective="minimize-log-loss"
)

model = job.run(
    dataset=dataset,
    target_column="churned",
    training_fraction_split=0.8,
    validation_fraction_split=0.1,
    test_fraction_split=0.1,
    budget_milli_node_hours=1000,
    model_display_name="churn-model-v1"
)
```

### Custom Training with TensorFlow

```python
from google.cloud import aiplatform
from google.cloud.aiplatform import gapic

# Define training script
training_script = """
import tensorflow as tf
from google.cloud import storage

def create_model():
    model = tf.keras.Sequential([
        tf.keras.layers.Dense(128, activation='relu', input_shape=(10,)),
        tf.keras.layers.Dropout(0.2),
        tf.keras.layers.Dense(64, activation='relu'),
        tf.keras.layers.Dense(1, activation='sigmoid')
    ])
    model.compile(
        optimizer='adam',
        loss='binary_crossentropy',
        metrics=['accuracy']
    )
    return model

def train_model(x_train, y_train):
    model = create_model()
    model.fit(x_train, y_train, epochs=50, batch_size=32, validation_split=0.2)
    return model

if __name__ == '__main__':
    # Load data, train model
    # Save to Cloud Storage
    pass
"""

# Create custom training job
job = aiplatform.CustomTrainingJob(
    display_name="custom-training",
    script_path="trainer/task.py",
    container_uri="gcr.io/cloud-aiplatform/training/tf-cpu.2-11:latest",
    requirements=["tensorflow==2.11.0", "pandas", "scikit-learn"],
    model_serving_container_image_uri="gcr.io/cloud-aiplatform/prediction/tf2-cpu.2-11:latest"
)

model = job.run(
    dataset=dataset,
    model_display_name="custom-model-v1",
    machine_type="n1-standard-4",
    accelerator_type="NVIDIA_TESLA_T4",
    accelerator_count=1,
    replica_count=1
)
```

### Model Deployment

```python
# Deploy model to endpoint
endpoint = aiplatform.Endpoint.create(display_name="churn-endpoint")

model.deploy(
    endpoint=endpoint,
    deployed_model_display_name="churn-v1",
    machine_type="n1-standard-2",
    min_replica_count=1,
    max_replica_count=10,
    traffic_percentage=100
)

# Make predictions
instances = [
    [0.5, 0.3, 0.8, 0.2, 0.1, 0.7, 0.4, 0.6, 0.9, 0.3],
    [0.2, 0.8, 0.1, 0.9, 0.4, 0.3, 0.7, 0.2, 0.5, 0.6]
]

predictions = endpoint.predict(instances=instances)
print(predictions.predictions)
```

### Vertex AI Pipelines

```python
from kfp.v2 import dsl
from kfp.v2.dsl import component, pipeline, Input, Output, Dataset, Model
from google.cloud import aiplatform

@component(
    packages_to_install=["pandas", "scikit-learn"]
)
def prepare_data(
    input_data: Input[Dataset],
    train_data: Output[Dataset],
    test_data: Output[Dataset]
):
    import pandas as pd
    from sklearn.model_selection import train_test_split
    
    df = pd.read_csv(input_data.path)
    train, test = train_test_split(df, test_size=0.2)
    
    train.to_csv(train_data.path, index=False)
    test.to_csv(test_data.path, index=False)

@component(
    packages_to_install=["pandas", "scikit-learn", "joblib"]
)
def train_model(
    train_data: Input[Dataset],
    model: Output[Model]
):
    import pandas as pd
    from sklearn.ensemble import RandomForestClassifier
    import joblib
    
    df = pd.read_csv(train_data.path)
    X = df.drop('target', axis=1)
    y = df['target']
    
    clf = RandomForestClassifier(n_estimators=100)
    clf.fit(X, y)
    
    joblib.dump(clf, model.path)

@pipeline(name="ml-pipeline")
def ml_pipeline(project: str, input_data_path: str):
    prepare_task = prepare_data(input_data=input_data_path)
    train_task = train_model(train_data=prepare_task.outputs['train_data'])

# Compile and run pipeline
from kfp.v2 import compiler

compiler.Compiler().compile(
    pipeline_func=ml_pipeline,
    package_path='pipeline.json'
)

# Run pipeline
job = aiplatform.PipelineJob(
    display_name="ml-pipeline-run",
    template_path="pipeline.json",
    parameter_values={
        'project': 'my-project',
        'input_data_path': 'gs://my-bucket/data/input.csv'
    }
)

job.run()
```

### Pre-trained AI APIs

### Vision API

```python
from google.cloud import vision

client = vision.ImageAnnotatorClient()

# Analyze image from Cloud Storage
image = vision.Image()
image.source.image_uri = 'gs://my-bucket/image.jpg'

# Label detection
response = client.label_detection(image=image)
labels = response.label_annotations

for label in labels:
    print(f'{label.description}: {label.score:.2%}')

# Text detection (OCR)
response = client.text_detection(image=image)
texts = response.text_annotations

if texts:
    print(f'Detected text: {texts[0].description}')

# Face detection
response = client.face_detection(image=image)
faces = response.face_annotations

for face in faces:
    print(f'Joy likelihood: {face.joy_likelihood.name}')
    print(f'Sorrow likelihood: {face.sorrow_likelihood.name}')

# Safe search detection
response = client.safe_search_detection(image=image)
safe = response.safe_search_annotation

print(f'Adult: {safe.adult.name}')
print(f'Violence: {safe.violence.name}')
```

### Natural Language API

```python
from google.cloud import language_v1

client = language_v1.LanguageServiceClient()

text = "Google Cloud Platform is an awesome cloud provider with great AI services!"

document = language_v1.Document(
    content=text,
    type_=language_v1.Document.Type.PLAIN_TEXT
)

# Sentiment analysis
sentiment = client.analyze_sentiment(
    request={'document': document}
).document_sentiment

print(f'Score: {sentiment.score}')  # -1.0 to 1.0
print(f'Magnitude: {sentiment.magnitude}')

# Entity analysis
response = client.analyze_entities(
    request={'document': document}
)

for entity in response.entities:
    print(f'Name: {entity.name}')
    print(f'Type: {entity.type_.name}')
    print(f'Salience: {entity.salience}')

# Syntax analysis
response = client.analyze_syntax(
    request={'document': document}
)

for token in response.tokens:
    print(f'{token.text.content}: {token.part_of_speech.tag.name}')
```

### Translation API

```python
from google.cloud import translate_v2 as translate

client = translate.Client()

# Translate text
text = "Hello, how are you?"
target = 'es'

result = client.translate(text, target_language=target)

print(f'Text: {result["input"]}')
print(f'Translation: {result["translatedText"]}')
print(f'Detected language: {result["detectedSourceLanguage"]}')

# Detect language
result = client.detect_language("Bonjour tout le monde")
print(f'Language: {result["language"]}')
print(f'Confidence: {result["confidence"]}')

# List supported languages
languages = client.get_languages()
for language in languages:
    print(f'{language["name"]}: {language["language"]}')
```

### Speech-to-Text API

```python
from google.cloud import speech

client = speech.SpeechClient()

# Audio from Cloud Storage
audio = speech.RecognitionAudio(
    uri='gs://my-bucket/audio.wav'
)

config = speech.RecognitionConfig(
    encoding=speech.RecognitionConfig.AudioEncoding.LINEAR16,
    sample_rate_hertz=16000,
    language_code='en-US',
    enable_automatic_punctuation=True
)

# Synchronous recognition (< 1 minute)
response = client.recognize(config=config, audio=audio)

for result in response.results:
    print(f'Transcript: {result.alternatives[0].transcript}')
    print(f'Confidence: {result.alternatives[0].confidence}')

# Long audio recognition (> 1 minute)
operation = client.long_running_recognize(config=config, audio=audio)
response = operation.result(timeout=300)

for result in response.results:
    print(f'Transcript: {result.alternatives[0].transcript}')
```

### BigQuery

Serverless, highly scalable data warehouse.

### BigQuery Features

- **Petabyte-scale**: Handle massive datasets
- **Serverless**: No infrastructure management
- **SQL interface**: Standard SQL queries
- **Columnar storage**: Fast analytical queries
- **Real-time analysis**: Streaming inserts
- **ML integration**: BigQuery ML
- **Data sharing**: Analytics Hub

### Creating and Querying Tables

```bash
# Create dataset
bq mk --dataset --location=US my_dataset

# Create table from CSV
bq load \
  --source_format=CSV \
  --skip_leading_rows=1 \
  my_dataset.customers \
  gs://my-bucket/customers.csv \
  customer_id:INTEGER,name:STRING,email:STRING,country:STRING

# Query table
bq query --use_legacy_sql=false \
'SELECT country, COUNT(*) as customer_count
FROM `my-project.my_dataset.customers`
GROUP BY country
ORDER BY customer_count DESC
LIMIT 10'
```

### Python Client

```python
from google.cloud import bigquery

client = bigquery.Client()

# Run query
query = """
    SELECT
        name,
        COUNT(*) as count
    FROM `bigquery-public-data.usa_names.usa_1910_2013`
    WHERE state = 'TX'
    GROUP BY name
    ORDER BY count DESC
    LIMIT 20
"""

query_job = client.query(query)
results = query_job.result()

for row in results:
    print(f"{row.name}: {row.count}")

# Insert data
table_id = "my-project.my_dataset.my_table"
rows_to_insert = [
    {"name": "Alice", "age": 30, "city": "New York"},
    {"name": "Bob", "age": 25, "city": "San Francisco"}
]

errors = client.insert_rows_json(table_id, rows_to_insert)
if errors == []:
    print("New rows added.")
else:
    print(f"Errors: {errors}")

# Create table
schema = [
    bigquery.SchemaField("name", "STRING", mode="REQUIRED"),
    bigquery.SchemaField("age", "INTEGER", mode="REQUIRED"),
    bigquery.SchemaField("email", "STRING", mode="NULLABLE")
]

table = bigquery.Table(table_id, schema=schema)
table = client.create_table(table)

# Load from CSV
job_config = bigquery.LoadJobConfig(
    source_format=bigquery.SourceFormat.CSV,
    skip_leading_rows=1,
    autodetect=True
)

uri = "gs://my-bucket/data.csv"
load_job = client.load_table_from_uri(
    uri, table_id, job_config=job_config
)

load_job.result()  # Wait for completion
```

### BigQuery ML

```sql
-- Create model
CREATE OR REPLACE MODEL `my_dataset.churn_model`
OPTIONS(
  model_type='logistic_reg',
  input_label_cols=['churned']
) AS
SELECT
  age,
  tenure,
  monthly_charges,
  total_charges,
  churned
FROM
  `my_dataset.customers`;

-- Evaluate model
SELECT
  *
FROM
  ML.EVALUATE(MODEL `my_dataset.churn_model`,
    (
      SELECT
        age,
        tenure,
        monthly_charges,
        total_charges,
        churned
      FROM
        `my_dataset.test_data`
    )
  );

-- Make predictions
SELECT
  customer_id,
  predicted_churned,
  predicted_churned_probs
FROM
  ML.PREDICT(MODEL `my_dataset.churn_model`,
    (
      SELECT
        customer_id,
        age,
        tenure,
        monthly_charges,
        total_charges
      FROM
        `my_dataset.new_customers`
    )
  );
```

### Dataflow

Unified stream and batch data processing (Apache Beam).

```python
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions

# Define pipeline
def run_pipeline():
    pipeline_options = PipelineOptions(
        project='my-project',
        runner='DataflowRunner',
        region='us-central1',
        staging_location='gs://my-bucket/staging',
        temp_location='gs://my-bucket/temp'
    )
    
    with beam.Pipeline(options=pipeline_options) as p:
        (p
         | 'Read' >> beam.io.ReadFromText('gs://my-bucket/input.txt')
         | 'Split' >> beam.FlatMap(lambda line: line.split())
         | 'PairWithOne' >> beam.Map(lambda word: (word, 1))
         | 'GroupAndSum' >> beam.CombinePerKey(sum)
         | 'Format' >> beam.Map(lambda kv: f'{kv[0]}: {kv[1]}')
         | 'Write' >> beam.io.WriteToText('gs://my-bucket/output.txt')
        )

run_pipeline()
```

### Pub/Sub

Real-time messaging service.

```python
from google.cloud import pubsub_v1
import json

# Publisher
publisher = pubsub_v1.PublisherClient()
topic_path = publisher.topic_path('my-project', 'my-topic')

data = json.dumps({"user_id": 123, "action": "login"})
future = publisher.publish(topic_path, data.encode('utf-8'), username='alice')
print(f'Published message ID: {future.result()}')

# Subscriber
from concurrent.futures import TimeoutError

subscriber = pubsub_v1.SubscriberClient()
subscription_path = subscriber.subscription_path('my-project', 'my-subscription')

def callback(message):
    print(f'Received: {message.data.decode()}')
    message.ack()

streaming_pull_future = subscriber.subscribe(subscription_path, callback=callback)

try:
    streaming_pull_future.result(timeout=60)
except TimeoutError:
    streaming_pull_future.cancel()
```

### Best Practices

1. **Use AutoML for quick prototyping**: Then optimize with custom training
2. **Monitor model performance**: Set up alerts for drift
3. **Version your models**: Track experiments and deployments
4. **Leverage pre-trained APIs**: Faster time to market
5. **Optimize BigQuery costs**: Partition and cluster tables
6. **Use streaming for real-time**: Pub/Sub + Dataflow
7. **Cache frequent queries**: Reduce costs and latency
8. **Implement data governance**: Access controls and auditing
9. **Test with representative data**: Ensure model generalization
10. **Automate ML pipelines**: Vertex AI Pipelines for reproducibility

GCP's AI/ML and data analytics services provide powerful tools for building intelligent applications and deriving insights from data at scale.

---

## GCP - Management, Monitoring, and DevOps

# GCP - Management, Monitoring, and DevOps

GCP provides comprehensive tools for managing, monitoring, and operating cloud infrastructure and applications efficiently.

### Cloud Console

Web-based management interface for GCP resources.

**Key Features:**
- Visual resource management
- Integrated Cloud Shell
- Performance dashboards
- Cost management
- API Explorer
- Mobile app available

**Customization:**
```bash
# Pin projects to dashboard
# Create custom dashboards
# Set up budgets and alerts
# Configure notifications
```

### gcloud CLI

Command-line tool for managing GCP resources.

### Configuration

```bash
# Initialize gcloud
gcloud init

# List configurations
gcloud config configurations list

# Create new configuration
gcloud config configurations create production
gcloud config set project prod-project
gcloud config set compute/region us-central1
gcloud config set compute/zone us-central1-a

# Switch configurations
gcloud config configurations activate production

# View current configuration
gcloud config list

# Set default values
gcloud config set core/project my-project
gcloud config set compute/region us-east1
gcloud config set core/verbosity debug
```

### Useful Commands

```bash
# Interactive mode
gcloud interactive

# Filter and format output
gcloud compute instances list \
  --filter="zone:us-central1-a AND status:RUNNING" \
  --format="table(name,machineType,status)"

# JSON output
gcloud compute instances describe myvm \
  --zone us-central1-a \
  --format=json

# Get specific field
gcloud compute instances describe myvm \
  --zone us-central1-a \
  --format="value(networkInterfaces[0].accessConfigs[0].natIP)"

# Bulk operations
gcloud compute instances list --format="value(name)" | \
  xargs -I {} gcloud compute instances stop {} --zone us-central1-a
```

### Cloud Monitoring (formerly Stackdriver)

Monitor infrastructure and application performance.

### Metrics

```python
from google.cloud import monitoring_v3
import time

# Create client
client = monitoring_v3.MetricServiceClient()
project_name = f"projects/{project_id}"

# Write custom metric
series = monitoring_v3.TimeSeries()
series.metric.type = "custom.googleapis.com/my_metric"
series.resource.type = "global"

point = series.points.add()
point.value.int64_value = 42
point.interval.end_time.seconds = int(time.time())

client.create_time_series(name=project_name, time_series=[series])

# Read metrics
interval = monitoring_v3.TimeInterval()
now = time.time()
interval.end_time.seconds = int(now)
interval.start_time.seconds = int(now - 3600)

results = client.list_time_series(
    request={
        "name": project_name,
        "filter": 'metric.type="compute.googleapis.com/instance/cpu/utilization"',
        "interval": interval,
        "view": monitoring_v3.ListTimeSeriesRequest.TimeSeriesView.FULL
    }
)

for result in results:
    print(f"Instance: {result.resource.labels['instance_id']}")
    for point in result.points:
        print(f"  Value: {point.value.double_value}")
```

### Creating Alerts

```bash
# Create alert policy using gcloud
cat > alert-policy.json << EOF
{
  "displayName": "High CPU Usage",
  "conditions": [{
    "displayName": "CPU usage above 80%",
    "conditionThreshold": {
      "filter": "metric.type=\"compute.googleapis.com/instance/cpu/utilization\" resource.type=\"gce_instance\"",
      "comparison": "COMPARISON_GT",
      "thresholdValue": 0.8,
      "duration": "300s",
      "aggregations": [{
        "alignmentPeriod": "60s",
        "perSeriesAligner": "ALIGN_MEAN"
      }]
    }
  }],
  "combiner": "OR",
  "enabled": true,
  "notificationChannels": ["projects/PROJECT/notificationChannels/CHANNEL_ID"],
  "alertStrategy": {
    "autoClose": "1800s"
  }
}
EOF

gcloud alpha monitoring policies create --policy-from-file=alert-policy.json
```

### Uptime Checks

```python
from google.cloud import monitoring_v3

client = monitoring_v3.UptimeCheckServiceClient()
project_name = f"projects/{project_id}"

config = monitoring_v3.UptimeCheckConfig()
config.display_name = "Website Check"
config.monitored_resource.type = "uptime_url"
config.monitored_resource.labels["host"] = "example.com"

config.http_check.path = "/health"
config.http_check.port = 443
config.http_check.use_ssl = True
config.timeout.seconds = 10
config.period.seconds = 300

response = client.create_uptime_check_config(
    parent=project_name,
    uptime_check_config=config
)
```

### Cloud Logging

Centralized logging service.

### Writing Logs

```python
from google.cloud import logging
import json

# Create client
client = logging.Client()
logger = client.logger("my-application")

# Simple log
logger.log_text("Application started")

# Structured log
logger.log_struct({
    "message": "User login",
    "user_id": 12345,
    "ip_address": "203.0.113.1",
    "success": True
})

# Log with severity
logger.log_text("Critical error occurred", severity="ERROR")

# Log with labels
logger.log_struct(
    {"message": "Payment processed", "amount": 99.99},
    severity="INFO",
    labels={"environment": "production"}
)
```

### Querying Logs

```bash
# View recent logs
gcloud logging read "resource.type=gce_instance" \
  --limit 50 \
  --format json

# Filter by severity
gcloud logging read "severity>=ERROR" --limit 20

# Filter by timestamp
gcloud logging read \
  'timestamp>="2025-01-01T00:00:00Z" AND timestamp<="2025-01-02T00:00:00Z"' \
  --limit 100

# Complex filter
gcloud logging read \
  'resource.type="gce_instance" AND 
   resource.labels.instance_id="my-instance" AND
   severity>=WARNING AND
   jsonPayload.user_id="12345"' \
  --limit 50

# Stream logs in real-time
gcloud logging tail "resource.type=cloud_function"
```

### Log Exports

```bash
# Export to BigQuery
gcloud logging sinks create my-bq-sink \
  bigquery.googleapis.com/projects/PROJECT/datasets/logs_dataset \
  --log-filter='resource.type="gce_instance"'

# Export to Cloud Storage
gcloud logging sinks create my-gcs-sink \
  storage.googleapis.com/my-logs-bucket \
  --log-filter='severity>=ERROR'

# Export to Pub/Sub
gcloud logging sinks create my-pubsub-sink \
  pubsub.googleapis.com/projects/PROJECT/topics/logs-topic \
  --log-filter='resource.type="cloud_function"'
```

### Cloud Trace

Distributed tracing for applications.

```python
from google.cloud import trace_v2
import time

client = trace_v2.TraceServiceClient()
project_name = f"projects/{project_id}"

# Create trace
trace_id = "1234567890abcdef1234567890abcdef"
span_id = "1234567890abcdef"

span = trace_v2.types.Span()
span.name = f"{project_name}/traces/{trace_id}/spans/{span_id}"
span.span_id = span_id
span.display_name.value = "my-span"
span.start_time.FromSeconds(int(time.time()))
span.end_time.FromSeconds(int(time.time() + 1))

client.create_span(name=span.name, span=span)

# Flask integration
from opencensus.ext.flask.flask_middleware import FlaskMiddleware
from opencensus.ext.stackdriver.trace_exporter import StackdriverExporter
from flask import Flask

app = Flask(__name__)

middleware = FlaskMiddleware(
    app,
    exporter=StackdriverExporter(project_id=project_id)
)

@app.route('/')
def index():
    return 'Hello World'
```

### Cloud Profiler

Continuous CPU and memory profiling.

```python
# Python profiler
import googlecloudprofiler

googlecloudprofiler.start(
    service='my-service',
    service_version='1.0.0',
    verbose=3
)

# Application code
def process_data(data):
    # This function will be profiled
    result = expensive_computation(data)
    return result
```

```go
// Go profiler
package main

import (
    "cloud.google.com/go/profiler"
    "log"
)

func main() {
    if err := profiler.Start(profiler.Config{
        Service:        "my-service",
        ServiceVersion: "1.0.0",
    }); err != nil {
        log.Fatalf("Failed to start profiler: %v", err)
    }
    
    // Application code
}
```

### Cloud Debugger

Debug production code without stopping it.

```python
# Enable Cloud Debugger
import googleclouddebugger

googleclouddebugger.enable(
    module='my-module',
    version='1.0.0'
)

# Set breakpoints in Cloud Console
# View variables and stack traces
# Add logpoints without redeploying
```

### Error Reporting

Aggregate and display errors from applications.

```python
from google.cloud import error_reporting

client = error_reporting.Client()

try:
    raise ValueError("Something went wrong!")
except Exception:
    client.report_exception()
```

### Cloud Deployment Manager

Infrastructure as Code for GCP.

```yaml
# deployment.yaml
resources:
- name: my-vm
  type: compute.v1.instance
  properties:
    zone: us-central1-a
    machineType: zones/us-central1-a/machineTypes/n1-standard-1
    disks:
    - deviceName: boot
      boot: true
      autoDelete: true
      initializeParams:
        sourceImage: projects/debian-cloud/global/images/family/debian-11
    networkInterfaces:
    - network: global/networks/default
      accessConfigs:
      - name: External NAT
        type: ONE_TO_ONE_NAT

- name: my-bucket
  type: storage.v1.bucket
  properties:
    location: US
    storageClass: STANDARD
```

```bash
# Create deployment
gcloud deployment-manager deployments create my-deployment \
  --config deployment.yaml

# Update deployment
gcloud deployment-manager deployments update my-deployment \
  --config deployment.yaml

# Delete deployment
gcloud deployment-manager deployments delete my-deployment
```

### Terraform on GCP

```hcl
# main.tf
provider "google" {
  project = "my-project"
  region  = "us-central1"
}

resource "google_compute_instance" "vm" {
  name         = "my-vm"
  machine_type = "n1-standard-1"
  zone         = "us-central1-a"

  boot_disk {
    initialize_params {
      image = "debian-cloud/debian-11"
    }
  }

  network_interface {
    network = "default"
    access_config {}
  }

  metadata_startup_script = <<-EOF
    #! /bin/bash
    apt-get update
    apt-get install -y nginx
  EOF

  tags = ["web-server"]
}

resource "google_compute_firewall" "allow-http" {
  name    = "allow-http"
  network = "default"

  allow {
    protocol = "tcp"
    ports    = ["80", "443"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags   = ["web-server"]
}

resource "google_storage_bucket" "static" {
  name     = "my-static-assets"
  location = "US"

  website {
    main_page_suffix = "index.html"
    not_found_page   = "404.html"
  }
}

output "vm_ip" {
  value = google_compute_instance.vm.network_interface[0].access_config[0].nat_ip
}
```

```bash
# Initialize Terraform
terraform init

# Plan changes
terraform plan

# Apply changes
terraform apply

# Destroy resources
terraform destroy
```

### Cloud Scheduler

Cron job scheduler for GCP.

```bash
# Create HTTP job
gcloud scheduler jobs create http my-job \
  --schedule="0 2 * * *" \
  --uri="https://example.com/api/process" \
  --http-method=POST \
  --message-body='{"task":"daily-report"}' \
  --headers="Content-Type=application/json" \
  --time-zone="America/New_York"

# Create Pub/Sub job
gcloud scheduler jobs create pubsub my-pubsub-job \
  --schedule="*/5 * * * *" \
  --topic=my-topic \
  --message-body='{"type":"heartbeat"}'

# Create App Engine job
gcloud scheduler jobs create app-engine my-app-job \
  --schedule="0 0 * * 0" \
  --relative-url="/tasks/weekly-cleanup" \
  --http-method=GET
```

### Cloud Tasks

Asynchronous task execution.

```python
from google.cloud import tasks_v2
import json

client = tasks_v2.CloudTasksClient()
project = 'my-project'
queue = 'my-queue'
location = 'us-central1'

parent = client.queue_path(project, location, queue)

task = {
    'http_request': {
        'http_method': tasks_v2.HttpMethod.POST,
        'url': 'https://example.com/api/process',
        'headers': {'Content-Type': 'application/json'},
        'body': json.dumps({'user_id': 12345}).encode()
    }
}

# Schedule task for 10 minutes from now
import datetime
from google.protobuf import timestamp_pb2

d = datetime.datetime.utcnow() + datetime.timedelta(minutes=10)
timestamp = timestamp_pb2.Timestamp()
timestamp.FromDatetime(d)
task['schedule_time'] = timestamp

response = client.create_task(parent=parent, task=task)
print(f'Created task {response.name}')
```

### Best Practices

1. **Use organizational policies**: Enforce constraints
2. **Implement least privilege**: Grant minimum permissions
3. **Enable audit logging**: Track all changes
4. **Set up monitoring and alerts**: Proactive issue detection
5. **Use labels consistently**: Resource organization and billing
6. **Automate with IaC**: Terraform or Deployment Manager
7. **Implement CI/CD**: Cloud Build for automation
8. **Use Cloud Scheduler**: For recurring tasks
9. **Monitor costs**: Set budgets and alerts
10. **Implement disaster recovery**: Regular backups and testing

GCP's management and monitoring tools provide comprehensive visibility and control over your cloud infrastructure and applications, enabling efficient operations and rapid troubleshooting.

---

## GCP - Pricing and Cost Optimization

# GCP - Pricing and Cost Optimization

Understanding GCP pricing models and implementing cost optimization strategies can significantly reduce your cloud spending while maintaining performance.

### Pricing Models

### Pay-As-You-Go

**Per-Second Billing:**
- Most GCP services bill per second (minimum 1 minute)
- No upfront costs
- No termination fees
- Pay only for what you use

**Example Compute Engine pricing (us-central1):**
- e2-standard-2: $0.067/hour (~$48.91/month)
- n2-standard-4: $0.194/hour (~$141.62/month)
- c2-standard-8: $0.358/hour (~$261.34/month)

### Committed Use Discounts (CUDs)

Commit to minimum usage for 1 or 3 years:

| Resource Type | 1-Year Discount | 3-Year Discount |
|---------------|-----------------|-----------------|
| **General Purpose VMs** | 37% | 55% |
| **Compute-Optimized VMs** | 37% | 55% |
| **Memory-Optimized VMs** | 37% | 55% |
| **GPU** | 36% | 52% |

```bash
# Create commitment
gcloud compute commitments create my-commitment \
  --region=us-central1 \
  --plan=twelve-month \
  --resources=vcpu=100,memory=400GB

# List commitments
gcloud compute commitments list
```

### Sustained Use Discounts (SUDs)

**Automatic discounts** for running VMs:
- No commitment required
- Applied automatically
- Up to 30% discount
- Based on monthly usage

| Usage Level | Discount |
|-------------|----------|
| 25% of month | 0% |
| 50% of month | 10% |
| 75% of month | 20% |
| 100% of month | 30% |

### Preemptible and Spot VMs

**Preemptible VMs:**
- Up to 80% discount
- Maximum 24-hour runtime
- Can be terminated anytime
- 30-second shutdown warning

**Spot VMs** (newer):
- Similar to Preemptible
- No maximum runtime
- Dynamic pricing

```bash
# Create Spot VM
gcloud compute instances create spot-instance \
  --zone=us-central1-a \
  --machine-type=e2-medium \
  --provisioning-model=SPOT \
  --instance-termination-action=DELETE
```

**Use cases:**
- Batch processing
- Data analysis
- Rendering
- CI/CD workloads
- Fault-tolerant applications

### Service-Specific Pricing

### Compute Engine

**Machine types:**
```plaintext
e2-micro: $0.0084/hour (~$6.11/month)
e2-small: $0.0168/hour (~$12.26/month)
e2-medium: $0.0335/hour (~$24.45/month)
e2-standard-2: $0.067/hour (~$48.91/month)
n2-standard-4: $0.194/hour (~$141.62/month)
c2-standard-8: $0.358/hour (~$261.34/month)
m2-ultramem-208: $41.436/hour (~$30,248/month)
```

**Storage:**
- Standard Persistent Disk: $0.040/GB/month
- Balanced Persistent Disk: $0.100/GB/month
- SSD Persistent Disk: $0.170/GB/month
- Local SSD: $0.080/GB/month

**Network:**
- Ingress: Free
- Egress same zone: Free
- Egress same region: $0.01/GB
- Egress to US/Canada: $0.085-$0.23/GB
- Egress worldwide: $0.085-$0.23/GB

### Cloud Storage

| Storage Class | Price/GB/Month | Retrieval Fee | Minimum Storage |
|---------------|----------------|---------------|-----------------|
| **Standard** | $0.020-$0.023 | $0 | None |
| **Nearline** | $0.010 | $0.01/GB | 30 days |
| **Coldline** | $0.004 | $0.02/GB | 90 days |
| **Archive** | $0.0012 | $0.05/GB | 365 days |

**Operations:**
- Class A (write): $0.05/10,000 ops
- Class B (read): $0.004/10,000 ops

**Network egress:**
- To Compute Engine (same region): Free
- To internet: $0.085-$0.23/GB

### Cloud SQL

**PostgreSQL/MySQL instance pricing (us-central1):**
```plaintext
db-f1-micro (0.6 GB RAM): $9.37/month
db-g1-small (1.7 GB RAM): $25.13/month
db-n1-standard-1 (3.75 GB RAM): $51.55/month
db-n1-standard-2 (7.5 GB RAM): $103.11/month
db-n1-standard-4 (15 GB RAM): $206.22/month
```

**Storage:**
- SSD: $0.17/GB/month
- HDD: $0.09/GB/month
- Backups: $0.08/GB/month

**HA instances:** 2x compute price

### BigQuery

**Analysis pricing:**
- **On-demand**: $5/ TB processed (first 1 TB/month free)
- **Flat-rate**: $2,000/month for 100 slots (reserved capacity)
- **Flex slots**: $0.04/slot/hour (minimum 100 slots)

**Storage pricing:**
- **Active**: $0.020/GB/month (first 10 GB free)
- **Long-term** (90+ days): $0.010/GB/month

**Streaming inserts:** $0.01/200 MB

**Best practices to reduce costs:**
1. Use partitioned tables
2. Cluster frequently filtered columns
3. Select only needed columns
4. Use query cost estimator before running
5. Materialize large, frequently used queries

### Cloud Functions

**Invocations:**
- First 2 million/month: Free
- Additional: $0.40/million

**Compute time:**
| Memory | Price/100ms |
|--------|-------------|
| 128 MB | $0.000000231 |
| 256 MB | $0.000000463 |
| 512 MB | $0.000000925 |
| 1024 MB | $0.000001650 |
| 2048 MB | $0.000002900 |

**Free tier monthly:**
- 2M invocations
- 400,000 GB-seconds compute
- 200,000 GHz-seconds compute
- 5 GB egress

### Cloud Run

**CPU and Memory:**
- vCPU: $0.00002400/vCPU-second
- Memory: $0.00000250/GB-second

**Requests:**
- Free: 2 million requests/month
- Additional: $0.40/million

**Example cost calculation:**
```
Service: 100,000 requests/day
Duration: 200ms average
Memory: 512 MB
CPU: 1 vCPU (allocated during request)

Monthly cost:
- Requests: 3M × $0.40/M = $1.20
- CPU: (3M × 0.2s × 1 vCPU × $0.000024) = $14.40
- Memory: (3M × 0.2s × 0.5 GB × $0.0000025) = $0.75
Total: ~$16.35/month
```

### GKE

**Cluster management:**
- **Autopilot**: No cluster management fee
- **Standard**: $0.10/cluster/hour (~$73/month)

**Compute:**
- Billed per node (same as Compute Engine)
- Pay for actual node instances

**Autopilot** pricing example:
- 4 vCPU, 16 GB RAM: ~$116/month
- includes pod bin-packing
- No wasted capacity

### Cost Management Tools

### Budgets and Alerts

```bash
# Create budget
cat > budget.json << EOF
{
  "displayName": "Monthly Budget",
  "budgetFilter": {
    "projects": ["projects/PROJECT_NUMBER"]
  },
  "amount": {
    "specifiedAmount": {
      "currencyCode": "USD",
      "units": "1000"
    }
  },
  "thresholdRules": [
    {
      "thresholdPercent": 0.5,
      "spendBasis": "CURRENT_SPEND"
    },
    {
      "thresholdPercent": 0.9,
      "spendBasis": "CURRENT_SPEND"
    },
    {
      "thresholdPercent": 1.0,
      "spendBasis": "CURRENT_SPEND"
    }
  ]
}
EOF

gcloud billing budgets create --billing-account=BILLING_ACCOUNT_ID \
  --display-name="Monthly Budget" \
  --budget-amount=1000USD \
  --threshold-rule=percent=0.5 \
  --threshold-rule=percent=0.9 \
  --threshold-rule=percent=1.0
```

### Billing Export

```bash
# Export to BigQuery
gcloud beta billing accounts get-aggregated-usage \
  --billing-account=BILLING_ACCOUNT_ID \
  --format=json | \
  bq load --source_format=NEWLINE_DELIMITED_JSON \
  my_dataset.billing_export -
```

### Pricing Calculator

Online tool: https://cloud.google.com/products/calculator

**Example calculation for web application:**
```
Components:
- 3 × n2-standard-2 VMs (load balanced)
- 1 × Cloud SQL db-n1-standard-1
- 100 GB Cloud Storage
- 1 TB BigQuery analysis
- 500 GB egress

Estimated monthly cost: ~$350-400
```

### Recommender

AI-powered cost optimization recommendations:

```bash
# List recommendations
gcloud recommender recommendations list \
  --project=PROJECT_ID \
  --location=global \
  --recommender=google.compute.commitment.UsageCommitmentRecommender

# Apply recommendation
gcloud recommender recommendations mark-claimed RECOMMENDATION_ID \
  --project=PROJECT_ID \
  --location=global \
  --recommender=google.compute.commitment.UsageCommitmentRecommender
```

**Recommendation types:**
- Idle VM instances
- Overprovisioned VM instances
- Committed use discounts
- Idle persistent disks
- Snapshot retention
- IP address usage

### Cost Optimization Strategies

### Compute Optimization

1. **Right-size VMs:**
```bash
# Check VM recommendations
gcloud recommender recommendations list \
  --project=PROJECT_ID \
  --location=us-central1 \
  --recommender=google.compute.instance.MachineTypeRecommender
```

2. **Use Spot/Preemptible VMs** for fault-tolerant workloads

3. **Implement autoscaling:**
```bash
gcloud compute instance-groups managed set-autoscaling web-group \
  --max-num-replicas=10 \
  --min-num-replicas=2 \
  --target-cpu-utilization=0.75
```

4. **Schedule VMs** for dev/test environments:
```bash
# Stop VMs during off-hours
gcloud scheduler jobs create http stop-dev-vms \
  --schedule="0 18 * * 1-5" \
  --uri="https://compute.googleapis.com/compute/v1/projects/PROJECT/zones/ZONE/instances/INSTANCE/stop" \
  --http-method=POST
```

### Storage Optimization

1. **Use lifecycle policies:**
```bash
gsutil lifecycle set lifecycle-policy.json gs://my-bucket
```

2. **Enable Autoclass:**
```bash
gsutil autoclass set on gs://my-bucket
```

3. **Delete old snapshots:**
```bash
# Delete snapshots older than 30 days
gcloud compute snapshots list --format="value(name,creationTimestamp)" | \
  awk '{if ($2 < "TIMEDATE") print $1}' | \
  xargs -I {} gcloud compute snapshots delete {} --quiet
```

### Network Optimization

1. **Use Cloud CDN** for static content
2. **Keep traffic within same region** when possible
3. **Use Premium Tier** only when needed
4. **Implement Cloud NAT** to reduce external IPs

### Database Optimization

1. **Use appropriate instance size**
2. **Enable automated backups only if needed**
3. **Delete old backups**
4. **Use read replicas** instead of larger instances
5. **Consider Cloud Spanner** only for global requirements

### BigQuery Optimization

1. **Partition tables** by date:
```sql
CREATE TABLE dataset.table
PARTITION BY DATE(timestamp)
AS SELECT * FROM source_table;
```

2. **Cluster tables:**
```sql
CREATE TABLE dataset.table
PARTITION BY DATE(timestamp)
CLUSTER BY customer_id, product_id
AS SELECT * FROM source_table;
```

3. **Preview query costs:**
```bash
bq query --dry_run --use_legacy_sql=false 'SELECT * FROM dataset.table'
```

### Label Everything

```bash
# Add labels to resources
gcloud compute instances add-labels my-vm \
  --labels=environment=production,team=backend,cost-center=engineering

# Filter billing by labels
# View in Cloud Console → Billing → Reports → Filter by labels
```

### Free Tier

**Always Free** (within limits):
- 1 f1-micro VM instance/month (US regions)
- 30 GB HDD persistent disk
- 5 GB Cloud Storage
- 1 GB Cloud Functions invocations
- 1 GB BigQuery analysis
- 10 GB BigQuery storage
- 2M Cloud Run requests

**12-month $300 credit** for new customers

### Best Practices

1. **Use committed use discounts** for steady-state workloads
2. **Implement resource labels** for cost tracking
3. **Set up budgets and alerts** proactively
4. **Export billing to BigQuery** for analysis
5. **Review Recommender suggestions** monthly
6. **Right-size resources** continuously
7. **Use Spot VMs** for batch workloads
8. **Enable autoscaling** to match demand
9. **Clean up unused resources** regularly
10. **Monitor costs daily** in Cloud Console

Understanding and optimizing GCP costs requires ongoing monitoring and adjustment. Use the available tools and follow best practices to maximize value from your cloud investment.

---

## Provider Comparison - Compute and Storage

# Provider Comparison - Compute and Storage

Understanding the similarities and differences between AWS, Azure, and GCP for compute and storage services helps you make informed decisions for your cloud architecture.

### Compute Services Comparison

### Virtual Machines

| Feature | AWS EC2 | Azure Virtual Machines | GCP Compute Engine |
|---------|---------|------------------------|-------------------|
| **Instance Types** | 500+ types | 600+ sizes | 60+ machine types |
| **Custom Sizes** | No | Limited | Yes (custom VMs) |
| **Billing** | Per second | Per second | Per second |
| **Free Tier** | 750 hours t2.micro | 750 hours B1S | 1 f1-micro (US only) |
| **Min Duration** | 60 seconds | 60 seconds | 60 seconds |
| **Live Migration** | No | Planned maintenance | Yes, automatic |
| **Spot/Preemptible** | Spot Instances (3 min notice) | Spot VMs (30 sec notice) | Spot/Preemptible (30 sec) |
| **Discount Options** | Reserved (1-3 yr), Savings Plans | Reserved (1-3 yr), Spot | CUD (1-3 yr), SUD (automatic) |

**Equivalent Instance Types:**

| Use Case | AWS | Azure | GCP |
|----------|-----|-------|-----|
| **Small general** | t3.small | B2s | e2-small |
| **Medium general** | t3.medium | B2ms | e2-medium |
| **Production general** | m5.large | D2s v3 | n2-standard-2 |
| **Compute optimized** | c5.2xlarge | F4s v2 | c2-standard-8 |
| **Memory optimized** | r5.xlarge | E4s v3 | n2-highmem-4 |
| **GPU** | p3.2xlarge | NC6s v3 | n1-standard-4 + T4 |

**Price Comparison** (us-central/us-east region, Linux, pay-as-you-go):

| Type | AWS ($/hour) | Azure ($/hour) | GCP ($/hour) |
|------|--------------|----------------|--------------|
| **2 vCPU, 8GB** | $0.0832 (t3.large) | $0.096 (B2ms) | $0.0670 (e2-standard-2) |
| **4 vCPU, 16GB** | $0.166 (t3.xlarge) | $0.192 (B4ms) | $0.134 (e2-standard-4) |
| **8 vCPU, 32GB** | $0.333 (t3.2xlarge) | $0.384 (B8ms) | $0.268 (e2-standard-8) |

### Serverless Compute

| Feature | AWS Lambda | Azure Functions | GCP Cloud Functions |
|---------|-----------|-----------------|---------------------|
| **Max Duration** | 15 minutes | Consumption: 10 min, Premium: Unlimited | 60 minutes (2nd gen) |
| **Max Memory** | 10 GB | 14 GB | 32 GB (2nd gen) |
| **Languages** | Node, Python, Java, Go, C#, Ruby, Custom | Node, Python, Java, C#, PowerShell, Custom | Node, Python, Go, Java, Ruby, .NET, Custom |
| **Free Tier** | 1M requests, 400K GB-s | 1M requests, 400K GB-s | 2M requests, 400K GB-s |
| **Concurrent Executions** | 1000 (default) | 200 per app | 1000 (default) |
| **Cold Start** | ~100-200ms | ~200-500ms | ~100-300ms |
| **Pricing** | $0.20/1M requests | $0.20/1M requests | $0.40/1M requests |

**Equivalent Services:**

```
Event-Driven Functions:
├── AWS Lambda
├── Azure Functions
└── GCP Cloud Functions

Containerized Serverless:
├── AWS Fargate
├── Azure Container Instances
└── GCP Cloud Run

Platform-as-a-Service:
├── AWS Elastic Beanstalk
├── Azure App Service
└── GCP App Engine
```

### Container Orchestration (Kubernetes)

| Feature | AWS EKS | Azure AKS | GCP GKE |
|---------|---------|-----------|---------|
| **Kubernetes Version** | Managed, auto-upgrade | Managed, auto-upgrade | Managed, auto-upgrade |
| **Control Plane Cost** | $0.10/hour ($73/month) | Free | Autopilot: Free, Standard: $0.10/hour |
| **Managed Upgrades** | Yes | Yes | Yes |
| **Node Autoscaling** | Yes | Yes | Yes |
| **Pod Autoscaling** | Yes | Yes | Yes |
| **Windows Nodes** | Yes | Yes | Yes |
| **ARM64 Support** | Yes | Yes | Yes |
| **Serverless Pods** | Fargate | Virtual Nodes | Autopilot |

### Storage Services Comparison

### Object Storage

| Feature | AWS S3 | Azure Blob Storage | GCP Cloud Storage |
|---------|--------|-------------------|-------------------|
| **Max Object Size** | 5 TB | 190.7 TB | 5 TB |
| **Storage Classes** | 6 | 4 | 4 |
| **Durability** | 99.999999999% | 99.999999999% | 99.999999999% |
| **Data Transfer In** | Free | Free | Free |
| **Data Transfer Out** | $0.09/GB | $0.087/GB | $0.085/GB |
| **Versioning** | Yes | Yes | Yes |
| **Lifecycle Policies** | Yes | Yes | Yes |
| **Events** | S3 Events | Event Grid | Pub/Sub |

**Storage Class Comparison:**

| Tier | AWS S3 | Azure Blob | GCP Storage | Price/GB/Month |
|------|--------|------------|-------------|----------------|
| **Hot (frequent)** | Standard | Hot | Standard | $0.020-$0.023 |
| **Warm (monthly)** | Standard-IA | Cool | Nearline | $0.010-$0.0125 |
| **Cold (quarterly)** | Glacier Instant | Cool | Coldline | $0.004-$0.010 |
| **Archive (yearly)** | Glacier Deep | Archive | Archive | $0.0012-$0.002 |

**CLI Commands Comparison:**

```bash
# List buckets/containers
aws s3 ls
az storage container list --account-name NAME
gsutil ls

# Upload file
aws s3 cp file.txt s3://bucket/
az storage blob upload -f file.txt -c container -n file.txt
gsutil cp file.txt gs://bucket/

# Download file
aws s3 cp s3://bucket/file.txt .
az storage blob download -c container -n file.txt -f file.txt
gsutil cp gs://bucket/file.txt .

# Sync directory
aws s3 sync ./local s3://bucket/
az storage blob sync -s ./local -c container
gsutil rsync -r ./local gs://bucket/
```

### Block Storage

| Feature | AWS EBS | Azure Managed Disks | GCP Persistent Disk |
|---------|---------|---------------------|---------------------|
| **Max Size** | 64 TB | 64 TB | 64 TB |
| **IOPS (max)** | 256,000 (io2) | 160,000 (Ultra) | 100,000 (Extreme) |
| **Throughput (max)** | 4,000 MB/s | 4,000 MB/s | 1,200 MB/s (SSD) |
| **Snapshots** | Yes | Yes | Yes |
| **Encryption** | Yes (default) | Yes (default) | Yes (default) |
| **Regional Disk** | Yes (Multi-AZ) | ZRS disks | Regional PD |

**Types and Pricing:**

| Type | AWS EBS | Azure Disk | GCP PD | Price/GB/Month |
|------|---------|------------|--------|----------------|
| **HDD** | st1 | Standard HDD | Standard | $0.040-$0.045 |
| **Balanced SSD** | gp3 | Premium SSD | Balanced | $0.080-$0.100 |
| **High-perf SSD** | io2 | Premium SSD v2 | SSD | $0.125-$0.170 |
| **Ultra** | io2 Block Express | Ultra Disk | Extreme | Custom pricing |

### File Storage

| Feature | AWS EFS | Azure Files | GCP Filestore |
|---------|---------|-------------|---------------|
| **Protocol** | NFS 4.0, 4.1 | SMB, NFS | NFS 3.0 |
| **Performance** | Up to 10 GB/s | Up to 10 GB/s | Up to 2.4 GB/s |
| **Capacity** | Unlimited | 100 TB | 100 TB |
| **Tiers** | Standard, IA | Premium, Standard, Cool | Basic, High Scale, Enterprise |
| **Pricing** | $0.30/GB (Standard) | $0.06/GB (Standard) | $0.20/GB (Basic HDD) |
| **Snapshots** | Yes | Yes | Yes |

**Use Cases:**

```
AWS EFS:
├── Linux workloads
├── Container persistent storage
├── Web serving
└── Content management

Azure Files:
├── Windows workloads (SMB)
├── Hybrid scenarios
├── Lift-and-shift migrations
└── Development environments

GCP Filestore:
├── GKE persistent volumes
├── Enterprise applications
├── Media rendering
└── Genomics analysis
```

### Performance Comparison

### VM Performance

**Network:**
| Provider | Standard | Enhanced |
|----------|----------|----------|
| **AWS** | 5 Gbps (m5.large) | 100 Gbps (p4d.24xlarge) |
| **Azure** | 2 Gbps (D2s) | 200 Gbps (ND H100 v5) |
| **GCP** | 10 Gbps (n2-standard-2) | 100 Gbps (a2-ultragpu-8g) |

**Storage:**
| Provider | Standard IOPS | Max IOPS |
|----------|---------------|----------|
| **AWS** | 3,000-16,000 (gp3) | 256,000 (io2) |
| **Azure** | 500-20,000 (Premium) | 160,000 (Ultra) |
| **GCP** | 3,000-15,000 (Balanced) | 100,000 (SSD) |

### Object Storage Performance

| Provider | Read Latency | Throughput |
|----------|--------------|------------|
| **AWS S3** | ~100ms | 5,500 GET/s per prefix |
| **Azure Blob** | ~100ms | 20,000 requests/s per blob |
| **GCP Storage** | ~100ms | 5,000 requests/s per bucket |

### Geographic Availability

**Regions (as of 2024):**
- **AWS**: 33 regions, 105 availability zones
- **Azure**: 60+ regions, 140+ availability zones
- **GCP**: 38 regions, 115 zones

**Global Network:**
- **AWS**: CloudFront (450+ edge locations)
- **Azure**: Azure CDN (130+ edge locations)
- **GCP**: Cloud CDN (140+ edge locations, Premium Tier network)

### Migration Between Providers

**VM Migration:**
```bash
# AWS VM to GCP
gcov import ovf-to-gce \
  --source-uri=s3://bucket/vm-image.ova \
  --zone=us-central1-a

# Azure VM to AWS
aws ec2 import-image \
  --disk-containers Format=VHD,UserBucket={S3Bucket=bucket,S3Key=vm-image.vhd}
```

**Storage Migration:**
```bash
# S3 to GCS
gsutil -m rsync -r s3://aws-bucket gs://gcp-bucket

# Azure Blob to S3
az storage copy \
  --source https://account.blob.core.windows.net/container \
  --destination s3://aws-bucket \
  --recursive
```

### Best Practices by Provider

**AWS:**
- Use Reserved Instances for steady-state workloads
- Implement S3 lifecycle policies
- Use CloudWatch for monitoring
- Leverage AWS Organizations for multi-account

**Azure:**
- Use Azure Reservations for cost savings
- Implement Azure Policy for governance
- Use Azure Monitor extensively
- Leverage Management Groups

**GCP:**
- Use Committed Use Discounts
- Benefit from automatic Sustained Use Discounts
- Implement labels for resource organization
- Use Cloud Monitoring (Operations Suite)

### Decision Matrix

**Choose AWS if:**
- Need widest service selection
- Require most third-party integrations
- Operating in most global regions
- Mature DevOps tooling required

**Choose Azure if:**
- Microsoft-centric environment (.NET, Windows, AD)
- Office 365 integration needed
- Hybrid cloud with Azure Stack/Arc
- Strong compliance requirements

**Choose GCP if:**
- Data analytics and ML focus
- Kubernetes-native development
- BigQuery for data warehouse
- Google Workspace integration
- Per-second billing important

Most organizations use **multi-cloud** or **hybrid** approaches, leveraging strengths of each provider for different workloads.

---

## Provider Comparison - Services and Ecosystem

# Provider Comparison - Services and Ecosystem

Beyond compute and storage, cloud providers offer extensive ecosystems of managed services. Understanding these differences helps you leverage the right tools for your needs.

### Database Services Comparison

### Relational Databases

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Managed SQL** | RDS (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server) | Azure SQL Database, Azure Database for MySQL/PostgreSQL | Cloud SQL (MySQL, PostgreSQL, SQL Server) |
| **Global SQL** | Aurora Global Database | Azure SQL Database (geo-replication) | Cloud Spanner |
| **Serverless SQL** | Aurora Serverless | Azure SQL Serverless | N/A |
| **Max Storage** | 64 TB (Aurora), 64 TB (RDS) | 4 TB (SQL DB), 16 TB (Managed Instance) | 64 TB (Cloud SQL), Unlimited (Spanner) |
| **Max IOPS** | 256,000 (io2) | 80,000 | N/A (managed) |
| **Automatic Backups** | Yes | Yes | Yes |
| **Multi-AZ** | Yes | Yes | Yes (Regional) |

**Pricing Examples** (db with 4 vCPU, 16 GB RAM, US region):
- **AWS RDS**: ~$280/month (db.r5.xlarge)
- **Azure SQL**: ~$330/month (Gen5, 4 vCore)
- **GCP Cloud SQL**: ~$206/month (db-n1-standard-4)

### NoSQL Databases

| Type | AWS | Azure | GCP |
|------|-----|-------|-----|
| **Key-Value** | DynamoDB | Cosmos DB (Table) | Firestore |
| **Document** | DocumentDB | Cosmos DB (MongoDB, Core) | Firestore |
| **Wide-Column** | Keyspaces (Cassandra) | Cosmos DB (Cassandra) | Bigtable |
| **Graph** | Neptune | Cosmos DB (Gremlin) | N/A |
| **Time-Series** | Timestream | Time Series Insights | Bigtable |
| **In-Memory** | ElastiCache (Redis, Memcached) | Azure Cache for Redis | Memorystore |

**DynamoDB vs Cosmos DB vs Firestore:**

| Feature | DynamoDB | Cosmos DB | Firestore |
|---------|----------|-----------|-----------|
| **Model** | Key-value, Document | Multi-model | Document |
| **Consistency** | Eventual, Strong | 5 levels | Strong, Eventual |
| **Global** | Global Tables | Multi-region writes | Multi-region |
| **Max Item** | 400 KB | 2 MB | 1 MB |
| **Query** | Limited | Rich SQL | Rich queries |
| **Pricing** | $0.25/GB, $1.25/M writes | From $0.008/hour | $0.18/GB, $0.06/100K reads |

### In-Memory Databases

| Feature | AWS ElastiCache | Azure Cache | GCP Memorystore |
|---------|-----------------|-------------|-----------------|
| **Engines** | Redis, Memcached | Redis | Redis, Memcached |
| **Max Size** | 6.1 TB (Redis) | 1.2 TB | 300 GB |
| **Replication** | Yes | Yes | Yes |
| **Persistence** | Yes (Redis) | Yes | Yes |
| **Clustering** | Yes | Yes | Yes |

### Networking Services

### Load Balancing

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Layer 4** | NLB | Load Balancer | Network LB |
| **Layer 7** | ALB | Application Gateway | HTTP(S) LB |
| **Global** | CloudFront + ALB | Front Door, Traffic Manager | Global HTTP(S) LB |
| **Internal** | Internal ALB/NLB | Internal LB | Internal HTTP(S) LB |
| **SSL Termination** | Yes | Yes | Yes |
| **WAF** | AWS WAF | Web Application Firewall | Cloud Armor |

### CDN

| Feature | AWS CloudFront | Azure CDN | GCP Cloud CDN |
|---------|----------------|-----------|---------------|
| **Edge Locations** | 450+ | 130+ | 140+ |
| **Origin Types** | S3, EC2, ELB, Custom | Blob, Web Apps, Custom | Cloud Storage, Compute, Custom |
| **SSL** | Free (AWS Certificate Manager) | Free | Free (Google-managed) |
| **Pricing** | $0.085/GB (US/EU) | $0.081/GB (Zone 1) | $0.08/GB (North America) |

### DNS

| Feature | AWS Route 53 | Azure DNS | GCP Cloud DNS |
|---------|--------------|-----------|---------------|
| **Hosted Zones** | $0.50/month | $0.50/month | $0.20/month |
| **Queries** | $0.40/M (first 1B) | $0.40/M (first 1B) | $0.40/M |
| **Health Checks** | $0.50/check | Included | Included |
| **Traffic Policies** | Yes | Traffic Manager | N/A |
| **DNSSEC** | Yes | Yes | Yes |

### VPN and Connectivity

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Site-to-Site VPN** | VPN Gateway | VPN Gateway | Cloud VPN (HA VPN) |
| **Point-to-Site** | Client VPN | Point-to-Site VPN | N/A |
| **Dedicated Connection** | Direct Connect | ExpressRoute | Cloud Interconnect |
| **Bandwidth** | 1-100 Gbps | 50 Mbps - 100 Gbps | 10-100 Gbps |
| **SD-WAN** | AWS Transit Gateway Connect | Azure Virtual WAN | N/A (partner solutions) |

### AI and Machine Learning

### ML Platforms

| Feature | AWS SageMaker | Azure Machine Learning | GCP Vertex AI |
|---------|---------------|------------------------|---------------|
| **Notebooks** | JupyterLab, Studio | Notebooks | Workbench |
| **AutoML** | Autopilot | Automated ML | AutoML |
| **Model Training** | Yes | Yes | Yes |
| **Model Registry** | Yes | Yes | Yes |
| **Deployment** | Endpoints | Online/Batch endpoints | Endpoints |
| **Pipelines** | Pipelines | Pipelines | Pipelines |
| **Pricing** | Instance-based | Instance-based | Instance-based |

### Pre-trained AI APIs

| Capability | AWS | Azure | GCP |
|------------|-----|-------|-----|
| **Vision** | Rekognition | Computer Vision | Vision AI |
| **OCR** | Textract | Computer Vision OCR | Vision AI OCR |
| **NLP** | Comprehend | Text Analytics | Natural Language |
| **Translation** | Translate | Translator | Translation |
| **Speech-to-Text** | Transcribe | Speech Services | Speech-to-Text |
| **Text-to-Speech** | Polly | Speech Services | Text-to-Speech |
| **Chatbots** | Lex | Bot Service | Dialogflow |

### Specialized AI Services

```
AWS:
├── Rekognition (Image/Video analysis)
├── Textract (Document analysis)
├── Comprehend Medical (Healthcare NLP)
├── Kendra (Enterprise search)
├── Personalize (Recommendations)
└── Forecast (Time series forecasting)

Azure:
├── Cognitive Search (Enterprise search)
├── Personalizer (Recommendations)
├── Form Recognizer (Document AI)
├── Health Bot (Healthcare chatbot)
├── Video Indexer (Video analysis)
└── OpenAI Service (GPT-4, ChatGPT)

GCP:
├── Document AI (Document processing)
├── Recommendations AI (Recommendations)
├── Vertex AI Search (Enterprise search)
├── Contact Center AI (Call center automation)
├── Healthcare API (FHIR, HL7, DICOM)
└── AutoML Vision/NLP/Tables
```

### Analytics and Big Data

### Data Warehouses

| Feature | AWS Redshift | Azure Synapse | GCP BigQuery |
|---------|--------------|---------------|--------------|
| **Architecture** | MPP (nodes) | MPP (nodes) | Serverless |
| **Scaling** | Manual resize | Manual/Auto | Automatic |
| **Max Capacity** | 16 PB | 240 TB per pool | Unlimited |
| **Pricing Model** | Per node-hour | Per node-hour or DWU | Per TB scanned |
| **Concurrency** | High | High | Very high |
| **ML Integration** | Redshift ML | Azure ML | BigQuery ML |

**Performance Comparison:**
```
Query: Scan 1 TB, aggregate

Redshift (8 nodes, dc2.8xlarge):
- Cost: ~$48/hour
- Time: ~30 seconds

Synapse (DW1000c):
- Cost: ~$9/hour
- Time: ~45 seconds

BigQuery (on-demand):
- Cost: $5 (one-time)
- Time: ~10 seconds
```

### Stream Processing

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Managed Streaming** | Kinesis Data Streams | Event Hubs | Pub/Sub |
| **Stream Analytics** | Kinesis Data Analytics | Stream Analytics | Dataflow |
| **Apache Kafka** | MSK (Managed Kafka) | Event Hubs for Kafka | Confluent Cloud (partner) |
| **Apache Spark** | EMR | Synapse Spark | Dataproc |
| **Apache Flink** | Kinesis Data Analytics | HDInsight | Dataflow |

### ETL and Data Integration

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **ETL Service** | Glue | Data Factory | Dataflow, Dataprep |
| **Data Catalog** | Glue Catalog | Purview | Data Catalog |
| **Serverless ETL** | Glue | Azure Functions | Cloud Functions |
| **Workflow Orchestration** | Step Functions, MWAA | Logic Apps, Data Factory | Cloud Composer (Airflow) |

### DevOps and Development Tools

### CI/CD

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Source Control** | CodeCommit | Azure Repos | Cloud Source Repositories |
| **Build** | CodeBuild | Azure Pipelines | Cloud Build |
| **Deployment** | CodeDeploy | Azure Pipelines | Cloud Deploy |
| **Pipeline** | CodePipeline | Azure DevOps | Cloud Build triggers |
| **Container Registry** | ECR | ACR | Artifact Registry, GCR |

### Infrastructure as Code

| Tool | AWS Support | Azure Support | GCP Support |
|------|-------------|---------------|-------------|
| **Terraform** | Excellent | Excellent | Excellent |
| **Native IaC** | CloudFormation | ARM, Bicep | Deployment Manager |
| **Pulumi** | Yes | Yes | Yes |
| **CDK** | AWS CDK | CDK for Terraform | N/A |

### Monitoring and Logging

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Metrics** | CloudWatch | Azure Monitor | Cloud Monitoring |
| **Logs** | CloudWatch Logs | Log Analytics | Cloud Logging |
| **Tracing** | X-Ray | Application Insights | Cloud Trace |
| **Profiling** | N/A | Application Insights | Cloud Profiler |
| **Dashboards** | CloudWatch Dashboards | Azure Dashboards | Cloud Monitoring Dashboards |
| **Alerting** | CloudWatch Alarms | Action Groups | Alerting Policies |

### Security Services

### Identity and Access

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Identity Service** | IAM | Azure AD (Entra ID) | Cloud IAM |
| **MFA** | Yes | Yes | Yes |
| **Federated Identity** | Yes | Yes | Yes |
| **PAM** | IAM Identity Center | Privileged Identity Management | N/A |
| **SSO** | IAM Identity Center | Azure AD SSO | Cloud Identity |

### Security Monitoring

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Security Hub** | Security Hub | Security Center | Security Command Center |
| **Threat Detection** | GuardDuty | Microsoft Defender | Security Command Center |
| **Compliance** | Config, Audit Manager | Compliance Manager | Security Command Center |
| **Secrets** | Secrets Manager | Key Vault | Secret Manager |
| **Encryption** | KMS | Key Vault | Cloud KMS |
| **DDoS Protection** | Shield | DDoS Protection | Cloud Armor |

### Integration Services

### Messaging

| Type | AWS | Azure | GCP |
|------|-----|-------|-----|
| **Queue** | SQS | Queue Storage, Service Bus | Pub/Sub (push/pull) |
| **Pub/Sub** | SNS | Service Bus, Event Grid | Pub/Sub |
| **Event Bus** | EventBridge | Event Grid | Eventarc |

### API Management

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **API Gateway** | API Gateway | API Management | API Gateway, Apigee |
| **GraphQL** | AppSync | N/A | N/A (third-party) |
| **WebSockets** | API Gateway | SignalR Service | N/A (third-party) |

### Market Position and Strengths

**AWS Strengths:**
- Largest market share (~32%)
- Most comprehensive service offering
- Best third-party ecosystem
- Most mature platform
- Widest geographic coverage

**Azure Strengths:**
- Strong enterprise focus
- Best Microsoft integration
- Hybrid cloud leader (Azure Arc/Stack)
- Second-largest market share (~23%)
- Excellent for .NET developers

**GCP Strengths:**
- Best for data analytics (BigQuery)
- Leading in ML/AI innovation
- Superior networking (Premium Tier)
- Kubernetes expertise (created K8s)
- Competitive pricing

### Service Maturity Comparison

| Category | AWS | Azure | GCP |
|----------|-----|-------|-----|
| **Compute** | ★★★★★ | ★★★★★ | ★★★★☆ |
| **Storage** | ★★★★★ | ★★★★★ | ★★★★☆ |
| **Databases** | ★★★★★ | ★★★★☆ | ★★★★☆ |
| **Networking** | ★★★★★ | ★★★★☆ | ★★★★★ |
| **AI/ML** | ★★★★☆ | ★★★★★ | ★★★★★ |
| **Analytics** | ★★★★☆ | ★★★★☆ | ★★★★★ |
| **IoT** | ★★★★☆ | ★★★★★ | ★★★☆☆ |
| **Hybrid** | ★★★☆☆ | ★★★★★ | ★★★☆☆ |
| **Containers** | ★★★★☆ | ★★★★☆ | ★★★★★ |

Each provider excels in different areas. Your choice should depend on your specific requirements, existing technology stack, team expertise, and strategic priorities.

---

## Choosing the Right Cloud Provider

# Choosing the Right Cloud Provider

Selecting the right cloud provider—or combination of providers—is a critical business and technical decision. This guide helps you evaluate options based on your specific needs and constraints.

### Decision Framework

### Key Evaluation Criteria

```
Technical Requirements (40%)
├── Workload characteristics
├── Performance requirements
├── Geographic presence
├── Service availability
└── Integration needs

Business Requirements (30%)
├── Cost optimization
├── Vendor relationships
├── Support requirements
└── Compliance and certifications

Organizational Factors (30%)
├── Team expertise
├── Existing infrastructure
├── Strategic direction
└── Migration complexity
```

### Workload-Based Selection

### Data-Intensive Applications

**Best Choice: GCP**
- BigQuery for data warehousing
- Superior data analytics tools
- Excellent ML/AI capabilities
- Dataflow for stream processing
- Cost-effective for big data

**Example Use Case:**
```
Company: E-commerce analytics platform
Requirements:
- Process 500 TB daily logs
- Real-time analytics dashboards
- ML-powered recommendations
- Cost-sensitive

Decision: GCP
Reasoning:
- BigQuery serverless scaling
- Pre-trained ML APIs
- Dataflow streaming
- Competitive pricing
```

### Enterprise Applications

**Best Choice: Azure**
- Best Windows Server integration
- Active Directory integration
- Office 365 connectivity
- Hybrid cloud capabilities (Azure Arc/Stack)
- Strong enterprise support

**Example Use Case:**
```
Company: Financial services firm
Requirements:
- Windows/.NET applications
- Active Directory integration
- Hybrid cloud (on-prem + cloud)
- Compliance (SOC 2, PCI DSS)

Decision: Azure
Reasoning:
- Seamless AD integration
- Azure Stack for hybrid
- Strong compliance certifications
- Microsoft-centric ecosystem
```

### Startups and Innovation

**Best Choice: AWS**
- Most comprehensive service catalog
- Largest ecosystem of tools
- Best marketplace offerings
- Extensive support resources
- Startup credits available

**Example Use Case:**
```
Company: SaaS startup
Requirements:
- Rapid prototyping
- Scalability
- Wide service selection
- Third-party integrations

Decision: AWS
Reasoning:
- Largest service selection
- Rich marketplace
- Extensive documentation
- Proven scalability
```

### Kubernetes-Native Applications

**Best Choice: GCP**
- Created Kubernetes
- Best GKE experience
- Autopilot mode (fully managed)
- Superior networking
- Cloud Run for serverless containers

**Example Use Case:**
```
Company: Microservices platform
Requirements:
- Container orchestration
- Service mesh
- Zero-downtime deployments
- Auto-scaling

Decision: GCP GKE
Reasoning:
- Kubernetes expertise
- Autopilot simplifies management
- Excellent networking
- Cloud Run integration
```

### Industry-Specific Recommendations

### Healthcare

**Primary: AWS or Azure**

**AWS:**
- HIPAA compliance
- AWS HealthLake (FHIR)
- Amazon Comprehend Medical
- Extensive partner ecosystem

**Azure:**
- HIPAA/HITRUST certified
- Azure Health Data Services
- Microsoft Cloud for Healthcare
- Strong hybrid capabilities

### Financial Services

**Primary: AWS or Azure**

**AWS:**
- FedRAMP, PCI DSS certified
- Financial Services Competency
- Quantum Ledger Database
- Extensive security features

**Azure:**
- Strong regulatory compliance
- Azure Financial Services
- Hybrid cloud for on-prem systems
- Active Directory integration

### Media and Entertainment

**Primary: AWS**

**AWS:**
- AWS Elemental (media services)
- S3 for content storage
- CloudFront for CDN
- Largest provider for streaming

**Alternative: GCP**
- YouTube infrastructure tech
- Superior networking
- Video AI services

### Retail and E-Commerce

**Primary: AWS or GCP**

**AWS:**
- Proven at scale (Amazon.com)
- Personalize for recommendations
- DynamoDB for cart/session
- Best marketplace integrations

**GCP:**
- BigQuery for analytics
- Recommendations AI
- Retail-specific solutions
- Vision AI for product search

### Technical Decision Factors

### Performance Requirements

**Compute-Intensive Workloads:**
| Requirement | Best Choice | Reason |
|-------------|-------------|--------|
| High CPU | AWS (C5/C6) | Most CPU options |
| High Memory | Azure (M-series) | Largest memory VMs |
| GPU/ML | GCP (A2) or AWS (P4) | Latest GPU hardware |
| Custom CPU/RAM | GCP | Custom machine types |

**Data Processing:**
| Requirement | Best Choice | Reason |
|-------------|-------------|--------|
| Data warehouse | GCP (BigQuery) | Serverless, fast |
| Real-time stream | GCP (Dataflow/Pub/Sub) | Low latency |
| Batch processing | AWS (EMR) | Mature ecosystem |
| Graph database | AWS (Neptune) | Specialized service |

### Geographic Requirements

**Global Presence:**
```
AWS: 33 regions (best coverage)
├── Americas: 9 regions
├── EMEA: 11 regions
├── APAC: 11 regions
└── Middle East: 2 regions

Azure: 60+ regions (widest coverage)
├── More regions than competitors
├── Best for China (operated by 21Vianet)
└── Extensive edge locations

GCP: 38 regions
├── Excellent network (Premium Tier)
├── Strong US, Europe presence
├── Growing APAC coverage
└── Superior inter-region bandwidth
```

**Latency-Sensitive Applications:**
- **AWS**: CloudFront (450+ edge locations)
- **Azure**: Front Door (extensive global presence)
- **GCP**: Cloud CDN + Premium Tier (best backbone)

### Compliance and Certifications

**All three providers offer:**
- ISO 27001, 27017, 27018
- SOC 1, 2, 3
- PCI DSS
- HIPAA
- GDPR compliance

**Specific considerations:**

**AWS:**
- FedRAMP High
- ITAR compliance
- DoD IL5 SRG
- Most government certifications

**Azure:**
- Azure Government (US)
- 90+ compliance offerings
- Strong in regulated industries
- Best for European data residency

**GCP:**
- FedRAMP Moderate/High
- Google Workspace certifications
- Strong privacy commitment
- Assured Workloads for compliance

### Cost Optimization Strategy

### Pricing Model Comparison

| Factor | AWS | Azure | GCP |
|--------|-----|-------|-----|
| **Billing increment** | Per second | Per second | Per second |
| **Free tier** | 750 hours | 750 hours | 1 f1-micro always free |
| **Reserved discounts** | RI (1-3 yr), Savings Plans | Reserved (1-3 yr) | CUD (1-3 yr) + Auto SUD |
| **Spot/Preemptible** | Spot (3 min notice) | Spot (30 sec) | Spot (30 sec) |
| **Data egress** | $0.09/GB | $0.087/GB | $0.085/GB (Premium) |

**Cost Comparison** (typical web app: 3 VMs, 500GB storage, 1TB egress):

```
AWS (us-east-1):
- 3× t3.medium: $100
- 500GB gp3: $40
- 1TB egress: $90
Total: ~$230/month

Azure (East US):
- 3× B2ms: $115
- 500GB Premium SSD: $75
- 1TB egress: $87
Total: ~$277/month

GCP (us-central1):
- 3× e2-medium: $73
- 500GB Balanced PD: $50
- 1TB egress: $85
Total: ~$208/month
```

### Long-Term Cost Strategy

**3-Year Projection:**

**AWS Savings Plan:**
- ~40% discount on compute
- Flexible across families
- Best for varying workloads

**Azure Reserved Instances:**
- ~40% discount
- Hybrid Benefit (if Windows)
- Best for stable workloads

**GCP Committed Use + Sustained Use:**
- ~55% CUD + automatic SUD
- No minimum commitment duration
- Best overall value

### Team Expertise Factor

### Skillset Match

**Choose AWS if team knows:**
- General cloud concepts
- Linux/Unix administration
- Python/Java development
- Most online training for AWS

**Choose Azure if team knows:**
- Windows ecosystem
- .NET development
- Active Directory
- Microsoft technologies

**Choose GCP if team knows:**
- Kubernetes
- Python data science
- Big data (Hadoop, Spark)
- Modern development practices

### Learning Curve

| Provider | Ease of Learning | Documentation | Community |
|----------|------------------|---------------|-----------|
| **AWS** | Medium | Excellent | Largest |
| **Azure** | Medium-Hard | Good | Large |
| **GCP** | Easy-Medium | Excellent | Growing |

### Multi-Cloud Strategy

### When to Use Multi-Cloud

**Reasons:**
1. **Avoid vendor lock-in**: Flexibility to move
2. **Best-of-breed**: Use each provider's strengths
3. **Regulatory**: Data residency requirements
4. **Disaster recovery**: Cross-provider redundancy
5. **Cost optimization**: Leverage competitive pricing

### Multi-Cloud Architectures

**Scenario 1: Primary + Backup**
```
Primary: AWS (80% workload)
- Production applications
- Main databases
- Active users

Backup: GCP (20% workload)
- Disaster recovery
- Analytics workloads
- Development environments
```

**Scenario 2: Best-of-Breed**
```
AWS: Application hosting (ECS, RDS)
GCP: Data analytics (BigQuery, Dataflow)
Azure: Identity management (Azure AD)
```

**Scenario 3: Geographic Split**
```
AWS: Americas (proximity to US customers)
Azure: Europe (GDPR compliance, EU presence)
GCP: Asia-Pacific (network performance)
```

### Multi-Cloud Challenges

**Complexity:**
- Multiple management consoles
- Different APIs and CLIs
- Varied security models
- Complex networking

**Solutions:**
- Use Terraform for unified IaC
- Implement centralized monitoring
- Standardize security policies
- Consider cloud management platforms (CloudHealth, Flexera)

### Decision Matrix

### Small Business (<50 employees)

| Factor | First Choice | Alternative |
|--------|-------------|-------------|
| **Cost-sensitive** | GCP (free tier) | AWS (credits) |
| **Microsoft shop** | Azure (M365 integration) | Azure |
| **Rapid growth** | AWS (scalability) | GCP |
| **Data-driven** | GCP (BigQuery) | AWS |

### Mid-Size (50-500 employees)

| Factor | First Choice | Alternative |
|--------|-------------|-------------|
| **Enterprise features** | Azure | AWS |
| **Innovation** | AWS | GCP |
| **Hybrid cloud** | Azure (Arc/Stack) | AWS (Outposts) |
| **Compliance-heavy** | AWS | Azure |

### Enterprise (500+ employees)

| Factor | First Choice | Alternative |
|--------|-------------|-------------|
| **Windows/Microsoft** | Azure | Azure |
| **AWS already** | AWS | Multi-cloud |
| **Global presence** | AWS or Azure | GCP |
| **Data analytics** | GCP | AWS |

### Migration Path

### AWS → Azure

**Best for:**
- Adding Microsoft technologies
- Hybrid cloud requirements
- Windows workloads

**Tools:**
- Azure Migrate
- Azure Site Recovery

### AWS → GCP

**Best for:**
- Data analytics workloads
- Kubernetes migrations
- Cost optimization

**Tools:**
- Migrate for Compute Engine
- BigQuery Migration Service

### Azure → AWS

**Best for:**
- Linux workloads
- Broader service selection
- Global expansion

**Tools:**
- AWS Application Migration Service
- AWS Database Migration Service

### Final Recommendations

### Start with One Provider

For most organizations:

**New projects:** Learn one provider deeply first
**Recommendation:**
- **AWS**: If unsure, broadest capabilities
- **Azure**: If Microsoft-centric
- **GCP**: If data/ML focused

### Expand to Multi-Cloud When

- Exceeding $50K/month cloud spend
- Have dedicated cloud team (3+ engineers)
- Clear use case for multiple providers
- Mature DevOps practices

### Evaluation Checklist

```
✓ Map workloads to provider strengths
✓ Calculate 3-year TCO for each provider
✓ Assess team capabilities and training needs
✓ Review compliance requirements
✓ Test with small pilot project
✓ Evaluate vendor support and SLAs
✓ Consider exit strategy (avoid lock-in)
✓ Document decision rationale
```

### Summary

**Choose AWS if:**
- Need widest service selection and ecosystem
- Require maximum global coverage
- Want most third-party integrations
- Prioritize maturity and stability

**Choose Azure if:**
- Microsoft technology stack (.NET, Windows, AD)
- Need hybrid cloud capabilities
- Require extensive compliance certifications
- Already use Office 365/Microsoft 365

**Choose GCP if:**
- Focus on data analytics and machine learning
- Kubernetes-native development
- Want superior networking performance
- Seek competitive pricing with auto-discounts

**Multi-Cloud when:**
- Large organization with diverse needs
- Want to avoid vendor lock-in
- Have specific regulatory requirements
- Team capable of managing complexity

The "best" provider depends on your specific context. Evaluate based on your workloads, team expertise, budget, and strategic goals. Many successful organizations use a hybrid approach, leveraging each provider's unique strengths.
