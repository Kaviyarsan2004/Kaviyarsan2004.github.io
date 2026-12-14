---
title: 'From Least-Cost to Least-Conflict'
description: 'Bringing stakeholder priorities into renewable energy siting, and understanding the price of preference.'
category: 'Research & energy'
year: '2026'
order: 0
tags: ['Energy systems', 'Optimization', 'GenX', 'PowerGenome', 'MGA', 'Geospatial analysis']
visual: chart
image: /assets/images/siting-preference-frontier.webp
imageAlt: 'Preference frontiers showing normalized stakeholder gains against an allowed siting-budget relaxation from zero to ten percent.'
links:
  - label: Read the thesis
    url: https://www.proquest.com/openview/a69d2ed7df60715fe2eeee10d6ef3818/1?pq-origsite=gscholar&cbl=18750&diss=y
  - label: Research announcement
    url: https://www.linkedin.com/in/kaviyarasan-ganesamoorthy
  - label: Thesis talk (PowerPoint)
    url: /presentations/clean-energy-siting-thesis.pptx
  - label: INFORMS talk (PowerPoint)
    url: /presentations/informs-preference-frontiers.pptx
---

## The question behind the thesis

An energy model can identify a low-cost solar portfolio and still leave a difficult siting question: what happens if the places it selects conflict with priorities such as farmland preservation or lower forest development?

My master’s thesis, **“From Least-Cost to Least-Conflict: Quantifying the Price of Preference in Clean Energy Siting,”** studies how much flexibility exists around that least-cost answer. I ask which sites change, which remain useful across scenarios, and what additional cost is associated with a preferred outcome.

## From a regional target to individual sites

The workflow connects **PowerGenome**, the **GenX** capacity expansion model, and **modeling to generate alternatives (MGA)** to a spatial siting optimization. Power-system portfolios provide regional capacity requirements. The siting model then allocates those requirements across candidate project areas.

The important separation is between how much capacity a region needs and where it goes. Holding the capacity requirement fixed lets us compare different site selections without quietly changing the deployment target at the same time.

My thesis uses a **2030 New York solar planning case** to explore stakeholder priorities concerning infrastructure, economics, resource quality, and land use. I extended this work with a preference-frontier analysis for INFORMS 2026, using a separate set of stakeholder objectives.

## Preference frontiers at INFORMS

The preference frontiers show how much a siting objective can improve as the allowed budget increases.

For each objective, the model starts from a least-cost baseline and permits additional siting budget. It reoptimizes the site selection at successive budget levels while preserving regional capacity requirements. Plotting the resulting preference gain gives the frontier.

Read the horizontal axis as the allowed budget relaxation and the vertical axis as the share of attainable preference gain. A curve that rises quickly indicates that much of the improvement is available close to the least-cost solution. A flatter curve means more budget buys less improvement for that objective.

In this analysis, **9 of 12 objectives reach at least 80% of their attainable statewide preference gain within a 10% cost premium**. Several improve substantially within 1–2%. Two objectives show no meaningful gain, and distance to load remains below 80% at the 10% premium. The response therefore depends on the objective; it is not a uniform benefit from spending more.

These are changes in the modeled siting budget and preference scores. They do not represent measured electricity bills or observed project delivery outcomes.

## How much of the portfolio changes?

The farmland-preservation example shows why looking only at a score can miss much of the result. At a **10% cost premium**, 526 of 768 baseline sites leave the portfolio. Another 242 remain, and 336 alternative sites enter. Regional capacity requirements stay fixed.

<figure><a href="/assets/images/siting-portfolio-migration.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: New York map showing sites retained from the baseline, sites removed, and alternatives entering the farmland-preservation portfolio."><img src="/assets/images/siting-portfolio-migration.webp" alt="New York map showing sites retained from the baseline, sites removed, and alternatives entering the farmland-preservation portfolio." loading="lazy"/></a><figcaption>Site changes under farmland preservation. Nearly 69% of baseline sites leave the portfolio.</figcaption></figure>

The count is useful because it makes spatial flexibility visible. It does not mean that farmland use falls by 69%, or that every replacement has identical capacity. The map shows where the alternative portfolio differs geographically.

## Farmland avoidance has a different cost in each region

The next analysis changes the required level of **prime-farmland avoidance** and tracks the additional levelized cost of energy (LCOE) relative to zero avoidance. This is a different horizontal axis from the statewide preference frontier above: 80% farmland avoidance and 80% attainable preference gain are different quantities.

<figure><a href="/assets/images/siting-farmland-frontiers.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Regional curves showing additional LCOE in dollars per megawatt-hour as required prime-farmland avoidance increases from zero to one hundred percent."><img src="/assets/images/siting-farmland-frontiers.webp" alt="Regional curves showing additional LCOE in dollars per megawatt-hour as required prime-farmland avoidance increases from zero to one hundred percent." loading="lazy"/></a><figcaption>Regional cost–avoidance curves. The dashed line marks 80% required prime-farmland avoidance.</figcaption></figure>

The curves become steeper at different rates. Some regions accommodate higher avoidance with a smaller LCOE increase; others face larger increases as the constraint tightens. This is one reason a statewide summary cannot answer every local siting question.

<figure><a href="/assets/images/siting-farmland-regional-cost.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Regional Price of Preference comparison at eighty percent prime-farmland avoidance, reported in dollars per megawatt-hour per one thousand prime acres avoided."><img src="/assets/images/siting-farmland-regional-cost.webp" alt="Regional Price of Preference comparison at eighty percent prime-farmland avoidance, reported in dollars per megawatt-hour per one thousand prime acres avoided." loading="lazy"/></a><figcaption>Regional Price of Preference at 80% avoidance, measured in $/MWh per 1,000 prime acres avoided.</figcaption></figure>

## Which sites keep appearing?

We also compare site selection across scenarios to distinguish **robust, conditional, and infrequently selected** candidate areas. This helps identify places that remain useful under several modeled priorities and places whose role depends more strongly on the scenario.

<figure><a href="/assets/images/siting-robustness-map.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: New York candidate project areas classified by robustness of selection across the modeled siting scenarios."><img src="/assets/images/siting-robustness-map.webp" alt="New York candidate project areas classified by robustness of selection across the modeled siting scenarios." loading="lazy"/></a><figcaption>Candidate sites grouped by how consistently they are selected across scenarios.</figcaption></figure>

I see this as a starting point for a planning discussion. A site that appears repeatedly in a model still needs local feasibility checks and community engagement. The thesis case is solar-focused, represents a static 2030 horizon, and uses regional system requirements. Those choices define what its results can tell us.

## Research context

I completed this work for my M.S. in Industrial and Systems Engineering at **Binghamton University**, advised by **Dr. Neha Patankar**. I continue to work on energy systems modeling and optimization in my doctoral research.
