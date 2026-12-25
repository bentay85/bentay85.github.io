---
title: "One PC for Flat Gaming, VR and Local AI"
description: "The parts in the PC I use for flat games, VR and local AI, with what each one cost and when I bought it."
pillar: homelab
cover_alt: "The inside of my gaming and AI desktop PC"
---

# One PC for Flat Gaming, VR and Local AI

Playing games on a flat screen, streaming VR games to a headset and running AI models at home sounds like a job for three expensive machines. I do all of it on one mid-range desktop, which I upgraded a few parts at a time.

It is overkill for gaming alone, but this PC has more than one job. This post lists every part, what it cost and why it matters for each job. You can use it to plan a similar PC, or to decide which upgrade to buy first.

## What you need

These are the parts in my PC:

- **Processor (CPU):** AMD Ryzen 7 5700X, with 8 cores.
- **CPU cooler:** Thermalright Assassin X 120 Refined SE.
- **Motherboard:** MSI PRO B550M-P WIFI6E.
- **Memory (RAM):** 64 GB Corsair Vengeance LPX DDR4 at 3200 MHz, as two 32 GB sticks.
- **Graphics card (GPU):** Zotac Gaming GeForce RTX 4060 Ti 16GB AMP.
- **Main storage:** 1 TB Crucial P3 Plus NVMe SSD.
- **Backup drive:** 512 GB Transcend 220S, a Gen 3 NVMe SSD. It was the main drive in my old PC.
- **Wireless:** MSI Herald-BE Wi-Fi 7 adapter, carried over from an older build.
- **Power supply:** Corsair RM750e, rated at 750 W.
- **Case:** SilverStone PS15, kept from a budget gaming PC I had in 2019.
- **Fans:** two Arctic P12 at the front and one Arctic P12 Pro at the back.

## How it works

The three jobs lean on different parts of the PC:

| Job | What matters most |
| --- | --- |
| Flat games | The graphics card, which draws the picture |
| Wireless VR | The graphics card, plus a fast and steady connection to the headset |
| Local AI | Graphics memory (VRAM) first, then system memory (RAM) |

### Why AI needs both kinds of memory

A PC has two kinds of memory, and a large AI model can use both:

- **VRAM** is the memory built into the graphics card. It is the fastest place to run a model, but mine has only 16 GB.
- **RAM** is the PC's main memory. It is slower for AI, but I have 64 GB of it.

When a model is too big for VRAM, some software splits it. The parts used most stay in VRAM for speed, and the rest sits in RAM. More of both means you can run bigger models, so these are the two most important choices in this build.

For a worked example with real numbers, see [how a large model fits into 16 GB of VRAM and 64 GB of RAM]({{ '/2026/11/13/strata-memory.html' | relative_url }}).

> **Note:** This is overkill for gaming. If you only play games, you can spend less, starting with the RAM. I bought this much memory because the same PC also runs AI models.

## What it cost

I live in Singapore, so prices are in Singapore dollars (SGD), with US dollars (USD) in brackets. I used one rate throughout, S$1 = US$0.77 from December 2026, and rounded the USD figures.

### Parts with a receipt

These are the prices I paid:

| Part | Bought | Price |
| --- | --- | ---: |
| Zotac Gaming GeForce RTX 4060 Ti 16GB AMP | 6 January 2024 | S$655.34 (US$505) |
| 64 GB DDR4 RAM | 23 January 2025 | S$134.80 (US$104) |
| CPU cooler | 30 January 2025 | S$28.00 (US$22) |
| 1 TB Crucial P3 Plus | 6 April 2025 | S$74.83 (US$58) |
| Ryzen 7 5700X, motherboard and power supply, as a bundle | 15 August 2026 | S$534.00 (US$411) |
| **Subtotal** | | **S$1,426.97 (US$1,099)** |

### Parts without a receipt

These are estimates from Singapore online listings I looked up in December 2026, not what I paid. Some of those listings are older:

