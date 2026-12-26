---
title: "40-pin HAT compatibility"
description: "Which 40-pin HATs fit the Mo 62A, which pins to check and how to enable header functions."
sidebar_position: 2
---

The Mo 62A has a 40-pin expansion header, J6. All header signals are 3.3 V. This page explains which HATs fit the board, which pins to check, and how to turn on a header function.

## What fits

The board measures 85 × 56 mm. The mounting holes are 58 × 49 mm apart and 2.5 mm in diameter, according to the supplied 2D drawing.

If you design your own HAT or enclosure, check the drawings against your own board revision before you start. Downloads and revision notes are on the [Mechanical](/docs/mo-62a/hardware-development/mechanical/) page.

The same footprint does not mean the HAT works. Electrical and software compatibility still need to be checked.

## Pins to check

The physical pin numbers and signal names are in the [Hardware interfaces](/docs/mo-62a/hardware-development/hardware-interfaces/) page. Each function is enabled by a different boot entry; see [Device tree overlays](/docs/mo-62a/system-configuration/device-tree-overlays/).

| Function | Physical pins and signals | Boot entry |
| --- | --- | --- |
| WKUP_I2C0 | 3 SDA, 5 SCL | `microSD-i2c0` |
| UART5 | 8 TX, 10 RX | `microSD-uart5` |
| SPI0 | 19 MOSI, 21 MISO, 23 CLK, 24 CS0, 26 CS1 | `microSD-spi0` |
| PWM (EHRPWM0) | 33 A, 32 B | `microSD-ehrpwm0` |
| WM8960 audio | 12, 35, 38, 40 (I2S); 3, 5 (I2C control) | `microSD-audio` |

Pins 27 and 28 are the camera I2C. They are reserved in every boot configuration. Do not connect devices to them.

## Turn on the function

Each header function has its own boot entry. List the entries, then switch to the one you need:

```bash device
bootcfg list
sudo bootcfg switch microSD-uart5
```

Replace `microSD-uart5` with the boot entry for your function. `bootcfg switch` asks for confirmation and then reboots the board immediately.

To return to the camera and all-GPIO pins, switch back to the default entry:

```bash device
sudo bootcfg switch microSD-default
```

:::warning
Switching to a peripheral boot entry turns off the CSI camera. To use the camera and a header function at the same time, add your own boot configuration as described on the [Device tree overlays](/docs/mo-62a/system-configuration/device-tree-overlays/) page.
:::

## Add-ons that we have checked

| Function or add-on | Status |
| --- | --- |
| GPIO | Three pairs of pins tested in both directions |
| UART5 | Loopback at 115200 8N1 passed |
| EHRPWM0 PWM | Pin 33 measured at 50 Hz and 25% duty; pin 32 not measured |
| External I2C devices | Not tested |
| SPI0 | No loopback tested |
| WM8960 audio HATs | A boot configuration is provided; it requires the matching WM8960 hardware; no test record |
| PoE HATs | One successful power-on reported; model, class and power level not recorded; not tested further |
| Other HATs | Not tested |

The PoE HAT report did not record a model, class or power level. It is not an endorsement of any PoE HAT.

## Before you connect a HAT

1. Power the board off before you plug the HAT in or unplug it.
2. Check the pins your HAT uses against the table above. Pins 27 and 28 stay free.
3. HAT manuals often use BCM numbers such as GPIO17. These are not the Linux GPIO numbers. Find your pin by its physical position in the [Hardware interfaces](/docs/mo-62a/hardware-development/hardware-interfaces/) page table.
4. Do not expect the board to recognize a HAT. We have no evidence that the system reads the identification EEPROM, so turn the function on yourself.
5. Leave space above the heatsink and fan for height and airflow. Do not block the fan with the HAT.

## Related pages

- [Hardware interfaces](/docs/mo-62a/hardware-development/hardware-interfaces/) — 40-pin pinout and GPIO line numbers
- [Device tree overlays](/docs/mo-62a/system-configuration/device-tree-overlays/) — boot entries and `bootcfg`
- [GPIO & peripherals](/docs/mo-62a/application-development/gpio-and-peripherals/) — using the buses from your programs
- [Mechanical](/docs/mo-62a/hardware-development/mechanical/) — 2D drawings and 3D model for HAT and enclosure design
