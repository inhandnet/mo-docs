---
title: "Accessory overview"
description: "Which accessories InHand has tested or selected for each single-board computer, and what to check before you use another part."
sidebar_position: 1
---

The table compares the accessories of the single-board computers. [Accessory guides](/accessories/guides/) explain how to connect and check each one.

## Accessories by board

<!-- accessories:compare -->

- **Tested:** InHand engineering has reported that the item works with the board. This does not establish every operating mode, performance rating, certification or retail availability.
- **Selected:** InHand chose the item for the board. No compatibility test is recorded.
- **—:** The item is not on the list of that board.

Each board has an **Accessories** section in its documentation with its own notes and its 40-pin add-on boards. The board names in the table link to it. Core modules list their evaluation kit and accessories in their own documentation.

## Before you use another part

A part that is not in the table can still work, but a plug that fits does not prove it. Check these points first:

| Check | What to compare |
|---|---|
| Connector | The pin order and the contact side of the cable, on the **Hardware interfaces** page of the board |
| Signal level | Signal pins on the board headers use 3.3 V. Do not connect 5 V signals to them. |
| Power | The part shares the 5 V / 5 A supply with the board and everything else that is connected. |
| Software | The image needs a driver for the part. Some functions must also be turned on, as described on the **Device tree overlays** page of the board. |
| Space | The heatsink, the fan and the cables need clearance and airflow. |

Purchase availability is listed in the [InHand store](https://inhandgo.com/).
