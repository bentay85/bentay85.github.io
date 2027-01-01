---
title: "Control Your Lights and Fan from Your Phone's Home Screen"
description: "One-tap home screen buttons that control the room lights and fan, with no PC involved."
pillar: homelab
cover_alt: "Illustration of a phone controlling a lamp and a standing fan"
---

# Control Your Lights and Fan from Your Phone's Home Screen

I already had a [smart clock that switches my TV on and off]({{ '/2026/04/15/smart-clock.html' | relative_url }}) with my PC. That works well, but only while the PC is running. Next, I wanted one tap on my phone to control my lamp and my Xiaomi fan, with no PC involved.

Both devices are on my home network, so the phone can talk to them directly.

## What you need

- **An Android phone** on the same network as your devices.
- **A Tuya-compatible IR device**, to control the lamp. Mine is built into the clock from the earlier post.
- **A Xiaomi smart fan.** Mine is the `dmaker.fan.1c` model.
- **[WinSCP](https://winscp.net/)** on your PC, to copy files to the phone.
- **Some comfort with a command line.** This project involves more of it than most of my guides.

## How it works

| Part | What it does |
| --- | --- |
| Termux | Runs Linux commands and Python on Android |
| Termux:Widget | Puts scripts on the home screen as buttons |
| tinytuya | Sends the lamp's signal through the IR device |
| python-miio | Controls the Xiaomi fan over the network |

The two devices behave differently, and the script allows for that:

- **The fan reports back.** The script reads whether it is on, sends a command only if something needs to change, then checks again. Pressing the button twice does no harm.
- **The lamp doesn't.** Infrared works like a TV remote: the signal goes out and nothing comes back. The lamp's remote has one power button, so each press simply switches the lamp to the opposite state. If the lamp ends up wrong, press the same button again. The lamp switches over and the fan stays as it is.

## Step 1: Install Termux

I installed Termux through F-Droid, an app store for open-source software, because the Play Store doesn't have a working version.

1. Install [F-Droid](https://f-droid.org/en/) from its website.
2. In F-Droid, install **Termux** and **Termux:Widget**.

## Step 2: Connect your PC to the phone

I copied the files over with SSH, a secure way to connect two devices. In Termux, run these commands to install it, set a password and start the server. Set the password before starting the server, or you won't be able to log in.

```bash
pkg install openssh
passwd
sshd
```

Next, find your username:

```bash
whoami
```

You also need the phone's IP address. Mine was listed under connected devices on my router's admin page.

In WinSCP, choose **SFTP** and enter the phone's IP address, port **8022**, your username and your password. You can now copy the project folder to the phone.

> **Note:** Files made on Windows mark the end of each line differently, which stops scripts from running on Android. To fix a script, run `sed -i 's/\r$//'` followed by its filename. My install script does this automatically.

## Step 3: Collect the device details

- **IR device:** you need its device ID, local key and IP address. [Steps 2 and 3 of the smart clock post]({{ '/2026/04/15/smart-clock.html' | relative_url }}) explain how to get them. I reused the values from `devices.json` on my PC.
- **Lamp:** you need the IR code for its power button, learned as in Step 4 of the same post.
- **Xiaomi fan:** you need its token, which works like a password. I got mine by signing in to my Xiaomi account with the [Xiaomi Cloud Tokens Extractor](https://github.com/PiotrMachowski/Xiaomi-cloud-tokens-extractor).

Put everything in a file called `config.toml` beside the script. This keeps your keys out of the code, so you can share the code safely.

```toml
[fan]
ip = "192.168.0.101"
token = "fill in fan token"
model = "dmaker.fan.1c"

[ir]
ip = "192.168.0.100"
device_id = "fill in smart IR device ID"
local_key = "fill in smart IR local key"
protocol_version = "3.5"

[[ir.commands]]
name = "light power on/off"
code = "learned IR code from the lamp remote's power button"
```

## Step 4: Reserve the IP addresses

The script finds both devices by IP address, so those addresses must not change. In your router's settings, look for **Address Reservation**, often under **Advanced > DHCP Server**, and reserve one for each device. Mine are `192.168.0.100` for the IR device and `192.168.0.101` for the fan.

## Step 5: Write the script

My script, `home_group.py`, has three actions:

```text
~/automation/home_group.py on
~/automation/home_group.py off
~/automation/home_group.py status
```

Below is a shortened version of what the **On** button runs. It works, but leaves out the status checks and error handling. It toggles the lamp and turns the fan on.

```python
import json
import time
import tomllib
from pathlib import Path

import tinytuya
from miio import Fan1C

config_file = Path(__file__).resolve().parent / "config.toml"
config = tomllib.loads(config_file.read_text(encoding="utf-8-sig"))
fan_cfg, ir_cfg = config["fan"], config["ir"]

# the [[ir.commands]] entry holding the lamp's single power code
code = next(c["code"] for c in ir_cfg["commands"] if c["name"] == "light power on/off")

fan = Fan1C(fan_cfg["ip"], fan_cfg["token"], model=fan_cfg.get("model", "dmaker.fan.1c"))
fan.on()  # or fan.off()

payload = json.dumps(
    {"control": "send_ir", "type": 0, "head": "", "key1": "1" + code},
    sort_keys=True,
)
device = tinytuya.OutletDevice(ir_cfg["device_id"], ir_cfg["ip"], ir_cfg["local_key"])
device.set_version(ir_cfg.get("protocol_version", "3.5"))
device.set_value("201", payload, nowait=True)
time.sleep(0.6)  # let the box finish emitting before the socket closes
```

My IR device never replies to a command, so `nowait=True` tells the script not to wait for an answer. The short pause at the end gives the device time to finish sending the signal.

## Step 6: Install everything on the phone

In Termux, install Python and the two libraries:

```bash
pkg install python
pip install 'python-miio>=0.5.12,<0.6' 'tinytuya>=1.20.0,<2'
```

Then put the files in place:

- `home_group.py` and `config.toml` go in `~/automation/`.
- The button scripts from the next step go in `~/.shortcuts/`, where Termux:Widget looks for them. Older versions used `~/bin/`.
- Every script must be marked as executable with `chmod +x`.

I put all of this in a small `install.sh`, so I can set everything up again with one command.

## Step 7: Add the buttons

Each button is a small script in `~/.shortcuts/`. This one runs the **On** action:

```bash
#!/data/data/com.termux/files/usr/bin/bash
out=$(/data/data/com.termux/files/usr/bin/python "$HOME/automation/home_group.py" on 2>&1); rc=$?
printf '%s\n' "$out"
if command -v termux-toast >/dev/null 2>&1; then
    if [ $rc -eq 0 ]; then termux-toast -s -b '#1d7a33' -fg white "$out"
    else termux-toast -s -b '#8f1d1d' -fg white "$out"; fi
fi
exit $rc
```

The `termux-toast` lines are optional. They show a green or red message with the result, which helps when something goes wrong. To use them, install the Termux:API app and run `pkg install termux-api`.

To place the buttons on your home screen:

1. Long-press the home screen and choose **Widgets** > **Termux:Widget**.
2. Drag one out and pick your shortcut from the list. Mine is called **Lights + Fan On**.
3. Do the same for the **Off** button. If a new shortcut is missing from the list, refresh the widget.

## The result

One tap starts the fan and switches the lamp, even when the PC is off.

There are two things to remember for later. If you pair the fan again, its token changes. If you remove the IR device from the Tuya app and add it back, its local key changes. In either case, copy the new value into `config.toml`.

**Next:** I later replaced these scripts with [one Android app for the lights, fan, aircon and curtains]({{ '/2027/01/01/android-home-app.html' | relative_url }}).
