---
title: "Hardware interfaces"
description: "Mo 68A hardware interfaces and source references."
sidebar_position: 2
---

Start with the connector map, confirm the electrical requirements, then select the physical pins and the matching software configuration.

:::warning[Disconnect power before wiring]
Header signals use 3.3 V logic and are not 5 V tolerant. Confirm pin 1, ground and connector polarity on the actual board.
:::

## Connector map {#locate-the-connectors}

[![Mo 68A V1.1 board from above, every connector labelled with its reference designator, and pin 1 ringed in red on J4, J6, J7, J8, J10, J11, J24 and J25](/img/hardware-development/mo68a-connectors-v11.webp)](/img/hardware-development/mo68a-connectors-v11.webp)

Every connector on the V1.1 board, with pin 1 ringed in red — on J4, J6, J7 and J8, every pin is numbered, so the pinouts below can be read straight off the physical connector. Open the image for full resolution. For exact reference-designator positions, use the [component-placement PDF](/downloads/hardware/mo68a/Mo68A_component_placement_V1.1-20260506.pdf).

| Function | Connector | Electrical / configuration reference |
|---|---|---|
| USB-C power | J5 | 5 V / 5 A DC input; not a general-purpose USB data port |
| Ethernet | J1 | 10/100/1000 Mbps through DP83867 PHY |
| USB peripherals | J2, J3 | Four USB 3.0 Type-A ports via TUSB8041 hub; shared upstream link |
| DisplayPort | J9 | mini DP; use a DP monitor or an active HDMI converter |
| PCIe expansion | J10 | PCIe Gen3 ×1 over a 16-pin FPC; requires matching adapter and power budget |
| MIPI0 / MIPI1 | J24 / J25 | 22-pin, 0.5 mm FPC; CSI/DSI routing depends on populated hardware |
| Expansion | J11 | 40-pin, 2.54 mm pitch; 3.3 V logic, not 5 V tolerant |
| Debug UART | J6 | 3.3 V TTL, 115200 8N1, no flow control; pinout below |
| PWM fan | J7 | 5 V, 4-pin, 1.0 mm pitch; pin order below |
| RTC battery | J8 | Two-pin, 1.0 mm pitch; CR2032 class 3 V cell; pinout below |
| PoE expansion | J4 | Ethernet transformer taps for a separate compatible PoE board |
| MicroSD | J23 | Primary boot/storage medium |
| Reset / indicators | SW1 / D1 | Reset button; power/status indicators |

The four USB ports share the hub and supply; four connectors do not imply four independent full-bandwidth links or an unlimited peripheral power budget. Ethernet's transformer tap connector alone is not a PoE power supply.

## Camera and display {#mipi-configuration--check-hardware-first}

The V1.1 schematic sheet 8 labels **MIPI0 / J24 default DSI0** and **MIPI1 / J25 default CSI1**. The current `-DC` SKUs match that arrangement. Resistors select the high-speed routing; the former mux parts were removed in V1.1. A device-tree overlay cannot switch absent physical routing.

The older user manual describes camera overlays on either port and a DSI-on-J24 plus CSI-on-J25 scenario. Apply those instructions only to a compatible physical configuration and matching image. Its J25 DSI software path is marked unavailable. Maximum SoC camera/display counts are not a promise of all modes on a `-DC` board.

Use a compatible 22-pin cable and verify contact orientation before power-on. Do not hot-plug the FPC. The power experiment used one IMX219 CSI stream plus one USB camera; it did not validate two CSI cameras or DSI display operation.

## Expansion header {#40-pin-expansion-header}

Download the [J11 40-pin pinout PDF](/downloads/hardware/mo68a/Mo68A_pinout_V1.0-20261028.pdf). Physical pin numbering is not a Linux GPIO offset, and a matching 40-pin footprint does not establish software or electrical compatibility with every HAT.

| Interface | Physical pins | SoC connection / note |
|---|---|---|
| 3.3 V / 5 V / ground | See pinout PDF | Power pins are not GPIO; check current budget and back-powering |
| User I²C | 3 SDA, 5 SCL | SOC I²C0 |
| WKUP I²C | 27 SDA, 28 SCL | Shared with power-management devices; do not probe blindly |
| UART | 8 TX, 10 RX | UART5; separate from debug console |
| SPI | 19 MOSI, 21 MISO, 23 CLK, 24 CS0, 26 CS1 | SPI5 |
| I²S | 12 CLK, 35 FS, 38 DIN, 40 DOUT | MCASP0; codec and matching software configuration required |
| PWM-capable pins | 32, 33 | ECAP0 / PWM5_B; availability depends on image and pinmux |
| WKUP GPIO | 11, 15, 22 | Different domain from main GPIOs |

Use only 3.3 V logic on signal pins. Confirm the current device-tree assignment before driving a pin; pinmux capabilities are not a statement that every function is enabled in every image.

## Fan, debug UART and RTC

### Fan

The drawn J7 circuit and its labels agree on pins 1–4:

| Pin | Signal |
|---|---|
| 1 | 5 V |
| 2 | PWM |
| 3 | GND |
| 4 | TACH |

The kernel controls fan speed. Keep cooling active during sustained AI/CPU loads; see [Power and thermal](../power-and-thermal/) for measured data and read-only monitoring.

### Debug UART (J6)

| Pin | Signal | Ball | Connect to  |
|:--- |:------ |:---- |:----------- |
| 1   | RXD    | AF26 | adapter TX  |
| 2   | GND    | —    | adapter GND |
| 3   | TXD    | AH27 | adapter RX  |

Use a 3.3 V TTL adapter, never connect adapter power to a signal pin, and set the terminal to 115200 baud, 8 data bits, no parity, 1 stop bit, no flow control.

### RTC battery (J8)

| Pin | Signal        |
|:--- |:------------- |
| 1   | GND           |
| 2   | Cell positive |

The board marks the polarity next to the connector: + beside pin 2, − beside pin 1. Check it against the plug before insertion.

## Controls and board identification

SW1 is the reset button; the documentation lists power/status indicators. Check the board marking and assembly label as described in [Hardware revisions](../hardware-revisions/). This page does not establish a tested button-press sequence or a complete LED-state table.

## Software configuration

Choose the pinmux, driver and peripheral configuration for the purchased assembly and installed image. The connector capabilities above do not establish that every peripheral function is enabled. Use [Device tree overlays](/docs/mo-68a/system-configuration/device-tree-overlays/) and [GPIO & peripherals](/docs/mo-68a/application-development/gpio-and-peripherals/) for board-specific guidance as it becomes available.

## Downloads

| Document | Version | Download |
|---|---|---|
| Component placement | V1.1 | [PDF](/downloads/hardware/mo68a/Mo68A_component_placement_V1.1-20260506.pdf) |
| 40-pin header pinout | V1.0 | [PDF](/downloads/hardware/mo68a/Mo68A_pinout_V1.0-20261028.pdf) |

Verify downloads against [SHA-256 checksums](/downloads/hardware/mo68a/SHA256SUMS.txt).

## Sources and validation scope {#source-and-software-scope}

The source manuals are available from the [InHand Resource Center](https://www.inhand.com/en/resources-center/#/IndustrialDigitalization/AISingleBoardComputer/MO68A). Hardware connection information does not independently validate every peripheral, overlay or driver. Public-image downloads are on [Software](/software#mo-68a-images); selected accessories are in [Supported accessories](/mo-68a/accessories/supported-accessories/).
