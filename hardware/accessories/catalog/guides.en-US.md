---
title: "Accessory guides"
description: "How to connect, turn on and check the accessories of the single-board computers, from the power supply to cameras, displays, wireless and PCIe."
sidebar_position: 2
---

These guides cover the accessories that InHand has tested or selected for its single-board computers. [Accessory overview](/accessories/overview/) shows which item is listed for which board.

:::warning[Disconnect power first]
Shut the board down and disconnect the USB-C supply before you connect or remove anything on a pin header or a flat-cable connector. Connecting parts to a powered board can damage both.
:::

## Power supply {#power-supply}

**Listed item:** USB-C power supply, 5 V / 5 A, with interchangeable CN, US, EU and UK plugs. For Mo 62A and Mo 68A.

1. Fit the AC plug for your country.
2. Connect all other accessories to the board.
3. Connect the USB-C plug to the board, then plug the supply into the mains.

The status LED turns red first. When the system is ready, it blinks green on Mo 62A and stays green on Mo 68A.

If you use another supply, read the 5 V line on its label: it must say 5 A. A higher total wattage of a USB Power Delivery supply does not mean that its 5 V output delivers 5 A.

More: Power & thermal for [Mo 62A](/mo-62a/hardware-development/power-and-thermal/) and [Mo 68A](/mo-68a/hardware-development/power-and-thermal/).

## microSD card {#microsd-card}

**Listed item:** SanDisk 32 GB, Class 10 / U1 / A1. For Mo 62A and Mo 68A.

The card holds the operating system. 16 GB is the minimum for the OS images; a larger card leaves room for updates, AI models and your own files.

1. Write the OS image to the card on your computer. This erases the card. See Install the OS for [Mo 62A](/docs/mo-62a/getting-started/install-os/) and [Mo 68A](/docs/mo-68a/getting-started/install-os/).
2. Insert the card into the board before you connect power. On Mo 68A, push it into J23 until it clicks.

## Cooling fan {#cooling-fan}

**Listed item:** 3007 speed-controlled blower, silver type A, 5 V PWM, 4-pin plug. For Mo 62A and Mo 68A.

Mo 68A needs active cooling, so always run it with the fan fitted. On Mo 62A, the fan provides additional cooling.

The fan connector is J1 on Mo 62A and J7 on Mo 68A. The pin order is the same on both boards:

| Pin | Signal |
|---|---|
| 1 | 5 V |
| 2 | PWM |
| 3 | GND |
| 4 | Tachometer |

Compare the pin order with your fan cable; do not rely on wire colors. Keep the airflow around the fan free. The kernel controls the fan speed.

To read the speed in revolutions per minute, run on the board:

```bash
cat /sys/class/hwmon/hwmon*/fan1_input
```

## RTC battery {#rtc-battery}

**Listed item:** CR2032 battery with a 50 mm lead and a 2-pin, 1.0 mm plug. For Mo 62A and Mo 68A.

The battery keeps the real-time clock running while the board has no power. The connector is J2 on Mo 62A and J8 on Mo 68A. On both boards, pin 1 is GND and pin 2 is the positive side of the battery. Mo 68A also has a `+` mark beside pin 2.

:::warning
Check the polarity of the plug before you insert it. Do not charge, short-circuit, heat or open the battery, and keep it away from children.
:::

To compare the RTC time with the system time, run on the board:

```bash
timedatectl
```

## TTL debug cable {#ttl-debug-cable}

**Listed item:** USB to 3.3 V TTL UART cable, 1 m. For Mo 62A and Mo 68A.

The cable gives you a console when the display and the network are not available. The debug connector is J4 on Mo 62A and J6 on Mo 68A, with the same pin order:

| Board pin | Board signal | Connect to |
|---|---|---|
| 1 | RX | TX of the cable |
| 2 | GND | GND of the cable |
| 3 | TX | RX of the cable |

Leave the power wire of the cable disconnected. Set the terminal to 115200 baud, 8 data bits, no parity, 1 stop bit and no flow control, and open it before you power the board.

More: Serial console for [Mo 62A](/docs/mo-62a/low-level-development/serial-console/) and [Mo 68A](/docs/mo-68a/low-level-development/serial-console/).

## Camera module {#camera-module}

**Listed item:** Waveshare IMX219-160 with a 160° field of view, plus a matching flat cable. For Mo 62A and Mo 68A.

The camera connector is JP1 on Mo 62A and J25 on Mo 68A. Both are 22-pin connectors with a pitch of 0.5 mm. The list names one tested module; other IMX219 modules, lenses and cables can differ. Check the width of the cable and the side of its contacts.

| Board | How the camera is turned on |
|---|---|
| Mo 62A | It is on in the default boot entry, `microSD-default`. |
| Mo 68A | Add `ti/k3-j721s2-mo68a-csi2-imx219-mipi1.dtbo` to `name_overlays` in `/boot/uEnv.txt`, then run `sync`. |

