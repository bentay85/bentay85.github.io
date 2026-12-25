---
title: "Set Up a Dedicated VR Router for a Quest 2"
description: "Sharing a PC’s Wi-Fi with a dedicated VR router over Ethernet, for wireless PC VR."
pillar: play
cover_alt: "Illustration of a router beaming a signal to a VR headset"
---

# Set Up a Dedicated VR Router for a Quest 2

Wireless PC VR works best when the headset has a Wi-Fi network to itself. My PC gets its own internet over Wi-Fi, though, and my spare router has no "access point mode". The answer was a feature already built into Windows: Internet Connection Sharing (ICS).

## What you need

- **A Windows PC** that gets its internet over Wi-Fi and has a free Ethernet port.
- **A spare router** with 5 GHz Wi-Fi.
- **An Ethernet cable.**
- **A Quest 2.** Other headsets that connect over Wi-Fi should work the same way.

## How it works

The PC receives internet from your main router over Wi-Fi, then shares it through its Ethernet port with the VR router. The VR router acts as a simple wireless transmitter for the headset. One connection then carries both the VR video from your PC and the headset's internet access.

Two addresses matter in the steps below:

| Device | Address |
| --- | --- |
| PC (set by Windows when you turn on sharing) | `192.168.137.1` |
| VR router (set by you) | `192.168.137.2` |

## Step 1: Give the VR router a new address

1. Connect the PC to one of the **LAN** ports on the VR router.
2. Check the Ethernet connection status in Windows. It should show gigabit speed. Some routers have slower 100 Mbps ports, so try another port if it doesn't.
3. Open the router's admin page in a browser. The address is usually `192.168.1.1` or `192.168.0.1`.
4. Change the router's own IP address to `192.168.137.2` and save.

> **Note:** You will lose access to the admin page as soon as you save. That is expected, and the next step brings it back.

## Step 2: Share the PC's internet connection

1. Press `Win + R`, type `ncpa.cpl` and press Enter.
2. Right-click your Wi-Fi adapter (the one with the internet connection) and select **Properties**.
3. Open the **Sharing** tab.
4. Tick **Allow other network users to connect through this computer's Internet connection**.

Windows now gives your Ethernet port the fixed address `192.168.137.1`.

## Step 3: Finish setting up the VR router

Go to `192.168.137.2` in your browser to get back to the router's admin page. Then:

- Turn off the **DHCP server**, so that the PC hands out the IP addresses.
- Give the Wi-Fi network its own name, such as "Quest2".
- Use the **5 GHz** band only.
- Set the channel width to **80 MHz**, or 160 MHz if your router supports it.

## Step 4: Connect the headset

On the Quest 2, open the Wi-Fi settings and join the new network. It should show as connected, with internet access. You can now launch Air Link, Virtual Desktop or Steam Link.

## If it stops working after a restart

Sometimes the headset can't connect after the PC restarts. A small registry change can fix that by telling Windows to keep sharing switched on. Take care in the registry, and change only this value.

1. Press `Win + R`, type `regedit` and press Enter.
2. Go to this location:

    ```
    HKEY_LOCAL_MACHINE\Software\Microsoft\Windows\CurrentVersion\SharedAccess
    ```

3. Right-click in the right-hand pane and select **New > DWORD (32-bit) Value**.
4. Name it `EnableRebootPersistConnection` and set its value to `1`.

## The result

The headset now has its own wireless network, and both VR streaming and internet access run through it. No new hardware or extra software was needed beyond the spare router and a cable.
