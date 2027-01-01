---
title: "Control Your Home from One Android App, Built with AI"
description: "My lights, fan, aircon and curtains now share one Android app, which an AI coding agent built from my old Python scripts."
pillar: homelab
cover_alt: "The Home Control app icon, a glowing light bulb, beside two phone screens that show the app's cards for the lights, fan, aircon and curtains"
---

# Control Your Home from One Android App, Built with AI

It started with [a smart clock that switches my TV on and off]({{ '/2026/04/15/smart-clock.html' | relative_url }}). Then came [two home screen buttons for my lights and fan]({{ '/2026/10/30/phone-homescreen-lights-fan.html' | relative_url }}). Those buttons work, but they need Termux, Python and a folder of scripts on the phone.

Now everything has come together in a single Android app called Home Control. It runs the lights, fan, aircon and curtains, and it shows the room temperature. I didn't write the code by hand. Gemini built the app from my old project, and this post explains how you can do the same with yours.

## What you need

- **An Android phone.** My app needs Android 10 or newer.
- **Devices you can already control from a script.** Mine are the infrared (IR) clock and the Xiaomi fan from the earlier posts.
- **An AI coding agent.** I used Gemini Neon (High) in [Antigravity](https://antigravity.google), Google's coding app.
- **JDK 17**, the Java Development Kit. Android's build tools run on it. I used Eclipse Temurin 17, and explain why below.
- **The Android SDK**, the tools that turn the code into an app. I installed the command-line version instead of Android Studio, because an AI agent doesn't need the windows and buttons.
- **A way to copy a file to your phone.** I used Google Drive, so I didn't need a USB cable.
- **A SwitchBot Curtain**, if you want to control your curtains too. Mine is the Curtain 3.

### Which JDK to choose

Several organisations offer JDK 17. Mine is [Eclipse Temurin](https://adoptium.net), version `17.0.21.1+2`, a free build from the Adoptium project. The main difference from Oracle's own version is how long the updates stay free:

| JDK 17 from | Free updates |
| --- | --- |
| Oracle | Free for everyone for three years, until September 2024. Newer updates are free only for uses such as personal projects and development. |
| Eclipse Temurin | Free for everyone until at least January 2029 |

Oracle still supports its version after those three years, but under a stricter licence. For a home project either one works. I prefer Temurin because I don't have to think about the licence.

## How it works

The app talks straight to each device. There is no Termux, no Python and no cloud service in between, and the PC can stay off.

| Device | How the phone reaches it | Does it report back? |
| --- | --- | --- |
| Fan | Wi-Fi | Yes |
| Lights | Wi-Fi to the clock, then infrared | No |
| Aircon | Wi-Fi to the clock, then infrared | No |
| Curtains | Bluetooth | Not reliably |
| Temperature and humidity | Wi-Fi, from the sensor in the clock | Yes |

### What each card does

{% include image.html name="home-control-app" figure=true alt="Two screenshots of the Home Control app. The left one shows five cards: Lights + Fan, Lights, Fan, Aircon and SwitchBot, each with two buttons. In the right one, the Lights and Fan cards are open and show more controls" caption="The app on my phone. On the right, the Lights and Fan cards are open." %}

- **Lights + Fan:** controls both with one tap, like my old home screen buttons.
- **Lights:** power, brightness, and a warmer or cooler white.
- **Fan:** power, three speeds, oscillation, and a choice of **Normal** or **Nature** mode. If you pick a speed while the fan is off, the app uses it the next time you switch the fan on.
- **Aircon:** on and off.
- **SwitchBot:** opens and closes the curtains. Open the card for a pause button and a slider that moves them part of the way.

### The widget

{% include image.html name="home-control-widget" figure=true alt="Illustration of a phone home screen with a Lights + Fan widget that has On and Off buttons, and a message that says Fan on, Light toggled" caption="The home screen widget. This is a mock-up made by Gemini, not a screenshot from my phone." %}

The Lights + Fan card is also a home screen widget, so I don't have to open the app. After each tap, a short message says what happened.

### Only at home

The app can't reach my devices from another network. To make that clear, it checks the name of the Wi-Fi network. Away from home, the buttons are switched off and the widget says **Not at Home**. When the phone joins my Wi-Fi again, the widget wakes up by itself.

### Why not Home Assistant?

Home Assistant is a popular home automation system that works with a huge range of devices. To do that, it needs a computer or small server that stays on, and some time to set up.

My app is the opposite. It is customised for my own needs and knows only the few devices I have. That keeps it lightweight, with nothing to run except the app itself. The screen shows only the buttons I use, laid out the way I like. If you have many devices, or often add new ones, Home Assistant is the better choice.

## Step 1: Start with something that works

The old project was the most useful thing I gave the agent. It held working code for the clock and the fan, and the IR codes I had already learned. The agent didn't have to guess how my devices behave.

If you are starting from nothing, get each device working from a script first. My posts on [the clock]({{ '/2026/04/15/smart-clock.html' | relative_url }}) and [the lights and fan]({{ '/2026/10/30/phone-homescreen-lights-fan.html' | relative_url }}) show how to find the keys and learn the IR codes.

## Step 2: Hand it to the agent

Make a new folder for the app and put the old project inside it. I called mine `ref`, short for reference. Then open the new folder in your coding agent and describe the app you want.

This is an example to start from, not my exact prompt:

```text
Build a native Android app in Kotlin that replaces the Python scripts in ref/.
It must talk to the devices directly, with no Termux, Python or cloud service.
Give each device its own card with On and Off buttons.
Add a home screen widget that controls the lights and fan together.
Package my config file with the app, so that it works as soon as it is installed.
Never commit the config file to Git.
```

> **Warning:** Gemini runs online, so whatever the agent reads can leave your PC. If you don't want it to see your keys, give it a config file with made-up values and swap in the real one before you build.

## Step 3: Build the app

Gemini set up the build so that my `config.toml` is packaged inside the app. It holds the keys, the IP addresses, the IR codes, the name of my Wi-Fi network and the Bluetooth address of my curtain. This means there is nothing to type in or scan for on the phone.

Ask the agent to build the app, or run this in the project folder:

```powershell
.\gradlew.bat :app:assembleDebug
```

The result is an APK, the file Android uses to install an app. Mine is `app\build\outputs\apk\debug\app-debug.apk`.

> **Warning:** With the config file inside, anyone who has the APK can read your keys. Keep it private, and don't share the Google Drive file with anyone.

## Step 4: Install it on the phone

1. Upload the APK to Google Drive.
2. On the phone, open Google Drive, download the APK and open it.
3. If Android asks, allow apps to be installed from this source. It asks because the app doesn't come from the Play Store.
4. Tap **Install**.

## Step 5: Allow the location permission

The widget has to know whether the phone is connected to your home Wi-Fi. Android treats the name of a Wi-Fi network as location information, so the app needs the location permission, even though it never looks up where you are.

1. Open **App info** > **App permissions** > **Location**.
2. Choose **Allow all the time**. The option to allow it only while the app is in use isn't enough, because the widget works when the app is closed.
3. Keep precise location switched on. With only an approximate location, Android hides the name of the network.

Location also has to be switched on for the phone itself.

## Step 6: Add the widget

1. On a Xiaomi phone, open **App info** > **Battery saver** and choose **No restrictions**. This keeps the widget responsive when the screen has been off.
2. Long-press the home screen, choose **Widgets** and drag out the one from Home Control.

## The result

I have tested everything in the app, and it works. One app now does what used to take Termux, Python and several scripts, and it controls more devices than before.

There are some limits to know about:

- **The lights still have only one power signal.** **On** and **Off** send the same one, because the lamp's remote has a single power button. If the lamp ends up wrong, tap again.
- **The aircon doesn't confirm anything.** It has separate signals for on and off, so a second tap does no harm, but the app can't check that the signal arrived.
- **It only works at home.** You can't switch off a forgotten fan from the office.
- **It is made for my devices.** I haven't published the app, and a different fan or IR device would need changes to the code. That is the price of keeping it small.

**Next:** To see how the lights and fan worked before the app, read [how I put them on my phone's home screen]({{ '/2026/10/30/phone-homescreen-lights-fan.html' | relative_url }}).
