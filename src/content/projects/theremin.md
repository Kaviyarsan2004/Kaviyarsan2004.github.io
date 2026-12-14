---
title: 'Theremin Circuit Design and Implementation'
description: 'An analog instrument that uses photoresistors to change pitch and volume without physical contact.'
category: Hardware
year: '2023'
order: 1
featured: true
tags: ['Analog circuits', 'LTspice', 'Signal processing']
visual: theremin
image: /assets/images/circuit.jpeg
imageAlt: Breadboard implementation of the analog theremin circuit.
note: 'Analog systems mini project · Team project'
---

## The idea

Our group built a theremin-inspired instrument for an analog systems mini project. We used **photoresistors** to change pitch and volume as the light reaching the circuit changed. Moving a hand over a sensor changes its resistance, giving us a contactless control without a digital controller.

We started in LTspice, assembled the circuit on a breadboard, and checked it with an oscilloscope. The photographs and traces below follow that sequence.

## Separating pitch and volume

Pitch depends on how often the signal repeats. Volume control changes the signal’s amplitude. In our design, the light-sensitive resistances affect the waveform-generation and amplification stages.

The schematic includes two op-amp stages, a capacitor, fixed resistors, and the photoresistor controls. Keeping these stages visible in the simulation made it easier to work out which part of the circuit to investigate when a breadboard measurement changed.

<figure><a href="/assets/images/LTSpicedesign.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: LTspice theremin schematic with op-amp stages, a capacitor, and light-dependent resistance controls."><img src="/assets/images/LTSpicedesign.jpeg" alt="LTspice theremin schematic with op-amp stages, a capacitor, and light-dependent resistance controls." loading="lazy"/></a><figcaption>The simulated circuit, including the pitch and volume control resistances.</figcaption></figure>

<figure><a href="/assets/images/LTSpice_simulation.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: LTspice time-domain simulation of the theremin circuit output."><img src="/assets/images/LTSpice_simulation.jpeg" alt="LTspice time-domain simulation of the theremin circuit output." loading="lazy"/></a><figcaption>The time-domain simulation used before assembling the breadboard.</figcaption></figure>

## Moving onto the breadboard

The breadboard introduced practical checks that the schematic alone could not settle: supply connections, component placement, and whether the op-amp stages stayed within their available output swing. We tested the assembled circuit by changing the light at the photoresistors and watching the waveforms.

<figure><a href="/assets/images/circuit.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Breadboard theremin prototype with op-amps, resistors, and connected oscilloscope probes."><img src="/assets/images/circuit.jpeg" alt="Breadboard theremin prototype with op-amps, resistors, and connected oscilloscope probes." loading="lazy"/></a><figcaption>The assembled circuit during testing.</figcaption></figure>

## Reading the measurements

In the baseline capture, the repeated edges give a reference for the signal period. To compare pitch, look at the horizontal spacing between repeated features, while also checking the scope’s time scale.

<figure><a href="/assets/images/normal_SS.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Baseline oscilloscope capture with the theremin waveforms and measurement readouts."><img src="/assets/images/normal_SS.jpeg" alt="Baseline oscilloscope capture with the theremin waveforms and measurement readouts." loading="lazy"/></a><figcaption>Baseline capture before comparing the control adjustments.</figcaption></figure>

The next capture was taken while changing frequency. The repeated waveform becomes more closely spaced, which is the change we wanted from the pitch control.

<figure><a href="/assets/images/Changing_SS.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Theremin oscilloscope capture recorded while adjusting the light-sensitive frequency control."><img src="/assets/images/Changing_SS.jpeg" alt="Theremin oscilloscope capture recorded while adjusting the light-sensitive frequency control." loading="lazy"/></a><figcaption>Frequency adjustment. The trace shows a different repetition rate from the baseline.</figcaption></figure>

For amplitude, the useful comparison is the vertical separation between the high and low levels, together with each channel’s volts-per-division setting. This capture comes from the amplitude-control test. Its frequency also differs, so it is not an isolated, fixed-frequency gain measurement.

<figure><a href="/assets/images/AmpChang_SS.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Theremin oscilloscope capture from the amplitude-control test, with voltage and frequency measurements visible."><img src="/assets/images/AmpChang_SS.jpeg" alt="Theremin oscilloscope capture from the amplitude-control test, with voltage and frequency measurements visible." loading="lazy"/></a><figcaption>Amplitude-control test. Both the waveform and the scope settings matter when comparing this with the other captures.</figcaption></figure>

## What worked and what needed attention

The prototype responded to changes in light with visible changes in frequency and amplitude. Op-amp voltage limits restricted the available volume, and slight measurement lag made some readings harder to interpret.

The next useful test would be a controlled sweep of sensor illumination, recording frequency and output amplitude at each step. The existing captures document the working circuit, but do not establish a calibrated pitch range or linear volume response.