Then disconnect power, connect the camera and power the board on. To check that the system finds it, run:

```bash
v4l2-ctl --list-devices
```

More: [Connect the camera to Mo 62A](/docs/mo-62a/getting-started/first-npu-demo/#1-connect-the-imx219-camera) and [Camera & video on Mo 68A](/docs/mo-68a/application-development/camera-and-video/).

## Display cables and DSI display {#displays}

### Mo 62A {#display-mo-62a}

**Listed item:** micro HDMI to HDMI cable, 1 m.

The cable carries video and audio. Connect the monitor and select its HDMI input before you power the board. More: [Display & audio on Mo 62A](/docs/mo-62a/mo-os/display-and-audio/).

### Mo 68A: monitor {#display-mo-68a}

The mini DisplayPort connector J9 outputs DisplayPort signals only, so the cable depends on the input of your monitor:

| Monitor input | Listed item |
|---|---|
| DisplayPort | mini DisplayPort to DisplayPort cable, 1 m |
| HDMI | Active mini DisplayPort to HDMI cable, male-to-male, 1.8 m. A passive adapter does not work. |

To check the connection, run on the board. A connected monitor shows `connected`:

```bash
cat /sys/class/drm/card*/card*-DP-*/status
```

### Mo 68A: DSI display {#dsi-display}

**Listed item:** Raspberry Pi 7-inch IPS DSI panel. Touch does not work.

1. Add `ti/k3-j721s2-mo68a-dsi-rpi-7inch-panel-mipi0.dtbo` to `name_overlays` in `/boot/uEnv.txt`, then run `sync`.
2. Shut the board down and disconnect power.
3. Connect the panel to J24 and power the board on.

:::warning
Turn this overlay on only with the panel connected. Without a panel on J24, the mini DisplayPort output stops working too.
:::

More: [Display & audio on Mo 68A](/docs/mo-68a/mo-os/display-and-audio/).

## Wi-Fi {#wi-fi}

### Mo 62A: antenna {#wifi-antenna}

**Listed item:** external Wi-Fi antenna with a 55 mm lead and a U.FL plug. This item is selected; no compatibility test is recorded.

Wi-Fi and Bluetooth share the antenna on connector CON1.

1. Shut the board down and disconnect power.
2. Hold the plug above CON1 and press it straight down until it is seated. Do not push it sideways or pull on the cable.

More: [Network on Mo 62A](/docs/mo-62a/mo-os/network/#shared-wi-fi-and-ble-antenna).

### Mo 68A: USB Wi-Fi adapter {#usb-wifi-adapter}

**Listed item:** EDUP EP-AX1678 with the MediaTek MT7921AU chipset, USB 3.0.

Mo 68A has no Wi-Fi on board. Plug the adapter into one of the USB 3.0 ports; its driver and firmware are in the image. To see the new Wi-Fi device, run:

```bash
nmcli device status
```

More: [Network on Mo 68A](/docs/mo-68a/mo-os/network/).

## PCIe cards for Mo 68A {#pcie}

PCIe is on J10, a 16-pin flat-cable connector, so every card needs an adapter board:

| Card | Adapter board |
|---|---|
| EDUP EP-AX210 Wi-Fi 6E card with the Intel AX210, M.2 2230 A+E key, and two antennas | Waveshare PCIe to M.2 E-key |
| KIOXIA KEG60ZNS1T02 NVMe SSD, used at PCIe Gen3 x1 | PCIe to M.2 M-key for 2230, 2242 and 2280 cards |

PCIe is off by default. To turn it on, you give up another interface. Add one of these overlays to `name_overlays` in `/boot/uEnv.txt`, never both:

| Overlay | What you give up |
|---|---|
| `ti/k3-j721s2-mo68a-disable-usbss-for-pcie.dtbo` | USB 3.0 speed. The USB ports still work at USB 2.0 speed. |
| `ti/k3-j721s2-mo68a-disable-edp-for-pcie.dtbo` | The mini DisplayPort output |

1. Add the overlay and run `sync`.
2. Shut the board down and disconnect power.
3. Connect the adapter board with the card to J10 and power the board on.
4. Run `lspci`. The card is in the list.

More: [SerDes: eDP, PCIe and USB 3.0](/docs/mo-68a/system-configuration/serdes/).

## PoE HAT for Mo 68A {#poe-hat}

**Listed item:** PoE HAT for 802.3af / 802.3at with a 40-pin header.

The HAT powers the board through the Ethernet cable, so the board needs no USB-C supply. You need a switch or an injector that supports 802.3af or 802.3at. The HAT sits on the 40-pin header J11, and its 4-pin header must line up with J4.

More: [Power over Ethernet on Mo 68A](/docs/mo-68a/mo-os/network/#power-over-ethernet). For other add-on boards, see 40-pin HAT compatibility for [Mo 62A](/mo-62a/accessories/hat-compatibility/) and [Mo 68A](/mo-68a/accessories/hat-compatibility/).
