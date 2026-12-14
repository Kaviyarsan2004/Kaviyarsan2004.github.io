---
title: 'Computational Design of Energy Materials'
description: 'A capstone design linking first-principles computation, machine learning, and a searchable database for halide perovskites.'
category: 'Research & energy'
year: 'Capstone'
order: 6
tags: ['Perovskites', 'VASP', 'DFT', 'Machine learning', 'MongoDB', 'FastAPI']
visual: diagram
image: /assets/images/perovskite-system-design.webp
imageAlt: 'Proposed architecture connecting a user interface, materials database, DFT-calculated properties, and machine learning results.'
note: 'ECD 517 capstone · Preliminary design · With Thomas Byrnes and Praneeth Vijayakumar; advised by Dr. Mengen Wang.'
links:
  - label: Preliminary design presentation (PDF)
    url: /presentations/perovskite-preliminary-design.pdf
---

## What we were trying to make easier

Our ECD 517 capstone focused on **halide perovskites** and the software needed to explore their properties. We proposed extending a database and interface built by earlier capstone teams, bringing first-principles calculations and machine learning predictions into the same workflow.

A user should be able to search for a property, compare materials, and inspect a structure without manually tracing every result back through separate simulation files. The work shown here is our **preliminary system design**.

## Starting with a calculated material

The first subsystem takes an atomic structure and simulation conditions as inputs. **VASP**, running on Binghamton’s **Spiedie HPC system**, performs the density functional theory calculations. The planned outputs include band gaps, defect formation energies, and thermal properties.

This is the expensive part of the proposed workflow. A failed run or unsuitable input can delay everything downstream, so the design includes input checks and rerunning failed simulations as engineering concerns.

<figure><a href="/assets/images/perovskite-dft-workflow.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Proposed VASP subsystem: atomic structure and simulation conditions go to Spiedie, which produces DFT-calculated properties."><img src="/assets/images/perovskite-dft-workflow.webp" alt="Proposed VASP subsystem: atomic structure and simulation conditions go to Spiedie, which produces DFT-calculated properties." loading="lazy"/></a><figcaption>The first-principles calculation subsystem, preliminary design slide 13.</figcaption></figure>

## Using the calculations to train a model

The machine learning subsystem would use the calculated properties to train models and estimate properties for other material candidates. Its purpose is to make exploration less dependent on running a new DFT calculation for every query.

<figure><a href="/assets/images/perovskite-ml-workflow.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Proposed machine learning subsystem linking DFT-calculated properties to models and predicted property outputs."><img src="/assets/images/perovskite-ml-workflow.webp" alt="Proposed machine learning subsystem linking DFT-calculated properties to models and predicted property outputs." loading="lazy"/></a><figcaption>The model workflow, slide 14. The scatter illustration is part of the proposed architecture; it is not a reported validation result.</figcaption></figure>

The distinction between a calculation and a prediction matters to the interface. They come from different processes, and a user comparing materials needs to understand what each result represents. The preliminary deck does not provide a trained-model benchmark or a measured computational speedup.

## Keeping the results in one place

The database subsystem connects the computation and prediction workflows to the GUI. **MongoDB and PyMongo** are part of the proposed stack, with FastAPI and REST interfaces connecting the stored information to the application.

<figure><a href="/assets/images/perovskite-database-workflow.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Database subsystem diagram connecting DFT-calculated properties and machine learning predictions with the graphical user interface."><img src="/assets/images/perovskite-database-workflow.webp" alt="Database subsystem diagram connecting DFT-calculated properties and machine learning predictions with the graphical user interface." loading="lazy"/></a><figcaption>The database and GUI connections, slide 15.</figcaption></figure>

One way to read this design is to follow a query in the opposite direction: a person requests a material property in the GUI, the application retrieves the relevant record or prediction, and the result returns with the information needed to interpret it.

## What the interface needed to support

Our proposed interactions included searching by band gap, comparing candidate materials, exporting data, and viewing 3D structures. VR exploration was an additional proposed feature. The web stack considered React/Next.js and Dash alongside the API and database.

| Part of the design | Responsibility                                      |
| ------------------ | --------------------------------------------------- |
| VASP / Spiedie     | Run the first-principles computations               |
| Machine learning   | Estimate properties from the computed training data |
| MongoDB / PyMongo  | Store and retrieve the materials records            |
| FastAPI / REST     | Connect application requests to the backend         |
| Web interface      | Search, compare, visualize, and export results      |

## Questions that still needed testing

The design review identified simulation failures, backend load, API integration, scope changes, and hosting costs as risks. A useful system has to handle those cases as well as a successful demonstration query.

The figures document the proposed connections between subsystems. They do not establish a deployed service, prediction accuracy, or completed VR functionality. Those claims would need implementation and evaluation results beyond this preliminary presentation.
