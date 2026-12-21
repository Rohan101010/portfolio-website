---
title: Bubbles
kind: case-study
summary: A faceless desktop companion robot that answers your nods, waves and smiles with body language alone.
context: Imperial IDE
team: Team of 3
year: 2026
image: /images/bubble-cinematic.webp
imageAlt: Studio render of Bubbles, a small white four-legged desktop companion robot
hero: /images/bubble/wave-happy.webp
heroAlt: Bubbles doing a happy kick and waving one leg
order: 1
role: Wiring, programming and choreography; head slot mechanism; real-time gesture pipeline
tools: Arduino, ServoEasing, MediaPipe, Wekinator, OSC, Processing, Python
docs: https://github.com/YuyingChen-Design/Bubble-project-documentation-G7
takeaway:
  quote: "Give a robot eyes and people will read them, whether you meant them to or not."
  text:
    - "Better things don’t necessarily make life better, especially when we start putting robots into people’s lives. That’s why I focused on human-robot interaction. People don’t care most about what a robot can do, or how efficiently it does it. So we set out to explore how a robot could draw certain emotions out of the people around it."
    - "From the start, we wanted to know what it would be like to have a personal robot with no eyes. Eyes are incredibly important to humans. We’ve evolved to look at them constantly, and we read a lot from them, especially intent. So what happens when a robot doesn’t have any? Does it seem less threatening? How does it make the person feel? Having no eyes became a design constraint we kept to throughout the project."
    - "After the exhibition, people could read Bubbles. They’d say it looked sad or happy just from the way it moved. That suggests a robot doesn’t automatically need eyes to express itself. In personal robotics, especially where people shouldn’t feel threatened at all, a robot might be better off faceless. Its movement and the way it carries itself can tell you a lot."
    - "For engineers, that means eyes on a robot aren’t a given. They should be a deliberate decision. A robot may still need cameras, but putting them in eyes changes the human experience enormously. Imagine a robot that sees through a camera on an antenna, then imagine one that sees through a pair of eyes. Both might do the same job, yet they feel completely different, because we’ve evolved to read threat, attention and intent from eyes."
    - "In nature, eyes do more than take in information. They also tell whoever is looking at them something. Give a robot eyes and people will read them, whether you meant them to or not. That puts a lot of pressure on the people designing them to get it right. We don’t judge robots on efficiency alone. We care about whether they fit into our nature."
    - "The lesson we took from Bubbles goes beyond eyes. When a robot copies something we’ve evolved to read in nature, especially in other humans, that choice has to be deliberate. Engineers also have to think through the second-order effects on the people who live with it. Features like eyes can’t be reduced to inputs for engineering."
---

## Brief

An open brief became Bubbles: a desktop companion that sits next to your laptop and keeps you company while you work. It notices you, reacts to you, and offers a little encouragement.

Bubbles has no face and no eyes, and that was a design constraint throughout. People read a lot from eyes, intent most of all, so we wanted to know what it is like to live with a personal robot that has none. Does it feel less threatening? How does it make you feel? Everything Bubbles feels, it expresses through posture, movement and timing.

## The interaction

A webcam watches for four everyday gestures that need no explanation or training. Bubbles answers each one with body language.

![The Bubbles user journey: setup, nod, shake, wave while smiling, wave without smiling, and waiting](/images/bubble/user-journey.webp)

<div class="gestures">
  <figure>
    <figcaption><strong>You nod</strong> → Bubbles nods back. <em>“I’m with you.”</em></figcaption>
    <img src="/images/bubble/nod.webp" alt="Bubbles nodding back" loading="lazy" />
  </figure>
  <figure>
    <figcaption><strong>You shake your head</strong> → Bubbles turns its head from side to side. <em>“No, me neither.”</em></figcaption>
    <img src="/images/bubble/shake.webp" alt="Bubbles turning its head from side to side" loading="lazy" />
  </figure>
  <figure>
    <figcaption><strong>You wave while smiling</strong> → a happy little kick, then a quick, fluid wave back.</figcaption>
    <img src="/images/bubble/wave-happy.webp" alt="Bubbles doing a happy kick and a quick wave" loading="lazy" />
  </figure>
  <figure>
    <figcaption><strong>You wave without smiling</strong> → Bubbles lowers its head in disappointment, then gives one slow, reluctant wave.</figcaption>
    <img src="/images/bubble/wave-sad.webp" alt="Bubbles lowering its head, then giving one slow wave" loading="lazy" />
  </figure>
</div>

We built in fault recovery:

- If tracking is unstable or Bubbles is still moving, a new gesture is ignored.
- If the person’s expression during a wave is unclear, Bubbles does nothing rather than guess.
- If the Arduino doesn’t reply in time, the system drops into a safe fault state instead of sending more commands.

## Designing the body language

Bubbles moves with 10 servos: 8 in its legs and 2 in its head. I wired, programmed and choreographed its gestures. Every servo eases in and out along a curve instead of moving at one fixed speed, and each response gets its own curve: a quick linear wave for happy, a bouncing one for the reluctant goodbye.

![Bubbles’s key poses: stand, wave and cute](/images/bubble/key-poses.webp)

![Shell sketch over the servo layout](/images/bubble/shell-sketch.webp)

## The system

1. **Tracking.** MediaPipe follows the person’s head pose, smile and hand tilt from the webcam.
2. **Recognition.** Three machine-learning models run in parallel: dynamic time warping for nods, shakes and waves (movements over time), and a classifier for smiling (a state at one moment).
3. **Decision.** A Processing sketch accepts a gesture only when tracking is stable and the robot is free. For a wave, it checks the person’s expression over the next 0.6 s and acts only if at least 80% of predictions agree. If the result is unclear, it does nothing rather than guess.
4. **Action.** One letter goes over USB serial to an Arduino, which replies BUSY and DONE. If it doesn’t reply in time, the system drops into a safe fault state instead of sending more commands.

![Bubbles’s CAD render](/images/bubble/render.webp)

## My role

In a team of three, I:

- wired, programmed and choreographed the robot’s articulated gestures;
- iterated the mechanical design of a slot mechanism that lets the head move using the existing servo actuation;
- architected the webcam → MediaPipe → OSC → ML → Processing → serial pipeline, including its fault recovery.
