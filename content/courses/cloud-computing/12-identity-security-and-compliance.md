---
title: "Identity, Security, and Compliance in the Cloud"
summary: "Control who can do what with identities, roles and least-privilege policies, protect data with MFA, encryption, key management and secrets handling, and understand audit logging, common misconfigurations and compliance frameworks."
duration: 15
order: 12
---

# Identity, Security, and Compliance in the Cloud

In the cloud, anyone with valid credentials can create servers, read data and change settings from anywhere in the world through a web console or an API. There is no locked server room to protect you. That is why identity, meaning who is allowed to do what, becomes the new perimeter. Most real-world cloud breaches trace back to a stolen key, an over-broad permission or a storage bucket left open, not to exotic hacking, so these fundamentals matter more than any single tool.

## What you will learn

- Explain **users**, **groups**, **roles** and **policies** in identity and access management
- Apply **least privilege** and read an example policy
- Describe **multi-factor authentication** and why it blocks stolen passwords
- Distinguish **encryption at rest** from **encryption in transit** and explain key management
- Handle **secrets** safely and use **logs** as an audit trail
- Recognize common misconfigurations and the purpose of compliance frameworks

## The shared responsibility idea

Security in the cloud is split between you and the provider. The provider secures the underlying facilities, hardware and virtualization layer. You secure what you put on top: your accounts and permissions, your data, your network rules and your application code. This is called the **shared responsibility model**.

An analogy: a landlord provides a strong building and working door locks, but you decide whether to lock your own door and who gets a key. The exact boundary moves with the service type. With a virtual machine you also patch the operating system, while with a fully managed service the provider handles more.

The practical lesson is that "the cloud is secure" and "my deployment is secure" are different statements. Providers publish tools and checklists, but nothing configures your permissions for you, and defaults are not always the safest choice for your situation. The rest of this lesson covers the controls that are almost entirely your responsibility.

## Identity and access management

**Identity and access management (IAM)** is the system that answers two questions for every request: who are you (**authentication**), and what are you allowed to do (**authorization**). Each cloud has its own IAM service, but the vocabulary is similar.

A **user** is an identity for a person or program. A **group** collects users so you can grant permissions once to many people, such as "developers". A **role** is an identity with a set of permissions that is **assumed** temporarily, rather than owned by one person. A virtual machine or a function can be given a role, so it receives short-lived credentials automatically without any password stored on it. A **policy** is a document that lists permissions and is attached to a user, group or role.

Prefer roles and temporary credentials over long-lived keys. A temporary credential that expires in an hour is far less damaging if leaked than a key that works forever.

```mermaid
flowchart LR
    U["User or service"] -->|"assumes"| R["Role"]
    R -->|"has"| P["Policy"]
    P -->|"allows or denies"| S["Actions on resources"]
```

Follow the arrows: an identity assumes a role, the role carries policies, and policies decide which actions on which resources are permitted. Permissions travel through roles, which keeps them organized and easy to revoke.

## Least privilege

The **principle of least privilege** says every identity should have only the permissions it needs to do its job, and no more. The reason is damage control. Mistakes and compromises happen; when they do, the permissions of the affected identity define the **blast radius**. A reporting script that can only read one folder can leak only that folder. The same script with full administrator rights can delete everything.

In practice, start with no access and add permissions as needed, rather than starting broad and trying to remove them. Narrow permissions along three dimensions: **actions** (read, not delete), **resources** (one bucket, not all), and **conditions** (only from a given network, or only with MFA).

Beginners often reach for a wildcard such as "allow all actions on all resources" because it makes an error message disappear. That is convenient and dangerous. When something is denied, find the one missing permission and add exactly that. Most providers offer tools that show which permissions an identity has actually used, so you can trim unused ones over time.

## A worked example policy

The following policy is **illustrative**: it is written in a generic JSON-like form, and real providers use their own exact syntax and field names. Imagine a reporting service that must read monthly reports but never touch anything else.

```json
{
  "rules": [
    {
      "effect": "allow",
      "actions": ["storage:read", "storage:list"],
      "resources": ["bucket/reports/*"]
    },
    {
      "effect": "deny",
      "actions": ["storage:*"],
      "resources": ["bucket/reports/confidential/*"]
    }
  ]
}
```

