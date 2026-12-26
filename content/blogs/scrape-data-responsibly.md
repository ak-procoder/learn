---
title: "Scrape Data Responsibly: Rules, Code and Cleaning"
summary: "Web scraping is useful and easy to get wrong. Learn to check the rules, identify your program, go slowly, cache what you fetch and clean the result."
date: 2025-11-16
tags: [python, web-scraping, data, ethics]
---

*Collect data from web pages without causing trouble for the site, for other people or for yourself.*

## The short answer

**Web scraping** means writing a program that downloads pages and pulls out the facts you want. It is a handy way to build a dataset for a school project. It is also easy to do badly: you can overload a small website, break its rules, or collect information about people who never agreed to it.

A responsible scraper does six things. It checks the **terms** and `robots.txt`, **identifies itself**, **goes slowly**, **caches** what it downloads, **prefers an official API**, and **leaves personal data alone**. Then it cleans what it collected. We will build all of that in Python, and test it against a tiny website that runs on your own computer, so nothing here touches a real site.

## Before you write any code

Ask these questions first, in this order.

1. **Is there an official API or a downloadable dataset?** If so, use it. It is faster, more stable and explicitly allowed.
2. **What do the terms of service say?** Some sites forbid automated access. Read them. If they say no, stop.
3. **What does `robots.txt` say?** Most sites publish this file at their root, and it lists which paths automated programs should avoid and sometimes how long to wait between requests. It is a request from the site owner, and a respectful program follows it. It is not a security feature, though: a page being *allowed* does not mean the terms or privacy rules are satisfied, so check those as well.
4. **Is the data personal?** Names, photos, contact details, messages and anything behind a login are off limits for a hobby project. Never scrape pages that need you to sign in, and never collect data about individuals.
5. **Do you need it at all?** Take only the fields your project uses.

## Set up a practice website

To keep the experiment safe, we serve our own pages. Make a folder named `site` with three files. First `site/robots.txt`:

```text
User-agent: *
Disallow: /private/
Crawl-delay: 1
```

Next `site/books.html`, a pretend bookshop with messy data on purpose:

```html
<html>
  <body>
    <h1>Practice Bookshop</h1>
    <div class="book"><h2>Intro to Python</h2><span class="price">$12.50</span></div>
    <div class="book"><h2>Data Structures</h2><span class="price"> $20.00 </span></div>
    <div class="book"><h2>Intro to Python</h2><span class="price">$12.50</span></div>
    <div class="book"><h2>Free Algorithms Notes</h2><span class="price">N/A</span></div>
    <div class="book"><h2>Graph Theory</h2><span class="price">$18.75</span></div>
  </body>
</html>
```

Then add any text to `site/private/secret.html`, for example `<html><body>Members only</body></html>`. Install the libraries and start the server in one terminal:

```bash
pip install requests beautifulsoup4 pandas
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Leave it running and open a second terminal for the scripts.

## Step 1: Read robots.txt and identify yourself

Python's standard library includes `urllib.robotparser`, which reads these rules and answers "may this agent fetch this address?". Create `polite.py` and start with the setup.

```python
import hashlib
import time
from pathlib import Path
from urllib.parse import urljoin
from urllib.robotparser import RobotFileParser

import requests

BASE_URL = "http://localhost:8000"
AGENT = "ClassProjectBot"
HEADERS = {"User-Agent": f"{AGENT}/1.0 (student project; contact: you@example.com)"}
CACHE_DIR = Path("cache")
CACHE_DIR.mkdir(exist_ok=True)


def load_robots(base_url):
    response = requests.get(urljoin(base_url, "/robots.txt"), headers=HEADERS, timeout=10)
    parser = RobotFileParser()
    if response.status_code == 200:
        parser.parse(response.text.splitlines())
    elif response.status_code == 404:
        parser.allow_all = True  # no robots.txt means no stated limits
    else:
        parser.disallow_all = True  # be cautious when we cannot read the rules
    return parser


