---
title: "Have a Video Call with an AI on Your Own PC"
description: "AI Video Call is my free Windows app for talking to a 3D avatar that can hear you, see you and use tools. The AI models run on your own PC."
pillar: prompt
cover_alt: "The AI Video Call app: a 3D avatar in a blue hoodie is talking, with the written conversation beside it and call buttons below"
---

# Have a Video Call with an AI on Your Own PC

Earlier this year I built [a voice agent that can see]({{ '/2026/04/07/pipecat.html' | relative_url }}). It could talk about whatever was in front of my webcam, but it had no face. My next project, [speech2speech_ai](https://github.com/bentay85/speech2speech_ai), gave it one.

AI Video Call is that idea rebuilt as a Windows app, where you talk to a 3D avatar as if you were on a video call. This post shows what it can do, how I got the replies down to about 0.8 seconds, and where it still falls short.

<iframe
  src="https://www.youtube.com/embed/ndVTnhq5p2k"
  title="Video demo of AI Video Call"
  style="width: 100%; aspect-ratio: 16 / 9; border: 0;"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
  loading="lazy">
</iframe>

The call in the video is one continuous take, with no cuts and nothing sped up. I only added the captions, the close-ups and a picture of one small window, which I explain further down.

## What you need

- **A 64-bit Windows PC.**
- **An NVIDIA graphics card with 16 GB of memory.** I use an RTX 4060 Ti.
- **At least 32 GB of RAM.** The language model alone needs about 23 GB of it.
- **35 GB of free disk space.** The setup downloads about 28 GB.
- **A microphone, and speakers or headphones.** A webcam is optional.
- **[AI Video Call, on GitHub](https://github.com/bentay85/AI-Video-Call)**. It is free and open source.

## What it can do

In the video, the avatar:

- tells the time, here and in London
- sees my thumbs up through the webcam
- recognises a picture I drop into the call
- says hello in Chinese and Spanish
- switches my room lights off and on
- stops when I interrupt it, and moves on to my new question
- describes what is on my shared screen

There is more that didn't fit into 86 seconds:

- **Languages:** it understands 14 and speaks 8, and you can change language in the middle of a call.
- **Web search:** it can look things up and show links to the pages it found. This is off until you switch it on.
- **Sharing one window** instead of your whole screen.
- **Your own avatar:** male or female, with your choice of name and 54 voices.
- **Speakers:** the app removes the avatar's own voice from the microphone, so you don't need headphones.
- **A wake name:** if you like, it answers only after you say its name.

## How it works

No single model does everything here. Each one has a job, and they pass the work along:

| Job | Software |
| --- | --- |
| Notice when you speak | Silero VAD |
| Turn speech into text | Cohere Transcribe 2 |
| Understand the words and pictures, and write the reply | Qwen4-35B-A3B, running in llama.cpp |
| Turn the reply into speech | Kokoro |
| Show the avatar and the call window | Godot, a game engine |

Kokoro also reports when each sound is spoken. The app uses those times to move the avatar's mouth, so the lips match the words.

### Fitting it into 16 GB

Everything together peaks at about 15 GB of graphics memory. That only works because I use a heavily compressed version of Qwen4, called `UD-IQ1_S`. One large part of the model, an 11 GB lookup table called the engram, stays in the PC's normal RAM.

## How I kept the replies fast

People leave only about 0.2 seconds between turns in a conversation. The app can't match that, but it usually starts speaking about 0.8 seconds after you stop. These choices made the biggest difference.

### Look while you are still talking

In my earlier voice agent, I took one picture the moment you finished speaking. I have changed my mind about that. The model needs time to read a picture, and all of that time ended up in the silence before the reply.

Now the app takes a new picture about once a second while you speak, and the model reads each one straight away. Only the latest is used for the answer.

| Average time until the avatar speaks | One picture at the end | One every second |
| --- | ---: | ---: |
| Webcam | 1.43 seconds | 0.89 seconds |
| Shared screen | 2.06 seconds | 0.76 seconds |

> **Note:** This is a small test, with 17 replies before the change and 5 after. I also shortened the pause that ends your turn from 0.5 to 0.2 seconds at the same time, so 0.3 seconds of the gain comes from that.

### Read the conversation in advance

The model remembers the conversation it has already read. Anything new, such as its own last reply, is read while you are still speaking. When you stop, only your latest words are left.

### Speak one sentence at a time

Kokoro starts on the first sentence as soon as it is written, while Qwen4 is still working on the next. I didn't go down to single words, because Kokoro needs a whole sentence to sound natural.

### Let the voice go first

Qwen4 and Kokoro share one graphics card, and Qwen4 kept it so busy that a four-second sentence took Kokoro 1.05 seconds to make. I gave Qwen4 the lowest priority in Windows. The same sentence now takes 0.2 seconds, and Qwen4 writes only about 5% slower.

## Letting it control real things

The app can use tools through MCP, the Model Context Protocol. It is a standard way to connect AI models to other programs, and I explained it in [my post about giving a model a calculator]({{ '/2025/08/27/mcp.html' | relative_url }}).

For the video, I wrote a small MCP server that presses the power button of my room lights through an infrared remote. It is the same idea as [the light button on my phone]({{ '/2026/10/30/phone-homescreen-lights-fan.html' | relative_url }}). My server isn't part of the app, but you can add your own under **Tools** in the settings.

> **Warning:** Only add tool servers you trust. The app can ask for your permission before a tool changes something.

## Try it yourself

1. Install NVIDIA driver version 621.24 or newer.
2. Download `AI.Video.Call.zip` from the [latest release on GitHub](https://github.com/bentay85/AI-Video-Call/releases/latest).
3. Extract it to a folder with 35 GB of free space. Don't use Program Files, because the app can't write there.
4. Start `AI Video Call.exe`. The app isn't signed, so Windows may warn you about an unknown publisher. If you are happy to go on, choose **More info**, then **Run anyway**.
5. Press **Download all** and wait until every light is green.
6. Press **Start Video Call** and say hello.

## The result

It feels much closer to a conversation than typing into a chat window, and it runs on a mid-range graphics card. Your voice, camera and screen stay on your PC. If you switch on web search or add an online tool server, whatever the avatar looks up or asks there is sent out.

There are some limits to know about:

- **It sometimes misses a tool call.** The avatar may say it switched the lights without doing it. Setting its language to English, instead of **Automatic**, made this happen much less often for me.
- **It can't tell whether my lights are on.** The infrared remote has one power button and gives no reply, so the avatar only knows that it pressed it.
- **It sees pictures, not video.** It can miss something quick that happens between two of them.
- **The first reply is slower.** It can take about two seconds at the start of a call.
- **Screen recorders miss the small window.** While you share your screen, the call shrinks to a small window that is hidden from screen capture, so that the avatar doesn't see itself. My recording software couldn't see it either, so I added a picture of it to the video.

**Next:** To see the simpler project it all started from, read [how I built a local voice agent that can see]({{ '/2026/04/07/pipecat.html' | relative_url }}).
