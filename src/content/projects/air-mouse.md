---
title: 'Air Mouse'
description: 'A camera-based interface that turns hand gestures into cursor movement, clicks, and scrolling.'
category: 'Software & data'
year: '2024'
order: 2
tags: ['Computer vision', 'Python', 'MediaPipe', 'React']
visual: gesture
image: /assets/images/Curserpoint.jpeg
imageAlt: 'Air Mouse demonstration showing camera-based hand tracking and gesture controls.'
featured: true
note: 'HackBU 2024 · Best Technical Hack · Team project'
links:
  - label: Source code
    url: https://github.com/Kaviyarsan2004/Air_mouse
  - label: Hackathon project
    url: https://devpost.com/software/air-mouse
  - label: Watch the demonstration
    url: https://www.youtube.com/watch?v=KNLYQGf86Ns
---

## What we made at HackBU

Air Mouse lets a person move the cursor, click, and scroll using hand gestures in front of a camera. We built it during **HackBU 2024**, where it received the **Best Technical Hack** award.

The camera view is part of the interface, so a person can see the tracked hand and compare their pose with the gesture guidance. Our team was Vivek Raj, Vaishnavi Gayke, Shyam Kannan, and me.

## From a camera frame to a mouse action

The application has a Python server and a React client. The Python side uses computer vision tools including **OpenCV, MediaPipe, and TensorFlow** to process the camera feed and obtain a skeleton-like set of hand landmarks. The React interface presents the camera view and controls.

Those landmarks give us 2D coordinates to work with. We used geometric rules, including Euclidean distances and quadrilateral-area calculations, to distinguish hand poses and translate them into mouse actions.

<figure><a href="/assets/images/air-mouse-pipeline.svg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Processing pipeline for camera frames, hand landmarks, gesture rules, mouse actions, and the React interface."><img src="/assets/images/air-mouse-pipeline.svg" alt="Processing pipeline for camera frames, hand landmarks, gesture rules, mouse actions, and the React interface." loading="lazy"/></a><figcaption>The processing pipeline, from camera input to mouse control.</figcaption></figure>

## Getting the cursor to settle down

A tracked point moves a little even when the hand appears still. Sending every coordinate change directly to the cursor makes that motion visible as jitter. We used **exponential smoothing** to reduce it.

The idea is to blend a new position with the previous smoothed position:

`smoothed position = α × current position + (1 − α) × previous smoothed position`

A larger weight on the current point responds faster, while a smaller weight filters more movement. That trade-off matters here: too little smoothing leaves the pointer unsteady; too much makes it lag behind the hand.

## The gestures on screen

The camera preview shows the detected landmarks alongside the gesture guidance.

<figure><a href="/assets/images/Nothing.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse interface showing the neutral hand pose and landmark overlay."><img src="/assets/images/Nothing.jpeg" alt="Air Mouse interface showing the neutral hand pose and landmark overlay." loading="lazy"/></a><figcaption>Neutral hand pose with the tracking overlay.</figcaption></figure>

<figure><a href="/assets/images/Curserpoint.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse pointer-movement gesture with the tracked hand visible in the camera preview."><img src="/assets/images/Curserpoint.jpeg" alt="Air Mouse pointer-movement gesture with the tracked hand visible in the camera preview." loading="lazy"/></a><figcaption>Moving the pointer. The camera preview and gesture guidance are visible together.</figcaption></figure>

<div class="image-grid"><figure><a href="/assets/images/UP.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse demonstration of the scroll-up gesture."><img src="/assets/images/UP.jpeg" alt="Air Mouse demonstration of the scroll-up gesture." loading="lazy"/></a><figcaption>Scroll up.</figcaption></figure><figure><a href="/assets/images/Down.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse demonstration of the scroll-down gesture."><img src="/assets/images/Down.jpeg" alt="Air Mouse demonstration of the scroll-down gesture." loading="lazy"/></a><figcaption>Scroll down.</figcaption></figure></div>

## Demonstration and remaining work

<iframe src="https://www.youtube-nocookie.com/embed/KNLYQGf86Ns" title="Air Mouse project demonstration" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

We demonstrated cursor movement and scrolling at the hackathon. Next, I’d test the gesture rules across different lighting conditions, cameras, and users, measuring false triggers and cursor delay.
