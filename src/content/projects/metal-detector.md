---
title: 'Self-Contained Metal Detection System'
description: 'A battery-operated metal detector built from a sensing coil, analog circuitry, and a Basys 3 FPGA, with oscilloscope captures from washer tests.'
category: Hardware
year: '2024'
order: 0
featured: true
tags: ['FPGA', 'VHDL', 'Analog electronics', 'Basys 3']
visual: metal
image: /assets/images/metal_project.jpg
imageAlt: Completed battery-operated metal detector prototype with sensing coil and breadboard electronics.
note: 'Junior design project · March–May 2024 · Team project'
links:
  - label: Source code
    url: https://github.com/Kaviyarsan2004/Project_Metal_Detector
  - label: Watch the demonstration
    url: https://www.youtube.com/watch?v=k5zdHi3A2SY
---

## What we built

For our junior design project, we built a portable metal detector around a **Xilinx Basys 3 FPGA**. A coil and analog circuit provide the sensing signal; the board processes the input and drives LEDs and a seven-segment display. The prototype runs from a battery.

I worked on the computer engineering side of the project, including hardware/software integration. The electrical and computer engineering parts had to be tested together: a circuit response on the oscilloscope still needed to become a useful reading on the board.

## The coil and sensing circuit

The coil forms part of the oscillator circuit. Bringing metal near it changes the circuit’s response. We used the oscilloscope to inspect that response before relying on the FPGA output.

<figure><a href="/assets/images/metal_coil.jpg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Hand-wound copper sensing coil used in the metal detector."><img src="/assets/images/metal_coil.jpg" alt="Hand-wound copper sensing coil used in the metal detector." loading="lazy"/></a><figcaption>The sensing coil. Coil construction was one of the parts we revisited while tuning the detector.</figcaption></figure>

The schematic shows the oscillator, the op-amp stage, and the resistor network leading to the FPGA’s analog input. These stages connect a changing physical signal to the board’s input range. We adjusted resistor values and the coil design during testing, rather than treating the first working circuit as finished.

<figure><a href="/assets/images/metal_LT_spice.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Metal detector analog schematic showing the sensing oscillator, op-amp stage, and FPGA XADC connection."><img src="/assets/images/metal_LT_spice.png" alt="Metal detector analog schematic showing the sensing oscillator, op-amp stage, and FPGA XADC connection." loading="lazy"/></a><figcaption>Analog sensing circuit. The output on the right is labeled FPGA_XADC.</figcaption></figure>

## Connecting the circuit to the FPGA

The Vivado block design below shows the digital side: a **MicroBlaze processor**, XADC, AXI interconnect, GPIO, memory, and board interfaces. The XADC is the link to the analog circuit. GPIO connects the design to outputs including the LEDs and seven-segment display.

This integration was a substantial part of the project. We had to consider the signal arriving from the breadboard, the FPGA interfaces, clock and reset connections, and how to present the result.

<figure><a href="/assets/images/metal_design.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Vivado block design with MicroBlaze, XADC, AXI interconnect, GPIO, memory, and display connections."><img src="/assets/images/metal_design.png" alt="Vivado block design with MicroBlaze, XADC, AXI interconnect, GPIO, memory, and display connections." loading="lazy"/></a><figcaption>The implemented FPGA system. Open the figure at full size to read the individual blocks and ports.</figcaption></figure>

## What the scope traces show

We recorded a baseline without metal, then tested small, medium, and large washers. The captures show the rounded yellow waveform alongside the more sharply changing green signal. Looking at both traces helped us follow the response through the circuit.

<figure><a href="/assets/images/metal_nometal.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Oscilloscope capture of the detector response with no washer present."><img src="/assets/images/metal_nometal.png" alt="Oscilloscope capture of the detector response with no washer present." loading="lazy"/></a><figcaption>No washer: the reference capture used for comparison with the object tests.</figcaption></figure>

<figure><a href="/assets/images/metal_small.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Oscilloscope capture with a small washer near the sensing coil."><img src="/assets/images/metal_small.png" alt="Oscilloscope capture with a small washer near the sensing coil." loading="lazy"/></a><figcaption>Small washer: the scope records both waveforms, with measurements shown in the right-hand panel.</figcaption></figure>

<figure><a href="/assets/images/metal_medium.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Oscilloscope capture with a medium washer near the sensing coil."><img src="/assets/images/metal_medium.png" alt="Oscilloscope capture with a medium washer near the sensing coil." loading="lazy"/></a><figcaption>Medium washer: another bench capture from the same set of object tests.</figcaption></figure>

<figure><a href="/assets/images/metal_big.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Oscilloscope capture with a large washer near the sensing coil."><img src="/assets/images/metal_big.png" alt="Oscilloscope capture with a large washer near the sensing coil." loading="lazy"/></a><figcaption>Large washer: compare the waveform shapes and the scope’s measurement panel with the other captures.</figcaption></figure>

These are individual bench captures. We did not record a calibrated sweep of object distance, so I use them to show the circuit’s behavior rather than claim a detection range or a precise object-size estimate. A more complete characterization would hold position and orientation fixed and repeat each measurement.

## Demonstration and team

<iframe src="https://www.youtube-nocookie.com/embed/k5zdHi3A2SY" title="Self-contained metal detector demonstration" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

**Electrical Engineering:** Jax Todorovic and Joseph Tomassi. **Computer Engineering:** Kaviyarasan Ganesamoorthy, Thomas Byrnes, and Arjun Sahansra.
