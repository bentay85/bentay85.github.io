---
title: "Make a Smart Clock Switch Your TV On and Off"
description: "Using an infrared smart clock and Python to switch the TV on and off with the PC."
pillar: homelab
cover_alt: "Illustration of a desk clock sending an infrared beam to a television"
---

# Make a Smart Clock Switch Your TV On and Off

An old living room TV makes a good computer monitor, with one annoyance: it doesn't behave like one. It stays off when you start the PC, and stays on after you shut down.

My wife recently gave me a [desk clock and calendar](https://manuals.plus/tuya/smart-ir-remote-control-with-temperature-humidity-sensor-manual) with a built-in infrared (IR) transmitter, the same technology a TV remote uses. With a little Python, it now switches my TV on and off along with my PC.

## What you need

- **A Tuya-compatible IR device.** Mine is built into a clock, but a standalone "IR blaster" works on the same principle.
- **Your TV's original remote**, to copy the power button from.
- **[Python](https://www.python.org/downloads/)** on your PC.
- **The Group Policy Editor**, to run scripts when Windows starts and shuts down. Windows Home doesn't include it.

## How it works

1. The IR device learns the signal from your remote's power button.
2. A short Python script, using the **tinytuya** library, tells the device to replay that signal.
3. Windows runs the script every time the PC starts up or shuts down.

## Step 1: Set up the IR device

Set up the device in its Android app as usual. Before you go on, check that you can control the TV from your phone.

## Step 2: Create a Tuya developer account

Your PC needs a "local key" to talk to the device directly, and Tuya provides it through a developer account. You only need to do this once.

1. Sign up at [iot.tuya.com](https://iot.tuya.com).
2. Create a new cloud project. Write down the **Access ID/Client ID**, the **Access Secret/Client Secret** and the region.
3. Add your IR device to the project by using the QR code with the app.

## Step 3: Get the device details

1. Install tinytuya and start its setup wizard:

    ```powershell
    pip install tinytuya
    python -m tinytuya wizard
    ```

2. Enter the Access ID as the API Key and the Access Secret as the API Secret.
3. Choose to scan for devices, then enter the region you picked for the cloud project.
4. Answer yes to **Download DP Mappings** and yes to polling local devices.
5. Open `devices.json` and find the ID, key, IP address and version of your IR device.

Keep the key private. Anyone on your network who has it can control the device.

## Step 4: Learn the power button

Fill in your device details in the script below and run it. Then point your TV remote at the IR device and press the power button.

```python
import tinytuya
import json
d = tinytuya.Device('fill in smart IR device ID', 'fill in smart IR device IP address', 'fill in smart IR device key')
d.set_version('fill in smart IR device version')
payload = d.generate_payload(tinytuya.CONTROL, {'201':'{"control":"study"}'})
d.send(payload)
print("Smart IR Device is now in Learning Mode. Point your TV remote at it and press POWER.")
data = d.receive()
print("Received Raw IR Code:", data)
```

Copy the IR code it prints. You need it in the next step.

## Step 5: Send the signal from Python

Save this script as `main.py`, again with your own details. It connects to the IR device and replays the code you just learned. My device uses protocol version 3.5.

```python
from tinytuya.Contrib import IRRemoteControlDevice

d = IRRemoteControlDevice('fill in smart IR device ID', 'fill in smart IR device IP address', 'fill in smart IR device key', control_type=1)
d.set_version('fill in smart IR device version')

ir_code = "Learned IR code from the button of your actual remote"

result = d.send_button(ir_code)
```

Run it with `python main.py`, and the TV should switch off. To switch it back on without seeing the screen, press the up arrow and then Enter to run the same command again.

## Step 6: Create the startup and shutdown files

Create a file called `startup.bat` with the lines below, using the path to your own project folder. Then save an identical copy as `shutdown.bat`.

```bat
@echo off
cd /d "C:\path\to\your\project"
python main.py
```

Both files can be the same because most remotes have a single power button that switches between on and off. If your TV needs a separate "off" signal, pass the script a flag such as `--shutdown-mode` and check for it with `sys.argv`.

## Step 7: Run them automatically

I used the Group Policy Editor instead of Task Scheduler because it was more reliable during startup and shutdown.

1. Press `Win + R`, type `gpedit.msc` and press Enter.
2. Go to **Computer Configuration** > **Windows Settings** > **Scripts (Startup/Shutdown)**.
3. Open **Startup** and add `startup.bat`.
4. Open **Shutdown** and add `shutdown.bat`.

## Step 8: Reserve the IP address

The script finds the IR device by its IP address, so that address must not change. In your router's settings, look for **Address Reservation**, often under **Advanced > DHCP Server**. Reserve the device's current IP address for its MAC address. Both are listed in `devices.json`.

## The result

When I press the power button on my PC, the clock signals the TV, and the picture is ready by the time I reach the login screen. When I shut down, the TV switches off too.

One limitation is that the power signal is a toggle. If the TV is already on when the PC starts, the signal will switch it off.

**Next:** I later used the same clock to [control my lights and fan from my phone]({{ '/2026/10/30/phone-homescreen-lights-fan.html' | relative_url }}).
