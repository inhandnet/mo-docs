---
title: "Regulatory & safety information"
description: "Power, temperature, signal, ESD, battery, radio and disposal rules for the Mo 62A."
sidebar_position: 4
---

This page lists the safety and regulatory rules for the Mo 62A. Read it before you power the board or connect anything to it.

## Power supply

Power the board through the USB-C port at 5 V / 5 A. The maximum rating is 25 W. This is the rated input, not a measured power consumption. For published supply ratings and measured workload power, see [Power & thermal](/docs/mo-62a/hardware-development/power-and-thermal/).

:::warning
Pins 2 and 4 of the 40-pin header carry 5 V from the same USB-C supply. They are not a separate power input. Do not power the board from the header and USB-C at the same time.

J5 is a tap of the Ethernet magnetics. It is not a 5 V output. Do not use it to power anything.
:::

## Operating environment

The operating temperature range is 0 to 50 °C. The chip's internal temperature reading is not the ambient temperature. Keep the board in an enclosure that stays within this range.

## Signal levels

All signals on the 40-pin header are 3.3 V. Do not connect 5 V signals to the header.

Power the board off before you change wiring, plug in an FPC cable, or attach a HAT.

## Electrostatic discharge

The board is sensitive to electrostatic discharge. Handle it as follows:

1. Hold the board by the edges.
2. Wear a grounded wrist strap.
3. Work on an antistatic mat.

## Heat

The heatsink and the chip can get hot during operation. The highest chip temperature recorded in the measured workloads on the [Power & thermal](/docs/mo-62a/hardware-development/power-and-thermal/) page was 69.72 °C. That value is the highest sensor reading recorded in those load measurements, not a temperature limit.

:::warning
Touching the heatsink or the chip can burn your skin. Wait for the board to cool down after you power it off before you touch them.
:::

## Battery

J2 connects the RTC backup battery. Pin 1 is GND and pin 2 is VBAT, as listed on the [Hardware interfaces](/docs/mo-62a/hardware-development/hardware-interfaces/) page. The RTC battery in the accessory list is a CR2032 with a 50 mm lead and a 2-pin, 1.0 mm plug. The battery is an optional accessory.

Check the polarity before you plug the battery in.

:::warning
The backup battery is a lithium cell. Do not charge it, short-circuit it, heat it, or take it apart. Keep it out of the reach of children.
:::

## Radio

The board has Wi-Fi 5 and Bluetooth on an FG6221ASRC-0L module. The antenna connector is CON1.

Do not transmit for long periods without an antenna connected to CON1. For how to attach the antenna to CON1, see [Network](/docs/mo-62a/mo-os/network/).

Wireless certification is in progress. No FCC ID or other radio approval number is available yet.

## Certification status

Certification for CE, FCC, IC, EN 18031 and RoHS is in progress. None of these approvals is finished yet. Check the current progress on the [Certifications](/docs/mo-62a/compliance/certifications/) page.

## Disposal

Do not throw the board into household waste. Follow your local electronic waste rules when you dispose of it.

## Related pages

- [Power & thermal](/docs/mo-62a/hardware-development/power-and-thermal/) — supply ratings and measured power and temperature
- [Hardware interfaces](/docs/mo-62a/hardware-development/hardware-interfaces/) — connector map and pin assignments, including J2
- [Certifications](/docs/mo-62a/compliance/certifications/) — current certification status