The first rule allows two read-type actions, limited to objects under `reports/`. The second rule explicitly denies everything on a confidential sub-folder. Two conventions hold in most systems: everything not allowed is denied by default, and an explicit deny beats any allow. So the service can read `reports/q1.txt` but not `reports/confidential/keys.txt`, and it cannot write or delete anything.

## Evaluating a policy in code

This pure-Python sketch mimics those conventions so you can see the logic. It is a teaching model, not a real provider's engine.

```python
policy = [
    {"effect": "allow", "action": "storage:read", "resource": "reports/"},
    {"effect": "deny", "action": "storage:read", "resource": "reports/secret/"},
]

def is_allowed(action, resource):
    allowed = False
    for rule in policy:
        if rule["action"] == action and resource.startswith(rule["resource"]):
            if rule["effect"] == "deny":
                return False
            allowed = True
    return allowed

print(is_allowed("storage:read", "reports/q1.txt"))
print(is_allowed("storage:read", "reports/secret/keys.txt"))
print(is_allowed("storage:write", "reports/q1.txt"))
```

```text
True
False
False
```

The first request matches only the allow rule. The second matches both, and the deny wins. The third matches nothing, so the default of "no" applies.

## Multi-factor authentication

A password is one **factor**: something you know. Passwords are guessed, reused across sites, phished and leaked. **Multi-factor authentication (MFA)** requires at least two different kinds of proof: something you know (a password), something you have (a phone app or a hardware security key), or something you are (a fingerprint).

MFA works because an attacker who steals one factor still lacks the other. A leaked password alone cannot log in. The strongest forms are hardware keys and passkeys, because they are tied to the real website and cannot be tricked into answering a fake login page. Codes sent by text message are better than nothing but weaker, since phone numbers can be hijacked.

Turn MFA on first for the most powerful accounts: the **root** or owner account of a cloud subscription, and any administrator. The root account can do everything, so it should be protected with MFA, used only for rare tasks, and never used for daily work. For daily work, use named identities with limited roles.

## Encryption at rest and in transit

**Encryption** scrambles data using an algorithm and a key so only holders of the key can read it. Two situations matter.

**Encryption at rest** protects stored data: files in a bucket, a database volume, a backup. If someone obtains the raw disk or a stolen snapshot, they see unreadable bytes. Most cloud storage and database services can do this automatically, and it is a good default to keep on.

**Encryption in transit** protects data moving over a network. The standard protocol is **TLS**, the same technology behind the padlock in your browser, which also verifies you are talking to the real server. It stops anyone on the path from reading or altering traffic. Require HTTPS for clients and encrypted connections between your own services too, since internal networks can be compromised.

A subtle point: encryption at rest does not protect against a stolen valid credential. If an attacker logs in as an authorized identity, the service decrypts the data for them. Encryption complements access control; it never replaces it.

## Key management

Encryption is only as strong as the protection of its keys. A **key management service (KMS)** creates, stores and controls the use of keys, usually inside tamper-resistant hardware, and records each use. Examples are AWS KMS, Azure Key Vault and Google Cloud KMS.

A common design is **envelope encryption**. A **data key** encrypts your data (fast, can be done locally). The data key is itself encrypted by a **master key** held in the KMS and stored next to the data. To read, a program asks the KMS to decrypt the data key, and the KMS checks the caller's permissions first.

```mermaid
sequenceDiagram
    participant App
    participant KMS
    participant Store as Storage
    App->>KMS: "Create data key"
    KMS-->>App: "Plain key + encrypted key"
    App->>Store: "Save data encrypted with plain key,<br/>plus the encrypted key"
    Note over App: "Discard plain key from memory"
    App->>KMS: "Later: decrypt the stored key"
    KMS-->>App: "Plain key, if policy allows"
```

The master key never leaves the KMS, and every decryption is permission-checked and logged. You can rotate keys on a schedule and disable a key to make the data unreadable. Losing a key means losing the data, so protect its availability as carefully as its secrecy.

