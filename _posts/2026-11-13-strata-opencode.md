---
title: "Run a Coding Agent on Your Own GPU with Strata and OpenCode"
description: "Replacing the cloud model behind a coding agent with one that runs on a 16 GB GPU."
pillar: prompt
cover_alt: "Illustration of a graphics card powering a code window"
---

# Run a Coding Agent on Your Own GPU with Strata and OpenCode

AI coding agents usually send your code to a cloud service and charge for it. I replaced the cloud model behind mine with one that runs entirely on my own PC. It is slower, but it is private and costs nothing per use, and it fits on a mid-range graphics card.

This is part 1 of 3. It covers the setup. Part 2 looks at [whether a 256K context fits on a 16 GB GPU]({{ '/2026/11/13/strata-memory.html' | relative_url }}), and part 3 at [teaching the agent its limits]({{ '/2026/11/13/local-agent-rules.html' | relative_url }}).

## What you need

- **A graphics card with 16 GB of memory.** Mine is a Zotac Gaming GeForce RTX 4060 Ti 16GB AMP.
- **64 GB of system RAM.** Mine is DDR4.
- **[Strata](https://github.com/Niko1221/Strata)**, a free, open-source program that runs large AI models on ordinary PCs.
- **[OpenCode](https://opencode.ai/)**, an open-source coding agent. I use the desktop app.

This is enough, but only just. Most of the settings below exist because memory is so tight.

## How it works

Strata runs the AI model and offers it to other programs through the same kind of connection that cloud AI services use. OpenCode connects to it and works as it would with any cloud provider.

The model is too big for the graphics card alone, so Strata splits it. Part of it sits in graphics memory and the rest in system RAM. That is what makes a model this size possible on a 4060 Ti.

## Step 1: Install Strata

Open PowerShell and run:

```powershell
irm -TimeoutSec 120 https://github.com/Niko1221/Strata/releases/latest/download/install.ps1 | iex
```

This downloads a script and runs it straight away, so look through the [Strata project page](https://github.com/Niko1221/Strata) first if you want to know what you are installing.

Then open a new terminal and start it:

```powershell
strata launch
```

Follow the prompts to choose and download a model. I use **Qwen3.8-Flash-Next** in the **IQ3_S** version, which is compressed to use less memory. Once you have saved your settings as a preset, you can start the model in one step:

```powershell
strata launch --preset "IQ3_S 256K"
```

## Step 2: Connect OpenCode

In the Strata terminal, press `7` to open the **Connect** page. It lists the apps Strata supports, with a ready-made setup for each.

{% include image.html name="strata-connect" figure=true alt="Strata's connect screen showing the OpenCode integration tab, with the config template written to ~/.config/opencode/opencode.json and a note that limit.input is required for compaction to work" caption="Strata's Connect page with OpenCode selected." %}

Select **OpenCode**, then press `w` to write the settings to `~/.config/opencode/opencode.json`. Strata keeps a backup of your old file. If you would rather paste them in yourself, press `c` to copy them.

"Vendor tested" means Strata's developers have tried that version of the app. For OpenCode, that was version 1.19.3.

## Step 3: Choose the local model

Open the OpenCode desktop app and pick **Qwen3.8-Flash-Next (local)** from the model list. I leave the reasoning effort at **Medium**.

{% include image.html name="opencode-select-model" figure=true alt="OpenCode desktop app model picker with Qwen3.8-Flash-Next (local) from the Strata (local) provider selected under Recent, and a Medium reasoning-effort setting" caption="The local model in OpenCode's model list." %}

The agent now runs on your own PC.

## Step 4: Adjust the settings

Strata's template works as it is, but I changed a few settings. This is my full `opencode.json`. The API key is hidden here, and Strata creates your own on your machine.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "strata/qwen3.8-flash-next-iq3_s",
  "small_model": "strata/qwen3.8-flash-next-iq3_s",
  "autoupdate": false,
  "compaction": {
    "auto": true,
    "buffer": 32768
  },
  "share": "disabled",
  "provider": {
    "strata": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Strata (local)",
      "options": {
        "baseURL": "http://127.0.0.1:8080/v1",
        "apiKey": "sk-strata-****"
      },
      "models": {
        "qwen3.8-flash-next-iq3_s": {
          "name": "Qwen3.8-Flash-Next (local)",
          "tool_call": true,
          "reasoning": true,
          "limit": {
            "context": 262144,
            "input": 229376,
            "output": 32768
          }
        }
      }
    }
  }
}
```

### Leave room for the answer

A model can only hold so much text at once. This is its *context window*, measured in tokens, which are roughly pieces of words. Your conversation and the model's reply have to share it.

| Setting | Tokens | Purpose |
| --- | ---: | --- |
| `context` | 262,144 | The whole window (256K) |
| `output` | 32,768 | Reserved for the reply (32K) |
| `input` | 229,376 | What is left for the conversation (224K) |

Strata's template sets `input` to 258,048, which lets the conversation fill almost the whole window. I lowered it so there is always room for a full 32K reply. An agent that gets cut off halfway through an edit is no use.

### Summarise before space runs out

When a conversation gets too long, OpenCode can *compact* it by summarising the older parts. With `auto` switched on and a `buffer` of 32,768, that happens just before the reply space would run out.

This only works if `input` is set. Without it, OpenCode never compacts, and long sessions eventually fail with an error.

### Let the model use tools

`tool_call` and `reasoning` tell OpenCode that the model can use tools and think through problems. Without them, OpenCode treats it as a simple chatbot that can't read or edit your files.

### Keep everything private and stable

- **`small_model`** handles small jobs such as naming sessions. Pointing it at the local model means nothing goes to the cloud.
- **`share`** is disabled so that sessions can't be published as links by accident.
- **`autoupdate`** is off because an update could change how OpenCode and Strata work together. I update by hand, after checking that Strata lists the new version as tested.

## The result

I have a coding agent that runs on my own hardware, with a 256K context window and room for a full 32K reply every time. It is slower than a cloud service, but my code stays on my PC unless I choose to push it to GitHub.

The cost is memory. While the model is running, there is almost none left for anything else.

**Next:** [Does a 256K context fit on a 16 GB GPU?]({{ '/2026/11/13/strata-memory.html' | relative_url }})
