---
title: "How a Password Is Stored Safely"
summary: A well-built website never keeps your password at all. Learn the difference between hashing and encryption, why salts and slow hashes matter, and how to do it correctly in Python.
date: 2025-05-04
tags: [security, hashing, python, passwords]
---

*The safest way to store a password is to never store it. Here is how a site can still recognise you.*

## Rule one: never store plain text

Imagine a site keeps a table of usernames next to their passwords, exactly as typed. If someone gets a copy of that table, through a bug, a stolen backup or a careless employee, every account is exposed at once. Worse, people reuse passwords, so the damage spreads to other sites.

So a well-designed system stores something *derived* from the password, which lets it check a login attempt without being able to read the original. That something is a **hash**.

## Hashing is not encryption

These two ideas get mixed up, but they solve different problems:

| | Encryption | Hashing |
| --- | --- | --- |
| Direction | Two-way: you can decrypt with the key | One-way: there is no "unhash" |
| Needs a key | Yes | No |
| Output | Same size as the input, roughly | Fixed size, whatever the input |
| Use it for | Data you must read back later (messages, files) | Data you only need to verify (passwords) |

A **hash function** takes any input and produces a fixed-length fingerprint. The same input always gives the same output, and a tiny change gives a completely different one:

```python
import hashlib

for text in ("password", "Password"):
    digest = hashlib.sha256(text.encode()).hexdigest()
    print(f"{text!r:12} -> {digest}")
```

To check a login, the site hashes what you typed and compares it with the stored hash. It never needs the original password, and a thief who copies the table has only fingerprints.

If the site could decrypt your password, so could an attacker who stole the key. That is why passwords should be hashed, not encrypted.

## Why plain SHA-256 is the wrong tool

SHA-256 is an excellent hash function, but it was designed to be **fast**. That is great for checking that a file was not corrupted, and terrible for passwords. Two problems follow from speed:

1. **Guessing is cheap.** People choose predictable passwords. If a hash can be computed billions of times per second on ordinary hardware, an attacker who steals the table can test enormous lists of likely passwords against it very quickly.
2. **Identical passwords give identical hashes.** Anyone reading the table can see which users share a password, and a single precomputed list of hashes works against every site that uses the same plain function.

We fix the second problem with a salt and the first with a deliberately slow hash.

## Salting

A **salt** is a random value, unique to each user, that is mixed into the hash. It is stored right next to the hash and is not a secret. Its job is to make every stored hash different, even for identical passwords:

```python
import hashlib
import os

password = b"correct horse battery staple"

for _ in range(2):
    salt = os.urandom(16)
    digest = hashlib.sha256(salt + password).hexdigest()
    print(salt.hex(), digest[:20])
```

The two lines differ even though the password is the same. A precomputed list is now useless, because the attacker would have to redo the work separately for each user's salt. Use `os.urandom` (or the `secrets` module), which draws from the operating system's secure random source, never the `random` module.

## Slow on purpose

A **password hashing function**, also called a key derivation function, adds a tunable cost. It repeats work or uses a lot of memory, so one hash takes a noticeable fraction of a second. A real user logging in once will never notice a tenth of a second. An attacker testing huge numbers of guesses pays that price every single time.

Python's standard library includes two good choices:

- `hashlib.scrypt` is **memory-hard**, so it is expensive to run on specialised hardware.
- `hashlib.pbkdf2_hmac` repeats an inner hash many times. It is widely supported and needs a high iteration count.

Dedicated libraries for algorithms such as Argon2 or bcrypt are also good options. What matters is using a purpose-built password hash, not a general-purpose one.

## A complete example

This program hashes a password with a random salt and then verifies login attempts:

```python
import hashlib
import hmac
import os

# Cost settings. Raise them as hardware gets faster.
N, R, P = 2**14, 8, 1


def hash_password(password: str) -> tuple[bytes, bytes]:
    salt = os.urandom(16)
    digest = hashlib.scrypt(
        password.encode(), salt=salt, n=N, r=R, p=P, dklen=32
    )
    return salt, digest


def verify_password(password: str, salt: bytes, expected: bytes) -> bool:
    candidate = hashlib.scrypt(
        password.encode(), salt=salt, n=N, r=R, p=P, dklen=32
    )
    return hmac.compare_digest(candidate, expected)


salt, stored = hash_password("correct horse battery staple")
print("stored salt:", salt.hex())
print("stored hash:", stored.hex())

print(verify_password("correct horse battery staple", salt, stored))
print(verify_password("wrong guess", salt, stored))
```

You will see `True` for the right password and `False` for the wrong one. What the database keeps is the salt, the hash and (in real systems) the cost settings, usually bundled into a single text string so they can be raised later. The password itself is never saved.

## Why compare_digest?

Look at the comparison line. A normal `==` on bytes stops at the first byte that differs, so it can finish a tiny bit faster when the first bytes are wrong. In some situations, that timing leak tells an outsider how close a guess was. `hmac.compare_digest` takes the same amount of time regardless of where the difference is, so it leaks nothing. It costs nothing to use, so use it whenever you compare secrets or hashes.

## The PBKDF2 alternative

If you prefer `pbkdf2_hmac`, the shape is the same. Choose a high iteration count so that a single hash is measurably slow:

```python
import hashlib
import hmac
import os

ITERATIONS = 600_000

salt = os.urandom(16)
stored = hashlib.pbkdf2_hmac("sha256", b"my passphrase", salt, ITERATIONS)

attempt = hashlib.pbkdf2_hmac("sha256", b"my passphrase", salt, ITERATIONS)
print(hmac.compare_digest(attempt, stored))
```

## Good habits around the hash

Hashing is only part of the story. A sound system also:

- **Stores only hashes**, along with the salt and cost settings, and never logs passwords.
- **Allows long passphrases** instead of rejecting spaces or capping the length at a small number.
- **Limits login attempts** so that online guessing is slow too.
- **Offers a second factor** (a code from an app or a hardware key), so a stolen password alone is not enough.
- **Upgrades hashes over time.** When a user logs in successfully, re-hash with the current settings if the stored ones are outdated.
- **Uses a maintained library** rather than inventing its own scheme.

For you as a user: choose a long, unique passphrase for each site and let a password manager remember them. Length and uniqueness matter far more than adding a symbol.

## Takeaway

Passwords should be stored as salted, deliberately slow hashes, never as plain text and never with a fast hash like bare SHA-256. Hashing is one-way, the salt makes every record unique, the slowness makes bulk guessing expensive, and `hmac.compare_digest` keeps the final check clean. Use a standard function such as `scrypt`, keep the cost settings adjustable, and you have followed the same basic recipe that real systems use.
