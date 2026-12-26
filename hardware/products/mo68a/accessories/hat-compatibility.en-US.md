---
title: "40-pin HAT compatibility"
description: "Which HATs fit the Mo 68A 40-pin header, which pins to check, and how to enable them."
sidebar_position: 2
---

The Mo 68A has a 40-pin header for expansion boards. This page explains which HATs fit, which pins to check before you connect one, and how to enable the HAT's function in software.

## What fits

J11 is a 40-pin, 2.54 mm header with the standard HAT outline and pin numbering. Signal pins use 3.3 V logic; pins 2 and 4 supply 5 V.

The same outline and the same pin count do not mean a HAT is compatible. Check the electrical levels and the required software before you connect it.

## Pins to check

| Pins | Function |
| --- | --- |
| 3, 5 | I2C0 |
| 8, 10 | UART5 |
| 12, 35, 38, 40 | I2S |
| 19, 21, 23, 24, 26 | SPI5 |
| 32 | PWM (ECAP0) |
| 33 | PWM (PWM5_B) |
| 11, 15, 22 | WKUP GPIO |
| 27, 28 | WKUP I2C0 — shared with the power-management chip; do not connect devices to them and do not scan this bus |

:::warning
Signal pins are 3.3 V and do not tolerate 5 V. Pins 2 and 4 are 5 V outputs for powering an expansion board, not signal pins.
:::

Before you map the pins of a HAT:

- HAT documentation often uses BCM numbers such as GPIO17. These are not Linux GPIO numbers. Look the pin up by its physical position in [GPIO & peripherals](/docs/mo-68a/application-development/gpio-and-peripherals/).
- A HAT that needs a different pin function needs its own device tree overlay.
- Do not expect the board to detect the HAT automatically. We have no evidence that the system reads the HAT's identification EEPROM; you configure the overlay yourself.

## Turn on the function

Which software step a HAT needs depends on its type:

| HAT | What you need to do |
| --- | --- |
| Uses I2C0, UART5, SPI5 or PWM on the pins above | Nothing — these work by default |
| WM8960 I2S audio HAT | Add the overlay listed below |
| Uses all its signal pins as plain GPIO | Add `ti/k3-j721s2-mo68a-rpi-hdr-gpio.dtbo`; the header then carries no I2C0, UART5, I2S, SPI5 or PWM on those pins |

The image ships its overlays in `/boot/dtb/ti/`, and you write each one as `ti/<file name>`. All overlays go on a single `name_overlays` line in `/boot/uEnv.txt`. Keep `ti/k3-j721s2-vision-apps.dtbo` on that line — it is required for on-board AI inference.

1. Read the HAT documentation. Note which interfaces it uses and which overlay it needs.
2. Edit `name_overlays` in `/boot/uEnv.txt` as root. Add the overlay, keeping all names on the same line and `ti/k3-j721s2-vision-apps.dtbo` in place. For the WM8960 audio HAT:

```ini
name_overlays=ti/k3-j721s2-vision-apps.dtbo ti/k3-j721s2-mo68a-wm8960-audio-hat.dtbo
```

3. Save the file and run `sync`.
4. Power the board off.
5. Connect the HAT to J11.
6. Power on and boot the board.
7. Check that the HAT's function works, for example that its device is detected.

See [Device tree overlays](/docs/mo-68a/system-configuration/device-tree-overlays/) for the full procedure and the rest of the overlay set.

## Add-ons that we have checked

| Add-on | Status | How to use it |
| --- | --- | --- |
| PoE HAT (802.3af/at) | Tested | The upstream switch or injector must support 802.3af or 802.3at, and the HAT's 4-pin header must align with J4 on the board. See [Network](/docs/mo-68a/mo-os/network/). |
| WM8960 I2S audio HAT | Overlay included | Add `ti/k3-j721s2-mo68a-wm8960-audio-hat.dtbo` to `name_overlays` |
| Other HATs | Not tested | Check pins and overlay support yourself |

We have not tested any HAT beyond the two listed. An unlisted HAT may work, but we cannot confirm it.

## Before you connect a HAT

Work through this list:

1. Check the HAT's pin use. If it drives pins 27 or 28, do not use it with this board.
2. Plan for cooling. The board needs active cooling, and the fan sits above the board. Leave enough height and airflow for both, and confirm against the drawings on the [Mechanical](/docs/mo-68a/hardware-development/mechanical/) page.
3. Power the board off before you connect or disconnect the HAT.
4. Budget the 5 V supply. The 5 V on pins 2 and 4 is shared with the whole board, so count the HAT's consumption against the total 5 V / 5 A input.

## Related pages

- [Accessories](/docs/mo-68a/accessories/)
- [GPIO & peripherals](/docs/mo-68a/application-development/gpio-and-peripherals/)
- [Device tree overlays](/docs/mo-68a/system-configuration/device-tree-overlays/)
