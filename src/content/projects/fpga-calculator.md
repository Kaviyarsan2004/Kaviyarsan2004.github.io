---
title: 'An FPGA-based calculator'
description: 'Digital arithmetic and seven-segment display control implemented in VHDL on a Basys 3 board.'
category: Hardware
year: '2023'
order: 3
tags: ['VHDL', 'FPGA', 'Vivado', 'Digital design']
visual: diagram
image: /assets/images/fpga-calculator-architecture.svg
imageAlt: 'Calculator module diagram showing switch inputs, multiplier, hexadecimal decoder, display driver, and button conditioning.'
note: 'Undergraduate digital design · Team project'
---

## The calculator

This was a digital design project on the **Basys 3 FPGA**, using VHDL and Vivado. We entered values with the board’s switches, performed multiplication in hardware, and displayed values through the seven-segment interface.

I developed the multiplier, hexadecimal decoder, and display-driver modules. I also led the project planning and helped bring the separate modules into one design.

## Two four-bit inputs

The original implementation uses **SW[7:4]** and **SW[3:0]** as the two input groups. Each group represents a four-bit value. Interpreted as unsigned numbers, that gives an input range of 0–15 and a largest product of 225, which fits in eight bits.

Separating the multiplier from the display logic kept the responsibilities clear. The multiplier works with binary values; the decoder works out which segments form a hexadecimal character; the display driver selects the digit being shown.

## Following a value through the design

For an input of 3 and 7, the arithmetic result is 21 in decimal, or `0x15` in hexadecimal. The display path therefore needs the patterns for digits `1` and `5`. This small example separates an arithmetic error from a display error: the product can be correct even if the wrong segments light up.

<figure><a href="/assets/images/fpga-calculator-example.svg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Worked example converting three times seven into an eight-bit product, hexadecimal digits one and five, and their segment patterns."><img src="/assets/images/fpga-calculator-example.svg" alt="Worked example converting three times seven into an eight-bit product, hexadecimal digits one and five, and their segment patterns." loading="lazy"/></a><figcaption>A worked example of the arithmetic and display conversion. The seven-segment illustration is explanatory.</figcaption></figure>

| A   | B   | Expected decimal product | Hexadecimal product |
| --- | --- | ------------------------ | ------------------- |
| 0   | 15  | 0                        | `00`                |
| 1   | 9   | 9                        | `09`                |
| 3   | 7   | 21                       | `15`                |
| 15  | 15  | 225                      | `E1`                |

These are worked arithmetic examples, not a record of measured board tests. They show the values the multiplier and decoder need to agree on.

## Buttons need their own logic

The design also includes **synchronizers, debouncers, and pulse generators** for the `btnD` input, with `btnC` used for reset. Each solves a different input-handling problem. A synchronizer brings an external button signal into the clocked design. Debouncing handles repeated transitions from a physical press. Pulse generation turns the accepted event into a short control signal.

Keeping that path separate from the arithmetic matters because a physical button press is much slower than the FPGA clock and may contain several electrical transitions. The control logic needs to turn it into a predictable event for the rest of the circuit.

## What I took from the project

The multiplier was only one part of getting a result onto the board. Decoder mappings, digit selection, button handling, and reset behavior all had to agree. Working through those connections gave me practical experience with synchronous design and module integration.

The original project record does not include saved timing traces or resource-utilization reports. The figures here explain the architecture; they do not claim a measured clock limit or hardware-performance result.