## Secrets handling

A **secret** is a credential your software needs: a database password, an API token, a private key. The golden rule is never to put secrets in source code, in a Git repository, in a container image or in a chat message. Code is copied, shared and kept in history for a very long time, and attackers actively scan public repositories for leaked keys.

Use a **secrets manager**, a managed service that stores secrets encrypted, controls who can fetch them, writes an access log and supports **rotation** (changing the secret regularly and automatically). The application receives its secret at run time, using a role to prove its identity, so no long-lived password sits in a file.

Where possible, avoid secrets entirely: give the application a role, and let the platform issue short-lived credentials. If a secret leaks, assume it is compromised: revoke it, create a new one, and check the logs for misuse. Deleting the commit is not enough, because copies may already exist.

## Logging and audit trails

You cannot defend or investigate what you cannot see. Cloud providers record management actions (who created, changed or deleted what, from which address and when) in an **audit log**. Services also produce **access logs** (who read an object) and network **flow logs** (which connections were allowed or rejected).

These logs answer the questions that follow an incident: which identity did this, what else did it touch, and when did it start? They also support detection. You can set **alerts** on suspicious events, such as a login from an unusual country, a policy change, or a disabled logging setting.

Protect the logs themselves. Send them to a separate storage location that most administrators cannot modify, and keep them for a defined period. A log that an attacker can delete is a weak trail. Logs also cost storage, so decide in advance what to keep, for how long, and in which tier.

## Misconfigurations and compliance

Most cloud security failures are **misconfigurations**: settings that were wrong, not vulnerabilities in the provider. The most frequent are storage buckets made public by accident, roles that grant far more than needed, management ports (such as SSH) open to the whole internet, MFA not enabled, unrotated keys, and logging turned off. Providers and third parties offer scanners that check your setup against good practice; run them regularly.

**Compliance** means demonstrating that your systems meet an external set of requirements. Common **frameworks** at a conceptual level: **SOC 2** reports on controls for security and related areas, **ISO 27001** is a standard for managing information security, **PCI DSS** covers handling payment card data, **HIPAA** concerns health information in the United States, and **GDPR** concerns the personal data of people in the European Union. Providers often hold certifications for their part of the shared responsibility, but you remain responsible for your part.

This is a conceptual overview, not legal advice. For decisions about regulations, consult qualified compliance or legal professionals.

## Common mistakes

- **Using the root or owner account for daily work.** Create named identities with limited roles and lock the root account with MFA.
- **Granting wildcard permissions to make errors go away.** Add the exact missing action on the exact resource instead.
- **Committing secrets to source control.** Use a secrets manager or roles; if one leaks, revoke and rotate immediately.
- **Leaving storage public.** Keep buckets private by default and review sharing settings.
- **Assuming a provider's compliance certificate covers your application.** It covers the provider's layer only; your configuration still needs its own controls.

## Quick check

1. What is the difference between authentication and authorization?

**Answer:** Authentication proves who you are; authorization decides what you may do.

2. If a policy has an allow and an explicit deny for the same action, what happens?

**Answer:** The deny wins, since explicit denies override allows in the usual model.

3. Why is encryption at rest not enough to protect data from a stolen valid login?

**Answer:** The service decrypts data for authorized identities, so an attacker with valid credentials can read it. Access control and MFA are still needed.

4. What problem does envelope encryption solve?

**Answer:** It keeps the master key inside the KMS, where use is permission-checked and logged, while fast data keys encrypt the data.

5. Name two common cloud misconfigurations.

**Answer:** Public storage buckets and over-broad roles, among others such as open management ports or logging disabled.

## Key takeaways

- Identity is the cloud perimeter: control who can do what with users, groups, roles and policies.
- Apply least privilege, and prefer roles with short-lived credentials over long-lived keys.
- Enable MFA, starting with the root account and administrators.
- Encrypt data at rest and in transit, and let a key management service protect the keys.
- Never store secrets in code; use a secrets manager or roles and plan for rotation.
- Keep audit logs, protect them from tampering, and alert on suspicious events.
- Most failures are misconfigurations, and compliance frameworks help prove controls but do not replace them.