robots = load_robots(BASE_URL)
delay = robots.crawl_delay(AGENT) or 1.0  # honor the site's request, else wait 1 second
last_request = 0.0
```

The `User-Agent` header tells the site who is visiting. Use a name that is honest and includes a way to contact you, so the owner can reach you instead of blocking you. Never pretend to be a browser.

We fetch `robots.txt` ourselves with that header, rather than letting the parser do it, so even that first request is properly labeled.

## Step 2: Fetch slowly and cache everything

Add the fetch function to the same file.

```python
def polite_get(path):
    """Return the page text, or None if robots.txt says to stay away."""
    global last_request
    url = urljoin(BASE_URL, path)
    if not robots.can_fetch(AGENT, url):
        print(f"skipped (disallowed by robots.txt): {path}")
        return None

    cache_file = CACHE_DIR / (hashlib.sha256(url.encode()).hexdigest() + ".html")
    if cache_file.exists():
        print(f"from cache: {path}")
        return cache_file.read_text(encoding="utf-8")

    wait = delay - (time.monotonic() - last_request)
    if wait > 0:
        time.sleep(wait)
    response = requests.get(url, headers=HEADERS, timeout=10)
    last_request = time.monotonic()
    response.raise_for_status()
    cache_file.write_text(response.text, encoding="utf-8")
    print(f"downloaded: {path}")
    return response.text


if __name__ == "__main__":
    polite_get("/books.html")
    polite_get("/private/secret.html")
    polite_get("/books.html")
```

Run `python polite.py` and you should see:

```text
downloaded: /books.html
skipped (disallowed by robots.txt): /private/secret.html
from cache: /books.html
```

Three good habits are at work here. The function **checks permission** before every request. It **waits** at least the delay the site asked for between downloads. And it **caches** each page on disk, so asking for the same page twice costs the site nothing. Caching also helps you: while you are fixing your parsing code you can rerun it a hundred times and download the page only once. Set a `timeout` on every request so a slow server cannot freeze your program.

## Step 3: Extract the data

Create `clean.py`. It uses `polite_get`, then turns the HTML into rows with BeautifulSoup.

```python
import pandas as pd
from bs4 import BeautifulSoup

from polite import polite_get

html = polite_get("/books.html")
soup = BeautifulSoup(html, "html.parser")

rows = [
    {
        "title": book.h2.get_text(strip=True),
        "price": book.select_one(".price").get_text(strip=True),
    }
    for book in soup.select(".book")
]
df = pd.DataFrame(rows)
print("raw:")
print(df)
```

A CSS selector such as `.book` finds every element with that class. Your browser's "inspect element" tool shows the structure of a real page so you can choose the right selectors. Pages change over time, so expect to adjust them now and then.

## Step 4: Clean the data

Scraped data is almost never tidy. Our raw table has a dollar sign in every price, a missing value written as `N/A`, and a duplicated book. Add the cleaning to the end of `clean.py`:

```python
df["price"] = pd.to_numeric(df["price"].str.replace("$", "", regex=False), errors="coerce")
df = df.drop_duplicates().dropna(subset=["price"])
df.to_csv("books.csv", index=False)

print("\ncleaned:")
print(df)
print(f"\naverage price: {df['price'].mean():.2f}")
```

Run `python clean.py`. The cleaned table keeps three books: Intro to Python at 12.50, Data Structures at 20.00 and Graph Theory at 18.75, and the average price prints as 17.08. Here is what each step did:

- `str.replace` removed the dollar signs, and `to_numeric` turned the text into numbers. With `errors="coerce"`, anything that is not a number (the `N/A`) becomes a missing value instead of crashing the program.
- `drop_duplicates` removed the repeated row.
- `dropna` removed the row with no price.
- `to_csv` saved the result, so later analysis never needs the website again.

## A responsible scraper's checklist

| Habit | Why it matters |
| --- | --- |
| Use an official API when one exists | It is stable, fast and permitted |
| Read the terms and `robots.txt` | The owner sets the rules |
| Send an honest `User-Agent` with contact details | The owner can talk to you |
| Wait between requests | You avoid slowing down the site for real visitors |
| Cache pages and avoid re-downloading | Less load for them, faster work for you |
| Skip logins and personal data | Privacy is not yours to give away |
| Stop if asked | Respect beats data |

## Takeaway

Scraping is a skill built on manners as much as code. Look for an API first, read the rules, label your program honestly, move slowly and save what you download. Only then parse and clean the data, keeping just what you need and nothing personal. Practise on a server you control until the habits feel automatic, and you will collect good data without making anyone's day worse.
