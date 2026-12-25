---
layout: section
title: "Prompt: local AI on a budget"
description: "Running language models, voice agents and image generation locally on one consumer GPU."
pillar: prompt
permalink: /prompt/
---
{% assign p_mcp = site.posts | where: "slug", "mcp" | first %}
{% assign p_mcp_search = site.posts | where: "slug", "mcp-search" | first %}
{% assign p_comfyui = site.posts | where: "slug", "comfyui" | first %}
{% assign p_pipecat = site.posts | where: "slug", "pipecat" | first %}
{% assign p_pinn = site.posts | where: "slug", "pinn" | first %}
{% assign p_strata = site.posts | where: "slug", "strata-opencode" | first %}

Local AI is where I spend most of my engineering time. On [Civitai](https://civitai.com/user/PixelMuseAI) I go by PixelMuseAI: I have been part of the community since late 2023, published two dozen models, and shared the images and videos they generate, picked up tens of thousands of times by other makers.

My biggest project so far is [speech2speech_ai](https://github.com/bentay85/speech2speech_ai) on GitHub: a real-time speech-to-speech avatar that runs entirely on a single consumer GPU. You talk to a lip-synced AI avatar while a voice detector gates the microphone, Gemma 4 (with audio input, via llama.cpp) forms the answers, Kokoro TTS speaks the replies, and a FlashHead model animates the avatar. It also takes webcam or desktop screenshots as input, so the agent can see what you see. It grew out of an earlier experiment, a [Pipecat + Qwen3-VL multimodal voice agent with vision]({{ p_pipecat.url | relative_url }}).

Most of what I learn ends up written up here as I go: [wiring MCP servers into LLM tools]({{ p_mcp.url | relative_url }}), [getting a language model to search the internet]({{ p_mcp_search.url | relative_url }}), [migrating to a fresh ComfyUI install]({{ p_comfyui.url | relative_url }}), and [running a fully local coding agent on an RTX 4060 Ti]({{ p_strata.url | relative_url }}). I also keep a foot in the research side, with [Physics-Informed Neural Networks]({{ p_pinn.url | relative_url }}).
