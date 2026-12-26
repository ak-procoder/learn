---
title: Infrastructure as Code and Monitoring
summary: Manage infrastructure with declarative code, and observe running systems using metrics, logs, traces, and SLOs.
duration: 18
order: 4
---

# Infrastructure as Code and Monitoring

Servers, networks, and databases can be described in files and created automatically. Once they run, you need to watch them. This lesson covers both halves.

## Infrastructure as code

**Infrastructure as code (IaC)** means you define infrastructure in text files that are stored in version control, reviewed, and applied by a tool. Clicking through a web console by hand is slow and hard to repeat.

With IaC you get the same benefits as application code: history, code review, and the ability to rebuild an environment from scratch. A staging environment can match production because both come from the same definition.

## Declarative versus imperative

An **imperative** approach lists the steps to run. A **declarative** approach describes the end state you want and lets the tool work out the steps.

| Approach | You write | Example | Re-running it |
| --- | --- | --- | --- |
| Imperative | Commands in order | A shell script that creates a server | May create a second server |
| Declarative | The desired result | "There is one server of this size" | Makes no change if it already matches |

Most modern IaC tools, including Terraform-style tools, are declarative.

## Idempotence

An operation is **idempotent** if running it many times gives the same result as running it once. This is a key property for safe automation.

If you declare "one storage bucket named `reports`", applying that twice leaves exactly one bucket. A script that simply runs a "create bucket" command would fail or duplicate on the second run.

Idempotence lets you re-apply configuration at any time to correct drift, which happens when someone changes a resource manually and it no longer matches the code.

## State

To know what to change, an IaC tool must know what already exists. It keeps this record in a **state** file that maps each resource in your code to a real resource.

Each run follows the same loop: read the desired configuration, compare it with state and the real world, produce a **plan**, and then **apply** it.

```mermaid
flowchart LR
    A[Config files] --> C[Plan]
    B[State] --> C
    C --> D[Review]
    D --> E[Apply]
    E --> B
```

State can contain sensitive values, so store it in a protected, shared location rather than on one laptop.

## A Terraform-style example

This declarative snippet describes a virtual server. The block types and names follow the common Terraform style.

```hcl {2-4}
resource "cloud_server" "web" {
  name  = "web-01"
  size  = "small"
  image = "ubuntu-22"
  tags  = { env = "staging" }
}
```

Change `size` to `"medium"` and run the tool again. It compares the file with state and plans only that one change. The resource type here is illustrative; real providers define their own.

## Observability

**Observability** is how well you can understand a system's internal behavior from the data it produces. It rests on three kinds of data, often called the three pillars.

| Pillar | What it is | Answers |
| --- | --- | --- |
| Metrics | Numbers measured over time | Is something wrong, and how much? |
| Logs | Timestamped event records | What happened? |
| Traces | The path of one request across services | Where did the time go? |

Metrics are cheap and good for alerts. Logs give detail. Traces help in systems made of many services.

## Metrics example

Prometheus-style systems collect metrics by regularly reading a text page that your application exposes. Each line has a name, optional labels, and a value.

```text
# TYPE http_requests_total counter
http_requests_total{method="GET",status="200"} 10432
http_requests_total{method="GET",status="500"} 17
```

A **counter** only increases, so you analyze its rate of change. A **gauge** goes up and down, such as memory in use. Labels let you slice data, for example by status code.

## Alert on symptoms

An **alert** notifies a person that action is needed. Good alerts describe a **symptom** users feel, such as errors or slow responses, rather than a possible **cause**, such as high CPU.

High CPU may be harmless, while users may suffer with CPU looking normal. Alerting on symptoms means each page is relevant. Use cause-related data on dashboards to investigate after the alert fires.

Every alert should be urgent and actionable. Pages that are ignored teach people to ignore all alerts.

## SLIs and SLOs

A **service level indicator (SLI)** is a measurement of service quality, such as the share of requests that succeed. A **service level objective (SLO)** is the target for that measurement, such as "99.9% of requests succeed over 30 days."

The gap between perfect and the SLO is the **error budget**. While budget remains, the team can ship changes and take risks. When it runs out, the team focuses on reliability. This turns the speed-versus-stability debate into a measurable agreement.

## Quick check

Why is a declarative IaC tool safe to run repeatedly?

1. It deletes everything and rebuilds on each run
2. It only changes resources that differ from the desired state, so repeated runs give the same result
3. It runs commands in a random order

**Answer:** Option 2, because declarative tools are idempotent: they compare desired state with reality and change only what is different.
