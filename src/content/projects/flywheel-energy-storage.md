---
title: 'Flywheel Kinetic Energy Storage'
description: 'A flywheel test rig with a 3D-printed gear, starter motor, generator, and a three-channel DAQ plan for comparing storage inserts.'
category: 'Hardware'
year: 'Fall 2026'
order: 7
tags: ['Energy storage', 'Mechanical design', 'CAD', '3D printing', 'Data acquisition']
visual: flywheel
image: /assets/images/flywheel-cad.webp
imageAlt: 'CAD assembly of a flywheel experiment with a motor, purple driven gear, generator, and wooden mounting platform.'
featured: true
note: 'Storage for Energy Systems · ISE 454X / SSIE 554X · With Ali Nassar and Elizabeth Ruffy.'
links:
  - label: Project presentation (PowerPoint)
    url: /presentations/flywheel-energy-storage.pptx
---

## The experiment

For Storage for Energy Systems, our team designed a test rig to compare flywheel inserts with different materials and geometries. The question is how those choices affect rotational inertia, the energy stored at a given speed, and the way the assembly slows down.

The cycle is straightforward: the starter spins up the assembly, the drive disengages, and the generator signal is recorded during coast-down. Ali Nassar, Elizabeth Ruffy, and I worked on the project.

## Fitting the mechanical parts together

The rig places a starter motor and DC generator on a wooden platform. The starter’s retractable pinion engages a **60-tooth driven gear**. Removing starter power allows the pinion to disengage so the assembly can coast down without remaining driven by the starter.

We worked from caliper measurements and CAD to position the components. The presentation records these design dimensions:

| Feature               | Design value |
| --------------------- | ------------ |
| Driven gear           | 60 teeth     |
| Gear outside diameter | 130.6 mm     |
| Shaft bore            | 8.15 mm      |
| Shaft center distance | 77.4 mm      |
| Shaft center height   | 80 mm        |
| Base                  | 400 × 250 mm |

<div class="image-grid"><figure><a href="/assets/images/flywheel-cad-top.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Top CAD view showing the starter, driven gear, generator, and mounting platform."><img src="/assets/images/flywheel-cad-top.webp" alt="Top CAD view showing the starter, driven gear, generator, and mounting platform." loading="lazy"/></a><figcaption>Top view: the relative positions of the two machines and driven gear.</figcaption></figure><figure><a href="/assets/images/flywheel-cad-side.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Side CAD view showing gear engagement, shaft height, and supports."><img src="/assets/images/flywheel-cad-side.webp" alt="Side CAD view showing gear engagement, shaft height, and supports." loading="lazy"/></a><figcaption>Side view: shaft height and the supporting structure.</figcaption></figure></div>

<figure><a href="/assets/images/flywheel-printed-gear.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Purple 3D-printed driven gear being measured beside the mounting platform."><img src="/assets/images/flywheel-printed-gear.webp" alt="Purple 3D-printed driven gear being measured beside the mounting platform." loading="lazy"/></a><figcaption>The printed driven gear during the build, from slide 10.</figcaption></figure>

<figure><a href="/assets/images/flywheel-prototype.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Assembled bench prototype with the starter motor, generator, purple driven gear, and wooden base."><img src="/assets/images/flywheel-prototype.webp" alt="Assembled bench prototype with the starter motor, generator, purple driven gear, and wooden base." loading="lazy"/></a><figcaption>The assembled prototype, slide 11. This is the physical setup behind the CAD views.</figcaption></figure>

## Power, control, and data acquisition

The wiring diagram below adds the electrical side of the rig. It separates the starter’s main power path, the relay/control branches, and the differential measurements sent to the DAQ.

<figure class="figure-tall"><a href="/assets/images/flywheel-wiring-diagram.png" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Flywheel wiring diagram showing the 12-volt battery, starter power and relay circuits, pendant controls, current shunt, voltage divider, and three differential DAQ channels."><img src="/assets/images/flywheel-wiring-diagram.png" alt="Flywheel wiring diagram showing the 12-volt battery, starter power and relay circuits, pendant controls, current shunt, voltage divider, and three differential DAQ channels." loading="lazy"/></a><figcaption>The project’s power/control and measurement diagram. Select the image to read the fuse, cable, relay, and channel labels at full resolution.</figcaption></figure>

In the upper panel, battery power passes through the main fuse and master disconnect to the starter’s B terminal. Separate branches supply the relay contact and pendant circuit. The pendant’s START button controls the relay coil; the relay switches the starter’s S-terminal branch. The battery return includes a current shunt.

The lower panel shows three recorded signals:

| Channel | Signal in the diagram                           | What it is used for                                           |
| ------- | ----------------------------------------------- | ------------------------------------------------------------- |
| CH0     | Voltage across the 300 A / 75 mV shunt          | Estimate starter current during spin-up                       |
| CH1     | Starter voltage through a 30 kΩ / 10 kΩ divider | Recover the starter input voltage                             |
| CH2     | Differential generator voltage                  | Relate generator output to rotational speed after calibration |

The divider gives one quarter of the starter voltage at its measurement point. The shunt’s labeled scale is 75 mV at 300 A. Those relationships provide the conversions from DAQ voltage readings to the electrical quantities needed for the analysis. The generator measurement is shown separately from the battery return.

## Turning the recordings into an energy comparison

During spin-up, the planned input-energy calculation is the time integral of starter voltage multiplied by starter current. That is why the first two channels need to be recorded together:

`Electrical input energy = ∫ Vstarter(t) × Istarter(t) dt`

For the rotating assembly, stored kinetic energy depends on moment of inertia and angular speed:

`Rotational energy = ½ × J × ω²`

Here, `J` is the assembly’s moment of inertia and `ω` is its angular speed. The insert’s mass distribution matters: moving mass farther from the axis increases its contribution to inertia. Comparing inserts therefore requires their dimensions as well as their masses.

The generator signal needs a speed calibration before it can supply `ω`. The planned coast-down plots would then show speed and stored energy against time. Runs need a consistent load and comparable starting speeds so a difference between inserts is interpretable.

## Current progress

The project material documents the CAD, printed gear, bench assembly, wiring, and measurement plan. Completed coast-down recordings and efficiency calculations are not included yet. Once those recordings are available, they can be added here alongside the setup figures to show the actual comparison between inserts.
