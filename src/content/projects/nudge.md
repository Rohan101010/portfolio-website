---
title: Nudge
kind: case-study
summary: Haptic navigation for cyclists. Turn-by-turn directions you feel, with your eyes on the road and your ears on traffic.
context: Imperial IDE
team: Team of 2
year: 2026
image: /images/home/nudge.webp
imageAlt: A cyclist riding with Nudge clipped to the back of their waistband, beside the Nudge clip itself
order: 2
role: Firmware, motor electronics, CAD housing and user testing
tools: ESP32, Bluetooth, embedded C, Fusion 360, Wizard-of-Oz testing
video: NcWVeWt2lbI
---

## Brief

The open brief was a “mobility artifact”, and we took the biomimicry angle. Birds navigate with senses beyond hearing, and fish read pressure changes in the water. What if people could navigate by touch, with their eyes and ears free for the world around them?

Haptic navigation already exists in pieces: one product guides users along a GPS route with vibration, and a cycling-glove concept pulses directions on the back of the hands. But nothing retrofits to what people already wear, or shares one language between touch and audio. That gap became the project.

## From sketch to working prototype

![Concept sketches of wrist, hand and clip-on devices](/images/nudge/sketches.webp)

![Cardboard embodiment models of the wrist and belt bands](/images/nudge/cardboard.webp)

![The working prototype: motors, wiring and a breadboard on a wrist strap](/images/nudge/prototype.webp)

## Testing with people

I ran user testing throughout, from Wizard-of-Oz sessions to the working device, testing different vibration patterns and placement on the hand, waist and ankle.

- The directional “grammar” was intuitive, but **“straight” could be clearer**.
- **Re-routing wasn’t intuitive**, so it’s future work.
- **Different people wanted to wear it in different places.**
- It was perceptible in every key area, but the **belt needs a stronger motor**.

> “I would use this thing now.” A participant

## The design

Because people wanted it in different places, the final concept is a universal clip-on puck that attaches at the wrist, ankle or belt. A companion app teaches the haptic grammar through an onboarding game, and the same grammar works in audio for people who prefer to listen.

![The universal attachment concept on the hand, foot and belt](/images/nudge/placements.webp)

![Colour, material and finish board](/images/nudge/cmf.webp)

## Next

I’m now iterating on a stronger belt motor and a clearer “straight” cue. After that: workshop testing on complex junctions such as roundabouts, then real-world trials compared against existing navigation tools.