| Part | Estimated price |
| --- | ---: |
| MSI Herald-BE Wi-Fi 7 adapter | S$89 (US$69) |
| 512 GB Transcend 220S SSD | S$106 (US$82) |
| SilverStone PS15 case | S$89 (US$69) |
| Two Arctic P12 fans | S$16 (US$12) |
| Arctic P12 Pro fan | S$18 (US$14) |
| **Subtotal** | **S$318 (US$245)** |

That makes about **S$1,745 (US$1,344)** for the PC. The VR headset is extra.

> **Warning:** Prices have gone up since I bought the key parts, so don't expect to match what I paid. RAM and SSDs [rose sharply in 2026 because of a memory shortage](https://www.digitalcitizen.life/dram-and-ssd-prices-surge-again-as-memory-shortages-hit-pcs-and-phones/), and graphics cards can swing a lot too. I bought mine before that:
>
> - **Graphics card:** 6 January 2024, for S$655.34 (US$505).
> - **RAM:** 23 January 2025, for S$134.80 (US$104). In December 2026, I found the same kind of kit, new and sealed, listed at S$588 (US$453).
> - **1 TB SSD:** 6 April 2025, for S$74.83 (US$58).
>
> Check today's prices for these three before you plan a build.

## Why these parts

### Graphics card: memory over speed

The RTX 4060 Ti came in 8 GB and 16 GB versions. For local AI, the 16 GB is the whole point, because it decides which models you can run comfortably.

### RAM: room for bigger models

With 64 GB, I can run a model far too big for the graphics card alone. With one of them loaded, the PC uses 59.5 GB of RAM, so there is very little to spare.

### Processor and motherboard: keep what works

I chose the Ryzen 7 5700X so that I could keep the cooler I already had.

I stayed on AM4, AMD's older processor socket, because of memory. The newer AM5 socket needs DDR5 RAM, which was expensive, and I wanted to keep my 64 GB of DDR4.

### Storage: a lucky match

The motherboard has two slots for NVMe SSDs. One runs at PCIe Gen 4 speed and the other at the slower Gen 3. My Crucial drive is Gen 4 and my old Transcend drive is Gen 3, so each has a slot that matches it and neither is held back. I didn't plan that. It was a coincidence.

### Wi-Fi 7 adapter: fast downloads

The motherboard already has Wi-Fi 6E, but I had the Wi-Fi 7 adapter from an older build, so I carried it over. It connects to my router with Multi-Link Operation (MLO), a Wi-Fi 7 feature that uses more than one Wi-Fi band at the same time. That gives me fast downloads for AI models from Hugging Face and PC games from Steam, which are often very large.

### Power supply: ready for the next card

Zotac recommends a 500 W power supply for the RTX 4060 Ti, so 750 W is more than I need today. I chose it to leave room for a graphics card upgrade.

### Case and fans: simple airflow

The two front fans pull cool air in, and the one at the back pushes warm air out. The front pair is daisy-chained, which means one fan plugs into the other, so both need only one connector on the motherboard.

## What I use it for

- **Flat games:** mostly RPGs and cinematic adventures, along with long-running online games such as World of Warcraft and Elder Scrolls Online.
- **VR:** PC games streamed wirelessly to a Quest 3 with Virtual Desktop. I also wrote about [setting up a dedicated VR router]({{ '/2026/03/29/vr-network.html' | relative_url }}).
- **Local AI:** a [coding agent that runs on my own hardware]({{ '/2026/11/13/strata-opencode.html' | relative_url }}), and a workflow that [turns a picture into a 3D model]({{ '/2026/12/25/image-to-3d-workflow.html' | relative_url }}). One full run of that takes just under five minutes.

## The result

One PC covers all three hobbies, and spreading the purchases over several years kept each bill manageable. If you already have a desktop and want to try local AI, look at the graphics card's memory first, then the RAM.

There are a few limits to know about:

- **It does one heavy job at a time.** A large AI model fills nearly all the memory, so I have to close it before doing anything else demanding.
- **AM4 is an older platform.** A big processor upgrade later would mean a new motherboard and new RAM.
- **The total is a guide.** Almost a fifth of it is estimated, and prices move.

**Next:** To see what this hardware can do, [set up a local coding agent with Strata and OpenCode]({{ '/2026/11/13/strata-opencode.html' | relative_url }}).
