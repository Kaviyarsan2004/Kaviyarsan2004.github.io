---
title: 'AFM Scratch Depth Prediction'
description: 'Ridge and PLS models for scratch-depth prediction, with section-held-out validation and a closer look at why a high combined R² can be misleading.'
category: 'Software & data'
year: '2026'
order: 5
tags: ['Machine learning', 'Ridge regression', 'PLS', 'Validation', 'Acoustic emission']
visual: chart
image: /assets/images/afm-model-comparison.webp
imageAlt: 'AFM model evaluation comparing pooled predictions with separate Cut 2 and Cut 3 results.'
featured: true
note: 'SSIE 643 course project · December 2026 · With Sarah Alzu’bi and Shruti Pallissery; advised by Dr. Zimo Wang.'
links:
  - label: Project presentation (PDF)
    url: /presentations/afm-scratch-depth.pdf
---

## The question we tested

For our SSIE 643 project, we studied whether acoustic emission (AE) features could predict depth in an AFM scratch experiment. We had two cutting conditions: **163 observations in Cut 2 and 139 in Cut 3**, with 20 AE values for each observation.

The depth measurements were our targets. We kept them out of the input features. The more difficult question was how to test a model when observations from the same recording are closely related.

## Looking at the inputs

The heatmap below shows the 20 AE coordinates across Cut 2. Their values differ substantially in scale, which makes preprocessing important. These coordinates have a fixed order, but we do not have a verified mapping from them to physical frequencies.

<figure><a href="/assets/images/afm-ae-features.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Heatmap showing log-scaled values of twenty acoustic emission coordinates across Cut 2 observations."><img src="/assets/images/afm-ae-features.webp" alt="Heatmap showing log-scaled values of twenty acoustic emission coordinates across Cut 2 observations." loading="lazy"/></a><figcaption>AE input features from slide 4. The color scale is log10 of the stored AE value.</figcaption></figure>

We also gave the models recent context through trailing averages. Window 1 is the current observation; windows 5 and 15 average the current and preceding rows. The history resets at the cropped boundaries and between cuts. These windows count observations, not seconds.

<figure><a href="/assets/images/afm-trailing-windows.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Cut 2 acoustic emission coordinate plotted with current values and trailing means over five and fifteen observations."><img src="/assets/images/afm-trailing-windows.webp" alt="Cut 2 acoustic emission coordinate plotted with current values and trailing means over five and fifteen observations." loading="lazy"/></a><figcaption>Current and past AE values, slide 7. A smoother series summarizes recent behavior; it does not establish that the removed variation was noise.</figcaption></figure>

## Why we used Ridge and PLS

Ridge regression predicts depth from a weighted combination of the inputs, with a penalty that discourages large coefficients. That is useful when input features are correlated. **Partial least squares (PLS)** was our extension: it builds a smaller set of components using their relationship with depth.

PCA, scaling, feature selection, and model tuning were fitted using training rows only. This matters because preprocessing can expose a model to held-out information even when the final regression itself is fitted correctly.

## Holding out a section of the scratch

We used five section-held-out folds with **15-observation gaps** around the held-out sections. The gaps separate the history windows used for training and testing. In this protocol, training can include observations from both before and after a held-out section.

<figure><a href="/assets/images/afm-section-validation.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Five validation folds showing excluded ends, training sections, fifteen-observation gaps, and held-out test sections for Cut 2."><img src="/assets/images/afm-section-validation.webp" alt="Five validation folds showing excluded ends, training sections, fifteen-observation gaps, and held-out test sections for Cut 2." loading="lazy"/></a><figcaption>Section-held-out splits, slide 8. Each orange section is tested by a model fitted without that section.</figcaption></figure>

We also tested a forward protocol, using earlier observations to predict later ones. It asks a different question from holding out an interior section. The forward tests score 99 later observations; the other protocols score all 244 retained observations.

<figure><a href="/assets/images/afm-forward-validation.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Forward validation folds with training observations earlier than the held-out test sections."><img src="/assets/images/afm-forward-validation.webp" alt="Forward validation folds with training observations earlier than the held-out test sections." loading="lazy"/></a><figcaption>Forward splits from slide 8. The recording order is known; its mapping to physical time or scratch distance is unverified.</figcaption></figure>

## What the prediction curves show

We excluded 10% from each end of each cut, leaving **131 + 113 = 244 observations**. That defines an interior-prediction task. Some of the apparent improvement comes from changing which observations are scored, so it should not be described as whole-scratch accuracy.

<figure><a href="/assets/images/afm-cut2-predictions.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Held-out Ridge and PLS depth predictions compared with the measured Cut 2 depth profile."><img src="/assets/images/afm-cut2-predictions.webp" alt="Held-out Ridge and PLS depth predictions compared with the measured Cut 2 depth profile." loading="lazy"/></a><figcaption>Cut 2, slide 14. The models follow the general depth level but miss many of the local rises and falls.</figcaption></figure>

<figure><a href="/assets/images/afm-cut3-predictions.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Held-out Ridge and PLS predictions compared with the measured Cut 3 profile, including a deeper dip near observations 105 to 115."><img src="/assets/images/afm-cut3-predictions.webp" alt="Held-out Ridge and PLS predictions compared with the measured Cut 3 profile, including a deeper dip near observations 105 to 115." loading="lazy"/></a><figcaption>Cut 3, slide 14. The deeper dip near observations 105–115 and the final rise are not well captured.</figcaption></figure>

## Checking against a simple baseline

The combined held-out R² is about **0.83 for Ridge and 0.84 for PLS** under the original section protocol. Looking at the two cuts separately changes the interpretation. Cut 2 has negative R² for both models; Cut 3 reaches about 0.15–0.20. Much of the pooled score comes from separating the two depth levels.

<figure><a href="/assets/images/afm-validation-results.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Results showing a high pooled R-squared alongside weak or negative separate-cut R-squared scores."><img src="/assets/images/afm-validation-results.webp" alt="Results showing a high pooled R-squared alongside weak or negative separate-cut R-squared scores." loading="lazy"/></a><figcaption>Slide 15 puts the pooled and separate-cut scores side by side.</figcaption></figure>

We compared RMSE with a baseline that predicts the training mean for each cut. PLS beats that baseline in Cut 3 but does not beat it in Cut 2.

<figure><a href="/assets/images/afm-rmse-comparison.webp" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: RMSE comparison for Ridge, PLS, and a training-cut-mean baseline on Cut 2 and Cut 3."><img src="/assets/images/afm-rmse-comparison.webp" alt="RMSE comparison for Ridge, PLS, and a training-cut-mean baseline on Cut 2 and Cut 3." loading="lazy"/></a><figcaption>Held-out error, slide 13. Lower bars mean smaller errors in the stored depth units.</figcaption></figure>

| Condition | Ridge RMSE | PLS RMSE | Training-cut-mean RMSE |
| --------- | ---------- | -------- | ---------------------- |
| Cut 2     | 0.67       | 0.63     | 0.59                   |
| Cut 3     | 0.92       | 0.90     | 1.23                   |

The baseline knows which cut an observation belongs to, while Ridge and PLS use the AE features. This comparison helped us see where the models added information beyond the broad difference between cuts.

## Where the study stops

The main result for me is the gap between a convincing combined score and weak local predictions. R² is not percent accuracy, and these experiments used repeatedly analyzed data with no untouched final test set. The depth values remain in their stored units. New recordings with verified units and experimental conditions are needed to test whether the models transfer to another scratch.
