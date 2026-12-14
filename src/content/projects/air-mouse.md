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

<figure><a href="/assets/images/air-mouse-pipeline.svg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Explanatory diagram of camera frames, hand landmarks, gesture rules, mouse actions, and the React interface."><img src="/assets/images/air-mouse-pipeline.svg" alt="Explanatory diagram of camera frames, hand landmarks, gesture rules, mouse actions, and the React interface." loading="lazy"/></a><figcaption>A processing overview drawn from the original project description. It summarizes the stages; it is not a performance measurement.</figcaption></figure>

## Getting the cursor to settle down

A tracked point moves a little even when the hand appears still. Sending every coordinate change directly to the cursor makes that motion visible as jitter. We used **exponential smoothing** to reduce it.

The idea is to blend a new position with the previous smoothed position:

`smoothed position = α × current position + (1 − α) × previous smoothed position`

A larger weight on the current point responds faster, while a smaller weight filters more movement. That trade-off matters here: too little smoothing leaves the pointer unsteady; too much makes it lag behind the hand. The project writeup does not record the final coefficient or a measured latency, so I have not assigned a numerical improvement to it.

## The gestures on screen

The following are screenshots from the application. The landmark overlay makes it possible to see what the tracker detected while the person is making each pose.

<figure><a href="/assets/images/Nothing.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse interface showing the neutral hand pose and landmark overlay."><img src="/assets/images/Nothing.jpeg" alt="Air Mouse interface showing the neutral hand pose and landmark overlay." loading="lazy"/></a><figcaption>The neutral-pose screenshot from the original demonstration.</figcaption></figure>

<figure><a href="/assets/images/Curserpoint.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse pointer-movement gesture with the tracked hand visible in the camera preview."><img src="/assets/images/Curserpoint.jpeg" alt="Air Mouse pointer-movement gesture with the tracked hand visible in the camera preview." loading="lazy"/></a><figcaption>Moving the pointer. The camera preview and gesture guidance are visible together.</figcaption></figure>

<div class="image-grid"><figure><a href="/assets/images/UP.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse demonstration of the scroll-up gesture."><img src="/assets/images/UP.jpeg" alt="Air Mouse demonstration of the scroll-up gesture." loading="lazy"/></a><figcaption>Scroll up.</figcaption></figure><figure><a href="/assets/images/Down.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: Air Mouse demonstration of the scroll-down gesture."><img src="/assets/images/Down.jpeg" alt="Air Mouse demonstration of the scroll-down gesture." loading="lazy"/></a><figcaption>Scroll down.</figcaption></figure></div>

## Demonstration and remaining work

<iframe src="https://www.youtube-nocookie.com/embed/KNLYQGf86Ns" title="Air Mouse project demonstration" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

The demo shows the interface working under the conditions we tested at the hackathon. We did not publish a benchmark across different lighting conditions, cameras, or users. A useful follow-up would measure false gesture triggers and cursor delay while varying those conditions, then use the results to refine the gesture rules.
