---
title: "Does a 256K Context Fit on a 16 GB GPU?"
description: "The memory sums behind running a large local model on an RTX 4060 Ti, checked against real measurements."
pillar: prompt
cover_alt: "Illustration of glowing memory blocks fitting tightly into a graphics card"
---

# Does a 256K Context Fit on a 16 GB GPU?

Yes, but only just. A *context window* is how much text an AI model can hold at once, and 256K tokens is a lot for a home PC. This post works out where all the memory goes, then compares the estimate with what my PC reports.

This is part 2 of 3. Part 1 covers [setting up Strata and OpenCode]({{ '/2026/11/13/strata-opencode.html' | relative_url }}), and part 3 covers [teaching the agent its limits]({{ '/2026/11/13/local-agent-rules.html' | relative_url }}).

## What I tested

- **Graphics card:** Zotac Gaming GeForce RTX 4060 Ti 16GB AMP, with 16 GB of memory (VRAM).
- **System RAM:** 64 GB of DDR4.
- **Model:** Qwen3.8-Flash-Next in the IQ3_S version, running in [Strata](https://github.com/Niko1221/Strata).
- **Context window:** 262,144 tokens (256K).

The estimates use the figures in Strata's own documentation, with everything else on its default settings.

## How it works

The model is a *mixture of experts*. It is made up of many specialised parts, and only some of them are needed for each word. Strata uses that to split the work:

- **The experts** go in system RAM. The busiest ones are also copied to the graphics card for speed.
- **The rest of the model** stays on the graphics card.
- **A 29 GB lookup table** stays on the SSD and is read only when needed.
- **The conversation's working memory**, called the KV cache, is kept mostly in system RAM.

## System RAM: the tight spot

| What uses it | Size |
| --- | ---: |
| Experts | 50.0 GB |
| KV cache for 262,144 tokens (about 13.7 KB each) | ~3.4 GB |
| Image reader, running on the CPU | ~1 GB |
| **Total** | **~54.4 GB** |
| **Left for Windows and apps** | **~9.6 GB** |

Strata's rule of thumb is to have enough RAM for the experts plus about 10 GB. That comes to 60 GB, so a 64 GB PC passes.

It is still close to the limit. Strata's documentation recommends a 128K context for this model and says to keep little else open on a 64 GB PC. A longer context is allowed, but it comes with a warning.

## Graphics memory: easier than it looks

| What uses it | Size |
| --- | ---: |
| Parts of the model that aren't experts | ~4.8 GB |
| Draft layer, which speeds up writing | ~0.7–1 GB |
| Active part of the KV cache (about 32K tokens) | ~0.4 GB |
| Image reader | 0 GB |
| **Fixed total** | **~6 GB** |
| Copies of the busiest experts | ~9.3 GB |
| **Total in use** | **~15.3 GB** |

Two design choices keep this under 16 GB:

- **Most of the conversation stays in RAM.** Above 64K tokens, Strata keeps only the part it is actively reading on the graphics card. That takes about 0.4 GB instead of 3.4 GB.
- **Images are read by the CPU.** On cards with less than 24 GB, reading a picture takes a few seconds longer but uses no graphics memory. My preset sets `"vision": "cpu"` to make sure of it.

Strata then fills the spare graphics memory with copies of the busiest experts, because every extra gigabyte makes the model faster. The card looks almost full, but that is by design.

## What my PC reports

| Memory | Estimate | Task Manager |
| --- | ---: | ---: |
| System RAM | ~54.4 GB | 59.5 GB of 64 GB |
| Graphics memory | ~15.3 GB | 15.3 GB of 16 GB |

The graphics memory matches. System RAM is about 5 GB higher because the estimate covers only the model. Windows and Strata's own overhead take up the rest. That leaves 4 to 5 GB free in practice, not the 9.6 GB in the estimate.

## How fast is it?

I haven't measured the speed on my own PC. Strata's published tests, on a 12 GB RTX 5070, show this model writing 45 to 52 tokens a second and reading long prompts at 1,400 to 1,600 tokens a second. It slows down as the context fills. I would expect my 4060 Ti and DDR4 memory to be somewhat slower.

## Getting your memory back

With so little free, I can't run tests or open another AI model while this one is loaded. To free the memory:

1. In the Strata terminal, press `q`.
2. Choose **Stop serving and free memory**.

This releases about 15 GB of graphics memory and 59 GB of RAM. Use the menu option instead of closing the terminal window, which can leave the memory in use.

To start the model again, run:

```powershell
strata launch --preset "IQ3_S 256K"
```

It is usually back within seconds, because Windows keeps recently used files in memory.

## The result

A 256K context does fit on a 16 GB graphics card with 64 GB of RAM, and the measurements back up the sums. System RAM is the real limit, not the graphics card. Plan to run very little else alongside it.

**Next:** [Teach a local coding agent its limits with AGENTS.md]({{ '/2026/11/13/local-agent-rules.html' | relative_url }})
