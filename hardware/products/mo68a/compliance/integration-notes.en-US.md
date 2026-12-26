---
title: "Integration notes"
description: "What the Mo 68A compliance documents cover when you build the board into your own product."
sidebar_position: 3
---

This page is for customers who build the Mo 68A into their own product. It explains which compliance documents already exist, what they cover, what they do not cover, and what to prepare before you have your finished product assessed.

## What the existing documents cover

The following documents cover the Mo 68A board as tested. BACL (Kunshan) issued all of them on 2026-12-07:

| Item | Report number |
| --- | --- |
| FCC Part 15 Subpart B Class A — supplier's Declaration of Conformity and report | RKSA261105002-00A |
| ICES-003 Issue 7 Class A | RKSA261105002-08A |
| EN 55032 / EN 55035 EMC | RKSA261105002-01A |
| EN IEC 62368-1 safety | RKSA261105002-SF |

Copies are on the [Declarations & test reports](/docs/mo-68a/compliance/declarations/) page.

The EU Declaration of Conformity has not been issued yet. CE marking and RoHS are still in progress.

## Your product needs its own assessment

These documents cover only the Mo 68A board that was tested. They do not cover your finished product. Adding an enclosure, using a different power supply, or attaching cables and expansion boards changes the EMC and safety results. The manufacturer of the finished product is responsible for its assessment.

## No radio on the board

The Mo 68A has no radio on board. It has no FCC ID of its own and no antenna requirements.

If you add a wireless adapter over USB or PCIe, the adapter keeps its own certification. Use the adapter vendor's certification documents and follow its integration instructions for antenna selection and labeling.

## Labels and notices

The Mo 68A is a Class A device. Class A equipment is intended for commercial and industrial environments; in a residential area it may cause interference.

The full FCC, ICES and EN 55032 notice texts are on the [Regulatory & safety information](/docs/mo-68a/compliance/regulatory-and-safety/) page. Your product needs its own notices, based on its own assessment.

## Installation conditions

Keep the finished product within these limits:

| Item | Value |
| --- | --- |
| Power input | USB Type-C, 5 V / 5 A |
| Maximum power rating | 25 W |
| Cooling | Active cooling required |
| Ambient temperature | 0 to 50 °C |
| Signal pins | 3.3 V |

Supply and cooling requirements are on the [Power & thermal](/docs/mo-68a/hardware-development/power-and-thermal/) page. Board dimensions and mounting are on the [Mechanical](/docs/mo-68a/hardware-development/mechanical/) page. Signal pins and connector electrical requirements are on the [Hardware interfaces](/docs/mo-68a/hardware-development/hardware-interfaces/) page.

## Before you go to a test lab

Bring this information and these items to the assessment of your finished product:

1. The board model you use: Mo68A-4G-DC or Mo68A-8G-DC.
2. The PCB version: V1.1.
3. The firmware version.
4. The power supply you will ship.
5. A list of the cables and peripherals in your product.
6. Drawings of your enclosure.
7. Documentation for any wireless module you added.
8. A program that exercises all interfaces at the same time.

## Related pages

- [Certifications](/docs/mo-68a/compliance/certifications/)
- [Declarations & test reports](/docs/mo-68a/compliance/declarations/)
- [Regulatory & safety information](/docs/mo-68a/compliance/regulatory-and-safety/)
- [Power & thermal](/docs/mo-68a/hardware-development/power-and-thermal/)
