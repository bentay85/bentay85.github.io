---
title: "Turn an Old Laptop into a Home Dashboard"
description: "An old laptop now shows the weather, trains, buses and our calendar at a glance, all day long."
pillar: homelab
cover_alt: "An old HP laptop folded back like a tent, showing a dark blue dashboard with the time, weather, calendar, train alerts and bus arrival times"
---

# Turn an Old Laptop into a Home Dashboard

Checking the weather, the next bus, train delays and the calendar usually means opening four different apps. I put all of it on one screen instead. An old laptop shows everything at a glance, all day, and nobody has to touch it.

This post explains how it works, where the information comes from and how to set up something similar. I live in Singapore, so the weather and transport sources are local, but the same idea works anywhere with public data.

## What you need

- **An old laptop.** Mine is an HP with a screen that folds right back, so it stands up like a tent.
- **[Ubuntu Desktop](https://ubuntu.com/download/desktop)**, a free operating system. It replaces Windows on the laptop.
- **A free LTA DataMall account key**, for bus and train information. You can request one from the [Land Transport Authority](https://datamall.lta.gov.sg/).
- **A Google account**, if you want your calendar on the screen.
- **Some comfort with Python.** I wrote the dashboard as a small Python program.

## How it works

The program fills the whole screen with five cards. Each one collects its own information and updates at its own pace:

| Card | Where it comes from | How often it updates |
| --- | --- | --- |
| Clock | The laptop | Every minute |
| Weather | [data.gov.sg](https://data.gov.sg/), the government's open data site | Every 10 minutes |
| Bus arrivals | LTA DataMall | Every minute, from 6 am to 11 pm |
| Train alerts | LTA DataMall | Every 15 minutes |
| Calendar | Google Calendar | At midnight, and when the program starts |

These services offer an API, a way for one program to ask another for information. The dashboard asks for just the few facts it needs and draws them in large, clear text.

### What each card shows

- **Weather:** the temperature and rainfall from the nearest stations that are reporting, plus the two-hour forecast for my area. If the rain gauge says it's raining, that overrides a dry forecast.
- **Bus arrivals:** the next three buses at my stop. A coloured dot shows how full each one is: green for seats, amber for standing room and red for crowded.
- **Train alerts:** "All train services normal" on a good day, or the details of any disruption.
- **Calendar:** today's events from my own calendar and a shared one. The program can read the calendar but can't change it.

### What happens when something breaks

A screen that runs all day has to cope with a bad connection. If a service stops responding, its card keeps the last good information and its dot turns amber, so you know it's out of date. The program keeps trying in the background, and the other cards carry on as normal.

## Step 1: Set up the laptop

1. Install Ubuntu Desktop. This erases the laptop, so copy off anything you want to keep first.
2. Set your user account to log in automatically, so the dashboard comes back by itself after a restart.
3. Leave the laptop plugged in.

## Step 2: Get access to the information

1. **Buses and trains:** request your account key from LTA DataMall. Find your bus stop code too, which is the five-digit number on the bus stop sign.
2. **Weather:** nothing to do. The data.gov.sg weather service works without a key.
3. **Calendar:** create a sign-in file in the Google Cloud console, choosing the desktop app type and read-only calendar access. You approve it once in a browser, and the program stays signed in after that.

> **Warning:** Keep your keys and sign-in files out of anything you share. Mine sit in separate files that are never uploaded with the code.

## Step 3: Build the dashboard

I used Python with PySide6, a toolkit for making desktop apps. You could also build yours as a web page and open it full screen in a browser.

Whichever you choose, start with one card. A single request shows how simple the weather data is to read:

```bash
curl https://api-open.data.gov.sg/v2/real-time/api/air-temperature
```

It returns a list of weather stations and their latest temperatures. Pick the station closest to you, show the number, then move on to the next card.

## Step 4: Keep the screen on

Ubuntu normally turns the screen off after a few minutes. These commands stop that:

```bash
gsettings set org.gnome.desktop.session idle-delay 0
gsettings set org.gnome.settings-daemon.plugins.power sleep-inactive-ac-type 'nothing'
```

The first keeps the screen on. The second stops the laptop going to sleep while it's plugged in.

## Step 5: Start it automatically

Ubuntu opens any program listed in the `~/.config/autostart` folder when you log in. Create a file there called `dashboard.desktop`:

```ini
[Desktop Entry]
Type=Application
Name=Dashboard
Exec=/home/yourname/dashboard/start.sh
```

Change the `Exec` line to point to the script that starts your own dashboard, and make sure that script is allowed to run.

## The result

The old laptop now has a proper job. One glance tells us whether to take an umbrella, whether the trains are running and how long we have until the next bus.

There are a few limits to know about:

- **New calendar events don't appear straight away.** The calendar only updates at midnight, unless you set it to check more often.
- **It covers one bus service at one stop.** That suits us, but a busier stop would need a different layout.
- **Anyone in the room can read it.** Think about which calendars you put on the screen.

**Next:** For more home automation, see how I [control the lights and fan from my phone's home screen]({{ '/2026/10/30/phone-homescreen-lights-fan.html' | relative_url }}).
